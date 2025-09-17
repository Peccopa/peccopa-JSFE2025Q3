import Component from '@/utils/Component';
import Hero from './sections/Hero';
import Skills from './sections/Skills';
import Portfolio from './sections/Portfolio';
import Video from './sections/Video';
import Price from './sections/Price';
import Contacts from './sections/Contacts';

export default class Main extends Component {
  constructor(
    props = {
      element: 'main',
      classes: ['main'],
      children: [
        new Hero(),
        new Skills(),
        new Portfolio(),
        new Video(),
        new Price(),
        new Contacts(),
      ],
    }
  ) {
    super(props);
  }
}
