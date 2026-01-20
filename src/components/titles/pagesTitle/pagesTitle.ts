import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './pagesTitle.module.scss';
import UI_TEXT from '@/constants/uiText';

export default class PagesTitle extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h2',
      content: UI_TEXT.PAGES.PAGE,
      classes: styles.pagesTitle,
      ...props,
    });
  }
}
