import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/baseComponent';
import styles from './label.module.scss';

export default class Label extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'label',
      classes: styles.label,
      ...props,
    });

    this.render();
  }

  render() {
    const field = this.parent?.element?.id;
    if (field === 'name-field') this.showNameLabel();
    if (field === 'surname-field') this.showSurnameLabel();
  }

  showNameLabel() {
    this.setFor('first-name');
    this.setContent('First Name');
  }

  showSurnameLabel() {
    this.setFor('surname');
    this.setContent('Surname');
  }
}
