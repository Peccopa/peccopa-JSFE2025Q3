import BaseComponent from '@/core/BaseComponent';
import styles from './Add.module';
import appStore from '../../../../core/appStore';
import { dispatch } from '../../../../core/dispatcher';

export default class Add extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.add],
      content: 'Add',
      parent,
      id: 'add',
      listeners: {
        click: () => this.renewGrid(),
      },
    });

    this.count = this.setChildren([
      new BaseComponent({
        element: 'div',
        content:
          appStore.getState().addNumsLimit - appStore.getState().addNumsUsed,
        classes: styles.count,
        parent: this,
      }),
    ]);

    const count =
      appStore.getState().addNumsLimit - appStore.getState().addNumsUsed;
    if (count == 0) this.setClasses('inactive-dark');

    this.unsubscribes = appStore.subscribe([this.handleUpdateAddNumsLimit]);
  }

  renewGrid() {
    const grid = this.addNumbers();
    const addNumsUsed =
      appStore.getState().addNumsLimit - appStore.getState().addNumsUsed > 0
        ? appStore.getState().addNumsUsed + 1
        : appStore.getState().addNumsUsed + 0;
    dispatch({ type: 'grid_UPDATE', from: 'Add', grid, addNumsUsed });
    const count =
      appStore.getState().addNumsLimit - appStore.getState().addNumsUsed;
    if (count == 0) this.setClasses('inactive-dark');
  }

  addNumbers() {
    const { gameMode, grid } = appStore.getState();

    const MAX_ROWS = 50;
    const ROW_SIZE = 9;
    const MAX_CELLS = MAX_ROWS * ROW_SIZE; // === 450 ===

    // Берём только активные/оставшиеся числа (value > 0)
    const remainingValues = grid.filter((c) => c.value).map((c) => c.value);

    let addValues;

    switch (gameMode) {
      case 'CLASSIC':
        addValues = remainingValues.slice();
        break;

      case 'RANDOM':
        addValues = this.shuffle(remainingValues);
        break;

      case 'CHAOTIC':
        addValues = remainingValues.map(() => this.randomDigit());
        break;

      default:
        return grid;
    }

    // Создаём новые объекты ячеек
    const additions = addValues.map((value) => ({
      id: 0, // временно, переназначим ниже
      value,
      selected: false,
      active: true,
    }));

    // Склеиваем старые и новые
    const combined = grid.concat(additions);

    // Ограничиваем максимумом 450 ячеек
    const limited = combined.slice(0, MAX_CELLS);

    // Переназначаем id
    const newGrid = limited.map((cell, i) => ({
      ...cell,
      id: i,
    }));

    return newGrid;
  }

  shuffle(arr) {
    return arr.slice().sort(() => Math.random() - 0.5);
  }

  randomDigit() {
    return Math.floor(Math.random() * 9) + 1;
  }

  handleUpdateAddNumsLimit = (_, { from }) => {
    if (from !== 'Add') return;
    this.children[0].setContent(
      appStore.getState().addNumsLimit - appStore.getState().addNumsUsed
    );
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
  }
}
