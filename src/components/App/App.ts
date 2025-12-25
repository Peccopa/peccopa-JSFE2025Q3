import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './app.module.scss';
import '../../styles/global.scss';
import appStore from '../../services/appStore';
import Login from '../Login/Login';
import type { Signal, State } from '../../types/store';
import Start from '../Start/Start';
import Game from '../Game/Game';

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
    const { action } = signal;
    if (
      action === 'SWITCH_TO_START_PAGE' ||
      action === 'SWITCH_TO_GAME_PAGE' ||
      action === 'SWITCH_TO_LOGIN_PAGE'
    )
      this.render();
  }

  showLoginPage() {
    console.log('Login');
    this.setChildren([new Login({ parent: this })]);
  }

  showStartPage() {
    console.log('Start');
    this.setChildren([new Start({ parent: this })]);
  }

  showGamePage() {
    console.log('Game');
    this.setChildren([new Game({ parent: this })]);
  }
}
