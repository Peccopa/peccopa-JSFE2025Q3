import BaseComponent from '@/core/BaseComponent';
import styles from './SettingsScreen.module';

export default class SettingsScreen extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.screen, 'hidden'],
      parent,
    });

    // this.setChildren([new StartScreen({ parent: this })]);
  }
}
