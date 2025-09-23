import Component from '@/components/Component';
import Hero from './sections/hero/Hero';
import About from './sections/about/About';
import Portfolio from './sections/portfolio/Portfolio';
import Price from './sections/price/price';
import Faq from './sections/faq/Faq';
import { main } from '@/styles.modules';

export default class Main extends Component {
  constructor(
    props = {
      element: 'main',
      classes: [main],
      children: [
        new Hero(),
        new About(),
        new Portfolio(),
        new Price(),
        new Faq(),
      ],
    }
  ) {
    super(props);
  }
}
