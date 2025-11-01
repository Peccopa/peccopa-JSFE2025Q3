import Component from '@/components/Component';
import { keyboard_view, white_active, black_active } from '@/styles.modules';
import { audioList } from '../../../audio/AudioManager';
import { keyboardState } from './keyboardState';
import Key from './key/Key';
import { keyMap } from './keyMap';

export default class Keyboard extends Component {
  #pressedKeys = new Set();
  keyboardState;

  constructor(
    props = {
      element: 'ul',
      classes: keyboard_view,
    }
  ) {
    super(props);
    this.initKeys(keyboardState);
    this.initKeyboardEvents();
  }

  initKeys(keyboardState) {
    const children = keyboardState.map((keyState) => {
      return new Key(keyState);
    });
    this.setChildren(children);
    return children;
  }

  initKeyboardEvents() {
    document.addEventListener('keydown', (event) => {
      const code = event.code;
      if (this.#pressedKeys.has(code)) return;
      this.#pressedKeys.add(code);

      const keyboardStatus = this.root.appState.keyboardStatus;
      if (keyboardStatus === 'piano') {
        const key =
          this.children.find((k) => k.state?.keyCode === code) || null;
        if (!key) return;
        const {
          state: { sound, color },
        } = key;
        if (color === 'white') key.setClasses(white_active);
        if (color === 'black') key.setClasses(black_active);
        audioList.play(sound);
      } else if (keyboardStatus === 'typing') {
        const keysArr = this.children.map((e) => e.state.keyCode);

        if (!keysArr.includes(code) && keyMap[code]) {
          console.log('Change letter');
        } else if (keysArr.includes(code)) {
          console.log('This key is already used');
        } else if (code === 'Enter') {
          console.log('Apply and use key');
        } else if (code === 'Escape') {
          console.log('Close popup');
        }
      }
    });

    document.addEventListener('keyup', (event) => {
      const code = event.code;
      this.#pressedKeys.delete(code);

      const keyboardStatus = this.root.appState.keyboardStatus;
      if (keyboardStatus === 'piano') {
        const key =
          this.children.find((k) => k.state?.keyCode === code) || null;
        if (!key) return;
        const {
          state: { color },
        } = key;
        if (color === 'white') key.removeClasses(white_active);
        if (color === 'black') key.removeClasses(black_active);
      }
    });
  }
}
