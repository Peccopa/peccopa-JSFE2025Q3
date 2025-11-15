import BaseComponent from '@/core/BaseComponent';
import styles from './Eraser.module';
import appStore from '../../../../core/appStore';
import { dispatch } from '../../../../core/dispatcher';

export default class Eraser extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.eraser],
      content: 'Eraser',
      parent,
      listeners: {
        click: () => this.tryActivateEraser(),
      },
    });

    this.setChildren([
      (this.count = new BaseComponent({
        element: 'div',
        content:
          appStore.getState().eraserLimit - appStore.getState().eraserUsed,
        classes: styles.count,
        parent: this,
      })),
    ]);

    const count =
      appStore.getState().eraserLimit - appStore.getState().eraserUsed;
    if (count == 0) this.setClasses('inactive-dark');

    this.unsubscribes = appStore.subscribe([this.handleUpdateEraseCount]);
  }

  tryActivateEraser() {
    const state = appStore.getState();

    // проверка лимита
    if (state.eraserUsed >= state.eraserLimit) {
      console.warn('Ластик больше не доступен');
      return;
    }

    // включаем визуально
    this.activateEraser();
    // dispatch({
    //   type: 'ERASER_USE',
    //   from: 'Eraser',
    // });
  }

  activateEraser() {
    if (!this.root) return;
    this.root.toggleClasses('eraser-mode-none');
    this.toggleClasses('selected-hint');
    this.toggleClasses('eraser-mode-all');

    const grid = this.root.findChild('GameGrid');
    if (!grid) return;
    grid.children.forEach((e) => e.toggleClasses('eraser-mode-all'));

    dispatch({ type: 'eraser_TOGGLE', from: 'Eraser' });
  }

  // deactivateEraser() {
  //   if (!this.root) return;
  //   const grid = this.root.findChild('GameGrid');
  //   if (!grid) return;
  //   grid.children.forEach((e) => e.removeClasses('eraser-mode-all'));

  //   this.root.removeClasses('eraser-mode-none');
  //   this.removeClasses('selected-hint');
  //   this.removeClasses('eraser-mode-all');
  // }

  handleUpdateEraseCount = (state, { from, action }) => {
    if (action !== 'UpdateEraseCount') return;
    console.log(from);

    if (!this.root) return;

    if (state.eraser === 'ON') this.activateEraser();
    else this.deactivateEraser();

    // уведомляем редюсер, что использовали ластик
    // dispatch({
    //   type: 'ERASER_USE',
    //   from: 'Eraser',
    // });

    // счётчик берём из store
    const countComponent = this.count;
    if (countComponent) {
      const count =
        appStore.getState().eraserLimit - appStore.getState().eraserUsed;
      if (count == 0) this.setClasses('inactive-dark');

      countComponent.setContent(count);
    }
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }
}
