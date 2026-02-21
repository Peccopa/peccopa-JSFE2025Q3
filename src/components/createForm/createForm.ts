import type { BaseComponentProps } from '@/types/components/base';
import BaseComponent from '@/core/components/BaseComponent';
import styles from './createForm.module.scss';
import dispatch from '@/services/dispatcher';
import type { CarPayload } from '@/types/store';

export default class CreateForm extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'form',
      classes: styles.createForm,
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

    if (!name || !color) return;

    const car: CarPayload = {
      name,
      color,
    };

    dispatch({ action: 'CREATE_CAR_IN_GARAGE', payload: car });
  }
}
