import BaseComponent from '@/core/BaseComponent';
import styles from './Score.module';
import appStore from '../../../../core/appStore';

export default class Score extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.score],
      content: `${appStore.getState().score}/100`,
      parent,
    });

    this.unsubscribes = appStore.subscribe([this.handleCheckScore]);
  }

  handleCheckScore = (state, { from }) => {
    if (from !== 'Grid') return;
    this.setContent(`${appStore.getState().score}/100`);
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
  }
}
