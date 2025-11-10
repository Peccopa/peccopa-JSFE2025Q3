import appStore from '@/core/appStore';
import { dispatch } from '@/core/dispatcher';
import BaseComponent from '@/core/BaseComponent';
import StartScreen from '@/components/StartScreen/StartScreen';
import { app } from './App.module';
import '@/styles/global';

export default class App extends BaseComponent {
  constructor(props) {
    super({
      element: 'div',
      classes: [app, 'hidden'],
      id: 'app',
      ...props,
    });

    this.startScreen = new StartScreen({ parent: this });
    this.setChildren([this.startScreen]);

    this.unsubscribe = appStore.subscribe(this.handleVisibilityChange);
  }

  showApp() {
    dispatch({ type: 'visible_true' });
  }

  hideApp() {
    dispatch({ type: 'visible_false' });
  }

  handleVisibilityChange = (state) => {
    if (state.visible) {
      this.show();
    } else {
      this.hide();
    }
  };

  onUnmount() {
    this.unsubscribe?.();
  }
}
