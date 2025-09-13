import { mainText } from './header.modules';
import picJPG from '../../assets/1.jpg';
import picPNG from '../../assets/2.png';
import picSVG from '../../assets/3.svg';

export default class HeaderView {
  constructor() {
    this.createHeader();
  }

  createHeader() {
    const header = document.createElement('h1');
    header.classList.add(mainText);
    header.textContent = 'Header111';
    document.body.append(header);
    this.createImageJPG();
    this.createImagePNG();
    this.createImageSVG();
  }

  createImageJPG() {
    const img = document.createElement('img');
    img.classList.add('pic');
    img.alt = picJPG.replace(/^.*[\\/]/, '');
    img.src = picJPG;
    document.body.append(img);
  }

  createImagePNG() {
    const img = document.createElement('img');
    img.classList.add('pic');
    img.alt = picPNG.replace(/^.*[\\/]/, '');
    img.src = picPNG;
    document.body.append(img);
  }

  createImageSVG() {
    const img = document.createElement('img');
    img.classList.add('pic');
    img.alt = picSVG.replace(/^.*[\\/]/, '');
    img.src = picSVG;
    document.body.append(img);
  }
}
