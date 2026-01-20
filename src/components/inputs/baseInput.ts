import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './baseInput.module.scss';

export default abstract class BaseInput extends BaseComponent {
  constructor(props?: Omit<BaseComponentProps, 'tag'>) {
    super({
      tag: 'input',
      classes: styles.baseInput,
      ...props,
    });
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
}
