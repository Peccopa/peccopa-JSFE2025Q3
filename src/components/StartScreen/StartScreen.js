import BaseComponent from '@/core/BaseComponent';
import { screen } from './StartScreen.module';

export default class StartScreen extends BaseComponent {
  constructor(props) {
    super({
      element: 'div',
      classes: screen,
      ...props,
    });
  }
}
