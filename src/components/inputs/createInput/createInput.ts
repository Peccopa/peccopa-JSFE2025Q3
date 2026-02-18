import type { BaseComponentProps } from '@/types/components/base';
import UI_TEXT from '@/constants/uiText';
import BaseInput from '../baseInput';
import appStore from '@/services/appStore';
import type { Signal, State } from '@/types/store';
import dispatch from '@/services/dispatcher';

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
      listeners: { input: () => this.onInputChange() },
      ...props,
    });

    this.subscriptions = appStore.subscribe([(state, signal) => this.clearInput(state, signal)]);

    this.render();
  }

  render() {
    if (this.element instanceof HTMLInputElement)
      this.element.value = appStore.getState().createInputValue;
  }

  onInputChange() {
    if (this.element instanceof HTMLInputElement) {
      const value = this.element.value;
      dispatch({ action: 'CREATE_INPUT_CHANGE', payload: value });
    }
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
