export default class Component {
  #element = null;
  #children = [];

  constructor(props) {
    const { element, classes, content, children, attributes, namespace, href } =
      props;
    if (element) this.createElement(element);
    if (namespace && element) this.createElementNS(namespace, element);
    if (classes) this.setClasses(classes);
    if (children) this.appendChildren(children);
    if (attributes) this.setAttributes(attributes);
    if (content) this.setTextContent(content);
    if (href) this.setHref(href);
  }

  get element() {
    return this.#element;
  }

  get children() {
    return this.#children;
  }

  createElement(element) {
    this.#element = document.createElement(element);
    return this.#element;
  }

  createElementNS(namespace, element) {
    this.#element = document.createElementNS(namespace, element);
    return this.#element;
  }

  setClasses(classes) {
    classes.forEach((c) => this.#element.classList.add(c));
    return this.#element;
  }

  setAttributes(attributes) {
    Object.entries(attributes).forEach(([key, value]) =>
      this.#element.setAttribute(key, value)
    );
    return this.#element;
  }

  appendChildren(children) {
    children.forEach((child) => this.appendChild(child));
    return this.#element;
  }

  appendChild(child) {
    this.#element.append(child.element);
    this.#children.push(child);
    return this.#element;
  }

  setTextContent(content) {
    this.#element.textContent = content;
  }

  setHref(href) {
    this.#element.href = href;
  }
}
