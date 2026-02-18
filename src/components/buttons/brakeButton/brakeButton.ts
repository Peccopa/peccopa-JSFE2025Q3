import type { BaseComponentProps } from '@/types/components/base';
import BaseButton from '../baseButton';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';
import styles from './brakeButton.module.scss';

export default class BrakeButton extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.BRAKE,
      listeners: {
        click: () => {
          this.playSound();
          dispatch({ action: 'CLICK_ON_BRAKE_BUTTON' });
        },
      },
      ...props,
    });

    this.render();
  }

  private render() {
    this.setClasses(styles.brakeButton);
  }
}
