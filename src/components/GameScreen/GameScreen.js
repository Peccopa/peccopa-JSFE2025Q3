import BaseComponent from '@/core/BaseComponent';
import styles from './GameScreen.module';
import AssistPanel from './AssistPanel/AssistPanel';
import ControlPanel from './ControlPanel/ControlPanel';
import InfoPanel from './InfoPanel/InfoPanel';
import GameGrid from './GameGrid/GameGrid';
import Back from '../Back/Back';

export default class GameScreen extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.screen, 'hidden'],
      parent,
    });

    this.render();
  }

  render() {
    this.children.forEach((child) => child.remove());
    this.children.length = 0;

    this.setChildren([
      new InfoPanel({ parent: this }),
      new ControlPanel({ parent: this }),
      new AssistPanel({ parent: this }),
      new GameGrid({ parent: this }),
      new Back({ parent: this }),
    ]);
  }

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }
}
