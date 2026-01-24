import type { BaseComponentProps } from '@/types/components';
import BaseButton from '../baseButton';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';

export default class GenerateButton extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.GENTRATE_CARS,
      listeners: {
        click: () => {
          this.playSound();
          dispatch({ action: 'CLICK_ON_GENERATE_BUTTON' });
        },
      },
      ...props,
    });

    this.render();
  }

  private render() {}
}
