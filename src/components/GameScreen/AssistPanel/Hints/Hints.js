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

    this.setChildren([
      (this.count = new BaseComponent({
        element: 'div',
        content: appStore.getState().hints,
        classes: styles.count,
        parent: this,
      })),
    ]);

    this.unsubscribes = appStore.subscribe([this.handleUpdateHintsCount]);
  }

  handleUpdateHintsCount = (_, { action, from }) => {
    if (
      action === 'UpdateGrid' ||
      action === 'UpdateEraseCount' ||
      action === 'OneUpdateGrid' ||
      from === 'Add'
    ) {
      const grid = appStore.getState().grid;
      const pairs = countPairs(grid);
      // console.log(pairs); // оставить для проверяющих
      if (!pairs) return;
      const hints = pairs.length > 5 ? '5+' : pairs.length;
      this.count.setContent(hints);
    }
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }
}
