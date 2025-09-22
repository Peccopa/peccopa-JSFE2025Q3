import Component from '@/components/Component';
import { input } from '@/styles.modules';

export default class Input extends Component {
  constructor(type = 'text', placeholder = '', classes = input) {
    super({ element: 'input', placeholder, classes, type });
  }
}
