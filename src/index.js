import App from '@/components/App/App';

const app = new App();
document.body.append(app.element);

window.addEventListener('load', () => {
  app.showApp();
});
