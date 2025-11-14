import BaseComponent from '@/core/BaseComponent';
import styles from './GameGrid.module';
import { dispatch } from '../../../core/dispatcher';
import Cell from './Cell/Cell';
import createGrid from '../../../utils/createGrid';
import appStore from '../../../core/appStore';
import gameLogic from '../../../utils/gameLogic';

export default class GameGrid extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.grid],
      parent,
      listeners: {
        click: (event) => {
          const newState = this.checkUserClick(event);
          dispatch({ type: 'update_GAMESTATE', from: 'Grid', newState });
          // console.log(appStore.getState());
        },
      },
    });

    this.unsubscribes = appStore.subscribe([this.handleCellClick]);
    this.getGrid();
  }

  getGrid() {
    const grid = appStore.getState().grid.length
      ? appStore.getState().grid
      : createGrid();
    this.renderGrid(grid);
    dispatch({ type: 'grid_UPDATE', from: 'Grid', grid });
  }

  renderGrid(grid) {
    this.setChildren(
      grid.map(({ value, id }) => {
        const cell = new Cell({ parent: this });
        cell.setContent(value);
        cell.setId(id);
        cell.element.dataset.id = id;
        return cell;
      })
    );
  }

  checkUserClick(event) {
    const cellElement = event.target.closest('[data-id]');
    if (!cellElement) return;
    return gameLogic(event, appStore.getState());
  }

  handleCellClick = (state, { from }) => {
    if (from !== 'Grid') return;
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
  }
}
