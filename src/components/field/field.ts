import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './field.module.scss';
import Dock from '../dock/dock';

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
      new Dock(),
      new Dock(),
      new Dock(),
      new Dock(),
      new Dock(),
      new Dock(),
      new Dock(),
    ]);
  }
}
