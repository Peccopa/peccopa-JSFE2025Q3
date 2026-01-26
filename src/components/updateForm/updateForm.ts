import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './updateForm.module.scss';
import dispatch from '@/services/dispatcher';
import type { CarPayload, CarPayloadUpdate } from '@/types/store';
import appStore from '@/services/appStore';

export default class UpdatrForm extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'form',
      classes: styles.updateForm,
      listeners: { submit: (event: Event | SubmitEvent) => this.onSubmit(event) },
      ...props,
    });
  }

  private onSubmit(event: Event | SubmitEvent) {
    event.preventDefault();

    if (!(event.currentTarget instanceof HTMLFormElement)) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = data.get('carName')?.toString();
    const color = data.get('carColor')?.toString();
    const id = appStore.getState().selectedCarId || 0;

    if (!name || !color) return;

    const car: CarPayloadUpdate = {
      name,
      color,
      id,
    };

    dispatch({ action: 'UPDATE_CAR_IN_GARAGE', payload: car });
    dispatch({ action: 'CLICK_ON_SELECT_BUTTON', payload: this });
  }
}
