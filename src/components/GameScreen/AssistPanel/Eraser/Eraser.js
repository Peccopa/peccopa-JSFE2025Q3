import BaseComponent from '@/core/BaseComponent';
import styles from './Eraser.module';

export default class Eraser extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.eraser],
      content: 'Eraser',
      parent,
    });

    this.count = this.setChildren([
      new BaseComponent({
        element: 'div',
        content: '5',
        classes: styles.count,
        parent: this,
      }),
    ]);
  }
}
