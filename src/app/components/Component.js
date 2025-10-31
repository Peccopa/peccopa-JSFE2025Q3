export default class Component {
  #element = null;
  #children = [];

  constructor(props) {
    const { element, namespace, ...rest } = props;
    if (!element) {
      throw new Error('Element is not created. Provide a valid `element`');
    } else {
      this.createElement(element, namespace);
      Object.entries(rest).forEach(([key, value]) => {
        const method = `set${key[0].toUpperCase()}${key.slice(1)}`;
        const handler = this[method];
        if (handler) handler.call(this, value);
      });
    }
  }

  get element() {
    return this.#element;
  }

  get children() {
    return this.#children;
  }

  createElement(element, namespace) {
    if (namespace) {
      this.#element = document.createElementNS(namespace, element);
      return this.#element;
    } else {
      this.#element = document.createElement(element);
      return this.#element;
    }
  }

  setListeners(listeners) {
    const arr = Object.entries(listeners);
    arr.forEach((e) => {
      this.#element.addEventListener(e[0], e[1]);
    });
    return this.#element;
  }

  setClasses(classes) {
    if (typeof classes === 'string') {
      this.#element.classList.add(classes);
    } else if (Array.isArray(classes)) {
      classes.forEach((c) => this.#element.classList.add(c));
    }
    return this.#element;
  }

  removeClasses(classes) {
    if (typeof classes === 'string') {
      this.#element.classList.remove(classes);
    } else if (Array.isArray(classes)) {
      classes.forEach((c) => this.#element.classList.remove(c));
    }
    return this.#element;
  }

  setAttributes(attributes) {
    if (!attributes) return;
    Object.entries(attributes).forEach(([key, value]) =>
      this.#element.setAttribute(key, value)
    );
    return this.#element;
  }

  setChildren(children) {
    children.forEach((child) => this.setChild(child));
    return this.#element;
  }

  setChild(child) {
    this.#element.append(child.element);
    this.#children.push(child);
    return this.#element;
  }

  setContent(content) {
    this.#element.textContent = content;
    return this.#element;
  }

  setHref(href) {
    this.#element.href = href;
    return this.#element;
  }

  setType(type) {
    this.#element.type = type;
    return this.#element;
  }

  setPlaceholder(placeholder) {
    this.#element.placeholder = placeholder;
    return this.#element;
  }

  setName(name) {
    this.#element.name = name;
    return this.#element;
  }

  setSrc(src) {
    this.#element.src = src;
    return this.#element;
  }

  setAlt(alt) {
    this.#element.alt = alt;
    return this.#element;
  }

  setTitle(title) {
    this.#element.title = title;
    return this.#element;
  }

  setId(id) {
    this.#element.id = id;
    return this.#element;
  }
}
