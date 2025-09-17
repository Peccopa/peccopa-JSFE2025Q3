import Component from '@/utils/Component';
import Container from '@/components/layouts/Container';

export default class Portfolio extends Component {
  constructor(
    props = {
      element: 'section',
      classes: ['potfolio'],
      children: [new Container()],
    }
  ) {
    super(props);
  }
}
