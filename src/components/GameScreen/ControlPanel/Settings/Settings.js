import BaseComponent from '@/core/BaseComponent';
import styles from './Settings.module';
import { dispatch } from '../../../../core/dispatcher';

export default class Settings extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.settings],
      content: 'Settings',
      attributes: { 'data-btn': 'back-btn' },
      listeners: {
        click: (event) =>
          dispatch({ type: `screen_SETTINGS`, from: 'IngameSettings', event }),
      },
      parent,
    });
  }
}
