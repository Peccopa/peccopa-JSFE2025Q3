import type { BaseComponentProps } from '@/types/components';
import BaseButton from '../baseButton';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';
import styles from './selectButton.module.scss';

export default class SelectButton extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.SELECT,
      listeners: {
        click: () => {
          this.playSound();
          dispatch({ action: 'CLICK_ON_SELECT_BUTTON' });
        },
      },
      ...props,
    });

    this.render();
  }

  private render() {
    this.setClasses(styles.selectButton);
  }
}
