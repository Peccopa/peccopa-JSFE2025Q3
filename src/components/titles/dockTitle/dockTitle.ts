import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './dockTitle.module.scss';
import UI_TEXT from '@/constants/uiText';

export default class DockTitle extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h4',
      content: UI_TEXT.CARS.DEFAULT,
      classes: styles.dockTitle,
      ...props,
    });
  }
}
