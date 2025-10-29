import Component from '@/components/Component';
import { keyboard } from '@/styles.modules';
import WhiteKey from './white-key/WhiteKey';
import BlackKey from './black-key/BlackKey';

const keys = [
  { a: 'white' },
  { w: 'black' },
  { s: 'white' },
  { e: 'black' },
  { d: 'white' },
  { f: 'white' },
  { t: 'black' },
  { g: 'white' },
  { y: 'black' },
  { h: 'white' },
  { u: 'black' },
  { j: 'white' },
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
      return new WhiteKey(key);
    } else {
      return new BlackKey(key);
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
