import BaseComponent from '@/core/BaseComponent';
import styles from './GameGrid.module';
import { dispatch } from '../../../core/dispatcher';
import Cell from './Cell/Cell';
import createGrid from '../../../utils/createGrid';
import appStore from '../../../core/appStore';

export default class GameGrid extends BaseComponent {
  constructor(parent) {
    super({ element: 'div', classes: [styles.grid], parent });

    // Берём существующий grid из стора или создаём новый
    const grid = appStore.getState().grid.length
      ? appStore.getState().grid
      : createGrid();

    // Рендерим ячейки
    this.renderGrid(grid);

    // Обновляем стор только если грид был создан заново
    if (!appStore.getState().grid.length) {
      dispatch({ type: 'grid_UPDATE', from: 'Grid', grid });
    }
  }

  renderGrid(grid) {
    this.setChildren(
      grid.map(({ value, id }) => {
        const cell = new Cell({ parent: this });
        cell.setContent(value);
        cell.setId(id);
        return cell;
      })
    );
  }
}
