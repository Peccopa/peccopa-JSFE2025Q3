import BaseComponent from '@/core/BaseComponent';
import styles from './Reset.module';

export default class Reset extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.reset],
      content: 'Reset',
      parent,
    });
  }
}
