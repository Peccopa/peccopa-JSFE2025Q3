import type { BaseComponentProps } from '@/types/components/base';
import BaseComponent from '@/core/components/baseComponent';
import styles from './pagesCounter.module.scss';
import appStore from '@/services/appStore';
import type { Signal, State } from '@/types/store';
import UI_TEXT from '@/constants/uiText';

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
    const { view } = appStore.getState();
    if (view === UI_TEXT.VIEWS.GARAGE) this.setContent(appStore.getState().currentGaragePage);
    if (view === UI_TEXT.VIEWS.WINNERS) this.setContent(appStore.getState().currentWinnersPage);
  }

  updateCounter(_state: State, signal: Signal): void {
    if (
      signal.action === 'CLICK_GARAGE_NEXT_BUTTON' ||
      signal.action === 'CLICK_GARAGE_PREVIOUS_BUTTON' ||
      signal.action === 'CLICK_WINNERS_NEXT_BUTTON'
    ) {
      const { view, currentGaragePage } = appStore.getState();
      if (view === UI_TEXT.VIEWS.GARAGE) {
        this.setContent(currentGaragePage);
      }
    }
  }
}
