import type { BaseComponentProps } from '@/types/components/base';
import BaseButton from '../baseButton';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';
import appStore from '@/services/appStore';

export default class WinnersButton extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.TO_WINNERS,
      listeners: {
        click: () => {
          this.playSound();
          dispatch({ action: 'CLICK_TO_WINNERS_BUTTON' });
        },
      },
      ...props,
    });

    this.render();
  }

  private render() {
    appStore.getState().view === UI_TEXT.VIEWS.GARAGE ? this.enable() : this.disable();
  }
}
