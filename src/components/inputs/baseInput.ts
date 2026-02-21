import type { BaseComponentProps } from '@/types/components/base';
import BaseComponent from '@/core/components/BaseComponent';
import styles from './baseInput.module.scss';
import appStore from '@/services/appStore';
import type { Signal, State } from '@/types/store';

export default abstract class BaseInput extends BaseComponent {
  // private previousButtonState: boolean | null = null;

  constructor(props?: Omit<BaseComponentProps, 'tag'>) {
    super({
      tag: 'input',
      classes: styles.baseInput,
      ...props,
    });

    this.subscriptions = appStore.subscribe([
      (state: State, signal: Signal) => this.blockComponent(state, signal),
    ]);
  }

  disable(): this {
    this.setAttributes({
      disabled: true,
      'aria-disabled': true,
    });

    this.setClasses(styles.disabled);

    return this;
  }

  enable(): this {
    this.setAttributes({
      disabled: false,
      'aria-disabled': null,
    });

    this.removeClasses(styles.disabled);

    return this;
  }

  isDisabled(): boolean {
    return this.element instanceof HTMLInputElement ? this.element.disabled : false;
  }

  blockComponent(_state: State, signal: Signal) {
    if (signal.action !== 'CLICK_ON_SELECT_BUTTON') return;
    if (this.parent?.parent === signal.payload) return;

    if (this.isDisabled()) {
      this.enable();
    } else {
      this.disable();
    }
  }
}
