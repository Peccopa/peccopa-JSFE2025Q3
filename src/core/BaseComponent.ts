import type { BaseComponentProps, ListenersMap, AttributesMap } from '../types/components';

export default class BaseComponent {
  // === PRIVATE FIELDS ===
  #element: HTMLElement | null = null;

  #parent: BaseComponent | null = null;

  #children: BaseComponent[] = [];

  #listeners: Array<{ event: string; handler: EventListener }> = [];

  subscriptions: (() => void)[] = [];

  // === CONSTRUCTOR ===
  constructor({
    tag,
    parent,
    children,
    classes,
    listeners,
    attributes,
    content,
    id,
    title,
    src,
    href,
    type,
    alt,
    name,
    lfor,
    placeholder,
  }: BaseComponentProps) {
    if (tag) this.createElement(tag);
    if (parent) this.setParent(parent);
    if (children) this.setChildren(children);
    if (classes) this.setClasses(classes);
    if (listeners) this.setListeners(listeners);
    if (attributes) this.setAttributes(attributes);
    if (content) this.setContent(content);
    if (id) this.setId(id);
    if (title) this.setTitle(title);
    if (src) this.setSrc(src);
    if (href) this.setHref(href);
    if (type) this.setType(type);
    if (alt) this.setAlt(alt);
    if (name) this.setName(name);
    if (lfor) this.setFor(lfor);
    if (placeholder) this.setPlaceholder(placeholder);
  }

  // === GETTERS ===
  get element(): HTMLElement | null {
    return this.#element;
  }

  get parent(): BaseComponent | null {
    return this.#parent;
  }

  get children(): BaseComponent[] {
    return this.#children;
  }

  get root(): BaseComponent {
    return this.#parent ? this.#parent.root : this;
  }

  get content(): string {
    return this.element?.textContent || '';
  }

  get id(): string {
    return this.element?.id || '';
  }

