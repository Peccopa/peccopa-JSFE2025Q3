import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './pagesCounter.module.scss';
import appStore from '@/services/appStore';
import type { Signal, State } from '@/types/store';

export default class PagesCounter extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h3',
      classes: styles.pagesCounter,
      ...props,
    });

    this.subscriptions = appStore.subscribe([(state, signal) => this.updateCounter(state, signal)]);

    this.render();
  }

  private render() {
    const count = appStore.getState().currentGaragePage;
    this.setContent(count);
  }

  updateCounter(_state: State, signal: Signal): void {
    if (
      signal.action === 'CLICK_GARAGE_NEXT_BUTTON' ||
      signal.action === 'CLICK_GARAGE_PREVIOUS_BUTTON' ||
      signal.action === 'CLICK_WINNERS_NEXT_BUTTON'
    ) {
      const { view, currentGaragePage } = appStore.getState();
      if (view === 'GARAGE') {
        this.setContent(currentGaragePage);
      }
    }
  }
}
