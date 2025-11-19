import BaseComponent from '@/core/BaseComponent';
import Title from '../Title/Title';
import styles from './StartScreen.module';
import appStore from '../../core/appStore';
import { dispatch } from '../../core/dispatcher';
import { constants } from '../../constants/gameConstants';
import soundMenuClick from '@/assets/sounds/panel-click.mp3';

export default class StartScreen extends BaseComponent {
  constructor(props) {
    super({
      ...props,
      element: 'div',
      classes: [styles.screen, 'hidden'],
    });

    this.childrenComponents = [];
    this.unsubscribes = appStore.subscribe([this.handleChangeGameMode]);

    const tree = this.render();
    this.setChildren(tree);
  }

  // --- RENDER ROOT ---
  render() {
    const title = this.renderTitle();
    const menu = this.renderMenu();
    this.childrenComponents.push(title, menu);
    return [title, menu];
  }

  // --- TITLE SECTION ---
  renderTitle() {
    const container = new BaseComponent({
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
      attributes: { target: '_blank' },
      content: 'by Peccopa',
      parent: container,
    });

    container.setChildren([title, link]);

    return container;
  }

  // --- MENU SECTION ---
  renderMenu() {
    const container = new BaseComponent({
      element: 'div',
      classes: styles.container,
    });

    // RESUME GAME
    this.resumeGame = new Title({
      element: 'h2',
      content: `RESUME`,
      classes: appStore.getState().time ? [] : styles.disabled,
      listeners: {
        click: this.onResumeClick,
      },
      parent: container,
    });

    // NEW GAME
    const newGame = new Title({
      element: 'h2',
      content: `NEW GAME`,
      listeners: {
        click: this.onNewGameClick,
      },
      parent: container,
    });

    // CONTINUE GAME
    const continueGame = new Title({
      element: 'h2',
      content: `CONTINUE`,
      classes:
        Object.keys(appStore.getState().saveGame).length === 0
          ? styles.disabled
          : [],
      listeners: {
        click: this.onContinueClick,
      },
      parent: container,
    });

    // GAME SETTINGS
    const gameSettings = new Title({
      element: 'h2',
      content: `SETTINGS`,
      listeners: {
        click: this.onSettingsClick,
      },
      parent: container,
    });

    // GAME RESULTS
    const gameResults = new Title({
      element: 'h2',
      content: `RESULTS`,
      classes: appStore.getState().results.length === 0 ? styles.disabled : [],
      listeners: {
        click: this.onResultsClick,
      },
      parent: container,
    });
    console.log(appStore.getState().results);

    // GAME MODE SWITCHER
    this.gameMode = new Title({
      element: 'h2',
      content: appStore.getState().gameMode,
      listeners: {
        click: this.onChangeModeClick,
      },
      parent: container,
    });

    const children = [
      this.resumeGame,
      newGame,
      continueGame,
      this.gameMode,
      gameSettings,
      gameResults,
    ];

    container.setChildren(children);

    return container;
  }

  // --- HANDLERS ---
  onResumeClick = (event) => {
    if (appStore.getState().sound === 'ON') {
      const click = new Audio(soundMenuClick);
      click.play();
    }
    dispatch({ type: `screen_GAME`, from: 'ResumeGameBtn', event });
  };

  onNewGameClick = (event) => {
    if (appStore.getState().sound === 'ON') {
      const click = new Audio(soundMenuClick);
      click.play();
    }
    dispatch({ type: `steps_RESET`, from: 'NewGameBtnReset' });
    dispatch({ type: `gameStatus_RESET`, from: 'NewGameBtnReset' });
    dispatch({ type: `shuffle_RESET`, from: 'NewGameBtnReset' });
    dispatch({ type: `revert_RESET`, from: 'NewGameBtnReset' });
    dispatch({ type: `grid_RESET`, from: 'NewGameBtnReset', event });
    dispatch({ type: `score_RESET`, from: 'NewGameBtn', event });
    dispatch({ type: `timer_RESET`, from: 'NewGameBtn', event });
    dispatch({ type: `eraser_RESET`, from: 'NewGameBtn' });
    dispatch({ type: `addNums_RESET`, from: 'NewGameBtn', event });
    dispatch({ type: `screen_GAME`, from: 'NewGameBtn', event });
  };

  onContinueClick = () => {
    if (appStore.getState().sound === 'ON') {
      const click = new Audio(soundMenuClick);
      click.play();
    }
    dispatch({ type: `continue_GAME`, from: 'ContinueIngame' });
    dispatch({ type: `screen_GAME`, from: 'ResumeGameBtn' });
    dispatch({ type: 'prevScreen_RESET', from: 'Reset', prevScreen: 'START' });
  };

  onSettingsClick = (event) => {
    if (appStore.getState().sound === 'ON') {
      const click = new Audio(soundMenuClick);
      click.play();
    }
    dispatch({ type: `screen_SETTINGS`, from: 'SettingsBtn', event });
  };

  onResultsClick = (event) => {
    if (appStore.getState().sound === 'ON') {
      const click = new Audio(soundMenuClick);
      click.play();
    }
    dispatch({ type: `screen_RESULTS`, from: 'ResultsBtn', event });
  };

  onChangeModeClick = (event) => {
    if (appStore.getState().sound === 'ON') {
      const click = new Audio(soundMenuClick);
      click.play();
    }
    const modes = constants.modes;
    const currentMode = appStore.getState().gameMode;
    const nextMode = modes[(modes.indexOf(currentMode) + 1) % modes.length];

    dispatch({ type: `grid_RESET`, from: 'GameModeBtn', event });
    dispatch({ type: `score_RESET`, from: 'GameModeBtn', event });
    dispatch({ type: `timer_RESET`, from: 'GameModeBtn', event });
    dispatch({ type: `gameMode_${nextMode}`, from: 'GameModeBtn', event });
  };

  // --- STORE CHANGE ---
  handleChangeGameMode = ({ gameMode }, { from, event }) => {
    if (from !== 'GameModeBtn' || !event) return;

    if (constants.modes.includes(event.target.textContent)) {
      event.target.textContent = gameMode;
    }

    this.resumeGame.setClasses(appStore.getState().time ? [] : styles.disabled);
  };

  // --- CLEANUP ---
  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;

    // удаляем всех детей
    this.childrenComponents.forEach((c) => c.remove());
    this.childrenComponents = [];
  }
}
