import Component from '@/components/Component';
import Title from '@/components/title/Title';
import {
  faq,
  faq_container,
  faq_header,
  faq_header_text,
  faq_list,
  faq_item,
  faq_item_title,
  faq_item_text,
} from '@/styles.modules';
import { list as listOfQuestions } from './list';

const localStorageObject = { openAccordionElement: 0 };

function createFaqItems(faqList, { openAccordionElement }) {
  const opened = openAccordionElement ?? 0;
  return faqList.map(({ question, answer }, index) => {
    let object = null;
    if (index === opened) {
      object = { open: '' };
    }
    return new Component({
      element: 'details',
      // name: 'faq',
      classes: [faq_item],
      attributes: object,
      children: [
        new Component({
          element: 'summary',
          classes: [faq_item_title],
          content: question,
        }),
        new Component({
          element: 'p',
          classes: [faq_item_text],
          content: answer,
        }),
      ],
    });
  });
}

const faqList = new Component({
  element: 'div',
  classes: [faq_list],
  children: createFaqItems(listOfQuestions, localStorageObject),
});

const faqHeader = new Component({
  element: 'header',
  classes: [faq_header],
  children: [
    new Title('h2', 'Frequently Asked Questions'),
    new Component({
      element: 'p',
      classes: [faq_header_text],
      content: 'Everything You Wanted to Ask (and a Bit More)',
    }),
  ],
});

export default class Faq extends Component {
  constructor(
    props = {
      id: 'faq',
      element: 'section',
      classes: [faq],
      children: [
        new Component({
          element: 'div',
          classes: [faq_container],
          children: [faqHeader, faqList],
        }),
      ],
    }
  ) {
    super(props);
  }
}
