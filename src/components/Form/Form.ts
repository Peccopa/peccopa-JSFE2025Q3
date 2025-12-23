import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './form.module.scss';
import Button from '../Button/Button';
import appStore from '../../services/appStore';
import Field from '../Field/Field';

export default class Form extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'form',
      classes: styles.form,
      ...props,
    });

    this.render();
  }

  render() {
    const { page } = appStore.getState();
    if (page === 'Login') this.showLoginForm();
  }

  showLoginForm() {
    this.setChildren([
      new Field({ parent: this, id: 'name-field' }),
      new Field({ parent: this, id: 'surname-field' }),
      new Button({ parent: this }),
    ]);
  }
}
