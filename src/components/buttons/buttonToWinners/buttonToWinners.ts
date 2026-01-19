import type { BaseComponentProps } from '@/types/components';
import BaseButton from '../baseButton';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';
import appStore from '@/services/appStore';

export default class ButtonToWinners extends BaseButton {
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
    appStore.getState().page === UI_TEXT.PAGES.GARAGE ? this.enable() : this.disable();
  }
}
