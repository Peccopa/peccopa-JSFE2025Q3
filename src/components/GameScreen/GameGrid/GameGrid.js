import BaseComponent from '@/core/BaseComponent';
import styles from './GameGrid.module';
import appStore from '../../../core/appStore';
import { constants } from '../../../constants/gameConstants';
import Cell from './Cell/Cell';
import getRandomInt from '@/utils/getRandomInt';
import shuffleArray from '../../../utils/shuffleArray';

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
    let grid;
    const mode = appStore.getState().gameMode;
    if (mode === 'CLASSIC') {
      grid = constants.classicGrid.map((num) => {
        const cell = new Cell({ parent: this });
        cell.setContent(num);
        return cell;
      });
    }
    if (mode === 'RANDOM') {
      const shuffledArray = shuffleArray(constants.classicGrid);
      grid = shuffledArray.map((num) => {
        const cell = new Cell({ parent: this });
        cell.setContent(num);
        return cell;
      });
    }
    if (mode === 'CHAOTIC') {
      const randomArray = Array.from({ length: 27 }, () => getRandomInt(1, 9));
      grid = randomArray.map((num) => {
        const cell = new Cell({ parent: this });
        cell.setContent(num);
        return cell;
      });
    }

    this.setChildren(grid);
  }
}
