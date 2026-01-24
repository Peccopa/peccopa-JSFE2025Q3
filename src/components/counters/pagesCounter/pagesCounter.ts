import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './pagesCounter.module.scss';
import appStore from '@/services/appStore';
import type { Signal, State } from '@/types/store';
import dispatch from '@/services/dispatcher';

export default class PagesCounter extends BaseComponent {
  constructor(props: BaseComponentProps) {
    super({
      tag: 'h3',
      classes: styles.pagesCounter,
      ...props,
    });

    this.subscriptions = appStore.subscribe([(state, signal) => this.updateCounter(state, signal)]);

    this.render();
  }

  private render() {}

  updateCounter(_state: State, signal: Signal): void {
    if (
      signal.action === 'CLICK_GARAGE_NEXT_BUTTON' ||
      signal.action === 'CLICK_WINNERS_NEXT_BUTTON'
    ) {
    }
  }
}
