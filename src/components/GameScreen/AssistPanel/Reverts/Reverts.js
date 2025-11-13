import BaseComponent from '@/core/BaseComponent';
import styles from './Reverts.module';

export default class Reverts extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.reverts],
      content: 'Revert',
      parent,
    });

    this.count = this.setChildren([
      new BaseComponent({
        element: 'div',
        content: '0',
        classes: styles.count,
        parent: this,
      }),
    ]);
  }
}
