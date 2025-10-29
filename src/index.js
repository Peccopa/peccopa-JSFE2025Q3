import App from './app/App';
import { opacity_1 } from '@/styles.modules';

const app = new App();
document.body.append(app.element);

setTimeout(() => {
  app.element.classList.add(opacity_1);
}, 600);
