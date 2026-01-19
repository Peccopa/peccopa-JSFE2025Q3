import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './baseButton.module.scss';
import { APP_PATHES } from '@/constants/pathes';

export default abstract class BaseButton extends BaseComponent {
  private clickSound?: HTMLAudioElement;

  constructor(props?: Omit<BaseComponentProps, 'tag'>) {
    super({
      tag: 'button',
      attributes: { type: 'button' },
      classes: styles.baseButton,
      ...props,
    });

    this.setClickSound(APP_PATHES.APP_SOUNDS.BASE_BUTTON_CLICK);
  }

  setClickSound(url: string): this {
    this.clickSound = new Audio(url);
    this.clickSound.preload = 'auto';
    return this;
  }

  playSound() {
    if (this.clickSound && !this.isDisabled()) {
      this.clickSound.currentTime = 0;
      this.clickSound.play().catch(() => {});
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
