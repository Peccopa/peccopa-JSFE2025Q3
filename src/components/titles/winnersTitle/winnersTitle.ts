import type { BaseComponentProps } from '@/types/components/base';
import BaseComponent from '@/core/components/baseComponent';
import styles from './winnersTitle.module.scss';
import UI_TEXT from '@/constants/uiText';

export default class WinnersTitle extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h1',
      content: UI_TEXT.VIEWS.WINNERS,
      classes: styles.winnersTitle,
      ...props,
    });
  }
}
