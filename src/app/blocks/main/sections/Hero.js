import Component from '@/utils/Component';
import Container from '@/components/layouts/Container';

export default class Hero extends Component {
  constructor(
    props = {
      element: 'section',
      classes: ['hero'],
      children: [new Container()],
    }
  ) {
    super(props);
  }
}
