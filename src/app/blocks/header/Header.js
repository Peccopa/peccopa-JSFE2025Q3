import Component from '@/utils/Component';
import Nav from './nav/Nav';
import Logo from './logo/Logo';
import Lang from './lang/Lang';
import * as styles from './header.modules';

const container = new Component({
  element: 'div',
  classes: [styles.container],
  children: [new Logo(), new Nav(), new Lang()],
});

export default class Header extends Component {
  constructor(
    props = {
      element: 'header',
      classes: [styles.header],
      children: [container],
    }
  ) {
    super(props);
  }
}
