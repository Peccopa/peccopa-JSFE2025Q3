import BaseComponent from '@/core/BaseComponent';
import styles from './Score.module';
import appStore from '../../../../core/appStore';
import { dispatch } from '../../../../core/dispatcher';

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
    const gameScore = appStore.getState().score;
    if (from !== 'Grid') return;
    this.setContent(`${gameScore}/100`);
    if (gameScore >= 100) {
      dispatch({ type: 'gameStatus_WIN', from: 'Score', action: 'GameWin' });
      // dispatch({ type: `timer_RESET`, from: 'Modal' });
      console.log(appStore.getState().gameStatus);
    }
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
  }
}
