import Component from '@/components/Component';
import Anchor from '@/components/anchor/Anchor';
import { nav, nav_menu, nav_item } from '@/styles.modules';

const children = ['about me', 'portfolio', 'price', 'faq', 'contacts'].map(
  (content) => {
    return new Component({
      element: 'li',
      classes: [nav_item],
      children: [
        new Anchor(
          content,
          `#${typeof content === 'string' ? content.toLowerCase() : content}`
        ),
      ],
    });
  }
);

const ul = new Component({
  element: 'ul',
  classes: [nav_menu],
  children,
});

export default class Nav extends Component {
  constructor(
    props = {
      element: 'nav',
      classes: [nav],
      children: [ul],
    }
  ) {
    super(props);
  }
}
