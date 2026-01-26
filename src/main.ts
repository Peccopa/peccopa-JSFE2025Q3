import App from './components/app/app';

const app = new App();
app.hide();

if (app.element) document.body.append(app.element);

window.addEventListener('load', () => {
  app.show();
});
