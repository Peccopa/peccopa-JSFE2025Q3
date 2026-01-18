import type { BaseComponentProps } from '@/types/components';
import type { Signal, State } from '@/types/store';
import BaseComponent from '@/core/baseComponent';
import appStore from '@/services/appStore';
import styles from './app.module.scss';
import '@/styles/global.scss';

export default class App extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.app,
      ...props,
    });

    this.subscriptions = appStore.subscribe([(state, signal) => this.switchPage(state, signal)]);

    this.render();
  }

  render() {
    if (this.children.length > 0) this.removeChildren();

    const pages: Record<string, () => void> = {
      Garage: this.showGarage.bind(this),
      Results: this.showResults.bind(this),
    };

    const currentPageName = appStore.getState().page;
    pages[currentPageName]();
  }

  switchPage(_state: State, signal: Signal) {
    if (signal.action === 'CLICK_GARAGE_BUTTON' || signal.action === 'CLICK_RESULTS_BUTTON')
      this.render();
  }

  showGarage() {
    return this;
  }

  showResults() {
    return this;
  }
}
