import BaseComponent from '@/core/BaseComponent';
import styles from './AssistPanel.module';
import AddNumbers from './Add/Add';
import Eraser from './Eraser/Eraser';
import Hints from './Hints/Hints';
import Reverts from './Reverts/Reverts';
import Shuffle from './Shuffle/Shuffle';

export default class AssistPanel extends BaseComponent {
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
      new AddNumbers({ parent: this }),
      new Eraser({ parent: this }),
      new Hints({ parent: this }),
      new Reverts({ parent: this }),
      new Shuffle({ parent: this }),
    ]);
  }
}
