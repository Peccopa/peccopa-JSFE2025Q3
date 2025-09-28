import Component from '@/components/Component';
import Title from '@/components/title/Title';
import {
  price,
  price_container,
  price_header,
  price_text,
  price_cards,
} from '@/styles.modules';

import Card from '@/components/card/Card';
import { cards } from './cards';

const header = new Component({
  element: 'header',
  classes: [price_header],
  children: [
    new Title('h2', 'Packages & Pricing', 'dark'),
    new Component({
      element: 'p',
      classes: [price_text],
      content:
        'Choose the package that suits your story. All options are customizable to your needs.',
    }),
  ],
});

const priceCards = new Component({
  element: 'div',
  classes: [price_cards],
  children: cards.map((card) => {
    return new Card(card);
  }),
});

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
          children: [header, priceCards],
        }),
      ],
    }
  ) {
    super(props);
  }
}
