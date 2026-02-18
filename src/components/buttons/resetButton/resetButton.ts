import type { BaseComponentProps } from '@/types/components/base';
import BaseButton from '../baseButton';
import styles from './resetButton.module.scss';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';

export default class ResetButton extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.RESET,
      listeners: {
        click: () => {
          this.playSound();
          dispatch({ action: 'CLICK_ON_RESET_BUTTON' });
        },
      },
      ...props,
    });

    this.render();
  }

  private render() {
    this.setClasses(styles.resetButton);
  }
}
