import appStore from '@/core/appStore';
import { dispatch } from '@/core/dispatcher';
import BaseComponent from '@/core/BaseComponent';

import StartScreen from '@/components/StartScreen/StartScreen';
import GameScreen from '../GameScreen/GameScreen';
import SettingsScreen from '../SettingsScreen/SettingsScreen';
import ResultsScreen from '../ResultsScreen/ResultsScreen';

import styles from './App.module';
import '@/styles/global';

export default class App extends BaseComponent {
  constructor(props) {
    super({
      ...props,
      element: 'div',
      classes: [styles.app, 'hidden'],
    });

    this.activeScreen = null;

    this.unsubscribes = appStore.subscribe([
      this.handleShowStartScreen,
      this.handleShowGameScreen,
      this.handleShowSettingsScreen,
      this.handleShowResultsScreen,
    ]);
  }

  onMount() {
    document.addEventListener('keyup', this.handleKeyPress);
  }

  onUnmount() {
    document.removeEventListener('keyup', this.handleKeyPress);

    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }

  // ----------------------
  // ESC KEY HANDLER
  // ----------------------
  handleKeyPress = (event) => {
    if (event.key === 'Escape') {
      const { screen } = appStore.getState();
      if (screen !== 'START') {
        dispatch({ type: 'screen_START', from: 'Escape', event });
      }
    }
  };

  // ----------------------
  // SCREEN SWITCH LOGIC
  // ----------------------
  showScreen(ScreenClass) {
    const newScreen = new ScreenClass({ parent: this });

    if (!this.activeScreen) {
      this.setChildren([newScreen]);
      this.activeScreen = newScreen;
      newScreen.show();
      return;
    }

    const oldScreen = this.activeScreen;
    this.activeScreen = newScreen;

    oldScreen.hide();

    const element = oldScreen.element;
    const onEnd = (e) => {
      if (e.target === element && e.propertyName === 'opacity') {
        element.removeEventListener('transitionend', onEnd);
        oldScreen.remove();
        this.setChildren([newScreen]);
        requestAnimationFrame(() => newScreen.show());
      }
    };

    element.addEventListener('transitionend', onEnd);
  }

  // ----------------------
  // STATE WATCHERS
  // ----------------------

  handleShowStartScreen = ({ screen }, { from } = {}) => {
    const blocked = [
      'Timer',
      'Grid',
      'GameModeBtn',
      'NewGameBtn',
      'NewGameBtnReset',
    ];
    if (screen !== 'START' || blocked.includes(from)) return;

    this.showScreen(StartScreen);
  };

  handleShowGameScreen = ({ screen }, { from } = {}) => {
    const blocked = [
      'Timer',
      'Grid',
      'NewGameBtnReset',
      'Add',
      'Eraser',
      'Revert',
      'Shuffle',
      'Reset',
      'SaveGame',
      'ContinueIngame',
      'ContinueMenu',
      'Score',
      'Modal',
    ];
    if (screen !== 'GAME' || blocked.includes(from)) return;

    this.showScreen(GameScreen);
  };

  handleShowSettingsScreen = ({ screen }, { from } = {}) => {
    const blocked = ['Timer', 'SettingsSound', 'SettingsTheme'];
    if (screen !== 'SETTINGS' || blocked.includes(from)) return;

    this.showScreen(SettingsScreen);
  };

  handleShowResultsScreen = ({ screen }, { from } = {}) => {
    if (screen !== 'RESULTS' || from === 'Timer') return;

    this.showScreen(ResultsScreen);
  };
}
