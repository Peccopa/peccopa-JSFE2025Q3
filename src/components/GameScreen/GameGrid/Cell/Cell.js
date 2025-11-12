import BaseComponent from '@/core/BaseComponent';
import styles from './Cell.module';

export default class Cell extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.cell],
      content: '0',
      parent,
    });
  }
}
