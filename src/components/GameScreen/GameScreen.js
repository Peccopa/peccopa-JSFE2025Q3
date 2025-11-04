import BaseComponent from '@/core/BaseComponent';
import { gameScreen } from './GameScreen.module';

export default class GameScreen extends BaseComponent {
  constructor() {
    super({ element: 'div' });
    this.setClasses(gameScreen);
  }
}