  // === SETTERS ===
  setContent(content: string | number | Node) {
    if (!this.#element) return this;

    if (content instanceof Node) {
      this.#element.textContent = '';
      this.#element.appendChild(content);
    } else {
      this.#element.textContent = String(content);
    }

    return this;
  }

  setId(id: string) {
    if (this.#element) this.#element.id = id;
    return this;
  }

  setTitle(title: string) {
    if (this.#element) this.#element.title = title;
    return this;
  }

  setSrc(src: string) {
    if (
      this.#element instanceof HTMLImageElement ||
      this.#element instanceof HTMLIFrameElement ||
      this.#element instanceof HTMLScriptElement
    )
      this.#element.src = src;
    return this;
  }

  setHref(href: string) {
    if (
      this.#element instanceof HTMLAnchorElement ||
      this.#element instanceof HTMLLinkElement ||
      this.#element instanceof HTMLAreaElement ||
      this.#element instanceof HTMLBaseElement
    ) {
      this.#element.href = href;
    }
    return this;
  }

  setType(type: string) {
    if (
      this.#element instanceof HTMLInputElement ||
      this.#element instanceof HTMLButtonElement ||
      this.#element instanceof HTMLScriptElement ||
      this.#element instanceof HTMLLinkElement
    ) {
      this.#element.type = type;
    }
    return this;
  }

  setAlt(alt: string) {
    if (this.#element instanceof HTMLImageElement || this.#element instanceof HTMLAreaElement) {
      this.#element.alt = alt;
    }
    return this;
  }

  setName(name: string) {
    if (
      this.#element instanceof HTMLInputElement ||
      this.#element instanceof HTMLButtonElement ||
      this.#element instanceof HTMLSelectElement ||
      this.#element instanceof HTMLTextAreaElement ||
      this.#element instanceof HTMLFormElement ||
      this.#element instanceof HTMLFrameElement
    ) {
      this.#element.name = name;
    }
    return this;
  }

  setFor(value: string) {
    if (this.#element instanceof HTMLLabelElement) {
      this.#element.htmlFor = value;
    }
    return this;
  }

  setPlaceholder(placeholder: string) {
    if (this.#element instanceof HTMLInputElement || this.#element instanceof HTMLTextAreaElement) {
      this.#element.placeholder = placeholder;
    }
    return this;
  }

  // === CREATION ===
  createElement(tag: string) {
    this.#element = document.createElement(tag);
    return this;
  }

  setParent(parent: BaseComponent | null) {
    this.#parent = parent;
    return this;
  }

  // === LISTENERS ===
  setListeners(listeners: ListenersMap) {
    Object.entries(listeners).forEach(([event, handler]) => {
      this.#element?.addEventListener(event, handler);
      this.#listeners.push({ event, handler });
    });
    return this;
  }

  removeListeners() {
    this.#listeners.forEach(({ event, handler }) =>
      this.#element?.removeEventListener(event, handler),
    );
    this.#listeners = [];
    return this;
  }

  // === CLASSES ===
  setClasses(classes: string[] | string) {
    const arr = Array.isArray(classes) ? classes : [classes];
    this.#element?.classList.add(...arr);
    return this;
  }

  removeClasses(classes: string[] | string) {
    const arr = Array.isArray(classes) ? classes : [classes];
    this.#element?.classList.remove(...arr);
    return this;
  }

  toggleClasses(classes: string[] | string, force?: boolean) {
    const arr = Array.isArray(classes) ? classes : [classes];
    arr.forEach((cls) => this.#element?.classList.toggle(cls, force));
    return this;
  }

  // === ATTRIBUTES ===
  setAttributes(attributes: AttributesMap) {
    if (!attributes || !this.#element) return this;
    Object.entries(attributes).forEach(([key, value]) => {
      if (value === false || value === null || value === undefined) {
        this.#element?.removeAttribute(key);
      } else {
        this.#element?.setAttribute(key, String(value));
      }
    });

    return this;
  }

  // === CHILDREN ===
  setChildren(children: BaseComponent[]) {
    const fragment = document.createDocumentFragment();
    children.forEach((child) => {
      if (child.element) fragment.appendChild(child.element);
      this.#children.push(child);
      child.setParent(this);
    });
    this.#element?.appendChild(fragment);
    return this;
  }

  setChild(child: BaseComponent) {
    if (this.#element && child.element) this.#element.append(child.element);
    this.#children.push(child);
    child.setParent(this);
    return this;
  }

  removeChild(child: BaseComponent) {
    const index = this.#children.indexOf(child);
    if (index !== -1) {
      child.remove();
      this.#children.splice(index, 1);
    }
    return this;
  }

  removeChildren() {
    const children = [...this.#children];
    this.#children = [];
    children.forEach((child) => child.remove());
    return this;
  }

  // === REMOVE COMPONENT ===
  remove() {
    this.removeListeners();

    this.subscriptions.forEach((unsubscribe) => unsubscribe());
    this.subscriptions = [];

    const children = [...this.#children];
    this.#children = [];
    children.forEach((child) => child.remove());

    this.#element?.remove();

    if (this.#parent) {
      const index = this.#parent.children.indexOf(this);
      if (index !== -1) {
        this.#parent.children.splice(index, 1);
      }
    }

    this.#parent = null;
    this.#element = null;
  }

  // === SEARCH ===
  findParent<T extends BaseComponent, A extends unknown[] = []>(
    Class: new (...args: A) => T,
  ): T | null {
    let current = this.parent;
    while (current) {
      if (current instanceof Class) return current as T;
      current = current.parent;
    }
    return null;
  }

  findChild<T extends BaseComponent, A extends unknown[] = []>(
    Class: new (...args: A) => T,
  ): T | null {
    return this.#children.reduce<T | null>((acc, child) => {
      if (acc) return acc;
      if (child instanceof Class) return child as T;
      return child.findChild(Class);
    }, null);
  }

  // === VISIBILITY ===
  show() {
    this.removeClasses('hidden');
    this.setClasses('visible');
  }

  hide() {
    this.removeClasses('visible');
    this.setClasses('hidden');
  }
}
