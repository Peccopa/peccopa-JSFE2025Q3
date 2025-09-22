import Component from '@/components/Component';
import Anchor from '../../../../components/anchor/Anchor';
import * as styles from './links.modules';

const children = [
  new Anchor('instagram'),
  new Anchor('telegram'),
  new Anchor('whatsapp'),
  new Anchor('Europe'),
  new Anchor('+1 234 9843572'),
];

export default class Links extends Component {
  constructor(
    props = {
      element: 'div',
      classes: [styles.container],
      children,
    }
  ) {
    super(props);
  }
}
