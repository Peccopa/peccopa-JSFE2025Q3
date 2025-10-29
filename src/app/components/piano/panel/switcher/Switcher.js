import Component from '@/components/Component';
import { switcher } from '@/styles.modules';

export default class Switcher extends Component {
  constructor(
    props = {
      element: 'input',
      classes: switcher,
      type: 'checkbox',
      id: 'checkbox',
    }
  ) {
    super(props);
  }
}
