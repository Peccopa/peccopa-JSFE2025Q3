import Component from '@/components/Component';
import {
  keyboard_view,
  white_active,
  black_active,
  popup_msg_alert,
  popup_msg_ready,
} from '@/styles.modules';
import { audioList } from '../../../audio/AudioManager';
import { keyboardState } from './keyboardState';
import Key from './key/Key';
import { keyMap } from './keyMap';

export default class Keyboard extends Component {
  #pressedKeys = new Set();
  keyIsActive = false;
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
      if (this.root.appState.isPlaying) return;

      const code = event.code;
      const keyboardStatus = this.root.appState.keyboardStatus;
      const keysArr = this.children.map((e) => e.state.keyCode);
      if (keyboardStatus === 'playing') {
        if (!keysArr.includes(code)) return;
        if (this.#pressedKeys.size > 0) return;
        if (this.#pressedKeys.has(code)) return;
        this.#pressedKeys.add(code);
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
        const popup_inp = this.root.appState.popupWindow.children[1];
        const popup_msg = this.root.appState.popupWindow.children[2];

        if (!keysArr.includes(code) && keyMap[code]) {
          popup_msg.removeClasses(popup_msg_alert);
          popup_msg.setClasses(popup_msg_ready);
          popup_msg.setContent('To apply this key press Enter');
          popup_inp.setPlaceholder(keyMap[code]);
        } else if (keysArr.includes(code)) {
          popup_msg.removeClasses(popup_msg_ready);
          popup_msg.setContent('This key is already used');
          popup_msg.setClasses(popup_msg_alert);
          popup_inp.setPlaceholder(keyMap[code]);
        } else if (
          code === 'Enter' &&
          popup_msg.element.textContent === 'To apply this key press Enter'
        ) {
          const input = this.root.findChild('Input');
          const currentInputValue = input.element.value.toUpperCase();
          const bind = this.root.appState.keyBind;
          const currentChar = keyMap[bind.state.keyCode].toUpperCase();
          const newChar = popup_inp.element.placeholder.toUpperCase();
          const newInputValue = currentInputValue.replaceAll(
            currentChar,
            newChar
          );
          input.element.value = newInputValue;

          bind.state.keyCode = Object.keys(keyMap).find(
            (key) => keyMap[key] === newChar
          );

          this.findParent('Main').children[1].remove();
          this.root.appState.keyboardStatus = 'playing';
          bind.children[1].setContent(newChar);
        } else if (code === 'Escape') {
          this.findParent('Main').children[1].remove();
          this.root.appState.keyboardStatus = 'playing';
        }
      }
    });

    document.addEventListener('keyup', (event) => {
      const code = event.code;
      this.#pressedKeys.delete(code);

      const keyboardStatus = this.root.appState.keyboardStatus;
      if (keyboardStatus === 'playing') {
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
