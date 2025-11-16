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
      // parent,
    });

    this.unsubscribes = appStore.subscribe([
      this.handleShowStartScreen,
      this.handleShowGameScreen,
      this.handleShowSettingsScreen,
      this.handleShowResultsScreen,
      this.handleKeyPress,
    ]);

    document.addEventListener('keyup', this.handleKeyPress);
  }

  handleKeyPress = (event) => {
    if (event.key === 'Escape') {
      const { screen } = appStore.getState();
      if (screen !== 'START') {
        dispatch({ type: 'screen_START', from: 'Escape', event });
      }
    }
  };

  handleShowStartScreen = ({ screen }, { from } = {}) => {
    const blockedSenders = [
      'Timer',
      'Grid',
      'GameModeBtn',
      'NewGameBtn',
      'NewGameBtnReset',
    ];
    if (screen !== 'START' || blockedSenders.includes(from)) return;

    console.log('ShowStartScreen');
    const startScreen = new StartScreen({ parent: this });
    if (!this.children.length) {
      this.setChildren([startScreen]);
      startScreen.show();
    } else if (from === 'Escape' || from === 'Back') {
      this.switchScreen(startScreen);
    }
  };

  handleShowGameScreen = ({ screen }, { from } = {}) => {
    const blockedSenders = [
      'Timer',
      'Grid',
      'NewGameBtnReset',
      'Add',
      'Eraser',
      'Revert',
    ];
    if (screen !== 'GAME' || blockedSenders.includes(from)) return;
    console.log('ShowGameScreen');

    if (!this.children.length) {
      const gameScreen = new GameScreen({ parcent: this });
      this.setChildren([gameScreen]);
      gameScreen.show();
    } else {
      const gameScreen = new GameScreen({ parent: this });
      this.switchScreen(gameScreen);
    }
  };

  handleShowSettingsScreen = ({ screen }, { from } = {}) => {
    const blockedSenders = ['Timer', 'SettingsSound', 'SettingsTheme'];
    if (screen !== 'SETTINGS' || blockedSenders.includes(from)) return;
    console.log('ShowSettingsScreen');
    const settingsScreen = new SettingsScreen({ parent: this });
    if (!this.children.length) {
      this.setChildren([settingsScreen]);
      settingsScreen.show();
    } else {
      this.switchScreen(settingsScreen);
    }
  };

  handleShowResultsScreen = ({ screen }, { from } = {}) => {
    const blockedSenders = ['Timer'];
    if (screen !== 'RESULTS' || blockedSenders.includes(from)) return;
    console.log('ShowResultsScreen');
    const resultsScreen = new ResultsScreen({ parent: this });
    if (!this.children.length) {
      this.setChildren([resultsScreen]);
      resultsScreen.show();
    } else {
      this.switchScreen(resultsScreen);
    }
  };

  switchScreen(screen) {
    this.children.forEach((child) => {
      child.hide();
      const element = child.element;
      const onTransitionEnd = (e) => {
        if (e.target === element && e.propertyName === 'opacity') {
          element.removeEventListener('transitionend', onTransitionEnd);
          child.remove();
          requestAnimationFrame(() => {
            this.setChildren([screen]);
            requestAnimationFrame(() => {
              this.children.forEach((child) => child.show());
            });
          });
        }
      };

      element.addEventListener('transitionend', onTransitionEnd);
    });
  }

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
  }
}
