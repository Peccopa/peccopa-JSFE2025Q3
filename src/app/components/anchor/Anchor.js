import Component from '@/components/Component';
import { anchor } from '@/styles.modules';

export default class Anchor extends Component {
  constructor(
    content = 'link',
    href = '#',
    modifier = '',
    classes = `${anchor}${modifier && '_' + modifier}`
  ) {
    super({ element: 'a', content, classes, href });
  }
}
