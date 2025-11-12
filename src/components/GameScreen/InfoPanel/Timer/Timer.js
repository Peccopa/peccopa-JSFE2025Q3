import BaseComponent from '@/core/BaseComponent';
import styles from './Timer.module';

export default class Timer extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.timer],
      content: '00:00',
      parent,
    });
  }
}
