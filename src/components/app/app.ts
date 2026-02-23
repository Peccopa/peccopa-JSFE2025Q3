import type { BaseComponentProps } from '@/core/components/BaseComponent/BaseComponent.types';
import BaseComponent from '@/core/components/BaseComponent/BaseComponent';
import styles from './app.module.scss';
import '@/styles/global.scss';
import { FormComponent } from '@/core/components/FormComponent';
import { InputComponent } from '@/core/components/InputComponent';
import { ButtonComponent } from '@/core/components/ButtonComponent';
import { ContainerComponent } from '@/core/components/ContainerComponent';

export default class App extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      classes: styles.app,
      ...props,
    });

    this.render();
  }

  // eslint-disable-next-line max-lines-per-function
  private render() {
    // const header = new BaseComponent({ tag: 'header', classes: 'header' });
    // header.setStyle({ width: '100%', backgroundColor: 'violet' });
    // const title = new BaseComponent({ tag: 'h1', classes: 'title', content: 'Header' });
    // title.setStyle({ textAlign: 'center' });
    // header.appendChildren(title);
    // // =================================================================================
    // const main = new BaseComponent({ tag: 'main', classes: 'main' });
    // main.setStyle({
    //   width: '100%',
    //   minHeight: '500px',
    //   backgroundColor: 'yellow',
    //   display: 'flex',
    //   justifyContent: 'center',
    //   alignItems: 'center',
    // });
    // const container = new ContainerComponent();
    // const containerButton = new ButtonComponent({ content: 'container' });
    // container.setStyle({ maxWidth: '30%' });
    // main.appendChildren(container);
    // const form = new FormComponent();
    // form.setStyle({ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px' });
    // container.appendChildren([form, containerButton]);
    // const login = new InputComponent();
    // login.setType('checkbox');
    // const password = new InputComponent();
    // password.setId('password');
    // const button = new ButtonComponent();
    // form.appendChildren([login, password, button]);
    // // =================================================================================
    // const footer = new BaseComponent({ tag: 'footer', classes: 'footer' });
    // footer.setStyle({ width: '100%', minHeight: '50px', backgroundColor: 'brown' });
    // // =================================================================================
    // this.appendChildren([header, main, footer]);
    // // =================================================================================
    // console.log(form);
    // console.log(form.element);
    // console.log(form.parent);
    // console.log(form.children);
    // console.log(form.root);
    // console.log(form.content);
    // console.log(form.children[2].content);
    // console.log(form.children[1].id);
    // // form.detach();
    // // header.appendChildren(form);
    // console.log(header);
    // console.log(form);
    // console.log(container);
    // containerButton.setClasses('one');
    // containerButton.setClasses(['two', 'three', 'four', 'five']);
    // containerButton.removeClasses('five');
    // containerButton.removeClasses(['fo', 'four', 'two']);
    // containerButton.replaceClasses('one', 'seven');
    // containerButton.toggleClasses('three');
    // console.log(containerButton.hasClasses('seven'));
    // container.setId('111');
    // const parent = form.findParentById('111');
    // console.log(parent);
    const click = { click: () => console.log('click') };
    const component = new BaseComponent({
      id: 'test-component',
      content: 'Hello',
      listeners: click,
    });
    this.appendChildren(component);
    component.setListeners(click);
    component.setListeners(click);

    // component.setClasses('my-class');
    // console.assert(component.hasClasses('my-class'), 'setClasses / hasClasses failed');

    // component.toggleClasses('my-class');
    // console.assert(!component.hasClasses('my-class'), 'toggleClasses failed');

    // component.replaceClasses('my-class', 'new-class');
    // console.assert(component.hasClasses('new-class'), 'replaceClasses failed');

    // component.removeClasses('new-class');
    // console.assert(!component.hasClasses('new-class'), 'removeClasses failed');

    // component.setAttributes({ 'data-test': '123', role: 'button' });
    // console.assert(component.hasAttribute('data-test'), 'setAttributes / hasAttribute failed');

    // component.toggleAttributes('data-test');
    // console.assert(!component.hasAttribute('data-test'), 'toggleAttributes failed');

    // component.removeAttributes('role');
    // console.assert(!component.hasAttribute('role'), 'removeAttributes failed');

    // component.setContent('New Content');
    // console.assert(component.content === 'New Content', 'setContent failed');

    // component.clearContent();
    // console.assert(component.content === '', 'clearContent failed');

    // component.setId('new-id');
    // console.assert(component.id === 'new-id', 'setId failed');

    // component.setTitle('Tooltip');
    // console.assert(component.element!.title === 'Tooltip', 'setTitle failed');

    // const child = new BaseComponent({ id: 'child' });
    // component.setChildren(child);
    // console.assert(component.children.includes(child), 'setChildren failed');

    // const anotherChild = new BaseComponent({ id: 'child2' });
    // component.appendChildren(anotherChild);
    // console.assert(component.children.includes(anotherChild), 'appendChildren failed');

    // component.detachChildren(child);
    // console.assert(!component.children.includes(child), 'detachChildren failed');

    // component.destroyChildren();
    // console.assert(component.children.length === 0, 'destroyChildren failed');

    // let clicked = false;
    // component.setListeners({
    //   click: () => {
    //     clicked = true;
    //   },
    // });

    // component.element!.click();
    // console.assert(clicked, 'setListeners / event handling failed');

    // component.removeListeners();
    // clicked = false;
    // component.element!.click();
    // console.assert(!clicked, 'removeListeners failed');

    // component.setStyle({ color: 'red' });
    // console.assert(component.element!.style.color === 'red', 'setStyle failed');

    // component.removeStyle('color');
    // console.assert(component.element!.style.color === '', 'removeStyle failed');

    // component.hide(false);
    // console.assert(component.element!.style.display === 'none', 'hide failed');

    // component.show(false);
    // console.assert(component.element!.style.display !== 'none', 'show failed');
  }
}
