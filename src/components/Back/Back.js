import BaseComponent from '@/core/BaseComponent';
import styles from './Back.module';
import { dispatch } from '../../core/dispatcher';
import appStore from '../../core/appStore';
import soundPanelClick from '@/assets/sounds/panel-click.mp3';

export default class Back extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.back],
      content: '<- Back to ...',
      attributes: { 'data-btn': 'back-btn' },
      parent,
    });

    this.handleClick = this.handleClick.bind(this);

    this.setListeners({
      click: this.handleClick,
    });
  }

  handleClick(event) {
    if (appStore.getState().sound === 'ON') {
      const click = new Audio(soundPanelClick);
      click.play();
    }

    const prevScreen = appStore.getState().prevScreen;

    dispatch({
      type: `screen_${prevScreen === 'GAME' ? 'GAME' : 'START'}`,
      from: 'Back',
      event,
    });
  }
}
