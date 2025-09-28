import Component from '@/components/Component';
import Title from '@/components/title/Title';
import {
  portfolio,
  portfolio_container,
  portfolio_header,
  portfolio_text,
  portfolio_slider,
  portfolio_clip,
  portfolio_photo,
} from '@/styles.modules';

const photos = Array.from({ length: 12 }).map(() => {
  return new Component({
    element: 'div',
    classes: [portfolio_photo],
    title: 'Portfolio photo',
  });
});

const header = new Component({
  element: 'header',
  classes: [portfolio_header],
  children: [
    new Title('h2', 'my portfolio'),
    new Component({
      element: 'p',
      content:
        'Every shoot is a story. Here you’ll find portraits, love stories, family sessions, and more.',
      classes: [portfolio_text],
    }),
  ],
});

const slider = new Component({
  element: 'div',
  classes: [portfolio_slider],
  children: [
    new Component({
      element: 'div',
      classes: [portfolio_clip],
      children: photos,
    }),
  ],
});

export default class Portfolio extends Component {
  constructor(
    props = {
      id: 'portfolio',
      element: 'section',
      classes: [portfolio],
      children: [
        new Component({
          element: 'div',
          classes: [portfolio_container],
          children: [header, slider],
        }),
      ],
    }
  ) {
    super(props);
  }
}
