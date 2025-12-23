import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './button.module.scss';
import appStore from '../../services/appStore';

export default class Button extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'button',
      classes: styles.button,
      ...props,
    });

    this.render();
  }

  render() {
    const { page } = appStore.getState();
    if (page === 'Login') this.showLoginButton();
  }

  showLoginButton() {
    this.setType('submit');
    this.setContent('Login');
    this.setAttributes({ disabled: '' });
    this.setClasses(styles.disabled);
  }
}
