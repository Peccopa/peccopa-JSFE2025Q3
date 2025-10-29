import Component from '@/components/Component';
import { black_key } from '@/styles.modules';

export default class BlackKey extends Component {
  constructor(
    content = 'x',
    props = {
      element: 'li',
      classes: black_key,
      children: [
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
