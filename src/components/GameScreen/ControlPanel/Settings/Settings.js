import BaseComponent from '@/core/BaseComponent';
import styles from './Settings.module';

export default class Settings extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.settings],
      content: 'Settings',
      parent,
    });
  }
}
