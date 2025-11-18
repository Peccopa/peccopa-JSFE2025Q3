import BaseComponent from '@/core/BaseComponent';
import { countPairs } from '@/utils/countPairs';
import appStore from '@/core/appStore';
import styles from './Hints.module';
import soundPanelClick from '@/assets/sounds/panel-click.mp3';

export default class Hints extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes:
        appStore.getState().hints === 0
          ? [styles.hints, 'inactive-dark']
          : [styles.hints],
      content: 'Hints',
      parent,
    });

    this.handleClick = this.handleClick.bind(this);
    this.childrenComponents = [];

    this.setListeners({
      click: this.handleClick,
    });

    // Дочерний компонент для счетчика
    const countComponent = new BaseComponent({
      element: 'div',
      content: appStore.getState().hints,
      classes: styles.count,
      parent: this,
    });
    this.childrenComponents.push(countComponent);
    this.setChildren(this.childrenComponents);

    // Подписка на store
    this.unsubscribes = appStore.subscribe([this.handleUpdateHintsCount]);
  }

  handleClick() {
    this.root.setClasses('blocked');

    const pairs = countPairs(appStore.getState().grid);
    const grid = this.root.findChild('GameGrid').children;

    const interval = 600;

    pairs.forEach((pair, index) => {
      const [a, b] = pair;

      setTimeout(() => {
        if (appStore.getState().sound === 'ON') {
          const click = new Audio(soundPanelClick);
          click.play();
        }
        grid[a].setClasses('selected');
        grid[b].setClasses('selected');
      }, index * interval);

      setTimeout(
        () => {
          grid[a].removeClasses('selected');
          grid[b].removeClasses('selected');
        },
        index * interval + interval * 0.8
      );
    });

    // ----------- СНИМАЕМ БЛОК ПОСЛЕ ПОСЛЕДНЕЙ ПАРЫ ----------------
    const totalTime = (pairs.length - 1) * interval + interval * 0.8;

    setTimeout(() => {
      this.root.removeClasses('blocked');
    }, totalTime);
  }

  handleUpdateHintsCount = (_, { action, from }) => {
    if (
      action === 'GridUpdateWithShuffle' ||
      action === 'UpdateGrid' ||
      action === 'UpdateEraseCount' ||
      action === 'OneUpdateGrid' ||
      from === 'Add' ||
      from === 'Revert'
    ) {
      const grid = appStore.getState().grid;
      const pairs = countPairs(grid);
      if (!pairs) return;

      const hints = pairs.length > 5 ? '5+' : pairs.length;
      const countComponent = this.childrenComponents[0];
      if (hints === 0) {
        this.setClasses('inactive-dark');
      } else {
        this.removeClasses('inactive-dark');
      }
      countComponent?.setContent(hints);
    }
  };

  onUnmount() {
    // Удаляем дочерние компоненты
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    // Отписка от store
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;

    // Удаляем слушатели, если они были
    this.removeListeners();
  }
}
