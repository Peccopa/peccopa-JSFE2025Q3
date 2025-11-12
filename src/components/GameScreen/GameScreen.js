import BaseComponent from '@/core/BaseComponent';
import styles from './GameScreen.module';

export default class GameScreen extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.screen, 'hidden'],
      parent,
    });

    // this.setChildren([new StartScreen({ parent: this })]);
  }
}
