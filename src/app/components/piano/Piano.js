import Component from '@/components/Component';
import Panel from '@/components/piano/panel/Panel';
import Keyboard from '@/components/piano/keyboard/Keyboard';
import { piano } from '@/styles.modules';

export default class Piano extends Component {
  constructor(
    props = {
      element: 'div',
      classes: piano,
      children: [new Panel(), new Keyboard()],
    }
  ) {
    super(props);
  }
}
