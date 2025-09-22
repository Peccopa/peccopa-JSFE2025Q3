import Component from '@/components/Component';
import Anchor from '@/components/anchor/Anchor';
import { links_container } from '@/styles.modules';

const children = [
  new Anchor('instagram', 'https://www.instagram.com/'),
  new Anchor('telegram', 'https://t.me/telegram'),
  new Anchor('whatsapp', 'whatsapp://send?phone=+12349843572'),
  new Anchor('Europe', '#'),
  new Anchor('+1 234 9843572', 'tel:+12349843572'),
];
children.forEach((a) =>
  a.setAttributes({
    rel: 'noopen',
    target: '_blank',
  })
);

export default class Links extends Component {
  constructor(
    props = {
      element: 'div',
      classes: [links_container],
      children,
    }
  ) {
    super(props);
  }
}
