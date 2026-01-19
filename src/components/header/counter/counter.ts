import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './counter.module.scss';

export default class Counter extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h2',
      classes: styles.counter,
      ...props,
    });
  }
}
