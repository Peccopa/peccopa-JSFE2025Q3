import Component from '@/utils/Component';
import Container from '@/components/layouts/Container';

export default class Price extends Component {
  constructor(
    props = {
      element: 'section',
      classes: ['price'],
      children: [new Container()],
    }
  ) {
    super(props);
  }
}
