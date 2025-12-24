import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './input.module.scss';
import dispatch from '../../services/dispatcher';

export default class Input extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'input',
      classes: styles.input,
      ...props,
    });

    this.render();
  }

  render() {
    const field = this.parent?.element?.id;
    if (field === 'name-field') this.showNameInput();
    if (field === 'surname-field') this.showSurnameInput();
  }

  showNameInput() {
    this.setType('text');
    this.setId('first-name');
    this.setName('first-name');
    this.setAttributes({
      required: '',
      minlength: 3,
      maxlength: 16,
      autocomplete: 'given-name',
      'aria-required': true,
    });
    this.setListeners({
      input: () => this.loginInputValidation(),
    });
  }

  showSurnameInput() {
    this.setType('text');
    this.setId('surname');
    this.setName('surname');
    this.setAttributes({
      required: '',
      minlength: 4,
      maxlength: 16,
      autocomplete: 'family-name',
      'aria-required': true,
    });
    this.setListeners({
      input: () => this.loginInputValidation(),
    });
  }

  loginInputValidation() {
    if (this.element instanceof HTMLInputElement) {
      const { value } = this.element;

      this.setClasses(styles.error);
      const regex = /^[A-Z][a-zA-Z-]*$/;
      const MIN_LENGTH = this.element.minLength;

      if (value === '') {
        this.element.setCustomValidity('This field is required');
      } else if (!regex.test(value)) {
        this.element.setCustomValidity(
          'Must start with an uppercase letter and contain only Latin letters and hyphens',
        );
      } else if (value.length < MIN_LENGTH) {
        this.element.setCustomValidity(
          `Must be at least ${MIN_LENGTH} characters long. You entered only ${value.length}.`,
        );
      } else {
        this.element.setCustomValidity('');
        this.removeClasses(styles.error);
      }

      const text = this.element.id === 'first-name' ? 'FIRST_' : 'SUR';
      dispatch({ action: `${text}NAME_INPUT_CHANGE`, payload: value });
      this.element.reportValidity();
    }
  }
}
