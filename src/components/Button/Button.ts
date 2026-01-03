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
      (state, signal) => this.switchLoginButtonState(state, signal),
      (state, signal) => this.switchContinueButtonState(state, signal),
    ]);

    this.render();
  }

  render() {
    const { page } = appStore.getState();
    if (page === 'Login') this.showLoginButton();
    if (page === 'Start') this.showStartButton();
    if (this.id === 'logout-button') this.showLogoutButton();
    if (this.id === 'continue-button') this.showContinueButton();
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

  showLogoutButton() {
    this.setType('button');
    this.setContent('Logout');
    this.setListeners({
      click: () => {
        dispatch({ action: 'LOG_OUT' });
        dispatch({ action: 'SWITCH_TO_LOGIN_PAGE' });
      },
    });
  }

  showContinueButton() {
    this.setType('button');
    this.setContent('Continue');
    this.setAttributes({ disabled: true });
    this.setClasses(styles.disabled);
    this.setListeners({
      click: () => {
        dispatch({ action: 'CLICK_ON_CONTINUE_BUTTON' });
        this.setAttributes({ disabled: true });
        this.setClasses(styles.disabled);
      },
    });
  }

  switchContinueButtonState(_state: State, signal: Signal) {
    if (signal.action === 'ROW_EQUAL_SOURCE') {
      this.removeClasses(styles.disabled);
      this.setAttributes({ disabled: false });
    }
  }

  switchLoginButtonState(state: State, signal: Signal) {
    if (signal.action === 'FIRST_NAME_INPUT_CHANGE' || signal.action === 'SURNAME_INPUT_CHANGE') {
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
