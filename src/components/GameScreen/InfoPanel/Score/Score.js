import BaseComponent from '@/core/BaseComponent';
import styles from './Score.module';

export default class Score extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.score],
      content: '100/100',
      parent,
    });
  }
}
