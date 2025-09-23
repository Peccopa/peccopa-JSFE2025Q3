import Component from '@/components/Component';
import { hero, hero_container } from '@/styles.modules';

export default class Hero extends Component {
  constructor(
    props = {
      element: 'section',
      classes: [hero],
      children: [
        new Component({
          element: 'div',
          classes: [hero_container],
          children: [],
        }),
      ],
    }
  ) {
    super(props);
  }
}
