import BaseComponent from '@/core/BaseComponent';
import styles from './Continue.module';

export default class Continue extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.continue],
      content: 'Continue',
      parent,
    });
  }
}
