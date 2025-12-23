import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './field.module.scss';
import appStore from '../../services/appStore';
import Label from '../Label/Label';
import Input from '../Input/Input';

export default class FormField extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.field,
      ...props,
    });

    this.render();
  }

  render() {
    const { page } = appStore.getState();
    if (page === 'Login') this.showLoginFormField();
  }

  showLoginFormField() {
    this.setChildren([new Label({ parent: this }), new Input({ parent: this })]);
  }
}
