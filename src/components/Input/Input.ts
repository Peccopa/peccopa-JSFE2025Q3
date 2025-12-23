import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './input.module.scss';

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
      autocomplete: 'given-name',
    });
  }

  showSurnameInput() {
    this.setType('text');
    this.setId('surname');
    this.setName('surname');
    this.setAttributes({
      required: '',
      autocomplete: 'family-name',
    });
  }
}
