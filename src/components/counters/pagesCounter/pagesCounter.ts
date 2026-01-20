import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './pagesCounter.module.scss';

export default class PagesCounter extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h3',
      classes: styles.pagesCounter,
      ...props,
    });
  }
}
