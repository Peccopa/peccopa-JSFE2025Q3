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
    const currentScreen = appStore.getState().screen;
    let route = 'screen_';

    if (prevScreen === 'GAME' && currentScreen === 'SETTINGS') {
      route += 'GAME';
    } else if (prevScreen === 'GAME' && currentScreen === 'RESULTS') {
      route += 'START';
    } else {
      route += 'START';
    }

    // console.log('prevScreen - ',prevScreen);

    // const screens = {
    //   GAME: 'START',
    //   START: 'START',
    //   RESULTS: 'START',
    //   SETTINGS: prevScreen === 'GAME' ? 'GAME' : 'START',
    //   // SETTINGS: 'GAME',
    // };
    // console.log('route - ', screens[prevScreen]);

    // let screenType = `screen_${screens[prevScreen]}`;

    // ${prevScreen === 'GAME' ? 'GAME' : 'START'}`,
    // console.log(screenType);
    // console.log(appStore.getState());

    dispatch({
      // type: `screen_${prevScreen === 'GAME' ? 'GAME' : 'START'}`,
      // type: `screen_SETTINGS`,
      type: route,
      from: 'Back',
      event,
    });
  }
}
