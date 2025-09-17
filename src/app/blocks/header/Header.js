import Component from '@/utils/Component';
import Container from '@/components/layouts/Container';
import Nav from './nav/Nav';
import Logo from './logo/Logo';
import Lang from './lang/Lang';

const container = new Container();
container.appendChildren([new Logo(), new Nav(), new Lang()]);

export default class Header extends Component {
  constructor(
    props = {
      element: 'header',
      classes: ['header'],
      children: [container],
    }
  ) {
    super(props);
  }
}
