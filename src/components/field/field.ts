import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './field.module.scss';
import Track from '../track/track';

export default class Field extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.field,
      ...props,
    });

    this.render();
  }

  render() {
    this.setChildren([
      new Track(),
      new Track(),
      new Track(),
      new Track(),
      new Track(),
      new Track(),
      new Track(),
    ]);
  }
}
