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
    const header = new BaseComponent({ tag: 'header', classes: 'header' });
    header.setStyle({ width: '100%', backgroundColor: 'violet' });

    const title = new BaseComponent({ tag: 'h1', classes: 'title', content: 'Header' });
    title.setStyle({ textAlign: 'center' });
    header.appendChildren(title);
    // =================================================================================
    const main = new BaseComponent({ tag: 'main', classes: 'main' });
    main.setStyle({
      width: '100%',
      minHeight: '500px',
      backgroundColor: 'yellow',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    });
    const container = new ContainerComponent();
    const containerButton = new ButtonComponent({ content: 'container' });
    container.setStyle({ maxWidth: '30%' });
    main.appendChildren(container);
    const form = new FormComponent();
    form.setStyle({ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px' });
    container.appendChildren([form, containerButton]);
    const login = new InputComponent();
    login.setType('checkbox');
    const password = new InputComponent();
    password.setId('password');
    const button = new ButtonComponent();
    form.appendChildren([login, password, button]);
    // =================================================================================

    const footer = new BaseComponent({ tag: 'footer', classes: 'footer' });
    footer.setStyle({ width: '100%', minHeight: '50px', backgroundColor: 'brown' });
    // =================================================================================

    this.appendChildren([header, main, footer]);

    // =================================================================================

    console.log(form);
    console.log(form.element);
    console.log(form.parent);
    console.log(form.children);
    console.log(form.root);
    console.log(form.content);
    console.log(form.children[2].content);
    console.log(form.children[1].id);

    form.detach();
    header.appendChildren(form);

    console.log(header);
    console.log(form);
    console.log(container);

    containerButton.setClasses('one');
    containerButton.setClasses(['two', 'three', 'four', 'five']);

    containerButton.removeClasses('five');
    containerButton.removeClasses(['fo', 'four', 'two']);
    containerButton.replaceClasses('one', 'seven');
    containerButton.toggleClasses('three');
    console.log(containerButton.hasClasses('seven'));

    // form.setAttributes({'acto'})
  }
}
