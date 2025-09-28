import App from './app/App';

const app = new App();
document.body.append(app.element);
setTimeout(() => {
  app.element.style.opacity = 1;
}, 600);
