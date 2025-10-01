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
  portfolio_slider_left,
  portfolio_slider_right,
  move_left,
  move_right,
  move_stop,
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

function isMobileDevice() {
  const device =
    /mobile|iphone|ipad|ipod|android|blackberry|mini|windows\sce|palm/i.test(
      navigator.userAgent
    );
  const clip = document.querySelector(`.${portfolio_clip}`);
  if (device) {
    // console.log('mobile');
    clip.style.zIndex = 20;
  } else {
    // console.log('desktop');
    clip.style.zIndex = 1;
  }
}

setInterval(() => {
  isMobileDevice();
}, 1000);

function mouseEnterSlider({ target }) {
  if (target.classList.contains(portfolio_slider_left)) {
    target.nextElementSibling.className = portfolio_clip + ' ' + move_left;
  } else if (target.classList.contains(portfolio_slider_right)) {
    target.previousElementSibling.className = portfolio_clip + ' ' + move_right;
  } else {
    target.className = portfolio_clip + ' ' + move_stop;
  }
}

let x1 = null;

const slider = new Component({
  element: 'div',
  classes: [portfolio_slider],
  children: [
    new Component({
      element: 'div',
      classes: [portfolio_slider_left],
      event: { mouseenter: (event) => mouseEnterSlider(event) },
    }),
    new Component({
      element: 'div',
      classes: [portfolio_clip],
      children: photos,
      event: {
        mouseenter: (event) => mouseEnterSlider(event),
        touchstart: (event) => {
          x1 = event.touches[0].clientX;
        },
        touchmove: (event) => {
          // const element = event.currentTarget;
          // const currentLeft = parseInt(window.getComputedStyle(element).left);
          // let x2 = event.touches[0].clientX;
          // let xDiff = x2 - x1;
          // element.style.left = currentLeft + xDiff + 'px';

          const element = event.currentTarget;
          let x2 = event.touches[0].clientX;
          let xDiff = x2 - x1;
          if (xDiff > 0) {
            element.className = portfolio_clip + ' ' + move_left;
          } else {
            element.className = portfolio_clip + ' ' + move_right;
          }
        },
        touchend: (event) => {
          const element = event.currentTarget;
          element.className = portfolio_clip + ' ' + move_stop;
        },
      },
    }),
    new Component({
      element: 'div',
      classes: [portfolio_slider_right],
      event: { mouseenter: (event) => mouseEnterSlider(event) },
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
