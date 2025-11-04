import App from '@/components/App/App';
import '@/styles/states.scss';

const app = new App();
document.body.append(app.element);

window.addEventListener('load', () => {
  app.show();
});
