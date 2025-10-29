import Component from '@/components/Component';
import { input } from '@/styles.modules';

export default class Input extends Component {
  constructor(
    props = {
      element: 'input',
      classes: input,
      type: 'text',
      id: 'input',
      placeholder: 'Type here...',
    }
  ) {
    super(props);
  }
}
