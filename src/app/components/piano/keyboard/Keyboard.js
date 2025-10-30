import Component from '@/components/Component';
import WhiteKey from './white-key/WhiteKey';
import BlackKey from './black-key/BlackKey';
import { keyboard, visibility_hidden } from '@/styles.modules';
import { AudioList } from '../../../audio/AudioManager';

export default class Keyboard extends Component {
  constructor(
    props = {
      element: 'ul',
      classes: keyboard,
    }
  ) {
    super(props);
    this.addKeys(AudioList);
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
}
