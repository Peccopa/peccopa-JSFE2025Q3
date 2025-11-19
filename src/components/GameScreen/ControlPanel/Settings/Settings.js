import BaseComponent from '@/core/BaseComponent';
import styles from './Settings.module';
import { dispatch } from '../../../../core/dispatcher';
import soundPanelClick from '@/assets/sounds/panel-click.mp3';
import appStore from '@/core/appStore';

export default class Settings extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.settings],
      content: 'Settings',
      attributes: { 'data-btn': 'back-btn' },
      parent,
    });

    this.handleClick = this.handleClick.bind(this);

    this.childrenComponents = [];

    this.setListeners({
      click: this.handleClick,
    });
  }

  handleClick(event) {
    if (appStore.getState().sound === 'ON') {
      const click = new Audio(soundPanelClick);
      click.play();
    }
    dispatch({ type: `screen_SETTINGS`, from: 'IngameSettings', event });
    console.log(appStore.getState());
  }

  onUnmount() {
    // Удаляем дочерние компоненты
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    // Отписка слушателей
    this.removeListeners();
  }
}
