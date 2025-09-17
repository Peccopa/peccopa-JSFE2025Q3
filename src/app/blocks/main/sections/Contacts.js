import Component from '@/utils/Component';
import Container from '@/components/layouts/Container';

export default class Contacts extends Component {
  constructor(
    props = {
      element: 'section',
      classes: ['contacts'],
      children: [new Container()],
    }
  ) {
    super(props);
  }
}
