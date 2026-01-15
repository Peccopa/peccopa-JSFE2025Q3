import { GAME_CONSTANTS, VALIDATION_CONSTANTS } from '@/constants/constants';
import UI_TEXT from '@/constants/uiText';
import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/baseComponent';
import styles from './button.module.scss';
import appStore from '../../services/appStore';
import type { Signal, State } from '../../types/store';
import dispatch from '../../services/dispatcher';
import Source from '../game/source/source';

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
      (state, signal) => this.switchCheckButtonState(state, signal),
      (state, signal) => this.switchAutoCompleteButtonState(state, signal),
    ]);

    this.render();
  }

  render() {
    const { page } = appStore.getState();
    if (page === UI_TEXT.PAGES.LOGIN) this.showLoginButton();
    if (page === UI_TEXT.PAGES.START) this.showStartButton();
    if (this.id === 'logout-button') this.showLogoutButton();
    if (this.id === 'continue-button') this.showContinueButton();
    if (this.id === 'check-button') this.showCheckButton();
    if (this.id === 'auto-complete') this.showAutoCompleteButton();
  }

  showStartButton() {
    this.setType('button');
    this.setContent(UI_TEXT.BUTTONS.START);
    this.setListeners({ click: () => dispatch({ action: 'SWITCH_TO_GAME_PAGE' }) });
  }

  showLoginButton() {
    this.setType('button');
    this.setContent(UI_TEXT.BUTTONS.LOGIN);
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
    this.setContent(UI_TEXT.BUTTONS.LOGOUT);
    this.setListeners({
      click: () => {
        dispatch({ action: 'LOG_OUT' });
        dispatch({ action: 'SWITCH_TO_LOGIN_PAGE' });
      },
    });
  }

  showContinueButton() {
    this.setType('button');
    this.setContent(UI_TEXT.BUTTONS.CONTINUE);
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

  showCheckButton() {
    this.setType('button');
    this.setContent(UI_TEXT.BUTTONS.CHECK);
    this.setAttributes({ disabled: true });
    this.setClasses(styles.disabled);
    this.setListeners({
      click: () => {
        dispatch({ action: 'CLICK_ON_CHECK_BUTTON' });
      },
    });
  }

  showAutoCompleteButton() {
    this.setType('button');
    this.setContent(UI_TEXT.BUTTONS.AUTO_COMPLETE);
    this.setListeners({
      click: () => {
        dispatch({ action: 'CLICK_ON_AUTO_COMPLETE' });
        this.setClasses(styles.disabled);
        this.setAttributes({ disabled: true });
      },
    });
  }

  switchCheckButtonState(_state: State, signal: Signal) {
    if (
      signal.action === 'CLICK_ON_SOURCE_WORD' ||
      signal.action === 'CLICK_ON_PUZZLE_WORD' ||
      signal.action === 'CLICK_ON_CONTINUE_BUTTON'
    ) {
      if (this.id !== 'check-button') return;

      setTimeout(() => {
        const source = this.root.findChild(Source);
        const count = source?.children?.length ?? 0;

        if (count === 0) {
          this.removeClasses(styles.disabled);
          this.setAttributes({ disabled: false });
        } else {
          this.setClasses(styles.disabled);
          this.setAttributes({ disabled: true });
        }
      }, GAME_CONSTANTS.ASYNC_DELAY);
    }
  }

  switchContinueButtonState(_state: State, signal: Signal) {
    if (signal.action === 'ROW_EQUAL_SOURCE') {
      this.removeClasses(styles.disabled);
      this.setAttributes({ disabled: false });
    }
  }

  switchAutoCompleteButtonState(_state: State, signal: Signal) {
    if (signal.action === 'NEXT_ROW' || signal.action === 'NEXT_ROUND') {
      this.removeClasses(styles.disabled);
      this.setAttributes({ disabled: false });
    }
    if (this.id === 'auto-complete' && signal.action === 'ROW_EQUAL_SOURCE') {
      this.setClasses(styles.disabled);
      this.setAttributes({ disabled: true });
    }
  }

  switchLoginButtonState(state: State, signal: Signal) {
    if (signal.action === 'FIRST_NAME_INPUT_CHANGE' || signal.action === 'SURNAME_INPUT_CHANGE') {
      const { userName, userSurname } = state;
      const regex = VALIDATION_CONSTANTS.NAME_PATTERN;
      const MIN_LENGTH_FIRST_NAME = VALIDATION_CONSTANTS.MIN_FIRST_NAME_LENGTH;
      const MIN_LENGTH_SURNAME = VALIDATION_CONSTANTS.MIN_SURNAME_LENGTH;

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
