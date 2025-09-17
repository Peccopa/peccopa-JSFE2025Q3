import Component from '@/utils/Component';
import MainPage from '@/pages/MainPage';

export default class App extends Component {
  constructor(
    props = {
      element: 'div',
      classes: ['app'],
      children: [new MainPage()],
    }
  ) {
    super(props);
  }
}
