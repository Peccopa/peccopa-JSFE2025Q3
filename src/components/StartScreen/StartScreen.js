import BaseComponent from '@/core/BaseComponent';
import { startScreen } from './StartScreen.module';

export default class StartScreen extends BaseComponent {
  constructor() {
    super({ element: 'div' });
    this.setClasses(startScreen);
  }
}
