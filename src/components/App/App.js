import appStore from '@/core/appStore';
// import { dispatch } from '@/core/dispatcher';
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
      // this.handleVisibilityChange,
      // this.handleStartNewGame,
    ]);
  }

  // showApp() {
  //   dispatch({ type: 'visible_true' });
  // }

  // hideApp() {
  //   dispatch({ type: 'visible_false' });
  // }

  handleVisibilityChange = (state) => {
    if (state.visible) {
      this.show();
    } else {
      this.hide();
    }
  };

  handleShowStartScreen = ({ screen }, event) => {
    if (screen === 'START' && !event) {
      const startScreen = new StartScreen({ parent: this });
      this.children.length
        ? this.switchScreen([startScreen])
        : this.setChildren([startScreen]);
    }
  };

  handleShowGameScreen = ({ screen }) => {
    if (screen === 'GAME') {
      this.switchScreen(new GameScreen({ parent: this }));
    }
  };

  handleShowSettingsScreen = ({ screen }) => {
    if (screen === 'SETTINGS') {
      this.switchScreen(new SettingsScreen({ parent: this }));
    }
  };

  handleShowResultsScreen = ({ screen }) => {
    if (screen === 'RESULTS') {
      this.switchScreen(new ResultsScreen({ parent: this }));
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
    this.unsubscribe?.forEach((u) => u());
  }
}
