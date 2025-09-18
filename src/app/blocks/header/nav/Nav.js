import Component from '@/utils/Component';
import * as styles from './nav.modules';

const children = ['Skills', 'Portfolio', 'Video', 'Price', 'Contacts'].map(
  (item) => {
    return new Component({
      element: 'li',
      classes: [styles.item],
      children: [
        new Component({
          element: 'a',
          content: item,
          href: `#${item.toLowerCase()}`,
        }),
      ],
    });
  }
);

const ul = new Component({
  element: 'ul',
  classes: [styles.menu],
  children,
});

export default class Nav extends Component {
  constructor(
    props = {
      element: 'nav',
      classes: [styles.nav],
      children: [ul],
    }
  ) {
    super(props);
  }
}
