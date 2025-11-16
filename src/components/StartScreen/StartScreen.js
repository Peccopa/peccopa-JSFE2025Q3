import BaseComponent from '@/core/BaseComponent';
import Title from '../Title/Title';
import styles from './StartScreen.module';
import appStore from '../../core/appStore';
import { dispatch } from '../../core/dispatcher';
import { constants } from '../../constants/gameConstants';
// import createGrid from '../../utils/createGrid';

export default class startScreen extends BaseComponent {
  constructor(props) {
    super({
      ...props,
      element: 'div',
      classes: [styles.screen, 'hidden'],
    });

    this.unsubscribes = appStore.subscribe([this.handleChangeGameMode]);
    this.setChildren(this.render());
  }

  render() {
    return [this.renderTitle(), this.renderMenu()];
  }

  renderTitle() {
    const container = new BaseComponent({
      parent: this,
      element: 'div',
      classes: styles.container,
    });

    const title = new Title({
      element: 'h1',
      content: `Pair 'em Up`,
      parent: container,
    });

    const link = new BaseComponent({
      element: 'a',
      href: 'https://github.com/Peccopa',
      attributes: { target: '_blanlk' },
      content: 'by Peccopa',
      parent: container,
    });

    return container.setChildren([title, link]);
  }

  renderMenu() {
    const container = new BaseComponent({
      parent: this,
      element: 'div',
      classes: styles.container,
    });

    this.resumeGame = new Title({
      element: 'h2',
      content: `RESUME`,
      parent: container,
      classes: appStore.getState().time ? [] : styles.disabled,
      listeners: {
        click: (event) => {
          dispatch({ type: `screen_GAME`, from: 'ResumeGameBtn', event });
        },
      },
    });

    const newGame = new Title({
      element: 'h2',
      content: `NEW GAME`,
      parent: container,
      listeners: {
        click: (event) => {
          dispatch({ type: `revert_RESET`, from: 'NewGameBtnReset' });
          dispatch({ type: `grid_RESET`, from: 'NewGameBtnReset', event });
          dispatch({ type: `score_RESET`, from: 'NewGameBtn', event });
          dispatch({ type: `timer_RESET`, from: 'NewGameBtn', event });
          dispatch({ type: `eraser_RESET`, from: 'NewGameBtn' });
          dispatch({ type: `addNums_RESET`, from: 'NewGameBtn', event });
          dispatch({ type: `screen_GAME`, from: 'NewGameBtn', event });
        },
      },
    });

    const continueGame = new Title({
      element: 'h2',
      content: `CONTINUE`,
      parent: container,
      classes: appStore.getState().hasSave ? [] : styles.disabled,
      listeners: {
        click: (event) =>
          dispatch({ type: `screen_GAME`, from: 'ContinueBtn', event }),
      },
    });

    const gameSettings = new Title({
      element: 'h2',
      content: `SETTINGS`,
      parent: container,
      listeners: {
        click: (event) =>
          dispatch({ type: `screen_SETTINGS`, from: 'SettingsBtn', event }),
      },
    });

    const gameResults = new Title({
      element: 'h2',
      content: `RESULTS`,
      parent: container,
      classes: appStore.getState().hasResults ? [] : styles.disabled,
      listeners: {
        click: (event) =>
          dispatch({ type: `screen_RESULTS`, from: 'ResultsBtn', event }),
      },
    });

    const gameMode = new Title({
      element: 'h2',
      content: appStore.getState().gameMode,
      parent: container,
      listeners: {
        click: (event) => {
          const modes = constants.modes;
          let currentMode = appStore.getState().gameMode;
          const nextMode =
            modes[(modes.indexOf(currentMode) + 1) % modes.length];
          dispatch({ type: `grid_RESET`, from: 'GameModeBtn', event });
          dispatch({ type: `score_RESET`, from: 'GameModeBtn', event });
          dispatch({ type: `timer_RESET`, from: 'GameModeBtn', event });
          dispatch({
            type: `gameMode_${nextMode}`,
            from: 'GameModeBtn',
            event,
          });
        },
      },
    });

    return container.setChildren([
      this.resumeGame,
      newGame,
      continueGame,
      gameMode,
      gameSettings,
      gameResults,
    ]);
  }

  handleChangeGameMode = ({ gameMode }, { from, event }) => {
    if (!event) return;
    if (from !== 'GameModeBtn') {
      // if (!from === 'GameModeBtn') {
      return;
    } else {
      const content = event.target.textContent;
      if (constants.modes.includes(content))
        event.target.textContent = gameMode;
      this.resumeGame.setClasses(
        appStore.getState().time ? [] : styles.disabled
      );
    }
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
  }
}
