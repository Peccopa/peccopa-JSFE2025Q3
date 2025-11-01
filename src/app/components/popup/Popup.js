import Component from '@/components/Component';
import { popup, popup_input, popup_msg } from '@/styles.modules';
import Title from '../title/Title';

export default class Popup extends Component {
  constructor(
    props = {
      element: 'div',
      classes: [popup],
      children: [
        new Title('h4', 'Rebind Key'),
        new Component({
          element: 'input',
          type: 'text',
          classes: popup_input,
          attributes: { maxlength: '1' },
        }),
        new Component({
          element: 'span',
          classes: popup_msg,
          content: 'You can rebind the key',
        }),
      ],
    }
  ) {
    super(props);
  }
}
