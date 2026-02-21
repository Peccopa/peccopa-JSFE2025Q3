import type { BaseComponentProps } from '@/types/components/base';
import SoundManager from '@/services/soundManager';
import BaseComponent from '@/core/components/BaseComponent';
import styles from './baseButton.module.scss';
import appStore from '@/services/appStore';
import type { Signal, State } from '@/types/store';

export default abstract class BaseButton extends BaseComponent {
  private previousButtonState: boolean | null = null;

  constructor(props?: Omit<BaseComponentProps, 'tag'>) {
    super({
      tag: 'button',
      attributes: { type: 'button' },
      classes: styles.baseButton,
      ...props,
    });

    this.subscriptions = appStore.subscribe([
      (state: State, signal: Signal) => this.blockComponent(state, signal),
    ]);
  }

  playSound() {
    if (!this.isDisabled()) {
      SoundManager.playClick();
    }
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
    return this.element instanceof HTMLButtonElement ? this.element.disabled : false;
  }

  blockComponent(_state: State, signal: Signal) {
    if (signal.action !== 'CLICK_ON_SELECT_BUTTON') return;
    if (this.parent?.parent === signal.payload) return;

    if (this.previousButtonState === null) {
      this.previousButtonState = this.isDisabled();
    }

    if (this.previousButtonState) return;

    if (this.isDisabled()) {
      this.enable();
    } else {
      this.disable();
    }
  }
}
