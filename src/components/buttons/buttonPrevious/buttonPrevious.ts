import type { BaseComponentProps } from '@/types/components';
import BaseButton from '../baseButton';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';
import appStore from '@/services/appStore';

export default class ButtonPrevious extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.PREVIOUS,
      listeners: {
        click: () => {
          this.playSound();
          dispatch({ action: 'CLICK_PREVIOUS_BUTTON' });
        },
      },
      ...props,
    });

    this.render();
  }

  private render() {
    appStore.getState().counter.garageCurrentPage > 1 ? this.enable() : this.disable();
  }
}
