import BaseComponent from '@/core/BaseComponent';
import styles from './Mode.module';
import appStore from '../../../../core/appStore';

export default class Mode extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.mode],
      content: appStore.getState().gameMode,
      parent,
    });
  }
}
