import BaseComponent from '@/core/BaseComponent';
import styles from './Hints.module';

export default class Hints extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.hints],
      content: 'Hints',
      parent,
    });

    this.count = this.setChildren([
      new BaseComponent({
        element: 'div',
        content: '5+',
        classes: styles.count,
        parent: this,
      }),
    ]);
  }
}
