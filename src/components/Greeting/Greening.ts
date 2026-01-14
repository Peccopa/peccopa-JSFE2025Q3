import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/baseComponent';
import styles from './greeting.module.scss';
import appStore from '../../services/appStore';

export default class Greening extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h2',
      classes: styles.greening,
      ...props,
    });

    this.render();
  }

  render() {
    const { userName, userSurname } = appStore.getState();
    this.setContent(`Hello, ${userName} ${userSurname}!`);
  }
}
