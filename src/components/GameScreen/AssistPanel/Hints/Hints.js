import BaseComponent from '@/core/BaseComponent';
import { countPairs } from '@/utils/countPairs';
import appStore from '@/core/appStore';
import styles from './Hints.module';

export default class Hints extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.hints],
      content: 'Hints',
      parent,
    });

    this.childrenComponents = [];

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

  handleUpdateHintsCount = (_, { action, from }) => {
    if (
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
