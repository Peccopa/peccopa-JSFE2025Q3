import BaseComponent from '@/core/BaseComponent';
import styles from './Continue.module';
import { dispatch } from '@/core/dispatcher';
import soundPanelClick from '@/assets/sounds/panel-click.mp3';
import appStore from '@/core/appStore';

export default class Continue extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes:
        Object.keys(appStore.getState().saveGame).length === 0
          ? ['inactive-dark', styles.continue]
          : [styles.continue],
      content: 'Continue',
      parent,
    });

    this.handleClick = this.handleClick.bind(this);

    this.unsubscribes = appStore.subscribe([this.handleChangeView]);

    this.setListeners({
      click: this.handleClick,
    });
  }

  handleClick() {
    if (appStore.getState().sound === 'ON') {
      const click = new Audio(soundPanelClick);
      click.play();
      this.parent.parent.hide();
    }
    setTimeout(() => {
      dispatch({ type: `continue_GAME`, from: 'ContinueIngame' });
      dispatch({ type: `screen_GAME`, from: 'ResumeGameBtn' });
      dispatch({
        type: 'prevScreen_RESET',
        from: 'Reset',
        prevScreen: 'START',
      });
      this.parent.parent.show();
    }, 300);
  }

  handleChangeView = (state, { action }) => {
    if (action === 'SaveGame') this.removeClasses('inactive-dark');
  };

  onUnmount() {
    this.children.forEach((child) => child.remove());
    this.children.length = 0;
    this.removeListeners();
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }
}
