import BaseComponent from '@/core/BaseComponent';
import styles from './Back.module';

export default class Back extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.back],
      content: '<- Back to ...',
      parent,
    });
  }
}
