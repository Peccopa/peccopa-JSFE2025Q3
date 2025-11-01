import Component from '@/components/Component';
import Popup from '../../../popup/Popup';
import {
  white_key,
  black_key,
  visibility_hidden,
  switcher,
  overlay_style,
  overlay_show,
  popup_show,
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
          listeners: {
            pointerdown: (event) => this.rebind(event),
          },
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
      pointerdown: (event) => this.play(this.state.sound, event),
    });
  }

  setStyles({ color, keyCode }) {
    if (color === 'white') this.setClasses(white_key);
    if (color === 'black') this.setClasses(black_key);
    if (keyCode === 'FakeKey') this.setClasses(visibility_hidden);
  }

  play(sound, event) {
    if (event.target.classList.contains(switcher)) return;
    audioList.play(sound);
  }

  rebind() {
    this.root.appState.keyboardStatus = 'typing';

    const main = this.findParent('Main');
    const overlay = new Component({
      element: 'div',
      classes: overlay_style,
    });
    main.setChild(overlay);
    requestAnimationFrame(() => {
      overlay.setClasses(overlay_show);
    });

    const popup = new Popup();
    overlay.setChild(popup);
    popup.children[1].setPlaceholder(keyMap[this.state.keyCode]);
    requestAnimationFrame(() => {
      popup.setClasses(popup_show);
    });
  }
}
