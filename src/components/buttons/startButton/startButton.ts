import type { BaseComponentProps } from '@/types/components/base';
import BaseButton from '../baseButton';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';
import styles from './startButton.module.scss';
import Dock from '@/components/dock/dock';
import type { CarState } from '@/types/server';

export default class StartButton extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.START,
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
    this.setClasses(styles.startButton);
  }

  clickButton() {
    const dock = this.parent?.parent;
    if (dock instanceof Dock) {
      const engineStatus = dock.engineStatus;
      if (engineStatus === 'started') return;
      const id = Number(dock.element?.id.split('-').at(-1));
      const payload: CarState = {
        id,
        engineStatus: 'started',
      };
      this.disable();
      if (dock) dispatch({ action: 'CLICK_ON_START_BUTTON', payload });
    }
  }
}
