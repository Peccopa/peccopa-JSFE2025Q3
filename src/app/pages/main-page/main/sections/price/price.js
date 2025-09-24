import Component from '@/components/Component';
import { price, price_container } from '@/styles.modules';

export default class Price extends Component {
  constructor(
    props = {
      id: 'price',
      element: 'section',
      classes: [price],
      children: [
        new Component({
          element: 'div',
          classes: [price_container],
          children: [],
        }),
      ],
    }
  ) {
    super(props);
  }
}
