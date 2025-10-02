import Component from '@/components/Component';
import openModalWindow from '@/utils/openModalWindow';
import { button } from '@/styles.modules';

export default class Button extends Component {
  constructor(
    content = 'book now',
    type = 'button',
    event = { click: () => openModalWindow() },
    modifier = '',
    classes = `${button}${modifier && '_' + modifier}`
  ) {
    super({ element: 'button', type, event, content, classes });
  }
}
