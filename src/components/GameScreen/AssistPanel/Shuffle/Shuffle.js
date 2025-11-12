import BaseComponent from '@/core/BaseComponent';
import styles from './Shuffle.module';

export default class Shuffle extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.shuffle],
      content: 'Suffle',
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
