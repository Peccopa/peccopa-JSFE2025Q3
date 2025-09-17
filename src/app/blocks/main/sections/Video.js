import Component from '@/utils/Component';
import Container from '@/components/layouts/Container';

export default class Video extends Component {
  constructor(
    props = {
      element: 'section',
      classes: ['video'],
      children: [new Container()],
    }
  ) {
    super(props);
  }
}
