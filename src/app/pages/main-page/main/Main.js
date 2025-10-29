import Component from '@/components/Component';
import { main } from '@/styles.modules';

export default class Main extends Component {
  constructor(
    props = {
      element: 'main',
      classes: [main],
      children: [],
    }
  ) {
    super(props);
  }
}
