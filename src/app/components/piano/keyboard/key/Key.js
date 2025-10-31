import Component from '@/components/Component';
import {
  white_key,
  black_key,
  visibility_hidden,
  switcher,
} from '@/styles.modules';
import { keyMap } from '../keyMap';
import { audioList } from '../../../../audio/AudioManager';

export default class Key extends Component {
  constructor(
    state,
    props = {
      element: 'li',
      children: [
        new Component({
          element: 'span',
          content: '⚙',
          classes: switcher,
        }),
        new Component({
          element: 'span',
          content: keyMap[state.keyCode],
        }),
      ],
    }
  ) {
    super(props);
    this.state = state;
    this.setStyles(state);
    this.setListeners({
      pointerdown: () => this.play(this.state.sound),
    });
  }

  setStyles({ color, keyCode }) {
    if (color === 'white') this.setClasses(white_key);
    if (color === 'black') this.setClasses(black_key);
    if (keyCode === 'FakeKey') this.setClasses(visibility_hidden);
  }

  play(sound) {
    audioList.play(sound);
  }
}
