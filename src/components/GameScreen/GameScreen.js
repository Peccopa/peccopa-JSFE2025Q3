import BaseComponent from '@/core/BaseComponent';
import { gameScreen } from './App.module';

export default class GameScreen extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [gameScreen],
      parent,
    });

    // this.setChildren([new StartScreen({ parent: this })]);
  }
}
