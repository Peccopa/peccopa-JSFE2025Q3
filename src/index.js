import App from '@/components/App/App';
import { showIntroModal } from './utils/showIntroModal'; // убрать

const app = new App();
document.body.append(app.element);

window.addEventListener('load', () => {
  showIntroModal(); // убрать
  app.show();
});
