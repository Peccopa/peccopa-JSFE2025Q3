import BaseComponent from '@/core/BaseComponent';
import styles from './Add.module';

export default class Add extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.add],
      content: 'Add',
      parent,
    });

    this.count = this.setChildren([
      new BaseComponent({
        element: 'div',
        content: '10',
        classes: styles.count,
        parent: this,
      }),
    ]);
  }
}
