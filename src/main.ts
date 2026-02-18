import App from './components/app/app';
import BaseComponent from './core/components/baseComponent';
import { ButtonComponent } from './core/components/buttonComponent';
import { InputComponent } from './core/components/InputComponent';

const app = new App();
app.hide();

if (app.element) document.body.append(app.element);

window.addEventListener('load', () => {
  app.show();
  const input = new InputComponent({ title: 'Title', name: '1', id: '1' });
  const test = new BaseComponent({});
  test.setAttributes({ style: 'width:100px; height: 50px; background-color: red' });
  test.setAttributes({ id: '1' });
  console.log(app);
  console.log(test);
  app.setChildren([test, input]);
  test.hide();
  test.show();
  test.hide();
  test.show();
  const button = new ButtonComponent();
  app.setChild(button);
});
