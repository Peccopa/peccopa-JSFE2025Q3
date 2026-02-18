import type { BaseComponentProps } from '@/types/components/base';
import BaseComponent from '@/core/components/baseComponent';
import styles from './garageTitle.module.scss';
import UI_TEXT from '@/constants/uiText';

export default class GarageTitle extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h1',
      content: UI_TEXT.VIEWS.GARAGE,
      classes: styles.garageTitle,
      ...props,
    });
  }
}
