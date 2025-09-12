import { mainText } from './header.modules';

export default class HeaderView {
  constructor() {
    this.createHeader();
  }

  createHeader() {
    const header = document.createElement('h1');
    header.classList.add(mainText);
    header.textContent = 'Header';
    document.body.append(header);
  }
}
