import Component from '@/components/Component';
import { panel } from '@/styles.modules';
import Title from '@/components/title/Title';
import Input from './input/Input';
import Switcher from './switcher/Switcher';

export default class Panel extends Component {
  constructor(
    props = {
      element: 'div',
      classes: panel,
      children: [new Title('h2', 'CASIO'), new Input(), new Switcher()],
    }
  ) {
    super(props);
  }
}
