import UI_TEXT from '@/constants/uiText';
import { VALIDATION_CONSTANTS } from '@/constants/constants';
import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/baseComponent';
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
      minlength: VALIDATION_CONSTANTS.MIN_FIRST_NAME_LENGTH,
      maxlength: VALIDATION_CONSTANTS.MAX_INPUT_LENGTH,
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
      minlength: VALIDATION_CONSTANTS.MIN_SURNAME_LENGTH,
      maxlength: VALIDATION_CONSTANTS.MAX_INPUT_LENGTH,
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
      const regex = VALIDATION_CONSTANTS.NAME_PATTERN;
      const MIN_LENGTH = this.element.minLength;

      if (value === '') {
        this.element.setCustomValidity(UI_TEXT.ERRORS.REQUIRED);
      } else if (!regex.test(value)) {
        this.element.setCustomValidity(UI_TEXT.ERRORS.INVALID_FORMAT);
      } else if (value.length < MIN_LENGTH) {
        this.element.setCustomValidity(UI_TEXT.ERRORS.MIN_LENGTH(MIN_LENGTH, value.length));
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
