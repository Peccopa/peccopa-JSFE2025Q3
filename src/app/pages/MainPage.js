import Component from '@/utils/Component';
import Header from '@/blocks/header/Header';
import Main from '@/blocks/main/Main';
import Footer from '@/blocks/footer/Footer';

export default class MainPage extends Component {
  constructor(
    props = {
      element: 'div',
      classes: ['main-page'],
      children: [new Header(), new Main(), new Footer()],
    }
  ) {
    super(props);
  }
}
