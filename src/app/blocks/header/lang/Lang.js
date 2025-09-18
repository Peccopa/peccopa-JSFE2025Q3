import Component from '@/utils/Component';

const en = new Component({
  element: 'span',
  classes: ['lang-en'],
  content: 'en',
});

const slash = new Component({
  element: 'span',
  classes: ['lang-slash'],
  content: '/',
});

const ru = new Component({
  element: 'span',
  classes: ['lang-ru'],
  content: 'ru',
});

const children = [en, slash, ru];

export default class Lang extends Component {
  constructor(
    props = {
      element: 'div',
      classes: ['lang'],
      children,
    }
  ) {
    super(props);
  }
}
