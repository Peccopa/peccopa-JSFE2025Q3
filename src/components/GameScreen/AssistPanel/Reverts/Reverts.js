import BaseComponent from '@/core/BaseComponent';
import styles from './Reverts.module';
import appStore from '@/core/appStore';
import { dispatch } from '@/core/dispatcher';

export default class Reverts extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.reverts],
      content: 'Revert',
      parent,
      listeners: {
        click: () => this.clickRevert(),
      },
    });

    this.setChildren([
      (this.count = new BaseComponent({
        element: 'div',
        content: appStore.getState().revertCount,
        classes: styles.count,
        parent: this,
      })),
    ]);

    if (appStore.getState().revertCount === 0) this.setClasses('inactive-dark');

    this.unsubscribes = appStore.subscribe([this.handleCheckRevert]);
  }

  clickRevert() {
    this.setClasses('inactive-dark');
    dispatch({ type: 'revert_USE', from: 'Revert', action: 'UseRevert' });
    this.count.setContent(appStore.getState().revertCount);
  }

  handleCheckRevert = (_, { action }) => {
    if (
      action === 'UpdateGrid' ||
      action === 'OneUpdateGrid' ||
      action === 'UseRevert'
    ) {
      //   if (appStore.getState().revertCount === 0)
      //     this.setClasses('inactive-dark');
      //   this.count.setContent(0);
      // } else if (appStore.getState().revertCount === 1) {
      //   this.removeClasses('inactive-dark');
      //   this.count.setContent(1);
    }
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }
}
