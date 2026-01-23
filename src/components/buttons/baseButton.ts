import type { BaseComponentProps } from '@/types/components';
import SoundManager from '@/services/soundManager';
import BaseComponent from '@/core/baseComponent';
import styles from './baseButton.module.scss';

export default abstract class BaseButton extends BaseComponent {
  constructor(props?: Omit<BaseComponentProps, 'tag'>) {
    super({
      tag: 'button',
      attributes: { type: 'button' },
      classes: styles.baseButton,
      ...props,
    });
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
}
