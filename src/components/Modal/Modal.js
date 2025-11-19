import BaseComponent from '@/core/BaseComponent';
import Title from '../Title/Title';
import styles from './Modal.module';
import Stats from '../Stats/Stats';
import { dispatch } from '../../core/dispatcher';
import soundMenuClick from '@/assets/sounds/panel-click.mp3';
import appStore from '@/core/appStore';

export default class Modal extends BaseComponent {
  constructor(props) {
    super({
      element: 'div',
      classes: [styles.modal, 'hidden'],
      ...props,
    });

    this.handleClick = this.handleClick.bind(this);

    this.setListeners({
      click: this.handleClick,
    });

    this.render();
  }

  render() {
    const container = new BaseComponent({
      element: 'div',
      classes: styles.container,
      parent: this,
    });

    this.setChildren([container]);

    const title = new Title({
      element: 'h2',
      content:
        appStore.getState().gameStatus === 'WIN'
          ? 'Congrats! You won!'
          : 'Ooops... You lost!',
      parent: container,
    });

    const stats = new Stats(
      { parent: container },
      appStore.getState().results.at(-1)
    );

    const menu = new BaseComponent({
      element: 'div',
      classes: styles.menu,
      parent: container,
    });

    container.setChildren([title, stats, menu]);

    const toPlay = new Title({
      element: 'h3',
      content: 'Play Again',
      parent: container,
      listeners: {
        click: () => {
          if (appStore.getState().sound === 'ON') {
            const click = new Audio(soundMenuClick);
            click.play();
          }
          this.parent.hide();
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
          }, 300);
        },
      },
    });

    const toResults = new Title({
      element: 'h3',
      content: 'To Results',
      parent: container,
      listeners: {
        click: () => {
          if (appStore.getState().sound === 'ON') {
            const click = new Audio(soundMenuClick);
            click.play();
          }
          dispatch({ type: `timer_RESET`, from: 'Modal' });
          dispatch({
            type: `screen_RESULTS`,
            from: 'Modal',
          });
          console.log(appStore.getState());
          // dispatch({
          //   type: 'prevScreen_RESET',
          //   from: 'Modal',
          //   prevScreen: 'RESULTS',
          // });
          console.log(appStore.getState());
        },
      },
    });

    const toMenu = new Title({
      element: 'h3',
      content: 'To Menu',
      parent: container,
      listeners: {
        click: () => {
          if (appStore.getState().sound === 'ON') {
            const click = new Audio(soundMenuClick);
            click.play();
          }
          dispatch({ type: `timer_RESET`, from: 'Modal' });
          dispatch({
            type: `screen_START`,
            from: 'Modal',
          });
        },
      },
    });

    menu.setChildren([toPlay, toResults, toMenu]);
  }

  handleClick() {}

  onUnmount() {
    this.children.forEach((child) => child.remove());
    this.children.length = 0;
    this.removeListeners();
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }
}
