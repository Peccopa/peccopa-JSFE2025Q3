import type { BaseComponentProps } from '@/types/components';
import type { Signal, State } from '@/types/store';
import BaseComponent from '@/core/baseComponent';
import appStore from '@/services/appStore';
import styles from './app.module.scss';
import '@/styles/global.scss';
import Garage from '../garage/garage';
import Winners from '../winners/winners';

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
      Winners: this.showWinners.bind(this),
    };

    const currentPageName = appStore.getState().page;
    pages[currentPageName]();
  }

  switchPage(_state: State, signal: Signal) {
    if (signal.action === 'CLICK_TO_GARAGE_BUTTON' || signal.action === 'CLICK_TO_WINNERS_BUTTON')
      this.render();
  }

  showGarage() {
    this.setChildren([new Garage({ parent: this })]);
  }

  showWinners() {
    this.setChildren([new Winners({ parent: this })]);
  }
}
