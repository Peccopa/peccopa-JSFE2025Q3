// source,
// href,
// type,
// alt,
// name,
// htmlFor,
// placeholder,

// if (parent) this.setParent(parent);

// if (source) this.setSrc(source);
// if (href) this.setHref(href);
// if (type) this.setType(type);
// if (alt) this.setAlt(alt);
// if (name) this.setName(name);
// if (htmlFor) this.setFor(htmlFor);
// if (placeholder) this.setPlaceholder(placeholder);

// setSrc(source: string) {
//   if (
//     this.#element instanceof HTMLImageElement ||
//     this.#element instanceof HTMLIFrameElement ||
//     this.#element instanceof HTMLScriptElement
//   )
//     this.#element.src = source;
//   return this;
// }

// setHref(href: string) {
//   if (
//     this.#element instanceof HTMLAnchorElement ||
//     this.#element instanceof HTMLLinkElement ||
//     this.#element instanceof HTMLAreaElement ||
//     this.#element instanceof HTMLBaseElement
//   ) {
//     this.#element.href = href;
//   }
//   return this;
// }

// setType(type: string) {
//   if (
//     this.#element instanceof HTMLInputElement ||
//     this.#element instanceof HTMLButtonElement ||
//     this.#element instanceof HTMLScriptElement ||
//     this.#element instanceof HTMLLinkElement
//   ) {
//     this.#element.type = type;
//   }
//   return this;
// }

// setAlt(alt: string) {
//   if (this.#element instanceof HTMLImageElement || this.#element instanceof HTMLAreaElement) {
//     this.#element.alt = alt;
//   }
//   return this;
// }

// setName(name: string) {
//   if (
//     this.#element instanceof HTMLInputElement ||
//     this.#element instanceof HTMLButtonElement ||
//     this.#element instanceof HTMLSelectElement ||
//     this.#element instanceof HTMLTextAreaElement ||
//     this.#element instanceof HTMLFormElement ||
//     this.#element instanceof HTMLFrameElement
//   ) {
//     this.#element.name = name;
//   }
//   return this;
// }

// setFor(value: string) {
//   if (this.#element instanceof HTMLLabelElement) {
//     this.#element.htmlFor = value;
//   }
//   return this;
// }

// setPlaceholder(placeholder: string) {
//   if (this.#element instanceof HTMLInputElement || this.#element instanceof HTMLTextAreaElement) {
//     this.#element.placeholder = placeholder;
//   }
//   return this;
// }

// show() {
//   this.removeClasses('hidden');
//   this.setClasses('visible');
// }

// hide() {
//   this.removeClasses('visible');
//   this.setClasses('hidden');
// }
