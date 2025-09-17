import Component from '@/utils/Component';
import Container from '@/components/layouts/Container';

export default class Footer extends Component {
  constructor(
    props = {
      element: 'footer',
      classes: ['footer'],
      children: [new Container()],
    }
  ) {
    super(props);
  }
}
