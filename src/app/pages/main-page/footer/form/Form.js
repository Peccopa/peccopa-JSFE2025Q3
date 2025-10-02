import Component from '@/components/Component';
import Title from '@/components/title/Title';
import Input from '@/components/input/Input';
import Button from '@/components/button/Button';
import { form, form_container } from '@/styles.modules';

export default class Form extends Component {
  constructor(
    props = {
      element: 'div',
      classes: [form_container],
    }
  ) {
    super(props);
    this.appendChildren([this.createTitle(), this.createFormBlank()]);
  }

  createInputName() {
    const inputName = new Input('text', 'your name');
    inputName.element.name = 'name';
    inputName.element.autocomplete = 'on';
    return inputName;
  }

  createInputPhone() {
    const inputPhone = new Input('tel', '+1');
    inputPhone.element.name = 'phone';
    inputPhone.element.autocomplete = 'on';
    inputPhone.element.inputmode = 'tel';
    return inputPhone;
  }

  creatButton() {
    return new Button();
  }

  createFormBlank() {
    const formBlank = new Component({
      element: 'form',
      classes: [form],
      children: [
        this.createInputName(),
        this.createInputPhone(),
        this.creatButton(),
      ],
    });
    return formBlank;
  }

  createTitle() {
    const title = new Title(
      'h3',
      'Like my portfolio? Sign up for a shoot!',
      'dark'
    );
    return title;
  }
}
