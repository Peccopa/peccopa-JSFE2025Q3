import Component from '@/components/Component';
import { header } from '@/styles.modules';
import Title from '@/components/title/Title';
import Logo from '@/components/logo/Logo';

const logo = new Component({
  element: 'a',
  href: '/',
  title: 'Title',
  children: [new Title('h1', 'Virtual Music Kit')],
});

export default class Header extends Component {
  constructor(
    props = {
      element: 'header',
      classes: [header],
      children: [logo, new Logo()],
    }
  ) {
    super(props);
  }
}
