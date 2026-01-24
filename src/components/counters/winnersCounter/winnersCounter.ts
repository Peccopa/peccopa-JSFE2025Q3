import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './winnersCounter.module.scss';
import appStore from '@/services/appStore';
import dispatch from '@/services/dispatcher';
import type { Signal, State } from '@/types/store';

export default class WinnersCounter extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h3',
      classes: styles.winnersCounter,
      ...props,
    });

    this.subscriptions = appStore.subscribe([(state, signal) => this.updateCounter(state, signal)]);

    this.render();
  }

  private render() {
    const count = appStore.getState().counter.winnersCarsCount;
    this.setContent(count);

    dispatch({ action: 'FETCH_WINNERS_CARS_COUNT' });
  }

  updateCounter(_state: State, signal: Signal): void {
    if (signal.action !== 'SET_WINNERS_CARS_COUNT') return;

    this.setContent(signal.payload);
  }
}
