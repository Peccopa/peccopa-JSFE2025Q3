import BaseComponent from '@/core/BaseComponent';
import styles from './ControlPanel.module';
import Settings from './Settings/Settings';
import Continue from './Continue/Continue';
import Reset from './Reset/Reset';
import SaveGame from './SaveGame/SaveGame';

export default class ControlPanel extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.panel],
      parent,
    });

    this.render();
  }

  render() {
    this.setChildren([
      new Settings({ parent: this }),
      new Continue({ parent: this }),
      new Reset({ parent: this }),
      new SaveGame({ parent: this }),
    ]);
  }
}
