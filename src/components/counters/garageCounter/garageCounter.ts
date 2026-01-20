import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './garageCounter.module.scss';
import appStore from '@/services/appStore';
import type { State, Signal } from '@/types/store';
import dispatch from '@/services/dispatcher';

export default class GarageCounter extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h3',
      classes: styles.garageCounter,
      ...props,
    });

    this.subscriptions = appStore.subscribe([(state, signal) => this.updateCounter(state, signal)]);

    this.render();
  }

  private render() {
    const count = appStore.getState().counter.garageCarsCount;
    this.setContent(count);

    dispatch({ action: 'FETCH_GARAGE_CARS_COUNT' });
  }

  updateCounter(_state: State, signal: Signal): void {
    if (signal.action !== 'SET_GARAGE_CARS_COUNT') return;

    this.setContent(signal.payload);
  }
}
