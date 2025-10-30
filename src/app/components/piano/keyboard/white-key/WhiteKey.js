import Component from '@/components/Component';
import { white_key, switcher } from '@/styles.modules';

export default class WhiteKey extends Component {
  constructor(
    content = 'x',
    props = {
      element: 'li',
      classes: white_key,
      children: [
        new Component({
          element: 'span',
          content: '⚙',
          classes: switcher,
        }),
        new Component({
          element: 'span',
          content,
        }),
      ],
    }
  ) {
    super(props);
  }
}
