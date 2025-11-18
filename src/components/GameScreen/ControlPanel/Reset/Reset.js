import BaseComponent from '@/core/BaseComponent';
import styles from './Reset.module';
import { dispatch } from '@/core/dispatcher';
import soundPanelClick from '@/assets/sounds/panel-click.mp3';
import appStore from '@/core/appStore';

export default class Reset extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.reset],
      content: 'Reset',
      parent,
    });

    this.handleClick = this.handleClick.bind(this);

    this.childrenComponents = [];

    this.setListeners({
      click: this.handleClick,
    });
  }

  handleClick = () => {
    if (appStore.getState().sound === 'ON') {
      const click = new Audio(soundPanelClick);
      click.play();
    }
    this.parent.parent.hide();
    setTimeout(() => {
      dispatch({ type: `steps_RESET`, from: 'NewGameBtnReset' });
      dispatch({ type: `gameStatus_RESET`, from: 'NewGameBtnReset' });
      dispatch({ type: `shuffle_RESET`, from: 'Reset' });
      dispatch({ type: `addNums_RESET`, from: 'Reset' });
      dispatch({ type: `revert_RESET`, from: 'Reset' });
      dispatch({ type: `score_RESET`, from: 'Reset' });
      dispatch({ type: `timer_RESET`, from: 'Reset' });
      dispatch({ type: `eraser_RESET`, from: 'Reset' });
      dispatch({ type: `grid_RESET`, from: 'Reset' });
      dispatch({ type: `screen_GAME`, from: 'NewGameBtn' });
      dispatch({
        type: 'prevScreen_RESET',
        from: 'Reset',
        prevScreen: 'START',
      });
      this.parent.parent.show();
    }, 300);
  };

  onUnmount() {
    // Удаляем дочерние компоненты
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    // Отписка слушателей
    this.removeListeners();
  }
}
