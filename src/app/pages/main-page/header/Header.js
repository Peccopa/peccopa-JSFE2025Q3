import Component from '@/components/Component';
import Burger from '@/components/burger/Burger';
import Logo from './logo/Logo';
import Nav from './nav/Nav';
import {
  burger_active,
  nav_open,
  header,
  header_container,
} from '@/styles.modules';

const toggleNavMenu = function () {
  this.classList.toggle(`${burger_active}`);
  nav.element.classList.toggle(`${nav_open}`);
};

const logo = new Logo();
const nav = new Nav();
const burger = new Burger('click', toggleNavMenu);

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
      children: [container, burger],
    }
  ) {
    super(props);
  }
}
