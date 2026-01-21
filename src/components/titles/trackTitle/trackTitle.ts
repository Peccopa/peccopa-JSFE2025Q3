import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './trackTitle.module.scss';
import UI_TEXT from '@/constants/uiText';

export default class TrackTitle extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h4',
      content: UI_TEXT.CARS.DEFAULT,
      classes: styles.trackTitle,
      ...props,
    });
  }
}
