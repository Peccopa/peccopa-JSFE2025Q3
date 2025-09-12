import './header-view.scss';

export default class HeaderView {
  constructor() {
    this.createHeader();
  }

  createHeader() {
    const header = document.createElement('h1');
    header.classList.add('header-1');
    header.textContent = 'Header-1';
    document.body.append(header);
  }
}
