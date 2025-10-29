import Component from '@/components/Component';
import Piano from '@/components/piano/Piano';
import { main } from '@/styles.modules';

export default class Main extends Component {
  constructor(
    props = {
      element: 'main',
      classes: [main],
      children: [new Piano()],
    }
  ) {
    super(props);
  }
}
