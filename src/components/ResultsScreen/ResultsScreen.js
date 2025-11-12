import BaseComponent from '@/core/BaseComponent';
import styles from './ResultsScreen.module';

export default class ResultsScreen extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.screen, 'hidden'],
      parent,
    });

    // this.setChildren([new StartScreen({ parent: this })]);
  }
}
