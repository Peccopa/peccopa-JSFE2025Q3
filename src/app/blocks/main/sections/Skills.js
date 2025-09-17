import Component from '@/utils/Component';
import Container from '@/components/layouts/Container';

export default class Skills extends Component {
  constructor(
    props = {
      element: 'section',
      classes: ['skills'],
      children: [new Container()],
    }
  ) {
    super(props);
  }
}
