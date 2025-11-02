import Component from '@/components/Component';
import { play } from '@/styles.modules';

export default class Play extends Component {
  constructor(
    props = {
      element: 'button',
      classes: play,
      type: 'button',
      id: 'play',
      listeners: { pointerup: () => this.playSequence() },
    }
  ) {
    super(props);
  }

  playSequence() {
    const sequence = this.parent.findChild('Input').element.value;
    console.log(sequence);
  }
}
