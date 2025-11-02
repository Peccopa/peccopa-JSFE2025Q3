import Component from '@/components/Component';
import MainPage from '@/pages/MainPage';
import { app } from '@/styles.modules';

export default class App extends Component {
  appState = {
    popupWindow: null,
    keyboardStatus: 'playing',
    isPlaying: false,
  };

  constructor(
    props = {
      element: 'div',
      classes: [app],
      children: [new MainPage()],
    }
  ) {
    super(props);
  }
}
