import type { BaseComponentProps } from '@/types/components/base';
import BaseButton from '../baseButton';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';

export default class RaceButton extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.RACE,
      listeners: {
        click: () => {
          this.playSound();
          dispatch({ action: 'CLICK_ON_RACE_BUTTON' });
        },
      },
      ...props,
    });

    this.render();
  }

  private render() {}
}
