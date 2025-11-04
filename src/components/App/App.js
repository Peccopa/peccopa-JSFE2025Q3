import BaseComponent from '@/core/BaseComponent';
import { app } from './App.module';

export default class App extends BaseComponent {
  constructor(
    props = {
      element: 'div',
      classes: app,
    }
  ) {
    super(props);
  }
}
