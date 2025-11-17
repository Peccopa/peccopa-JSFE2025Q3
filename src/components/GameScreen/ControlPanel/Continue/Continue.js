import BaseComponent from '@/core/BaseComponent';
import styles from './Continue.module';
import { dispatch } from '@/core/dispatcher';
import soundPanelClick from '@/assets/sounds/panel-click.mp3';
import appStore from '@/core/appStore';

export default class Continue extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.continue],
      content: 'Continue',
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

    dispatch({ type: `continue_GAME`, from: 'ContinueIngame' });
    dispatch({ type: `screen_GAME`, from: 'ResumeGameBtn' });
    dispatch({ type: 'prevScreen_RESET', from: 'Reset', prevScreen: 'START' });
  }

  onUnmount() {
    // Удаляем дочерние компоненты
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    // Отписка слушателей
    this.removeListeners();
  }
}
