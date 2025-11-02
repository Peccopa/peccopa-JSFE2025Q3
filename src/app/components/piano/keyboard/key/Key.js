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
          // content: '⚙',
          content: '🔒',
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
      mousedown: (event) => this.play(this.state.sound, event),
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

  rebind() {
    this.root.appState.keyboardStatus = 'typing';
    this.root.appState.keyBind = this;

    const main = this.findParent('Main');
    const overlay = new Component({
      element: 'div',
      classes: overlay_style,
      // listeners: {
      //   click: (event) => {
      //     if (event.target.classList.contains(overlay_style)) {
      //       overlay.root.appState.keyboardStatus = 'playing';
      //       overlay.remove();
      //     }
      //   },
      // },
    });
    main.setChild(overlay);
    requestAnimationFrame(() => {
      overlay.setClasses(overlay_show);
      setTimeout(() => {
        overlay.setListeners({
          click: (event) => {
            if (event.target.classList.contains(overlay_style)) {
              overlay.root.appState.keyboardStatus = 'playing';
              overlay.remove();
            }
          },
        });
      }, 300);
    });

    const popup = new Popup();
    this.root.appState.popupWindow = popup;
    overlay.setChild(popup);
    popup.children[1].setPlaceholder(keyMap[this.state.keyCode]);
    requestAnimationFrame(() => {
      popup.setClasses(popup_show);
    });
  }
}
