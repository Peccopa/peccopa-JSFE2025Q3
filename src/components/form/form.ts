import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './form.module.scss';
import dispatch from '@/services/dispatcher';
import type { CarPayload } from '@/types/store';

export default class Form extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'form',
      classes: styles.form,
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

    console.log(name, color);
    if (!name || !color) return;

    const car: CarPayload = {
      name,
      color,
    };

    dispatch({ action: 'ADD_CAR_TO_GARAGE', payload: car });
  }
}
