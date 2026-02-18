import type { BaseComponentProps } from '@/types/components/base';
import BaseButton from '../baseButton';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';
import type { State, Signal } from '@/types/store';

export default class UpdateButton extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.UPDATE,
      type: 'submit',
      listeners: {
        click: () => {
          this.playSound();
          dispatch({ action: 'CLICK_ON_UPDATE_BUTTON' });
        },
      },
      ...props,
    });

    this.render();
  }

  private render() {}

  blockComponent(state: State, signal: Signal): void {
    if (signal.action !== 'CLICK_ON_SELECT_BUTTON') return;

    state.isCarSelected ? this.enable() : this.disable();
  }
}
