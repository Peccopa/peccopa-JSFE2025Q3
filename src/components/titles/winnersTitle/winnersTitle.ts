import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './winnersTitle.module.scss';
import UI_TEXT from '@/constants/uiText';

export default class WinnersTitle extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h1',
      content: UI_TEXT.PAGES.WINNERS,
      classes: styles.winnersTitle,
      ...props,
    });
  }
}
