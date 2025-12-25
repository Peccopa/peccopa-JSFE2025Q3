import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './button.module.scss';
import appStore from '../../services/appStore';
import type { Signal, State } from '../../types/store';
import dispatch from '../../services/dispatcher';

export default class Button extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'button',
      classes: styles.button,
      ...props,
    });

    this.subscriptions = appStore.subscribe([
      (state, signal) => this.switchButtonState(state, signal),
    ]);

    this.render();
  }

  render() {
    const { page } = appStore.getState();
    if (page === 'Login') this.showLoginButton();
    if (page === 'Start') this.showStartButton();
    if (page === 'Game') this.showLogotButton();
  }

  showStartButton() {
    this.setType('button');
    this.setContent('Start');
    this.setListeners({ click: () => dispatch({ action: 'SWITCH_TO_GAME_PAGE' }) });
  }

  showLoginButton() {
    this.setType('button');
    this.setContent('Login');
    this.setAttributes({ disabled: true });
    this.setClasses(styles.disabled);
    this.setListeners({
      click: () => {
        dispatch({ action: 'LOG_IN' });
        dispatch({ action: 'SWITCH_TO_START_PAGE' });
      },
    });
  }

  showLogotButton() {
    this.setType('button');
    this.setContent('Logout');
    this.setListeners({
      click: () => {
        dispatch({ action: 'LOG_OUT' });
        dispatch({ action: 'SWITCH_TO_LOGIN_PAGE' });
      },
    });
  }

  switchButtonState(state: State, signal: Signal) {
    const { action } = signal;

    if (action === 'FIRST_NAME_INPUT_CHANGE' || action === 'SURNAME_INPUT_CHANGE') {
      const { userName, userSurname } = state;
      const regex = /^[A-Z][a-zA-Z-]*$/;
      const MIN_LENGTH_FIRST_NAME = 3;
      const MIN_LENGTH_SURNAME = 4;

      if (
        userName.length >= MIN_LENGTH_FIRST_NAME &&
        userSurname.length >= MIN_LENGTH_SURNAME &&
        regex.test(userName) &&
        regex.test(userSurname)
      ) {
        this.setAttributes({ disabled: false });
        this.removeClasses(styles.disabled);
      } else {
        this.setAttributes({ disabled: true });
        this.setClasses(styles.disabled);
      }
    }
  }
}
