import App from './components/App/App';

const app = new App();
if (app.element) document.body.append(app.element);

window.addEventListener('load', () => {
  app.show();
});
