import BaseComponent from '@/core/BaseComponent';
import styles from './GameGrid.module';
import { dispatch } from '../../../core/dispatcher';
import Cell from './Cell/Cell';
import createGrid from '../../../utils/createGrid';
import appStore from '../../../core/appStore';
import gameLogic from '../../../utils/gameLogic';
import eraseSound from '@/assets/sounds/deselect.mp3';

export default class GameGrid extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      // classes: ['grid'],
      classes: [styles.grid],
      parent,
      listeners: {
        click: (event) => {
          if (appStore.getState().eraser === 'OFF') {
            const newState = this.checkUserClick(event);
            dispatch({
              type: 'update_GAMESTATE',
              from: 'Grid',
              action: 'UpdateGrid',
              newState,
            });
          } else {
            this.handleEraserClick(event);
          }
        },
      },
    });

    this.unsubscribes = appStore.subscribe([
      this.handleCellClick,
      this.handleAddCellsInGrid,
    ]);

    this.getGrid();
  }

  getGrid() {
    const grid = appStore.getState().grid.length
      ? appStore.getState().grid
      : createGrid();
    this.renderGrid(grid);
    dispatch({
      type: 'grid_UPDATE',
      from: 'Grid',
      action: 'OneUpdateGrid',
      grid,
    });
  }

  renderGrid(grid) {
    this.setChildren(
      grid.map(({ value, id, selected }) => {
        const cell = new Cell({ parent: this });
        if (selected) cell.setClasses(['selected']);
        cell.setContent(value);
        cell.setId(id);
        cell.element.dataset.id = id;
        return cell;
      })
    );
    // dispatch({ type: 'grid_UPDATE', from: 'Grid', grid });
  }

  checkUserClick(event) {
    const cellElement = event.target.closest('[data-id]');
    if (!cellElement) return;
    return gameLogic(event, appStore.getState());
  }

  handleCellClick = (state, { from }) => {
    // const test = {...structuredClone(state)}
    // console.log(test);

    if (from !== 'Grid') return;

    const { grid } = state;
    if (!grid || grid.length === 0) return; // <--- защита от пустого грида
    // this.remove();
    // this.renderGrid(grid);

    this.children.forEach((cell, i) => {
      const data = grid[i];
      if (!data) return; // <--- защита
      cell.setContent(grid[i].value);

      if (!grid[i].active) {
        cell.setClasses('inactive');
      } else {
        cell.removeClasses('inactive');
      }

      if (grid[i].selected) {
        cell.setClasses('selected');
      } else {
        cell.removeClasses('selected');
      }
    });
  };

  handleAddCellsInGrid = (_, { from, grid }) => {
    if (from !== 'Add') return;

    this.root.setClasses('blocked');
    const newIndexes = grid
      .map((e, i) => (!this.children[i] ? i : null))
      .filter((i) => i !== null);

    if (newIndexes.length === 0) {
      this.root.removeClasses('blocked');
      return;
    }

    const addNext = () => {
      const i = newIndexes.shift();
      if (i === undefined) {
        this.root.removeClasses('blocked');
        return;
      }

      const data = grid[i];
      if (!data) {
        this.root.removeClasses('blocked');
        return;
      }
      const cell = new Cell({ parent: this });
      cell.setContent(data.value);
      cell.setId(data.id);
      cell.element.dataset.id = data.id;

      this.setChildren([cell]);

      setTimeout(addNext, 10);
    };

    addNext();
  };

  handleEraserClick = (event) => {
    const cellElement = event.target.closest('[data-id]');
    if (!cellElement) return; // защита

    const cellId = cellElement.dataset.id;
    const grid = appStore.getState().grid;
    const cellInGrid = grid.find((c) => String(c.id) === String(cellId));
    if (!cellInGrid) return; // защита от null

    if (appStore.getState().sound === 'ON') {
      const audio = new Audio(eraseSound);
      audio.play().catch(() => {});
    }

    cellInGrid.value = '';
    cellInGrid.selected = false;
    cellInGrid.active = false;

    dispatch({
      type: 'ERASER_USE',
      from: 'Eraser',
    });

    dispatch({
      type: 'grid_UPDATE',
      from: 'Grid',
      action: 'UpdateEraseCount',
      grid,
    });
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
  }
}
