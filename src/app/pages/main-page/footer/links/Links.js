import Component from '@/components/Component';
import Anchor from '@/components/anchor/Anchor';
import { links_container } from '@/styles.modules';

const children = [
  new Anchor('telegram', 'https://t.me/Bnz1905'),
  new Anchor('github', 'https://github.com/Peccopa'),
  new Anchor(
    'rsschool',
    'https://app.rs.school/cv/0dc63a95-0fa2-42f4-8bb8-3bf801491f9b'
  ),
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
