import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './app.module.scss';
import '../../styles/global.scss';
import appStore from '../../services/appStore';
import Login from '../Login/Login';
import type { Signal, State } from '../../types/store';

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
      Rules: this.showRulesPage.bind(this),
      Game: this.showGamePage.bind(this),
    };

    const currentPageName = appStore.getState().page;
    pages[currentPageName]();
  }

  switchPage(state: State, signal: Signal) {
    const { action } = signal;
    if (action === 'SWITCH_TO_RULES_PAGE') this.render();
    console.log(state);
  }

  showLoginPage() {
    console.log('Login');
    this.setChildren([new Login({ parent: this })]);
    return this;
  }

  showRulesPage() {
    console.log('Rules');
    return this;
  }

  showGamePage() {
    console.log('Game');
    return this;
  }
}
