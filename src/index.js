import App from '@/components/App/App';

const app = new App(null);
document.body.append(app.element);

window.addEventListener('load', () => {
  app.showApp();
});
