import type { BaseComponentProps } from '@/types/components/base';
import BaseButton from '../baseButton';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';
import appStore from '@/services/appStore';

export default class GarageButton extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.TO_GARAGE,
      listeners: {
        click: () => {
          this.playSound();
          dispatch({ action: 'CLICK_TO_GARAGE_BUTTON' });
        },
      },
      ...props,
    });

    this.render();
  }

  private render() {
    appStore.getState().view === UI_TEXT.VIEWS.WINNERS ? this.enable() : this.disable();
  }
}
