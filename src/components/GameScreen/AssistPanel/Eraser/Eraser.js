import BaseComponent from '@/core/BaseComponent';
import styles from './Eraser.module';
import appStore from '../../../../core/appStore';
import { dispatch } from '../../../../core/dispatcher';
import soundPanelClick from '@/assets/sounds/panel-click.mp3';

export default class Eraser extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.eraser],
      content: 'Eraser',
      parent,
    });

    this.childrenComponents = [];

    // Дочерний компонент для счетчика
    const countComponent = new BaseComponent({
      element: 'div',
      content: appStore.getState().eraserLimit - appStore.getState().eraserUsed,
      classes: styles.count,
      parent: this,
    });
    this.childrenComponents.push(countComponent);
    this.setChildren(this.childrenComponents);

    const count =
      appStore.getState().eraserLimit - appStore.getState().eraserUsed;
    if (count === 0) this.setClasses('inactive-dark');

    // Подписка на store
    this.unsubscribes = appStore.subscribe([this.handleUpdateEraseCount]);

    // Навешиваем клик один раз
    this.setListeners({ click: () => this.tryActivateEraser() });
  }

  tryActivateEraser() {
    if (appStore.getState().sound === 'ON') {
      const click = new Audio(soundPanelClick);
      click.play();
    }

    const state = appStore.getState();

    if (state.eraserUsed >= state.eraserLimit) {
      console.warn('Ластик больше не доступен');
      return;
    }

    this.activateEraser();
  }

  activateEraser() {
    if (!this.root) return;

    this.root.toggleClasses('eraser-mode-none');
    this.toggleClasses('selected-hint');
    this.toggleClasses('eraser-mode-all');

    const grid = this.root.findChild('GameGrid');
    if (grid) {
      grid.children.forEach((e) => e.toggleClasses('eraser-mode-all'));
    }

    dispatch({ type: 'eraser_TOGGLE', from: 'Eraser' });
  }

  handleUpdateEraseCount = (state, { action }) => {
    if (action !== 'UpdateEraseCount') return;

    if (!this.root) return;

    // Обновляем счетчик
    const countComponent = this.childrenComponents[0];
    if (countComponent) {
      const count =
        appStore.getState().eraserLimit - appStore.getState().eraserUsed;
      if (count === 0) this.setClasses('inactive-dark');
      else this.removeClasses('inactive-dark');

      countComponent.setContent(count);
    }

    // Можно включить/выключить визуально
    if (state.eraser === 'ON') this.activateEraser();
    else this.deactivateEraser?.();
  };

  onUnmount() {
    // Удаляем дочерние компоненты
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    // Отписка от store
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;

    // Удаляем слушатели клика
    this.removeListeners();
  }
}
