import type { BaseComponentProps } from '@/types/components';
import BaseButton from '../baseButton';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';
import appStore from '@/services/appStore';
import styles from './nextButton.module.scss';

export default class NextButton extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.NEXT,
      listeners: {
        click: () => {
          this.playSound();
          dispatch({ action: 'CLICK_NEXT_BUTTON' });
        },
      },
      ...props,
    });

    this.render();
  }

  private render() {
    this.setClasses(styles.nextButton);
    appStore.getState().counter.garagePagesCount > 1 ? this.enable() : this.disable();
  }
}
