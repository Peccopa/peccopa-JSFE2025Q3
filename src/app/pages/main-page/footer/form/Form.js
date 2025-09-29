import Component from '@/components/Component';
import Title from '@/components/title/Title';
import Input from '@/components/input/Input';
import Button from '@/components/button/Button';
import { form, form_container } from '@/styles.modules';

const inputName = new Input('text', 'your name');
inputName.element.name = 'name';
inputName.element.autocomplete = 'on';

const inputPhone = new Input('tel', '+1');
inputPhone.element.name = 'phone';
inputPhone.element.autocomplete = 'on';
inputPhone.element.inputmode = 'tel';

const button = new Button();

const blank = new Component({
  element: 'form',
  classes: [form],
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
      classes: [form_container],
      children: [title, blank],
    }
  ) {
    super(props);
  }
}
