import BaseComponent from '@/core/BaseComponent';
import styles from './SettingsScreen.module';
import Back from '../Back/Back';

export default class SettingsScreen extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.screen, 'hidden'],
      parent,
    });

    this.render();
  }

  render() {
    this.setChildren([new Back({ parent: this })]);
  }
}
