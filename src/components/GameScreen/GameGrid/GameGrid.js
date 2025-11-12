import BaseComponent from '@/core/BaseComponent';
import styles from './GameGrid.module';
import appStore from '../../../core/appStore';
import { constants } from '../../../constants/gameConstants';
import Cell from './Cell/Cell';

export default class GameGrid extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.grid],
      parent,
    });

    this.render();
  }

  render() {
    const mode = appStore.getState().gameMode;
    if (mode === 'CLASSIC') {
      const grid = constants.classicGrid.map((num) => {
        const cell = new Cell({ parent: this });
        cell.setContent(num);
        return cell;
      });
      this.setChildren(grid);
    }
  }
}
