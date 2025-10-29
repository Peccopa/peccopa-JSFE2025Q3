import Component from '@/components/Component';
import { logo } from '@/styles.modules';

export default class Header extends Component {
  constructor(
    props = {
      element: 'a',
      href: '/',
      title: 'logo',
      classes: [logo],
    }
  ) {
    super(props);
  }
}
