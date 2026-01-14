import App from './components/app/app';

const app = new App({ parent: null });
if (app.element) document.body.append(app.element);

window.addEventListener('load', () => {
  app.show();
});
