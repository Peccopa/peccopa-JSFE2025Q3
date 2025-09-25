import Component from '@/components/Component';
import Burger from '@/components/burger/Burger';
import Logo from './logo/Logo';
import Nav from './nav/Nav';
import {
  header,
  header_container,
  burger,
  burger_active,
  nav_open,
} from '@/styles.modules';
import toggleBodyScroll from '@/utils/toggleBodyScroll';

export const toggleNavMenu = function ({ target }) {
  let burgerMenu = target.classList.contains(burger)
    ? target
    : target.parentElement.classList.contains(burger)
      ? target.parentElement
      : null;

  if (burgerMenu) {
    toggleMenu(burgerMenu);
  } else if (nav.element.classList.contains(nav_open)) {
    burgerMenu = event.currentTarget.lastChild;
    toggleMenu(burgerMenu);
  }

  function toggleMenu(burgerMenu) {
    burgerMenu.classList.toggle(`${burger_active}`);
    nav.element.classList.toggle(`${nav_open}`);
    toggleBodyScroll();
  }
};

const logo = new Logo();
const nav = new Nav();
const burgerMenu = new Burger();

const container = new Component({
  element: 'div',
  classes: [header_container],
  children: [logo, nav],
});

export default class Header extends Component {
  constructor(
    props = {
      id: 'header',
      element: 'header',
      classes: [header],
      children: [container, burgerMenu],
      event: 'click',
      callback: (event) => toggleNavMenu(event),
    }
  ) {
    super(props);
  }
}
