import Component from '@/components/Component';
import WhiteKey from './white-key/WhiteKey';
import BlackKey from './black-key/BlackKey';
import { keyboard, visibility_hidden } from '@/styles.modules';

const keys = [
  { a: 'white' },
  { w: 'black' },
  { s: 'white' },
  { e: 'black' },
  { d: 'white' },
  { '': 'black' },
  { f: 'white' },
  { t: 'black' },
  { g: 'white' },
  { y: 'black' },
  { h: 'white' },
  { u: 'black' },
  { j: 'white' },
  { '': 'black' },
  { k: 'white' },
  { o: 'black' },
  { l: 'white' },
  { p: 'black' },
  { ';': 'white' },
];

const addKeys = (keys) => {
  return keys.map((obj) => {
    const [key, color] = Object.entries(obj).flat();
    if (color === 'white') {
      return new WhiteKey(key.toUpperCase());
    } else {
      const black_key = new BlackKey(key.toUpperCase());
      if (key === '') black_key.setClasses(visibility_hidden);
      return black_key;
    }
  });
};

export default class Keyboard extends Component {
  constructor(
    props = {
      element: 'ul',
      classes: keyboard,
      children: addKeys(keys),
    }
  ) {
    super(props);
  }

  addKeys() {}
}
