import Component from '@/components/Component';
import { about, about_container } from '@/styles.modules';
import { cards as children } from './cards/cards';

export default class About extends Component {
  constructor(
    props = {
      id: 'about',
      element: 'section',
      classes: [about],
      children: [
        new Component({
          element: 'div',
          classes: [about_container],
          children,
        }),
      ],
    }
  ) {
    super(props);
  }
}
