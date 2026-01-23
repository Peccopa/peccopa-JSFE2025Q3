import type { BaseComponentProps } from '@/types/components';
import BaseButton from '../baseButton';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';
import appStore from '@/services/appStore';
import styles from './previousButton.module.scss';
import { APP_CONSTANTS } from '@/constants/constants';
import type { Signal, State } from '@/types/store';

export default class PreviousButton extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.PREVIOUS,
      listeners: {
        click: () => {
          this.playSound();
          dispatch({ action: 'CLICK_PREVIOUS_BUTTON' });
        },
      },
      ...props,
    });

    this.subscriptions = appStore.subscribe([
      (state, signal) => this.checkButtonStatus(state, signal),
    ]);

    this.render();
  }

  private render() {
    this.setClasses(styles.previousButton);
  }

  private checkButtonStatus(_state: State, signal: Signal): void {
    if (signal.action !== 'SET_GARAGE_CARS') return;
    appStore.getState().garage.length > APP_CONSTANTS.CARS_ON_GARAGE_PAGE &&
    APP_CONSTANTS.CURRENT_GARAGE_PAGE > 1
      ? this.enable()
      : this.disable();
  }
}
