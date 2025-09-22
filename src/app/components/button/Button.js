import Component from '@/components/Component';
import { button } from '@/styles.modules';

export default class Button extends Component {
  constructor(
    content = 'book now',
    modifier = '',
    classes = `${button}${modifier && '_' + modifier}`
  ) {
    super({ element: 'button', content, classes });
  }
}
