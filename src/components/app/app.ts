import type { BaseComponentProps } from '@/types/components';
import type { Signal, State } from '@/types/store';
import BaseComponent from '@/core/baseComponent';
import '@/styles/global.scss';
import appStore from '@/services/appStore';
import Login from '@/components/login/login';
import Start from '@/components/start/start';
import Game from '../game/game';
import styles from './app.module.scss';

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
      Login: this.showLoginPage.bind(this),
      Start: this.showStartPage.bind(this),
      Game: this.showGamePage.bind(this),
    };

    const currentPageName = appStore.getState().page;
    pages[currentPageName]();
  }

  switchPage(_state: State, signal: Signal) {
    if (
      signal.action === 'SWITCH_TO_START_PAGE' ||
      signal.action === 'SWITCH_TO_GAME_PAGE' ||
      signal.action === 'SWITCH_TO_LOGIN_PAGE'
    )
      this.render();
  }

  showLoginPage() {
    this.setChildren([new Login({ parent: this })]);
  }

  showStartPage() {
    this.setChildren([new Start({ parent: this })]);
  }

  showGamePage() {
    this.setChildren([new Game({ parent: this })]);
  }
}
