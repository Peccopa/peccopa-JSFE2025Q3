import Component from '@/components/Component';
import { input } from '@/styles.modules';

export default class Input extends Component {
  constructor(
    type = 'text',
    placeholder = '',
    modifier = '',
    classes = `${input}_${type}${modifier && '_' + modifier}`
  ) {
    super({ element: 'input', placeholder, classes, type });
  }
}
