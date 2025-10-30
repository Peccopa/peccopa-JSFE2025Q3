import Component from '@/components/Component';
import WhiteKey from './white-key/WhiteKey';
import BlackKey from './black-key/BlackKey';
import { keyboard, visibility_hidden } from '@/styles.modules';
import { AudioList } from '../../../audio/AudioManager';

// console.log(AudioList);

export default class Keyboard extends Component {
  #pressedKeys = new Set();

  constructor(
    props = {
      element: 'ul',
      classes: keyboard,
    }
  ) {
    super(props);
    this.addKeys(AudioList);
    this.initKeyboardEvents();
  }

  addKeys(list) {
    const keys = list.keys;
    const children = keys.map((keyName) => {
      const arr = keyName.split('_');
      const key = arr.at(-1);
      const color = arr[1];
      if (color === 'w') {
        return new WhiteKey(key.toUpperCase());
      } else {
        const black_key = new BlackKey(key.toUpperCase());
        if (key === 'x') black_key.setClasses(visibility_hidden);
        return black_key;
      }
    });

    this.setChildren(children);

    return children;
  }

  initKeyboardEvents() {
    document.addEventListener('keydown', (event) => {
      const code = event.code;
      if (this.#pressedKeys.has(code)) return;
      this.#pressedKeys.add(code);

      const letter = code.toLowerCase().slice(-1);
      const foundKey = Array.from(AudioList.keys).find((key) => {
        return key.endsWith(letter);
      });
      if (foundKey) {
        console.log(event);
        AudioList.play(foundKey);
      }
    });

    document.addEventListener('keyup', (event) => {
      const code = event.code;
      this.#pressedKeys.delete(code);
    });
  }
}
