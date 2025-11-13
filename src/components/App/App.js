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
      parent,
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

  handleShowStartScreen = ({ screen }, { from, event }) => {
    if (screen !== 'START' || from === 'Timer') return;
    const startScreen = new StartScreen({ parent: this });
    if (!this.children.length) {
      this.setChildren([startScreen]);
      startScreen.show();
    } else if (
      event?.key === 'Escape' ||
      event?.target.dataset.btn === 'back-btn'
    ) {
      this.switchScreen(startScreen);
    }
  };

  handleShowGameScreen = ({ screen }, { from }) => {
    if (screen !== 'GAME' || from === 'Timer') return;
    const gameScreen = new GameScreen({ parent: this });
    if (!this.children.length) {
      this.setChildren([gameScreen]);
      gameScreen.show();
    } else {
      this.switchScreen(gameScreen);
    }
  };

  handleShowSettingsScreen = ({ screen }, { from }) => {
    if (screen !== 'SETTINGS' || from === 'Timer') return;
    const settingsScreen = new SettingsScreen({ parent: this });
    if (!this.children.length) {
      this.setChildren([settingsScreen]);
      settingsScreen.show();
    } else {
      this.switchScreen(settingsScreen);
    }
  };

  handleShowResultsScreen = ({ screen }, { from }) => {
    if (screen !== 'RESULTS' || from === 'Timer') return;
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
