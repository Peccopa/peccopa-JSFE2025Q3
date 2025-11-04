import App from './components/App/App';
// import { visible } from './styles/states.module.scss';
import './styles/states.scss';

const app = new App();
document.body.append(app.element);

window.addEventListener('load', () => {
  app.setClasses('visible');
});
