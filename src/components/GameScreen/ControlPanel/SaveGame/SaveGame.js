import BaseComponent from '@/core/BaseComponent';
import styles from './SaveGame.module';
import { dispatch } from '@/core/dispatcher';
import soundPanelClick from '@/assets/sounds/panel-click.mp3';
import appStore from '@/core/appStore';

export default class SaveGame extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.save],
      content: 'Save game',
      parent,
    });

    this.handleClick = this.handleClick.bind(this);

    this.childrenComponents = [];

    this.setListeners({
      click: this.handleClick,
    });
  }

  handleClick() {
    if (appStore.getState().sound === 'ON') {
      const click = new Audio(soundPanelClick);
      click.play();
    }

    dispatch({ type: 'save_GAME', from: 'SaveGame', action: 'SaveGame' });
  }

  onUnmount() {
    // Удаляем дочерние компоненты
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    // Отписка слушателей
    this.removeListeners();
  }
}
