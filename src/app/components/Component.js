export default class Component {
  #element = null;
  #children = [];
  #parent = null;

  constructor(props) {
    const { element, namespace, parent, ...rest } = props;
    if (!element) {
      throw new Error('Element is not created. Provide a valid `element`');
    } else {
      this.createElement(element, namespace);
      if (parent) this.#parent = parent;
      Object.entries(rest).forEach(([key, value]) => {
        const method = `set${key[0].toUpperCase()}${key.slice(1)}`;
        const handler = this[method];
        if (handler) handler.call(this, value);
      });
    }
  }

  // === GETTERS ===
  get element() {
    return this.#element;
  }

  get children() {
    return this.#children;
  }

  get parent() {
    return this.#parent;
  }

  get root() {
    let current = this;
    while (current.#parent) {
      current = current.#parent;
    }
    return current;
  }

  // === METHODS ===
  createElement(element, namespace) {
    this.#element = namespace
      ? document.createElementNS(namespace, element)
      : document.createElement(element);
    return this.#element;
  }

  setListeners(listeners) {
    const arr = Object.entries(listeners);
    arr.forEach((e) => {
      this.#element?.addEventListener(e[0], e[1]);
    });
    return this.#element;
  }

  setClasses(classes) {
    if (typeof classes === 'string') {
      this.#element?.classList.add(classes);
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
    child.#parent = this;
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

  findParent(className) {
    let current = this.#parent;
    while (current) {
      if (current.constructor.name === className) {
        return current;
      }
      current = current.parent;
    }
    return null;
  }

  findChild(className) {
    for (const child of this.#children) {
      if (child.constructor.name === className) {
        return child;
      }
      const found = child.findChild(className);
      if (found) return found;
    }
    return null;
  }

  remove() {
    // Удаляем элемент из DOM, если он есть
    if (this.#element && this.#element.parentNode) {
      this.#element.parentNode.removeChild(this.#element);
    }
    // Удаляем ссылку на этот компонент из массива детей родителя
    if (this.#parent) {
      const index = this.#parent.children.indexOf(this);
      if (index !== -1) {
        this.#parent.children.splice(index, 1);
      }
    }
    // Очищаем детей (если нужно рекурсивно)
    this.#children.forEach((child) => child.remove());
    this.#children = [];
    // Очищаем ссылки
    this.#parent = null;
    this.#element = null;
  }
}
