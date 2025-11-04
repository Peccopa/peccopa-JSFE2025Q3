import BaseComponent from '@/core/BaseComponent';
import StartScreen from '@/components/StartScreen/StartScreen';
import GameScreen from '@/components/GameScreen/GameScreen';
import { app } from './App.module';
import '@/styles/states.scss';

export default class App extends BaseComponent {
  constructor() {
    super({ element: 'div' });
    this.setId('app');
    this.setClasses([app, 'hidden']);

    this.startScreen = new StartScreen({ parent: this });
    this.gameScreen = new GameScreen({ parent: this });

    this.setChildren([this.startScreen, this.gameScreen]);

    this.setListeners({
      click: (e) => this.handleKeydown(e),
    });
  }

  show() {
    this.removeClasses('hidden');
    this.setClasses('visible');
  }

  onMount() {
    console.log('App mounted');
  }

  onUnmount() {
    console.log('App unmounted');
    this.removeListeners();
  }

  handleKeydown(e) {
    console.log(e);
  }
}
