import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './app.module.scss';
import '../../styles/global.scss';
import appStore from '../../services/appStore';
import Login from '../Login/Login';

export default class App extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.app,
      ...props,
    });

    this.render();
  }

  render() {
    const pages: Record<string, () => void> = {
      Login: this.showLoginPage.bind(this),
      Rules: this.showRulesPage.bind(this),
      Game: this.showGamePage.bind(this),
    };

    pages[appStore.getState().page]?.();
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
