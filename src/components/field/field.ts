import UI_TEXT from '@/constants/uiText';
import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/baseComponent';
import styles from './field.module.scss';
import appStore from '../../services/appStore';
import Label from '../label/label';
import Input from '../input/input';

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
    if (page === UI_TEXT.PAGES.LOGIN) this.showLoginFormField();
  }

  showLoginFormField() {
    this.setChildren([new Label({ parent: this }), new Input({ parent: this })]);
  }
}
