import type { BaseComponentProps } from '@/types/components/base';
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
          this.clickButton();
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

    if (appStore.getState().view === UI_TEXT.VIEWS.WINNERS) this.disable();
  }

  private clickButton() {
    const { view } = appStore.getState();
    const action =
      view === UI_TEXT.VIEWS.GARAGE
        ? 'CLICK_GARAGE_PREVIOUS_BUTTON'
        : 'CLICK_WINNERS_PREVIOUS_BUTTON';
    dispatch({ action });
  }

  private checkButtonStatus(_state: State, signal: Signal): void {
    if (
      signal.action === 'SET_GARAGE_CARS' ||
      signal.action === 'CLICK_GARAGE_NEXT_BUTTON' ||
      signal.action === 'CLICK_GARAGE_PREVIOUS_BUTTON'
    ) {
      appStore.getState().garage.length > APP_CONSTANTS.CARS_PER_GARAGE_PAGE &&
      appStore.getState().currentGaragePage > 1
        ? this.enable()
        : this.disable();
    }
  }
}
