import type { BaseComponentProps } from '@/types/components/base';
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
          this.clickButton();
        },
      },
      ...props,
    });

    this.render();
  }

  private render() {
    this.setClasses(styles.selectButton);
  }

  private clickButton() {
    const dock = this.parent?.parent;
    if (!dock) return;

    if (this.element?.classList.contains(styles.selected)) {
      this.removeClasses(styles.selected);
    } else {
      this.setClasses(styles.selected);
    }
    dispatch({ action: 'CLICK_ON_SELECT_BUTTON', payload: dock });
  }
}
