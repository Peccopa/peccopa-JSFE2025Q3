import type { BaseComponentProps } from '@/types/components';
import UI_TEXT from '@/constants/uiText';
import BaseInput from '../baseInput';
import appStore from '@/services/appStore';
import type { Signal, State } from '@/types/store';

export default class CreateInput extends BaseInput {
  constructor(props?: BaseComponentProps) {
    super({
      type: 'text',
      id: 'create-input',
      attributes: {
        name: 'carName',
        required: true,
        maxLength: 16,
      },

      placeholder: UI_TEXT.PLACEHOLDERS.CREATE_CARNAME,
      ...props,
    });

    this.subscriptions = appStore.subscribe([(state, signal) => this.clearInput(state, signal)]);
  }

  clearInput(_state: State, signal: Signal) {
    if (signal.action !== 'CLICK_ON_CREATE_BUTTON') return;

    requestAnimationFrame(() => {
      if (this.element && this.element instanceof HTMLInputElement) {
        this.element.value = '';
        this.element.blur();
      }
    });
  }
}
