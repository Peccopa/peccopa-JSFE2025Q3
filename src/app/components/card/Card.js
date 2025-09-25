import Component from '@/components/Component';
import Title from '@/components/title/Title';
import Button from '@/components/button/Button';
import {
  price_card,
  price_card_text,
  price_card_list,
  price_card_top,
  price_card_bottom,
  price_card_list_item,
} from '@/styles.modules';

export default class Card extends Component {
  #element = null;

  constructor(
    card,
    props = {
      element: 'div',
      classes: [price_card],
    }
  ) {
    super(props);
    this.#element = this;
    this.createPriceCard(card);
  }

  createPriceCard(card) {
    const title = new Title('h3', card.title, 'dark');
    const cost = new Title('h4', card.cost, 'dark');
    const button = new Button();
    const text = new Component({
      element: 'p',
      classes: [price_card_text],
      content: card.text,
    });

    const list = new Component({
      element: 'ul',
      classes: [price_card_list],
      children: card.items.map((e) => {
        return new Component({
          element: 'li',
          classes: [price_card_list_item],
          content: e,
        });
      }),
    });

    const cardTop = new Component({
      element: 'div',
      classes: [price_card_top],
      children: [title, list, cost],
    });

    const cardBottom = new Component({
      element: 'div',
      classes: [price_card_bottom],
      children: [text, button],
    });

    this.#element.appendChildren([cardTop, cardBottom]);
    return this.#element;
  }
}
