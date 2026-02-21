import type { BaseComponentProps } from '@/types/components/base';
import BaseComponent from '@/core/components/BaseComponent';
import styles from './container.module.scss';

export default class Container extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.container,
      ...props,
    });
  }
}
