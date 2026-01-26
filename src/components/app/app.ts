import type { BaseComponentProps } from '@/types/components';
import type { Signal, State } from '@/types/store';
import BaseComponent from '@/core/baseComponent';
import appStore from '@/services/appStore';
import styles from './app.module.scss';
import '@/styles/global.scss';
import Garage from '../garage/garage';
import Winners from '../winners/winners';
import { APP_CONSTANTS } from '@/constants/constants';
import UI_TEXT from '@/constants/uiText';

export default class App extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.app,
      ...props,
    });

    this.subscriptions = appStore.subscribe([(state, signal) => this.switchView(state, signal)]);

    this.render();
  }

  private render() {
    if (this.children.length > 0) this.removeChildren();

    const { view } = appStore.getState();
    view === UI_TEXT.VIEWS.GARAGE ? this.showGarage() : this.showWinners();
  }

  private switchView(_state: State, signal: Signal) {
    if (signal.action === 'CLICK_TO_GARAGE_BUTTON' || signal.action === 'CLICK_TO_WINNERS_BUTTON')
      this.render();
  }

  private showGarage() {
    this.setChild(new Garage());
  }

  private showWinners() {
    this.setChild(new Winners());
  }
}
