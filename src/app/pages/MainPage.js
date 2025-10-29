import Component from '@/components/Component';
import Header from '@/pages/main-page/header/Header';
import Main from '@/pages/main-page/main/Main';
import Footer from '@/pages/main-page/footer/Footer';
import { main_page } from '@/styles.modules';

export default class MainPage extends Component {
  constructor(
    props = {
      element: 'div',
      classes: [main_page],
      children: [new Header(), new Main(), new Footer()],
    }
  ) {
    super(props);
  }
}
