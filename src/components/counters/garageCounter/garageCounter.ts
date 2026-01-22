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
  }

  updateCounter(_state: State, signal: Signal): void {
    if (signal.action !== 'SET_GARAGE_CARS') return;

    this.setContent(appStore.getState().garage.length);
  }
}
