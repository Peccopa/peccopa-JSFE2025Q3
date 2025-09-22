import Component from '@/components/Component';
import Title from '@/components/title/Title';
import Input from '@/components/input/Input';
import Button from '@/components/button/Button';
import * as styles from './form.modules';

const inputName = new Input('text', 'your name');
inputName.element.name = 'name';
inputName.element.autocomplete = true;

const inputPhone = new Input('tel', '+1');
inputPhone.element.name = 'phone';
inputPhone.element.autocomplete = true;

const button = new Button();

const form = new Component({
  element: 'form',
  classes: [styles.form],
  children: [inputName, inputPhone, button],
});

const title = new Title(
  'h3',
  'Like my portfolio? Sign up for a shoot!',
  'dark'
);

export default class Form extends Component {
  constructor(
    props = {
      element: 'div',
      classes: [styles.container],
      children: [title, form],
    }
  ) {
    super(props);
  }
}
