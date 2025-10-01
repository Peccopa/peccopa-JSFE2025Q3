import App from './app/App';
import { opacity_1 } from '@/styles.modules';

const app = new App();
document.body.append(app.element);
setTimeout(() => {
  app.element.classList.add(opacity_1);
  // console.log(
  //   '\x1b[36m%s\x1b[0m',
  //   ' All HTML elements of this website were created using `createElement()`, which is why the `index.html` file is empty. To check the validity of the HTML markup, it is logged in the console. Click "Copy" at the bottom and paste it into a validator.'
  // );

  // const str = new XMLSerializer().serializeToString(document);
  // console.log(str);
}, 600);
