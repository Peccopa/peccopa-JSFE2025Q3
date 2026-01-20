import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './garageTitle.module.scss';
import UI_TEXT from '@/constants/uiText';

export default class GarageTitle extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h1',
      content: UI_TEXT.PAGES.GARAGE,
      classes: styles.garageTitle,
      ...props,
    });
  }
}
