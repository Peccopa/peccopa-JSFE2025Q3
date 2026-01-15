import UI_TEXT from '@/constants/uiText';
import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/baseComponent';
import styles from './form.module.scss';
import Button from '../button/button';
import appStore from '../../services/appStore';
import Field from '../field/field';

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
    if (page === UI_TEXT.PAGES.LOGIN) this.showLoginForm();
  }

  showLoginForm() {
    this.setChildren([
      new Field({ parent: this, id: 'name-field' }),
      new Field({ parent: this, id: 'surname-field' }),
      new Button({ parent: this }),
    ]);
  }
}
