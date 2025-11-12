import BaseComponent from '@/core/BaseComponent';
import styles from './SaveGame.module';

export default class SaveGame extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.save],
      content: 'Save game',
      parent,
    });
  }
}
