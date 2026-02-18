import type { BaseComponentProps } from '@/types/components/base';
import BaseButton from '../baseButton';
import styles from './generateButton.module.scss';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';
import appStore from '@/services/appStore';
import type { Signal, State } from '@/types/store';

export default class GenerateButton extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.GENTRATE_CARS,
      listeners: {
        click: () => {
          this.playSound();
          this.clickButton();
        },
      },
      ...props,
    });

    this.subscriptions = appStore.subscribe([
      (state: State, signal: Signal) => this.enableButton(state, signal),
    ]);

    this.render();
  }

  private render() {
    this.setClasses(styles.generateButton);
  }

  private clickButton() {
    this.disable();
    dispatch({ action: 'CLICK_ON_GENERATE_BUTTON' });
  }

  private enableButton(_state: State, signal: Signal) {
    if (signal.action !== 'SET_GARAGE_CARS') return;
    this.enable();
  }
}
