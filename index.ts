/**
 * Данный хелпер используется для добавления ссылок на кнопки с прокидыванием параметров
 *
 * @class AddParams
 * @param {string} [buttonsSelector = '.js-link'] - селектор ссылки, к которой будут добавлены параметры
 * @property {HTMLAnchorElement[]} buttons - ссылки, выбранные по селектору
 * @method getParamsString - получает строку параметров их текущего URL
 * @method modifyButtonParams - обеспечивает корректную вставку параметров в ссылку, заменяет все вопросительные знаки на амперсанды, а второй вызов replace('&', '?') заменяет первый амперсанд на вопросительный знак.
 * @method createLinkForButton - создает итоговый href для кнопки с нужными параметрами
 * @method setParams - устанавливает новый href для одной кнопки
 * @method initialize - обновляет все найденнфе кнопки, добавляя к ним параметры
 */

export default class AddParams {
  private buttons: HTMLAnchorElement[];

  constructor(buttonsSelector = '.js-link') {
    this.buttons = Array.from(document.querySelectorAll(buttonsSelector));
    this.initialize();
  }

  private getParamsString(): string {
    const params = window.location.search.replace('?', '');
    return params ? `&${params}` : '';
  }

  private modifyButtonParams(buttonParams: string): string {
    //Первый вызов replace(/\?/g, '&') заменяет все вопросительные знаки на амперсанды, а второй вызов replace('&', '?') заменяет первый амперсанд на вопросительный знак.
    return buttonParams.replace(/\?/g, '&').replace('&', '?');
  }

  private createLinkForButton(button: HTMLAnchorElement): string {
    const { origin, pathname, search, hash } = new URL(button.href);
    const paramsString = this.getParamsString();

    return this.modifyButtonParams(`${origin}${pathname}${paramsString}${search}${hash}`);
  }

  public setParams(button: HTMLAnchorElement): void {
    const newLink = this.createLinkForButton(button);
    button.setAttribute('href', newLink);
  }

  private initialize() {
    this.buttons.forEach((button: HTMLAnchorElement) => {
      const newLink = this.createLinkForButton(button);
      button.setAttribute('href', newLink);
    });
  }
}
