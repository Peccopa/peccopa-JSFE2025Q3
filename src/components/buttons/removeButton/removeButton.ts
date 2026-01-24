import type { BaseComponentProps } from '@/types/components';
import BaseButton from '../baseButton';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';
import styles from './removeButton.module.scss';

export default class RemoveButton extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.REMOVE,
      listeners: {
        click: () => {
          this.playSound();
          dispatch({ action: 'CLICK_ON_REMOVE_BUTTON' });
        },
      },
      ...props,
    });

    this.render();
  }

  private render() {
    this.setClasses(styles.removeButton);
  }
}
