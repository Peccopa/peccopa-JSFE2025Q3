/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/app/App.js":
/*!************************!*\
  !*** ./src/app/App.js ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ App)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _pages_MainPage__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/pages/MainPage */ "./src/app/pages/MainPage.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");




class App extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.app],
      children: [new _pages_MainPage__WEBPACK_IMPORTED_MODULE_1__["default"]()],
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/components/Component.js":
/*!*****************************************!*\
  !*** ./src/app/components/Component.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Component)
/* harmony export */ });
class Component {
  #element = null;
  #children = [];

  constructor(props) {
    const {
      element,
      classes,
      content,
      children,
      attributes,
      src,
      alt,
      namespace,
      href,
      type,
      placeholder,
      name,
      event,
      title,
      id,
    } = props;
    if (element) this.createElement(element);
    if (namespace && element) this.createElementNS(namespace, element);
    if (event) this.addListener(event);
    if (classes) this.setClasses(classes);
    if (children) this.appendChildren(children);
    if (attributes) this.setAttributes(attributes);
    if (content) this.setTextContent(content);
    if (placeholder) this.setPlaceholder(placeholder);
    if (type) this.setType(type);
    if (name) this.setName(name);
    if (href) this.setHref(href);
    if (src) this.setSrc(src);
    if (alt) this.setAlt(alt);
    if (title) this.setTitle(title);
    if (id) this.setId(id);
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
    if (typeof classes === 'string') {
      this.#element.classList.add(classes);
    } else if (Array.isArray(classes)) {
      classes.forEach((c) => this.#element.classList.add(c));
    }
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

  addListener(event) {
    const events = Object.entries(event);
    events.forEach((e) => {
      this.#element.addEventListener(e[0], e[1]);
    });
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


/***/ }),

/***/ "./src/app/components/anchor/Anchor.js":
/*!*********************************************!*\
  !*** ./src/app/components/anchor/Anchor.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Anchor)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");



class Anchor extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    content = 'link',
    href = '#',
    modifier = '',
    classes = `${_styles_modules__WEBPACK_IMPORTED_MODULE_1__.anchor}${modifier && '_' + modifier}`
  ) {
    super({ element: 'a', content, classes, href });
  }
}


/***/ }),

/***/ "./src/app/components/burger/Burger.js":
/*!*********************************************!*\
  !*** ./src/app/components/burger/Burger.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Burger)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");



const topLine = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'div',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.burger_top_line],
});

const btmLine = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'div',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.burger_btm_line],
});

class Burger extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    event,
    props = {
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.burger],
      children: [topLine, btmLine],
    }
  ) {
    super({ event, ...props });
  }
}


/***/ }),

/***/ "./src/app/components/button/Button.js":
/*!*********************************************!*\
  !*** ./src/app/components/button/Button.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Button)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");



class Button extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    content = 'book now',
    modifier = '',
    classes = `${_styles_modules__WEBPACK_IMPORTED_MODULE_1__.button}${modifier && '_' + modifier}`
  ) {
    super({ element: 'button', content, classes });
  }
}


/***/ }),

/***/ "./src/app/components/card/Card.js":
/*!*****************************************!*\
  !*** ./src/app/components/card/Card.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Card)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _components_title_Title__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components/title/Title */ "./src/app/components/title/Title.js");
/* harmony import */ var _components_button_Button__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/button/Button */ "./src/app/components/button/Button.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");





class Card extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  #element = null;

  constructor(
    card,
    props = {
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_3__.price_card],
    }
  ) {
    super(props);
    this.#element = this;
    this.createPriceCard(card);
  }

  createPriceCard(card) {
    const title = new _components_title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]('h3', card.title, 'dark');
    const cost = new _components_title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]('h4', card.cost, 'dark');
    const button = new _components_button_Button__WEBPACK_IMPORTED_MODULE_2__["default"]();
    const text = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'p',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_3__.price_card_text],
      content: card.text,
    });

    const list = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'ul',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_3__.price_card_list],
      children: card.items.map((e) => {
        return new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
          element: 'li',
          classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_3__.price_card_list_item],
          content: e,
        });
      }),
    });

    const cardTop = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_3__.price_card_top],
      children: [title, list, cost],
    });

    const cardBottom = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_3__.price_card_bottom],
      children: [text, button],
    });

    this.#element.appendChildren([cardTop, cardBottom]);
    return this.#element;
  }
}


/***/ }),

/***/ "./src/app/components/counter/Counter.js":
/*!***********************************************!*\
  !*** ./src/app/components/counter/Counter.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Counter)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");



class Counter extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    char,
    num,
    text,
    props = {
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.counter],
    }
  ) {
    super(props);

    this.appendChildren([
      this.setChar(char),
      new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'div',
        classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.counter_inner],
        children: [this.setNumber(num), this.setText(text)],
      }),
    ]);
  }

  setChar(content) {
    return new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'span',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.counter_char],
      content,
    });
  }

  setNumber(content) {
    return new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'span',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.counter_inner_number],
      content,
    });
  }

  setText(content) {
    return new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'span',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.counter_inner_text],
      content,
    });
  }
}


/***/ }),

/***/ "./src/app/components/input/Input.js":
/*!*******************************************!*\
  !*** ./src/app/components/input/Input.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Input)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");



class Input extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(type = 'text', placeholder = '', classes = _styles_modules__WEBPACK_IMPORTED_MODULE_1__.input) {
    super({ element: 'input', placeholder, classes, type });
  }
}


/***/ }),

/***/ "./src/app/components/scroll/Scroll.js":
/*!*********************************************!*\
  !*** ./src/app/components/scroll/Scroll.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Scroll)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");



const text = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'span',
  content: 'Scroll down',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.scroll_text],
});

const arrow = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  namespace: 'http://www.w3.org/2000/svg',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.scroll_arrow],
  element: 'svg',
  attributes: { width: '24', height: '24', viewBox: '0 0 24 24', fill: 'none' },
  children: [
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      namespace: 'http://www.w3.org/2000/svg',
      element: 'path',
      attributes: {
        d: 'M12 5V19',
        stroke: 'white',
        'stroke-width': '1.5',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      },
    }),
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      namespace: 'http://www.w3.org/2000/svg',
      element: 'path',
      attributes: {
        d: 'M19 12L12 19L5 12',
        stroke: 'white',
        'stroke-width': '1.5',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      },
    }),
  ],
});

class Scroll extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      element: 'a',
      href: '#about',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.scroll],
      children: [text, arrow],
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/components/title/Title.js":
/*!*******************************************!*\
  !*** ./src/app/components/title/Title.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Title)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");



class Title extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    element = 'h1',
    content = 'Header-1',
    modifier = '',
    classes = [
      _styles_modules__WEBPACK_IMPORTED_MODULE_1__.title,
      `${_styles_modules__WEBPACK_IMPORTED_MODULE_1__.title}_${element}`,
      `${_styles_modules__WEBPACK_IMPORTED_MODULE_1__.title}_${element}${modifier && '_' + modifier}`,
    ]
  ) {
    super({ element, content, classes });
  }
}


/***/ }),

/***/ "./src/app/pages/MainPage.js":
/*!***********************************!*\
  !*** ./src/app/pages/MainPage.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ MainPage)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _pages_main_page_header_Header__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/pages/main-page/header/Header */ "./src/app/pages/main-page/header/Header.js");
/* harmony import */ var _pages_main_page_main_Main__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/pages/main-page/main/Main */ "./src/app/pages/main-page/main/Main.js");
/* harmony import */ var _pages_main_page_footer_Footer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/pages/main-page/footer/Footer */ "./src/app/pages/main-page/footer/Footer.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");






class MainPage extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_4__.main_page],
      children: [new _pages_main_page_header_Header__WEBPACK_IMPORTED_MODULE_1__["default"](), new _pages_main_page_main_Main__WEBPACK_IMPORTED_MODULE_2__["default"](), new _pages_main_page_footer_Footer__WEBPACK_IMPORTED_MODULE_3__["default"]()],
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/pages/main-page/footer/Footer.js":
/*!**************************************************!*\
  !*** ./src/app/pages/main-page/footer/Footer.js ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Footer)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");
/* harmony import */ var _links_Links__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./links/Links */ "./src/app/pages/main-page/footer/links/Links.js");
/* harmony import */ var _form_Form__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./form/Form */ "./src/app/pages/main-page/footer/form/Form.js");





class Footer extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      id: 'contacts',
      element: 'footer',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.footer],
      children: [new _form_Form__WEBPACK_IMPORTED_MODULE_3__["default"](), new _links_Links__WEBPACK_IMPORTED_MODULE_2__["default"]()],
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/pages/main-page/footer/form/Form.js":
/*!*****************************************************!*\
  !*** ./src/app/pages/main-page/footer/form/Form.js ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Form)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _components_title_Title__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components/title/Title */ "./src/app/components/title/Title.js");
/* harmony import */ var _components_input_Input__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/input/Input */ "./src/app/components/input/Input.js");
/* harmony import */ var _components_button_Button__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components/button/Button */ "./src/app/components/button/Button.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");






const inputName = new _components_input_Input__WEBPACK_IMPORTED_MODULE_2__["default"]('text', 'your name');
inputName.element.name = 'name';
inputName.element.autocomplete = 'on';

const inputPhone = new _components_input_Input__WEBPACK_IMPORTED_MODULE_2__["default"]('tel', '+1');
inputPhone.element.name = 'phone';
inputPhone.element.autocomplete = 'on';
inputPhone.element.inputmode = 'tel';

const button = new _components_button_Button__WEBPACK_IMPORTED_MODULE_3__["default"]();

const blank = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'form',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_4__.form],
  children: [inputName, inputPhone, button],
});

const title = new _components_title_Title__WEBPACK_IMPORTED_MODULE_1__["default"](
  'h3',
  'Like my portfolio? Sign up for a shoot!',
  'dark'
);

class Form extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_4__.form_container],
      children: [title, blank],
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/pages/main-page/footer/links/Links.js":
/*!*******************************************************!*\
  !*** ./src/app/pages/main-page/footer/links/Links.js ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Links)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _components_anchor_Anchor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components/anchor/Anchor */ "./src/app/components/anchor/Anchor.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");




const children = [
  new _components_anchor_Anchor__WEBPACK_IMPORTED_MODULE_1__["default"]('instagram', 'https://www.instagram.com/'),
  new _components_anchor_Anchor__WEBPACK_IMPORTED_MODULE_1__["default"]('telegram', 'https://t.me/telegram'),
  new _components_anchor_Anchor__WEBPACK_IMPORTED_MODULE_1__["default"]('whatsapp', 'whatsapp://send?phone=+12349843572'),
  new _components_anchor_Anchor__WEBPACK_IMPORTED_MODULE_1__["default"]('Europe', '#'),
  new _components_anchor_Anchor__WEBPACK_IMPORTED_MODULE_1__["default"]('+1 234 9843572', 'tel:+12349843572'),
];
children.forEach((a) =>
  a.setAttributes({
    rel: 'noopen',
    target: '_blank',
  })
);

class Links extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.links_container],
      children,
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/pages/main-page/header/Header.js":
/*!**************************************************!*\
  !*** ./src/app/pages/main-page/header/Header.js ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Header),
/* harmony export */   toggleNavMenu: () => (/* binding */ toggleNavMenu)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _components_burger_Burger__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components/burger/Burger */ "./src/app/components/burger/Burger.js");
/* harmony import */ var _logo_Logo__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./logo/Logo */ "./src/app/pages/main-page/header/logo/Logo.js");
/* harmony import */ var _nav_Nav__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./nav/Nav */ "./src/app/pages/main-page/header/nav/Nav.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");
/* harmony import */ var _utils_toggleBodyScroll__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/utils/toggleBodyScroll */ "./src/app/utils/toggleBodyScroll.js");







const toggleNavMenu = function ({ target }) {
  let burgerMenu = target.classList.contains(_styles_modules__WEBPACK_IMPORTED_MODULE_4__.burger)
    ? target
    : target.parentElement.classList.contains(_styles_modules__WEBPACK_IMPORTED_MODULE_4__.burger)
      ? target.parentElement
      : null;

  if (burgerMenu) {
    toggleMenu(burgerMenu);
  } else if (nav.element.classList.contains(_styles_modules__WEBPACK_IMPORTED_MODULE_4__.nav_open)) {
    burgerMenu = event.currentTarget.lastChild;
    toggleMenu(burgerMenu);
  }

  function toggleMenu(burgerMenu) {
    burgerMenu.classList.toggle(`${_styles_modules__WEBPACK_IMPORTED_MODULE_4__.burger_active}`);
    nav.element.classList.toggle(`${_styles_modules__WEBPACK_IMPORTED_MODULE_4__.nav_open}`);
    (0,_utils_toggleBodyScroll__WEBPACK_IMPORTED_MODULE_5__["default"])();
  }
};

const logo = new _logo_Logo__WEBPACK_IMPORTED_MODULE_2__["default"]();
const nav = new _nav_Nav__WEBPACK_IMPORTED_MODULE_3__["default"]();
const burgerMenu = new _components_burger_Burger__WEBPACK_IMPORTED_MODULE_1__["default"]();

const container = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'div',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_4__.header_container],
  children: [logo, nav],
});

class Header extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      id: 'header',
      element: 'header',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_4__.header],
      children: [container, burgerMenu],
      event: { click: (event) => toggleNavMenu(event) },
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/pages/main-page/header/logo/Logo.js":
/*!*****************************************************!*\
  !*** ./src/app/pages/main-page/header/logo/Logo.js ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Logo)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _svg_path__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./svg-path */ "./src/app/pages/main-page/header/logo/svg-path.js");
/* harmony import */ var _styles_modules_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/styles.modules.scss */ "./src/app/styles.modules.scss");




const path = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  namespace: 'http://www.w3.org/2000/svg',
  element: 'path',
  classes: [_styles_modules_scss__WEBPACK_IMPORTED_MODULE_2__.logo_path],
  attributes: { fill: '#FF3C3C', d: _svg_path__WEBPACK_IMPORTED_MODULE_1__.svgPath },
});

const svg = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  namespace: 'http://www.w3.org/2000/svg',
  element: 'svg',
  classes: [_styles_modules_scss__WEBPACK_IMPORTED_MODULE_2__.logo_svg],
  attributes: {
    width: 19,
    height: 17,
    viewBox: '0 0 19 17',
    fill: 'none',
  },
  children: [path],
});

class Logo extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      element: 'a',
      href: '#',
      classes: [_styles_modules_scss__WEBPACK_IMPORTED_MODULE_2__.logo],
      children: [svg],
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/pages/main-page/header/logo/svg-path.js":
/*!*********************************************************!*\
  !*** ./src/app/pages/main-page/header/logo/svg-path.js ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   svgPath: () => (/* binding */ svgPath)
/* harmony export */ });
const svgPath =
  'M16.2342 0.459027C16.576 0.55466 16.9949 0.766515 17.2771 1.1309C17.1507 0.918643 16.9618 0.724825 16.7771 0.585981C17.2046 0.821801 17.5052 1.25559 17.6736 1.69536C17.5072 1.13119 17.5201 1.20891 17.6502 1.43657C17.7729 1.67817 17.8261 2.02735 17.8309 2.03911C17.8446 2.03335 17.8232 1.60608 17.7898 1.51176C18.0305 1.93727 17.9651 3.01932 18.0721 2.38188C18.0578 2.49632 18.0836 2.77019 18.0867 2.77934C18.1417 2.74855 18.1158 2.11887 18.1463 2.21879C18.194 2.33785 18.1419 2.50826 18.1326 2.68852C18.0467 3.54212 18.2716 3.35694 18.0076 4.11137C18.0194 4.09855 18.031 4.0852 18.0428 4.07231C17.7603 4.85365 17.405 5.5193 17.0271 6.16704C16.9381 6.44853 16.5687 7.12086 16.3553 7.43168C16.3146 7.49297 16.087 7.78112 16.0662 7.8018C16.0294 7.83888 16.1825 7.60334 16.0965 7.69829C16.0795 7.7193 15.7215 8.22258 15.7703 8.20512C15.8124 8.15112 15.9209 7.96473 15.948 7.93754C16.1371 7.77028 15.0101 9.29339 14.9637 9.37407C14.9969 9.34634 15.0301 9.31789 15.0633 9.29008C14.9881 9.38331 14.9131 9.47628 14.8377 9.5684C14.8594 9.52484 14.8815 9.48118 14.9031 9.43754C14.8169 9.54371 14.711 9.69425 14.6277 9.79008C14.6146 9.80448 14.6258 9.74816 14.5955 9.78618C14.5655 9.82418 14.5983 9.83707 14.5584 9.89555C14.5136 9.96137 14.2705 10.2382 14.1932 10.3379C13.9056 10.7108 13.6227 11.0958 13.3133 11.4532C13.6035 11.0562 13.2713 11.4259 13.1932 11.5381C13.1764 11.5627 13.2268 11.6003 12.906 11.9629C12.6978 12.1975 12.8126 11.9237 12.5164 12.3457C12.8169 12.0833 12.5678 12.3744 12.365 12.6163C12.328 12.6609 12.0443 12.9788 11.9187 13.128C11.8756 13.1795 11.8335 13.2768 11.7771 13.3428C11.7384 13.3882 11.696 13.4115 11.6394 13.4776C11.3689 13.7937 11.0985 14.1009 10.8201 14.4024C10.9157 14.1769 10.6736 14.5149 10.6502 14.5352C10.5683 14.5942 10.8618 14.2571 10.7352 14.378C10.5626 14.5744 10.4208 14.7351 10.24 14.9375C10.3809 14.7978 10.1225 15.1634 10.0301 15.2256C10.0721 15.2389 9.79997 15.4966 9.53593 15.7393L8.69413 16.6202L7.92265 15.7266C7.7573 15.5073 7.6161 15.3127 7.56132 15.2627C7.53551 15.2392 7.66056 15.4406 7.31523 15.0039C7.27747 14.956 7.30731 14.9604 7.28496 14.9366C7.2714 14.9227 7.14257 14.8685 7.09746 14.7579C7.07761 14.7131 7.29706 14.9139 6.87773 14.4317C6.98611 14.6681 6.30456 13.7842 6.18339 13.6045C6.20141 13.6408 6.22064 13.6787 6.24101 13.7178C6.12988 13.5421 6.09349 13.5314 6.06523 13.4942C5.95492 13.3482 5.80728 13.1268 5.70292 12.9971C5.57683 12.8403 5.54592 12.8643 5.40996 12.6651C5.43821 12.7154 5.46682 12.7664 5.49492 12.8164C5.39273 12.6822 5.29929 12.5567 5.20097 12.4258C5.46922 12.689 5.15615 12.3642 5.13359 12.337C5.10254 12.2996 5.16169 12.3411 5.11015 12.2784C5.10465 12.2719 5.09584 12.2941 5.01738 12.1954C4.85594 11.9915 4.90174 12.0102 4.83574 11.9239C4.82957 11.9159 4.83663 11.9546 4.71953 11.8067C4.34609 11.3325 4.73234 11.8025 4.74785 11.8184C4.76778 11.8384 4.705 11.6348 4.98906 12.0508C4.89368 11.9121 4.90794 11.8771 4.89726 11.8614C4.88778 11.848 4.70748 11.6176 4.69413 11.6016C4.59691 11.491 4.65691 11.6074 4.63652 11.587C4.61725 11.5667 4.42976 11.269 4.32695 11.2413C4.27412 11.0673 4.43112 11.2879 4.6082 11.5079C4.64267 11.533 4.46834 11.281 4.45585 11.2637C4.21402 10.9386 4.30744 11.1482 4.22929 11.0967C4.18813 11.0693 4.11635 10.9142 4.17167 11.0655C3.94926 10.7703 4.10285 10.9349 4.0916 10.9131C4.07468 10.8809 3.99051 10.7868 3.98124 10.7715C3.96937 10.7509 4.0294 10.8077 3.97929 10.7295C3.9708 10.7166 3.86085 10.6108 3.96464 10.7754C3.8154 10.5635 3.80975 10.5929 3.79472 10.4942C3.62175 10.4002 3.75903 10.3586 3.72246 10.2989C3.62511 10.1413 3.60218 10.2208 3.59355 10.2168C3.53673 10.1742 3.25636 9.73591 3.17558 9.63481C3.24334 9.64905 3.41126 9.97281 3.46562 10.0332C3.64566 10.2344 3.26753 9.70941 3.42851 9.83305C3.36814 9.77598 3.30803 9.71888 3.24785 9.66118C3.19377 9.51494 3.3283 9.68019 3.08769 9.35551C3.02297 9.32028 3.25359 9.58792 3.19218 9.54496C3.15577 9.51951 3.0217 9.33009 3.01152 9.32914C3.00089 9.33098 3.12883 9.4975 3.09941 9.48051C3.03047 9.4395 2.62286 8.78156 2.9666 9.25883C2.87416 9.12358 2.87904 9.01592 2.783 8.90825C2.72241 8.83996 2.93561 9.32166 2.51933 8.66215C2.53543 8.63319 2.6979 8.91803 2.70488 8.92387C2.7144 8.93053 2.73708 8.84341 2.73417 8.83305C2.72161 8.79776 2.25618 8.14937 2.19706 7.98735C2.20036 8.06757 1.87213 7.47496 1.82695 7.41801C1.81424 7.40299 1.83093 7.47753 1.81816 7.46098C1.73963 7.35889 1.59469 7.02871 1.51542 6.88481C1.42698 6.72514 1.42187 6.75498 1.41679 6.74614C1.37901 6.67545 1.42186 6.72448 1.39824 6.68168C1.36196 6.61971 1.12004 6.15615 1.10722 6.13286C1.10306 6.12653 1.12025 6.21151 1.0662 6.1143C1.05701 6.09621 1.0854 6.10067 0.924603 5.79399C0.736645 5.42823 1.01876 6.06695 0.920697 5.92485C0.840211 5.66705 0.811346 5.69301 0.783978 5.627C0.775188 5.60481 0.728422 5.42308 0.646283 5.23051C0.707984 5.36533 0.773968 5.50225 0.836713 5.62602C0.785619 5.50292 0.663395 5.23803 0.626752 5.127C0.608398 5.07248 0.64979 5.10576 0.604291 4.99125C0.595517 4.96738 0.493655 4.89277 0.643353 5.18657C0.6316 5.21989 0.585892 5.06808 0.554486 5.00395C0.548594 4.99285 0.499166 4.97239 0.487103 4.87016C0.49077 4.84974 0.664441 5.04026 0.387494 4.45707C0.378949 4.43816 0.386424 4.51058 0.377728 4.49223C0.370948 4.47814 0.330703 4.32028 0.323041 4.29789C0.315601 4.2795 0.323645 4.36714 0.314252 4.34477C0.265577 4.22878 0.285387 4.0584 0.345502 4.30375C0.330019 4.21975 0.316525 4.13607 0.305463 4.05375C0.280642 4.1501 0.263087 3.93302 0.242963 3.81645C0.136617 3.01786 0.172578 3.55454 0.1414 3.41899C0.111024 3.18876 0.179366 3.36457 0.177533 2.99125C0.177717 2.97411 0.161105 3.07201 0.155072 3.07622C0.158902 3.06674 0.130661 3.02423 0.184369 2.78911L0.207807 2.70414C0.191399 2.77966 0.180504 2.85262 0.173627 2.91411C0.209805 2.8598 0.290439 2.38647 0.320111 2.35356C0.408243 2.15418 0.444182 2.12108 0.478314 2.06743C0.517551 2.01906 0.561364 1.91513 0.808392 1.69243C0.8537 1.65272 0.965135 1.58421 1.07402 1.51957C1.28994 1.4023 1.14741 1.45134 0.932416 1.585C0.721451 1.71078 0.507056 1.96774 0.49101 1.98149C0.480416 1.98656 0.690996 1.69673 0.986127 1.52739C1.27716 1.35222 1.54229 1.30221 1.56718 1.29594C1.72688 1.26072 1.07903 1.46319 1.21269 1.44731C1.22861 1.44344 1.37467 1.37444 1.59257 1.32231C1.80654 1.27125 2.02428 1.24802 2.26738 1.24614C2.5386 1.24392 2.78133 1.27684 2.8748 1.29497C3.15515 1.35055 3.2572 1.44227 3.27519 1.3809C3.33618 1.46004 3.41257 1.43814 3.44609 1.44829C3.8461 1.58252 3.84334 1.58834 4.16679 1.72661C4.23673 1.75811 4.28677 1.80401 4.3123 1.81352C4.32718 1.81903 4.30997 1.78731 4.38163 1.81743C4.4876 1.85387 5.01692 2.19988 5.04472 2.2393C5.07724 2.2727 4.8211 2.09884 4.8582 2.14457C5.04726 2.26653 5.22355 2.38504 5.40019 2.52055C5.47259 2.57654 5.42851 2.55785 5.45976 2.58207C5.47763 2.59424 5.72716 2.78 5.71855 2.7686C5.70745 2.72965 4.9107 2.15672 5.13163 2.29204C5.17601 2.3172 5.30275 2.44393 5.2996 2.39946C6.00935 2.92865 6.61365 3.53608 7.16581 4.17289C6.82857 3.82606 6.46375 3.41576 6.07695 3.07036C6.02483 3.02262 5.84524 2.86199 5.85624 2.89457C6.19062 3.18443 6.58409 3.55808 6.8582 3.87016C6.867 3.88013 6.82306 3.85557 6.85527 3.8936C6.91633 3.96423 7.13488 4.17248 7.16288 4.21489C7.15535 4.21077 7.04106 4.1093 7.06523 4.15434C7.13067 4.27588 7.20401 4.2534 7.2791 4.34184C7.34042 4.41059 7.68994 4.88766 7.79667 4.99418C7.91178 5.10316 7.53461 4.64271 7.57499 4.66606C7.84464 4.96735 8.07579 5.30404 8.29863 5.61039C8.30214 5.6148 8.27977 5.56018 8.33085 5.62797C8.42054 5.74771 8.42331 5.78646 8.46367 5.84965C8.49438 5.89724 8.5796 6.02584 8.63261 6.10746C8.73573 5.89958 8.83564 5.71113 8.91972 5.58012C8.81663 5.75996 8.7266 5.93928 8.6414 6.12211C8.65205 6.13874 8.66197 6.15193 8.66777 6.16215C9.01187 5.45308 9.40356 4.76945 9.8455 4.11528C9.96202 3.95121 9.9219 4.0546 10.1062 3.78129C10.049 3.84619 9.99284 3.91013 9.93632 3.97661C10.0324 3.83794 10.4979 3.24043 10.576 3.14653C10.5856 3.13396 10.5802 3.1009 10.7019 2.95512C10.8107 2.82626 10.8431 2.81791 10.906 2.75297C10.9591 2.69845 11.0138 2.63301 11.0301 2.61723C11.0424 2.60539 11.0551 2.60756 11.0848 2.57914C11.1799 2.48833 11.0847 2.54414 11.201 2.47465C11.1798 2.49809 11.1584 2.52135 11.1375 2.54497C11.2509 2.43414 11.4164 2.29432 11.2566 2.46391C11.2294 2.49331 11.2464 2.46215 11.2254 2.48344C10.4353 3.34151 11.0691 2.66058 11.3533 2.3643C11.4351 2.2975 11.8731 1.89733 11.8943 1.89067C11.9173 1.87754 11.8474 1.94977 11.9568 1.87407C11.9726 1.84992 12.6195 1.38309 12.3963 1.56352C12.3479 1.59816 12.0387 1.82167 11.9695 1.88188C12.1527 1.76739 12.5433 1.44432 12.5975 1.41704C12.7957 1.29753 12.2378 1.67804 12.6795 1.40239C13.0257 1.20173 12.6911 1.37402 12.8201 1.28911C12.8913 1.23694 13.3095 1.0563 13.2898 1.03813C13.4324 0.972651 13.3561 1.02258 13.3728 1.01664C13.3897 1.00821 13.6767 0.887057 13.7762 0.864301C13.7875 0.861537 13.756 0.886596 13.7684 0.883832C13.7923 0.875587 14.0747 0.792117 14.0906 0.789106C14.0979 0.786312 14.0258 0.791605 14.0535 0.781293C14.0856 0.766888 14.3684 0.709529 14.3855 0.705121C14.4065 0.692633 14.0557 0.7708 14.1111 0.74516C14.2731 0.707735 14.5374 0.654849 14.6463 0.632856C14.6195 0.638449 14.459 0.660931 14.4041 0.669965C14.4226 0.644909 14.6973 0.608672 14.6785 0.622113C14.7176 0.611053 14.6842 0.612478 14.7205 0.601606C14.7338 0.598013 14.8371 0.589487 14.8582 0.585004C14.8511 0.584009 14.7516 0.583688 14.7723 0.578168C14.8121 0.564253 15.1388 0.554442 15.1668 0.559613C15.2424 0.564794 14.9766 0.57245 14.9529 0.584027C14.9613 0.58482 15.1756 0.597753 15.1805 0.600629C15.1933 0.615139 14.9427 0.607455 14.9715 0.622113C15.0333 0.622751 15.0957 0.624747 15.158 0.627973C14.9185 0.635604 14.4812 0.680417 14.3748 0.721723C14.7183 0.651221 15.0879 0.647678 15.0877 0.68559C15.0875 0.700751 14.9389 0.715452 14.9451 0.71977C14.9687 0.731386 15.1717 0.712176 15.1824 0.71391C15.1888 0.714824 15.1922 0.716013 15.1922 0.71684C15.1867 0.722909 14.8963 0.735959 14.8826 0.743207C14.8588 0.751343 14.99 0.772663 14.99 0.77934C14.9843 0.779676 14.7811 0.799581 14.8504 0.805707C14.9195 0.810225 15.0951 0.805124 15.1072 0.806684C15.1411 0.810451 14.828 0.830422 14.8201 0.837934C14.8265 0.839491 14.9831 0.840858 14.9881 0.84477C14.9822 0.848474 14.8643 0.862791 14.8182 0.877973C14.7824 0.889148 14.8882 0.885886 14.8709 0.888715C14.8585 0.887899 14.5656 0.92169 14.5525 0.927777C14.5323 0.93302 14.6005 0.932662 14.5916 0.936567C14.5781 0.941804 14.4852 0.953357 14.4978 0.955121C14.5124 0.952422 14.8724 0.942245 14.8689 0.955121C14.8603 0.968074 14.4875 0.975147 14.8426 0.99809C14.8449 0.998063 14.9242 0.987583 14.9314 0.987348C14.9844 0.995456 14.7145 1.02851 15.0467 1.00688C14.4318 1.07105 14.9713 1.03258 14.8816 1.06547C14.8473 1.07619 14.614 1.10896 14.6121 1.11235C14.6366 1.12131 14.7107 1.10122 14.7371 1.10454C14.7461 1.10604 14.5447 1.14943 14.5926 1.15141C14.6182 1.15019 14.8389 1.12146 14.8475 1.12309C14.9343 1.12365 14.8302 1.14125 14.8484 1.14555C14.8612 1.14769 14.9942 1.13865 14.9978 1.13969C14.9962 1.14101 14.8261 1.1689 14.7889 1.17973C14.761 1.18696 14.8672 1.18257 14.8475 1.18657C14.729 1.20759 14.4756 1.21968 14.7225 1.22368C14.7372 1.22386 14.8263 1.21286 14.8318 1.21293C14.8894 1.21817 14.7206 1.23656 14.6922 1.25102C14.6436 1.27346 14.8815 1.23301 14.6844 1.27055C14.8356 1.26041 14.9164 1.25141 15.0926 1.24125C14.6077 1.27986 14.4493 1.35678 14.9773 1.29594C14.8092 1.30825 14.8301 1.33209 14.7801 1.33793C14.7485 1.34002 14.5045 1.35753 14.6228 1.39067C14.6393 1.39349 14.78 1.36466 14.7381 1.38383C14.3902 1.43632 14.7314 1.3923 14.7322 1.39555C14.728 1.40472 13.8933 1.59044 13.7635 1.67778C13.6064 1.74901 13.4821 1.84367 13.449 1.86137C13.3404 1.91979 13.4237 1.85931 13.3973 1.86821C13.3667 1.8761 13.0811 2.07645 13.0652 2.08891C13.0102 2.11904 13.0465 2.07908 13.0486 2.07426C12.9691 2.10846 12.5898 2.40344 12.4871 2.49223C12.4979 2.49507 12.7061 2.32798 12.5857 2.44633C12.4496 2.58288 12.4117 2.56111 12.4051 2.56157C11.7217 3.15831 11.1456 3.89598 10.6473 4.68168C10.6736 4.6823 10.9939 4.16737 11.0076 4.1602C11.0611 4.10433 10.4996 4.95695 10.4363 5.06645C10.4892 4.98805 10.5431 4.9091 10.5984 4.83012C10.5365 4.98618 10.3215 5.27566 10.2195 5.49223C10.1871 5.56083 10.2666 5.43957 10.2674 5.44047C10.2355 5.52263 10.1627 5.63872 10.1971 5.54106C10.1128 5.73045 10.1099 5.69928 10.035 5.84086C10.0329 5.8458 10.0728 5.79525 10.0213 5.90727C9.99506 5.96228 9.85632 6.24401 9.84648 6.29204C9.84299 6.31002 9.95819 6.18476 9.92851 6.14946C10.1004 5.84853 9.96134 6.04015 10.0223 5.92094C10.0325 5.90266 10.0275 5.95695 10.1766 5.65043C10.1811 5.72812 9.97778 6.05765 9.95292 6.12211C9.90093 6.24976 10.1721 5.7549 10.1961 5.64653C10.2025 5.70351 10.2181 5.61361 10.2801 5.50297C10.3485 5.38137 10.3282 5.43849 10.3641 5.37407C10.4638 5.19761 10.403 5.25917 10.5057 5.12309C10.3681 5.2318 10.6445 4.86944 10.7293 4.7686C10.6185 4.95167 10.512 5.1371 10.409 5.32621C10.4177 5.31742 10.4266 5.30866 10.4353 5.29985C10.4072 5.34859 10.3801 5.39601 10.3523 5.44536C10.3539 5.43591 10.3558 5.42613 10.3572 5.41704C10.2331 5.68556 10.1834 5.73432 10.1707 5.75688C10.0275 6.02404 9.87149 6.34678 9.74492 6.62895C9.72708 6.67012 9.7558 6.65184 9.6082 6.95317C9.56048 7.05229 9.58377 6.9524 9.53984 7.0645C9.52429 7.22391 9.49147 7.2083 9.47538 7.24809C9.42585 7.37233 9.41171 7.44365 9.40605 7.45903C9.38388 7.52003 9.35022 7.60969 9.3289 7.67289L8.89531 8.94829L8.19121 7.77934C8.14285 7.70091 8.07057 7.58861 8.01933 7.51274C8.01866 7.51288 8.05367 7.5927 7.99589 7.49711C7.97471 7.46166 7.82684 7.12499 7.62285 6.877C7.66613 6.9447 7.7125 7.01863 7.75566 7.08793C7.70539 6.99958 7.29019 6.46124 7.37382 6.60454C7.42873 6.69479 7.60763 6.87135 7.5916 6.91704C7.47694 6.71763 6.68741 5.74582 6.62382 5.67289C6.61778 5.66326 6.6803 5.71625 6.66972 5.70121C6.66061 5.68762 6.47353 5.4758 6.45097 5.4434C6.43945 5.42552 6.52841 5.51478 6.52519 5.50395C6.51969 5.4911 6.29352 5.22887 6.26347 5.22172C6.32891 5.28263 6.48498 5.46804 6.38945 5.38188C6.37716 5.37061 6.32858 5.29969 6.31328 5.28618C6.17301 5.16104 6.54879 5.57183 6.60331 5.63969C6.3594 5.38538 6.01344 4.97052 5.71562 4.70121C5.61032 4.57772 5.90178 4.85478 5.78007 4.71782C5.53601 4.44677 5.68038 4.64269 5.68437 4.65336C5.60746 4.59728 5.42597 4.32316 5.38456 4.36723C5.28896 4.26954 5.32696 4.2926 5.17656 4.17289C5.19291 4.19235 5.20915 4.21191 5.22538 4.23149C5.04437 4.11575 4.75145 3.77726 4.77714 3.78911C4.86082 3.82867 5.0261 3.99702 5.04179 4.00981C5.0651 4.02836 5.17045 4.03211 5.37871 4.29008C5.50793 4.34788 5.00561 3.92937 5.24882 4.10258C5.09874 3.96543 4.46166 3.45154 4.35038 3.41508C4.33802 3.41108 4.36839 3.47664 4.21367 3.35551C4.13944 3.29792 4.33179 3.41608 4.30058 3.38579C4.25308 3.33896 3.84294 3.07116 3.38945 2.90532C2.93682 2.7284 2.46207 2.7015 2.31718 2.71098C2.29851 2.71139 2.30434 2.69823 2.28691 2.69829H2.28593C2.21365 2.6983 2.02629 2.73884 1.95488 2.75493C2.12357 2.73913 1.80271 2.82136 1.79765 2.84672C1.7481 2.87849 1.74227 2.85701 1.72245 2.87114C1.64842 2.89288 1.66468 3.22983 1.65507 3.43852C1.70309 3.41863 1.69721 3.80098 1.7664 3.99418C1.81005 4.13006 1.927 4.32881 1.87578 4.12797C1.96584 4.3825 2.08467 4.62331 2.20195 4.85844C2.21993 4.89439 2.18015 4.85161 2.21171 4.91313C2.21481 4.91879 2.23381 4.91997 2.26249 4.97368C2.50922 5.42526 2.3662 5.22078 2.40117 5.31157C2.42162 5.36239 2.43789 5.39679 2.45097 5.42289C2.30112 5.15619 2.14686 4.85521 2.10722 4.76957C2.10223 4.85441 2.41144 5.36675 2.48613 5.51469C2.48869 5.52009 2.46087 5.51225 2.46367 5.51762C2.49141 5.57418 2.70793 5.93718 2.68632 5.84965C2.67954 5.82498 2.58054 5.65509 2.47246 5.46196C2.50493 5.51161 2.5038 5.46312 2.50956 5.47075C2.57944 5.57601 2.72591 5.87642 2.7791 5.97075C2.79156 5.99308 2.80309 5.985 2.80546 5.98832C2.85545 6.07869 2.79741 6.06338 2.89042 6.13286C2.94175 6.32125 2.7025 5.83506 2.69413 5.88579C2.67879 5.92636 3.32749 6.9417 3.37187 6.92094C3.37053 6.92713 3.37583 6.94434 3.38945 6.97661C3.41847 7.04754 3.60974 7.3264 3.65019 7.37114C3.65744 7.37788 3.68987 7.35245 3.69706 7.36235C3.71701 7.39135 3.92393 7.74915 4.03398 7.86137C3.99047 7.78935 3.94683 7.71729 3.9041 7.64555C4.19403 8.05947 4.16193 7.98815 4.07402 7.84282C4.06929 7.83588 4.0658 7.82798 4.06132 7.82133C3.99347 7.7091 3.90567 7.5674 3.90703 7.56352C3.91515 7.55699 4.41323 8.24626 4.28593 8.13383C4.26513 8.11412 4.05168 7.78452 4.14238 7.96C4.15823 7.99115 4.31493 8.1959 4.32011 8.20805C4.35428 8.29184 4.00698 7.85293 4.02324 7.92485C4.12415 8.02018 4.21484 8.17163 4.31132 8.29301C4.35509 8.34798 4.3829 8.34972 4.38847 8.35649C4.46981 8.45897 4.40824 8.41331 4.43437 8.44829C4.44984 8.46851 4.63933 8.64737 4.55742 8.64653C5.1041 9.3006 4.73446 8.80779 4.4246 8.38871C4.54054 8.5079 4.7238 8.77516 4.81523 8.88774C4.84787 8.92789 4.84705 8.8908 4.90312 8.95805C5.01749 9.0978 5.52382 9.79852 5.65996 9.97954C5.5677 9.87474 5.57289 9.92136 5.64042 10.0049C5.7077 10.0879 5.67901 9.99877 5.69413 10.0118C5.71151 10.0286 6.00772 10.4279 6.06523 10.4922C5.82054 10.2047 5.8528 10.2856 6.05156 10.5391C6.01679 10.5071 5.98113 10.4737 5.94706 10.4424C6.07323 10.5853 6.29186 10.9166 6.36796 10.9922C6.37993 11.0041 6.35861 10.9453 6.36503 10.9512C6.43069 11.0182 6.62311 11.2881 6.63749 11.294C6.65026 11.3 6.57656 11.1815 6.61601 11.2159C6.62428 11.223 6.68633 11.345 6.77421 11.4405C6.80674 11.4758 6.80468 11.4407 6.81328 11.4493C6.8845 11.5203 6.82 11.4961 6.94511 11.6387C7.0369 11.7431 7.12942 11.8011 7.24003 11.9502C6.87874 11.4514 7.19446 11.8584 7.37382 12.0508C7.4024 12.0812 7.40978 12.0324 7.55644 12.2334C7.16073 11.8696 7.62548 12.3721 7.71367 12.4756C7.71859 12.4818 7.70164 12.5001 7.74687 12.5538C7.75071 12.5581 7.75879 12.5409 7.80156 12.5889C8.20051 13.035 7.93593 12.7572 7.99687 12.8536C8.0215 12.8931 8.23956 13.1089 8.28788 13.1631C8.29942 13.1763 8.28151 13.1815 8.32597 13.2315C8.40737 13.323 8.50133 13.4028 8.55449 13.461C8.56029 13.4675 8.54181 13.4882 8.64531 13.5918C8.67677 13.6237 8.71952 13.658 8.68144 13.6026C8.57302 13.4404 8.27545 13.1684 8.14433 12.9766C8.02623 12.8044 8.4552 13.2944 8.48808 13.3311C8.49525 13.3395 8.39759 13.2493 8.48515 13.3536C8.54189 13.421 8.64711 13.5004 8.74296 13.5948C8.82758 13.5384 8.92222 13.4752 8.96269 13.4239C9.02775 13.3421 8.97309 13.3366 8.97734 13.3282C8.98483 13.3151 9.07378 13.217 9.09941 13.1768C9.12892 13.1302 9.09786 13.1391 9.14921 13.0674C9.26176 12.9066 9.29595 12.938 9.31132 12.9248C9.49623 12.7592 9.37664 12.7968 9.408 12.751C9.44527 12.7001 9.91493 12.1747 9.99394 12.0498C9.96295 12.1028 9.93342 12.1529 9.90117 12.2071C9.99254 12.1425 10.0269 12.0245 10.0691 12.0567C10.0172 11.9851 10.2024 11.8477 10.2449 11.792C10.2614 11.7703 10.2493 11.7624 10.2703 11.7354C10.3537 11.6287 10.5399 11.4147 10.5799 11.3526C10.7441 11.0955 10.222 11.663 10.1756 11.7139C10.2583 11.6147 10.6714 11.0654 10.4412 11.2872C10.4054 11.3218 10.381 11.4152 10.365 11.4375C10.2569 11.5882 10.321 11.4527 10.3094 11.462C10.2893 11.479 10.2406 11.5917 10.2156 11.6163C10.2079 11.6236 10.2284 11.5496 10.1131 11.6914C10.1516 11.5963 10.4758 11.2296 10.5144 11.169C10.5254 11.1501 10.3875 11.221 10.7019 10.9248C10.6945 10.9249 10.687 10.9248 10.6795 10.9248C10.8228 10.7386 10.9714 10.5429 11.115 10.3526C11.1104 10.3818 11.0519 10.5048 11.1492 10.3692C11.2053 10.2907 11.1369 10.3268 11.1414 10.3194C11.1893 10.2495 12.1307 9.01742 12.2967 8.7725C12.3556 8.68948 12.4998 8.44352 12.5115 8.42582C12.5846 8.31953 12.859 7.95697 12.907 7.87993C12.9373 7.83187 12.885 7.86033 12.9148 7.81938C12.9424 7.78181 12.9363 7.83706 12.9451 7.82621C13.0214 7.73671 13.4797 6.99043 13.6102 6.83012C13.5374 6.93194 13.2307 7.49117 13.2527 7.49028C13.2612 7.48391 13.3589 7.37302 13.368 7.34184C13.4162 7.31188 13.4583 7.11982 13.5232 7.04594C13.5306 7.03758 13.5399 7.0963 13.6414 6.95414C13.6765 6.90481 13.7354 6.7577 13.8494 6.6436C13.9671 6.43969 14.6196 5.44556 14.6131 5.35161C14.6092 5.35316 14.5179 5.48662 14.5574 5.37993C14.6102 5.23575 14.6141 5.39414 14.7049 5.24418C14.7224 5.2175 14.9326 4.8048 14.9373 4.78129C14.9625 4.63228 14.7588 4.98665 14.7537 4.98246C14.7491 4.96449 14.8973 4.65925 14.908 4.64262C14.9172 4.63195 14.8443 4.91337 14.9764 4.59868C14.9528 4.62987 14.9281 4.66093 14.9041 4.69243C14.9632 4.54312 15.006 4.54975 15.0252 4.51664C15.0848 4.4126 15.0774 4.28041 15.2283 4.13774C15.2678 4.10111 15.2552 4.18596 15.2605 4.18168C15.3111 4.13836 15.2724 4.03732 15.3582 3.98051C15.3638 3.97709 15.3191 4.175 15.4529 3.85161C15.439 3.87143 15.4251 3.89212 15.4109 3.91215C15.4187 3.86646 15.5417 3.52275 15.5555 3.48442C15.6057 3.36257 15.6075 3.48366 15.6434 3.35844C15.5679 3.42371 15.6761 3.0342 15.7107 3.07329C15.6692 3.00963 15.777 2.70971 15.781 2.60551C15.7901 2.52287 15.7599 2.40796 15.7596 2.39653C15.7613 2.37997 15.8022 2.37885 15.8064 2.3477C15.8084 2.33315 15.7597 2.27491 15.7957 2.2686C15.8033 2.2668 15.8599 2.22946 15.8777 2.22172C15.909 2.20829 15.8795 2.28271 15.9178 2.27543C15.9591 2.25629 15.9081 2.19789 15.908 2.19829C15.9073 2.16347 15.9505 2.13805 15.9637 2.1309C15.9887 2.1059 15.9453 2.07407 15.9412 2.06938C15.9395 2.05174 15.9924 2.05288 16.0066 2.03813C16.0287 2.01838 15.9887 1.93464 16.0076 1.93559C16.0436 1.93994 16.0714 2.01203 16.074 2.01664C16.1297 2.0357 16.1293 1.94095 16.1199 1.89555C16.1196 1.88289 16.157 1.89242 16.1531 1.88579C16.086 1.78217 16.0821 1.9425 16.0262 1.89653C15.9716 1.85806 16.0606 1.8629 16.0682 1.86137C16.0691 1.85737 15.9887 1.81125 15.9754 1.79106C15.9839 1.77676 16.2278 1.83254 16.243 1.81059C16.1746 1.7607 16.1071 1.72874 16.0086 1.69536C16.0236 1.6476 16.1334 1.74063 16.1414 1.74321C16.1688 1.74832 16.1198 1.69089 16.1277 1.67875C16.1339 1.67037 16.2326 1.68992 16.1658 1.63383C16.1429 1.61554 16.0631 1.60779 15.9646 1.53911C16.372 1.6653 16.1213 1.52774 16.1101 1.502C16.1033 1.48011 16.3309 1.53974 16.0711 1.43168C16.0935 1.34115 16.0886 1.40448 16.1707 1.42387C16.2637 1.4524 16.095 1.31071 16.3758 1.51274C16.3969 1.46271 16.1268 1.32177 16.1062 1.31938C16.095 1.31119 16.1668 1.3168 16.1463 1.30082C15.9077 1.12616 16.0777 1.22812 16.0135 1.15043C16.0123 1.14107 15.7166 1.05291 15.9461 1.0977C16.3411 1.18677 16.4517 1.37324 16.5838 1.30571C16.3603 1.04666 15.9359 1.03149 15.8416 1.01762C15.6879 0.991317 15.8507 0.993994 15.8348 0.983442C15.8269 0.978607 15.6979 0.959248 15.7 0.958051C15.6614 0.902664 15.8046 0.915444 15.9881 0.972699C16.1597 1.02421 16.3594 1.13503 16.4539 1.18559C16.4129 1.14337 16.3669 1.10273 16.3172 1.06352C16.3935 1.09769 16.465 1.13665 16.531 1.17973C16.2135 0.962255 16.5295 1.15228 16.6521 1.15141C16.68 1.14958 16.4471 1.01703 16.7244 1.1602C16.5462 1.01149 16.6168 1.03972 16.4197 0.959027C16.4432 0.920576 16.8798 1.14641 17.0105 1.32329C16.7892 1.03216 16.6854 1.02745 16.6326 1.00493C16.5708 0.989736 16.529 0.959381 16.2703 0.822309C16.1622 0.823868 16.4102 0.913002 16.3904 0.915082C16.2968 0.898335 16.1602 0.800938 15.9275 0.835981C15.8917 0.843123 16.0252 0.913249 15.8133 0.869184C15.7825 0.862743 15.675 0.810461 15.6736 0.80766C15.6937 0.78073 15.8123 0.809874 15.826 0.800824C15.8276 0.788883 15.6899 0.773926 15.6902 0.771527C15.6919 0.73569 15.8026 0.774378 15.7898 0.761762C15.7677 0.733062 15.2401 0.577661 15.9363 0.709027C15.3498 0.656971 15.8407 0.714286 16.0867 0.770551C16.1452 0.783415 16.1667 0.767214 16.2488 0.788129C16.347 0.811357 16.4903 0.889982 16.5418 0.916059C16.6 0.949703 16.2989 0.698418 16.7615 1.01274C16.6677 0.90806 16.4809 0.80134 16.2996 0.738324C16.1323 0.677908 15.9492 0.64049 15.8143 0.600629C15.5848 0.531043 15.6686 0.520232 15.824 0.530317C16.0106 0.544082 16.2558 0.613097 16.3006 0.627973C16.3253 0.634661 16.2544 0.57947 16.2703 0.583051C16.2846 0.565091 16.8273 0.847049 16.8699 0.881879C16.9324 0.896169 16.6922 0.756088 16.6853 0.729535C16.6888 0.674681 17.3076 1.16991 16.99 0.874067C16.7743 0.659178 16.2721 0.536769 16.2342 0.459027ZM9.30156 14.4678L9.3289 14.4688C9.32589 14.4599 9.33361 14.4601 9.34062 14.459L9.29765 14.4581C9.29916 14.461 9.29957 14.4646 9.30156 14.4678ZM8.14921 14.46H8.18242C8.18491 14.4572 8.1876 14.4534 8.19121 14.4493H8.15996C8.15149 14.4575 8.14927 14.4612 8.14921 14.46ZM9.27812 14.4112C9.28286 14.421 9.2851 14.4299 9.29081 14.4454L9.35429 14.4463C9.35233 14.4501 9.3337 14.4348 9.32695 14.4268C9.32252 14.4212 9.31959 14.4157 9.31718 14.4112H9.27812ZM8.18828 14.4219C8.1822 14.4283 8.17614 14.433 8.17167 14.4375H8.20195C8.21052 14.4277 8.22076 14.4157 8.23222 14.4024H8.20585C8.19856 14.4101 8.19329 14.4169 8.18828 14.4219ZM8.1248 14.4375H8.14335C8.14788 14.4275 8.15435 14.4132 8.16093 14.4014H8.14824C8.13543 14.418 8.11853 14.4396 8.1248 14.4375ZM11.0838 14.084C11.0747 14.072 10.8983 14.2546 10.9021 14.2881C10.9326 14.2526 11.086 14.095 11.0838 14.084ZM8.11796 13.0801C8.08936 13.077 8.24193 13.2433 8.24394 13.2481C8.24786 13.2571 8.22868 13.3175 8.24003 13.334C8.25669 13.3573 8.44283 13.5758 8.5789 13.7383C8.58593 13.7306 8.59228 13.7244 8.59648 13.7198C8.61017 13.718 8.60398 13.7299 8.58867 13.75C8.59833 13.7616 8.60703 13.7734 8.61601 13.7842C8.62322 13.772 8.62848 13.7606 8.63163 13.7491C8.60868 13.7173 8.59396 13.7068 8.58183 13.7032C8.55878 13.723 8.55784 13.7165 8.56718 13.6973C8.56355 13.6968 8.56064 13.6979 8.55839 13.6954C8.52676 13.6579 8.47448 13.5643 8.40996 13.4961C8.473 13.5568 8.52567 13.6051 8.58769 13.6641C8.58968 13.6614 8.59238 13.6591 8.59453 13.6563C8.46754 13.4962 8.13836 13.0872 8.11796 13.0801ZM8.60624 13.6817C8.61435 13.6894 8.62313 13.6969 8.63163 13.7051C8.62827 13.6979 8.62312 13.6907 8.61601 13.6846V13.6836C8.61423 13.6814 8.61208 13.6792 8.61015 13.6768C8.60878 13.6783 8.60772 13.6801 8.60624 13.6817ZM9.08769 13.001C9.09604 12.9942 9.23641 12.7857 9.20976 12.8926L9.18535 12.9317C9.14666 12.9831 9.07356 13.0617 9.0457 13.0879C9.04006 13.093 9.03334 13.0452 8.97929 13.1133C8.93747 13.1666 9.03028 13.1138 8.94023 13.211C8.85067 13.3074 8.94491 13.1559 8.93632 13.1631C8.92317 13.175 8.80606 13.3382 8.79472 13.3184C8.78605 13.3046 8.93136 13.1495 8.9666 13.1026C9.00987 13.0446 8.93351 13.0944 9.0164 13.0049C9.06929 12.9477 9.07564 13.0114 9.08769 13.001ZM9.55742 12.753C9.52482 12.7803 9.35481 13.0075 9.42558 12.9454C9.48682 12.8919 9.60829 12.7115 9.55742 12.753ZM9.57206 12.6543C9.55519 12.6724 9.29262 12.9663 9.36503 12.9209C9.39262 12.9027 9.84483 12.369 9.57206 12.6543ZM8.02324 12.8067C7.97049 12.7101 8.20463 12.9882 8.10722 12.9063C8.10276 12.9023 8.02854 12.8142 8.02324 12.8067ZM7.76249 12.6426C7.7856 12.7016 7.89204 12.8235 7.87675 12.7735C7.87544 12.769 7.79036 12.6517 7.76249 12.6426ZM9.69902 12.75C9.69951 12.7707 9.74086 12.7109 9.77812 12.6758V12.6768C9.8202 12.6373 9.92782 12.5236 9.98027 12.4219C9.8839 12.5348 9.79009 12.6444 9.69902 12.75ZM9.76249 12.2129C9.74216 12.2788 9.60743 12.4135 9.54277 12.4854C9.56447 12.426 9.69865 12.2778 9.76249 12.2129ZM7.55937 12.3653C7.53921 12.3231 7.43714 12.2407 7.47246 12.3106C7.49878 12.346 7.55807 12.3685 7.55937 12.3653ZM10.0994 12.2461C10.2426 12.1556 10.1419 12.1723 10.0389 12.2706C10.0298 12.3188 10.076 12.261 10.0994 12.2461ZM7.24394 12.0831C7.25287 12.0962 7.41098 12.2951 7.41972 12.2842C7.38539 12.2277 7.16374 11.9595 7.24394 12.0831ZM9.99785 12.127C9.9752 12.1448 9.88494 12.2664 9.89531 12.2745C9.92083 12.2781 10.0343 12.099 9.99785 12.127ZM9.87187 11.9786C9.84244 12.0291 9.86726 12.0524 9.82109 12.1026C9.67311 12.2641 9.76844 12.1223 9.87187 11.9786ZM10.2107 12.1651C10.3449 12.0655 10.3115 11.9879 10.2332 12.0831C10.2027 12.1201 10.1917 12.179 10.2107 12.1651ZM7.12968 11.8653C7.16007 11.9331 7.30838 12.0713 7.28105 12.0264C7.25924 11.9922 7.09996 11.7985 7.12968 11.8653ZM10.0809 11.709C10.1423 11.6725 10.0079 11.8225 10.0066 11.8262C10.0062 11.8343 10.1473 11.7942 9.91581 11.9893C9.88207 12.0177 9.96196 11.8849 9.95195 11.8916C9.92668 11.9132 9.90779 11.9316 9.89433 11.9473C9.97658 11.8349 10.0677 11.7169 10.0809 11.709ZM10.3894 11.8204C10.4065 11.7709 10.2433 11.9562 10.2361 11.9688C10.1917 12.0465 10.3551 11.9178 10.3894 11.8204ZM7.03105 11.7706C6.91918 11.6771 7.11223 11.8993 7.17753 11.9756C7.19341 11.9709 7.03922 11.7777 7.03105 11.7706ZM10.1502 11.7442C10.167 11.7486 10.0203 11.9528 9.98027 11.9405C10.0156 11.9016 10.1384 11.7431 10.1502 11.7442ZM10.7215 11.4991C10.6972 11.5133 10.5477 11.7395 10.5389 11.7471C10.525 11.7596 10.5538 11.6744 10.4695 11.7881C10.4833 11.7878 10.453 11.8717 10.4646 11.8633C10.5034 11.8316 10.7874 11.4629 10.7215 11.4991ZM10.4988 11.6817C10.5041 11.6716 10.4212 11.7063 10.4021 11.7569C10.3881 11.7953 10.4747 11.7222 10.4988 11.6817ZM6.51542 11.0381C6.58935 11.0881 6.89462 11.4881 6.83183 11.4473C6.78196 11.4155 6.55615 11.1168 6.51542 11.0381ZM10.825 10.8096C10.8027 10.8033 10.6317 11.0529 10.5779 11.1055C10.5741 11.1723 10.7102 10.9452 10.7469 10.9131L10.7371 10.9854C10.739 11.0049 10.7597 10.9867 10.8406 10.8321C10.7211 10.968 10.8293 10.8162 10.825 10.8096ZM10.8689 10.7627C10.9607 10.641 10.8469 10.6911 10.8074 10.7803C10.8055 10.7857 10.8623 10.7707 10.8689 10.7627ZM6.13554 10.5186C6.16953 10.5666 6.28111 10.6908 6.26249 10.6924C6.20263 10.6237 6.13745 10.5565 6.13554 10.5186ZM6.00956 10.5801C5.97702 10.5295 5.98198 10.5033 5.96074 10.4844C5.95336 10.4786 5.93719 10.4882 5.91386 10.4668C5.945 10.5036 5.97772 10.5426 6.00956 10.5801ZM14.5935 9.88871C14.5714 9.96707 14.3351 10.2132 14.3621 10.1582C14.3703 10.1439 14.5973 9.85737 14.5935 9.88871ZM5.5164 9.85551C5.45509 9.75965 5.31536 9.60178 5.36308 9.6895C5.37352 9.7087 5.5035 9.85552 5.5164 9.85551ZM11.6619 9.68754C11.5975 9.74249 11.5247 9.87467 11.5682 9.83793C11.5791 9.82794 11.6759 9.69233 11.6619 9.68754ZM3.12285 9.39457C3.20827 9.51265 3.35656 9.59524 3.24394 9.45317C3.2315 9.43799 3.1226 9.3757 3.12285 9.39457ZM5.24003 9.51371C5.20675 9.46001 5.07508 9.29676 5.12089 9.37797C5.14069 9.41306 5.22107 9.51046 5.24003 9.51371ZM12.6004 8.38383C12.5635 8.45236 12.2945 8.79646 12.3025 8.80961C12.3133 8.82315 12.5992 8.4238 12.6004 8.38383ZM2.32597 8.23246C2.33292 8.24796 2.29329 8.2662 2.29863 8.28325C2.30122 8.2918 2.46387 8.51407 2.48027 8.54594C2.48486 8.55514 2.48777 8.56301 2.49003 8.5684C2.47883 8.52636 2.61326 8.73295 2.59648 8.73539C2.58822 8.73361 2.5023 8.59649 2.49687 8.58598C2.49585 8.58364 2.49471 8.5811 2.49394 8.57914C2.49748 8.61652 2.1859 8.13011 2.2332 8.24907C2.13198 8.11453 2.27609 8.24844 2.19804 8.14946C2.17153 8.11566 2.10584 8.10849 2.00956 7.90434V7.90336C1.98204 7.8447 2.02968 7.89978 2.02812 7.88871C2.02783 7.88498 1.93938 7.69208 2.03398 7.83793C2.17565 8.05469 2.01528 7.87962 2.08769 7.99711C2.09865 8.01442 2.25695 8.21613 2.25566 8.20219C2.25537 8.20047 2.20875 8.13648 2.2039 8.12407C2.18563 8.07759 2.21049 8.08906 2.20781 8.08305C2.19697 8.0635 1.95606 7.72637 1.94316 7.65922C1.93934 7.64174 2.31093 8.20492 2.32597 8.23246ZM2.4539 8.33891C2.49694 8.45832 2.6092 8.62582 2.61308 8.56352C2.48712 8.37538 2.60174 8.60712 2.4539 8.33891ZM4.31425 8.17289C4.25622 8.05617 4.51225 8.4198 4.41288 8.31352C4.40794 8.30825 4.31806 8.18002 4.31425 8.17289ZM2.0916 7.68071C2.01141 7.58321 2.1472 7.84274 2.18535 7.87797C2.20318 7.89361 2.12689 7.72407 2.0916 7.68071ZM8.23808 7.70121C8.19229 7.6205 8.184 7.64251 8.1873 7.64946C8.21794 7.70857 8.28918 7.79295 8.23808 7.70121ZM1.20781 6.4268C1.21465 6.43749 1.29156 6.61483 1.33671 6.6934C1.47217 6.92879 1.46055 6.85763 1.46855 6.87114C1.47759 6.8861 1.54875 7.04547 1.59745 7.12797C1.72073 7.33647 1.78274 7.41404 1.93535 7.70219C1.82509 7.55106 1.84812 7.6562 1.75078 7.47368C1.76341 7.48609 1.77618 7.49838 1.78886 7.51079C1.63106 7.26862 1.47139 6.94841 1.31132 6.65434C1.26907 6.57673 1.29404 6.67986 1.24492 6.57329C1.2055 6.4875 1.1793 6.38486 1.20781 6.4268ZM3.69902 7.28422C3.72045 7.29469 3.88637 7.51149 3.87773 7.53325C3.86565 7.56441 3.72529 7.32776 3.69902 7.28422ZM7.93046 7.40629C7.5786 6.91242 7.57794 6.82053 7.8748 7.28618C7.8786 7.29227 7.95668 7.43547 7.93046 7.40629ZM13.368 7.34184C13.36 7.34684 13.3521 7.34787 13.3435 7.34282C13.365 7.33011 13.3709 7.33178 13.368 7.34184ZM6.86015 5.87211C6.89065 5.90753 6.87395 5.8621 6.90703 5.90239C7.01684 6.03672 7.10139 6.16216 7.19999 6.28911C7.20885 6.30046 7.14954 6.20576 7.22441 6.30278C7.23463 6.31606 7.29587 6.42171 7.38456 6.53618C7.62098 6.77162 7.72139 6.99267 7.96953 7.32914C7.96086 7.30683 7.80215 7.05297 7.78984 7.0352C7.59777 6.74211 7.22532 6.24286 6.99492 5.96C6.93605 5.88697 6.95614 5.92848 6.93046 5.8975C6.91011 5.87302 6.94864 5.88863 6.87675 5.81254C6.84244 5.77628 6.92245 5.9068 6.89824 5.88383C6.88238 5.86831 6.81725 5.77665 6.78886 5.75297C6.78277 5.74956 6.83917 5.84769 6.86015 5.87211ZM3.25761 6.72563C3.08701 6.41684 4.02507 7.85016 3.43925 7.04789C3.47249 7.08159 3.50627 7.11571 3.53984 7.14946C3.47643 7.04196 3.38927 6.91525 3.37382 6.91801C3.37416 6.91445 3.37236 6.90805 3.36894 6.89848C3.3651 6.88831 3.28524 6.77788 3.25761 6.72563ZM8.15214 7.24028C8.15059 7.2444 8.14979 7.24882 8.14824 7.25297L8.158 7.25102C8.1596 7.2469 8.16229 7.24328 8.16386 7.2393L8.15214 7.24028ZM9.25468 7.13676C9.25695 7.14073 9.25932 7.14458 9.26152 7.14848L9.27324 7.1475C9.27081 7.14334 9.26786 7.13898 9.26542 7.13481L9.25468 7.13676ZM7.28691 6.42778C7.27357 6.42942 7.40081 6.58603 7.42265 6.59672C7.39628 6.56057 7.29298 6.42972 7.28691 6.42778ZM9.77324 6.38383C9.78072 6.34612 9.69813 6.5186 9.67949 6.57231C9.68218 6.59269 9.77298 6.38659 9.77324 6.38383ZM9.74101 6.53227C9.74193 6.54646 9.83451 6.35597 9.82988 6.33891C9.80938 6.38338 9.74181 6.51714 9.74101 6.53227ZM7.14921 6.25981C7.24188 6.41197 7.13836 6.24626 7.1248 6.26274C7.19723 6.35565 7.38099 6.60202 7.27128 6.42289C7.24911 6.38699 7.18285 6.3051 7.14921 6.25981ZM13.9939 6.24321C14.0783 6.13868 14.0831 6.26455 14.0008 6.34282C13.9903 6.35175 13.88 6.38406 13.9939 6.24321ZM1.17753 6.13286C1.18278 6.14717 1.26836 6.30509 1.27519 6.29496C1.24915 6.23266 1.14202 6.03924 1.17753 6.13286ZM10.4432 5.00688C10.4053 5.05866 10.3092 5.25266 10.2986 5.29887C10.2923 5.305 10.2785 5.32396 10.2547 5.35844C10.2046 5.40032 9.43963 6.93872 9.97441 5.91411C9.99091 5.88348 9.95786 5.92081 10.0262 5.79301C10.0308 5.78447 10.0421 5.7843 10.0564 5.75786C10.09 5.6936 10.2682 5.37685 10.2986 5.30961C10.3005 5.30996 10.3042 5.3066 10.3103 5.29887C10.3654 5.22785 10.4732 4.96408 10.4432 5.00688ZM8.62187 6.16606C8.6302 6.17878 8.63888 6.19134 8.64726 6.20414C8.65326 6.19169 8.65978 6.17948 8.66581 6.16704C8.65564 6.16004 8.64088 6.14964 8.63261 6.14262C8.629 6.15042 8.62547 6.15825 8.62187 6.16606ZM7.00761 6.11137C7.03943 6.14977 7.11176 6.20283 7.05156 6.12309C7.03445 6.11254 6.93702 6.0256 7.00761 6.11137ZM8.61113 6.14946C8.61421 6.14317 8.61781 6.13716 8.62089 6.1309C8.552 6.04039 8.54936 5.99549 8.54374 5.98539C8.52192 5.95188 8.49051 5.92381 8.46953 5.89262C8.43493 5.84117 8.42256 5.80808 8.37773 5.74321C8.34642 5.69806 8.36292 5.7517 8.33281 5.70805C8.32187 5.69166 8.22947 5.49422 8.18535 5.50395C8.19391 5.51502 8.3905 5.81261 8.61113 6.14946ZM6.57304 5.5684C6.61297 5.60349 7.07795 6.19406 6.99296 6.05766C6.9817 6.03361 6.56983 5.51956 6.57304 5.5684ZM14.2644 5.84965C14.2751 5.87408 14.1938 5.98863 14.159 6.03618C14.1448 6.02327 14.2375 5.90016 14.2644 5.84965ZM8.22734 5.6143C8.23921 5.63294 8.38483 5.83761 8.39531 5.835C8.35712 5.7726 8.16156 5.50406 8.22734 5.6143ZM6.68339 5.73539C6.70913 5.77854 6.79796 5.85894 6.76152 5.79594C6.7223 5.74594 6.67785 5.72591 6.68339 5.73539ZM6.41777 5.25786C6.40603 5.24057 6.20799 5.04605 6.27421 5.13969C6.3201 5.20445 6.34369 5.20115 6.35624 5.21489C6.37216 5.23134 6.64478 5.57576 6.41777 5.25786ZM10.5018 5.04204C10.4986 5.06401 10.3405 5.31981 10.3279 5.32914C10.3839 5.22845 10.4441 5.1299 10.5018 5.04204ZM14.7195 5.05473C14.7175 5.06059 14.6633 5.15571 14.659 5.16118C14.5862 5.23661 14.7534 4.93984 14.7195 5.05473ZM5.92656 4.88774C5.90505 4.88142 6.05098 5.02619 6.0789 5.03618C6.04157 4.99372 5.94526 4.89415 5.92656 4.88774ZM10.5574 4.8311C10.5496 4.84159 10.4489 4.99874 10.4725 4.98246C10.5066 4.95801 10.5914 4.78769 10.5574 4.8311ZM0.487103 4.55961C0.47421 4.56811 0.552603 4.77521 0.552533 4.74614C0.551357 4.73543 0.496318 4.55262 0.487103 4.55961ZM10.7791 4.54106C10.7904 4.52789 10.867 4.51285 10.7518 4.65239C10.7313 4.67754 10.788 4.56404 10.6658 4.74516C10.7535 4.60818 10.7125 4.62131 10.7791 4.54106ZM5.47343 4.4102C5.50841 4.44658 5.83274 4.75704 5.73124 4.63481C5.71519 4.61338 5.36252 4.28331 5.47343 4.4102ZM9.94804 3.9102C9.98434 3.88411 9.8021 4.13739 9.7957 4.14653C9.73609 4.21859 9.88869 3.97494 9.94804 3.9102ZM15.2947 3.9102C15.3122 3.91551 15.2393 4.08975 15.2312 4.10063C15.1896 4.15372 15.2482 3.96607 15.2947 3.9102ZM6.74296 3.68754C6.75954 3.68684 6.88806 3.83829 6.9373 3.88969C6.92085 3.8891 6.79378 3.73748 6.74296 3.68754ZM0.157025 3.54204C0.159131 3.40204 0.245841 4.08468 0.180463 3.77055C0.175942 3.7546 0.155789 3.55468 0.157025 3.54204ZM4.49003 3.65043C4.46147 3.59808 4.61017 3.69574 4.69804 3.77543C4.71809 3.79335 4.78071 3.87403 4.6873 3.81059C4.70903 3.78657 4.57717 3.67399 4.49003 3.65043ZM15.4334 3.48051C15.4071 3.57264 15.3781 3.66822 15.3455 3.76567C15.3373 3.6976 15.4137 3.56388 15.4334 3.48051ZM15.6316 3.51567C15.5917 3.53229 15.5659 3.67935 15.5252 3.76079C15.5737 3.73536 15.6025 3.59495 15.6316 3.51567ZM11.4451 3.71196C11.5401 3.55503 11.592 3.55772 11.5828 3.57036C11.474 3.72885 11.527 3.62037 11.5252 3.61821C11.5146 3.62718 11.4368 3.74592 11.4451 3.71196ZM15.575 3.52055C15.5719 3.52376 15.5091 3.70196 15.5223 3.71098C15.5552 3.63186 15.6181 3.48513 15.575 3.52055ZM15.7127 3.44145C15.6819 3.45484 15.6338 3.61431 15.6111 3.68266C15.6527 3.66455 15.6807 3.51536 15.7127 3.44145ZM4.41581 3.52543C4.45692 3.53457 4.55799 3.60935 4.6248 3.65922C4.60339 3.65695 4.46574 3.5568 4.41581 3.52543ZM0.106244 3.14946C0.121353 3.06604 0.11383 3.19096 0.117963 3.33891C0.120283 3.46992 0.13503 3.62489 0.140424 3.6436C0.113931 3.68203 0.089101 3.2094 0.106244 3.14946ZM1.70683 3.35747C1.7176 3.38382 1.75822 3.59254 1.75468 3.627C1.72976 3.55135 1.71599 3.43435 1.70683 3.35747ZM4.15703 3.40825C3.82981 3.24004 3.95157 3.19458 4.35038 3.48051C4.33555 3.4754 4.32027 3.47082 4.30546 3.46586C4.76788 3.79159 4.33515 3.4875 4.21464 3.42192C4.16945 3.39628 4.19883 3.43059 4.158 3.40825H4.15703ZM15.3943 3.35649C15.3901 3.38176 15.347 3.47969 15.3318 3.52543C15.3163 3.45927 15.4105 3.26523 15.3943 3.35649ZM15.4344 3.47758L15.4334 3.48051C15.4339 3.47862 15.4338 3.47654 15.4344 3.47465V3.47758ZM1.67851 3.17387C1.68738 3.18395 1.69619 3.33217 1.68925 3.35356C1.67671 3.30881 1.67841 3.22551 1.67851 3.17387ZM15.7303 3.11821C15.6956 3.15489 15.6629 3.36996 15.6824 3.33891C15.6911 3.32528 15.7511 3.09655 15.7303 3.11821ZM11.743 3.2393C11.7621 3.22387 11.7186 3.28727 11.6912 3.31645C11.6424 3.36832 11.6811 3.2897 11.743 3.2393ZM3.74785 3.16313C3.76743 3.17013 3.89599 3.24956 3.94609 3.27543C3.86782 3.25409 3.62303 3.116 3.74785 3.16313ZM10.7967 2.94731C10.785 2.95804 10.5879 3.18567 10.5906 3.19633C10.6195 3.16224 10.9091 2.82898 10.7967 2.94731ZM10.8846 2.98247C10.8392 3.03621 10.7079 3.17938 10.7088 3.19438C10.7522 3.13865 10.8835 2.99776 10.8846 2.98247ZM10.8807 2.81157C10.8782 2.8155 10.9331 2.77514 10.8387 2.87895C10.8309 2.88789 10.8022 2.893 10.6912 3.03325C10.6686 3.06187 10.6413 3.11275 10.6443 3.11039C10.7809 2.98216 11.1225 2.53176 10.8807 2.81157ZM3.41484 3.0186C3.50999 3.05673 3.39582 3.04063 3.34941 3.01274C3.33215 3.00221 3.39056 3.00907 3.41484 3.0186ZM12.198 2.88872C12.2926 2.81288 11.9917 3.10889 12.0809 3.00395C12.0854 2.99803 12.193 2.89225 12.198 2.88872ZM2.91581 2.86332C2.61351 2.73525 3.2095 2.89831 3.38652 2.97368C3.20912 2.93428 2.99293 2.86593 3.28105 2.98637C2.84875 2.85544 3.03268 2.8938 3.01738 2.88383C2.99749 2.87605 2.92847 2.86871 2.91581 2.86332ZM5.76152 2.70317C5.82559 2.73286 5.96831 2.86543 6.06035 2.94829C6.00899 2.92186 5.84355 2.77049 5.76152 2.70317ZM3.19999 2.87309C3.24101 2.88072 3.32695 2.92686 3.29277 2.92485C3.24825 2.92171 3.19043 2.87185 3.19999 2.87309ZM12.7215 2.44047C12.717 2.44331 12.7132 2.446 12.7107 2.44731C12.6777 2.47993 12.2797 2.81525 12.2586 2.83793C12.1325 2.92961 12.6631 2.45996 12.6883 2.45512C12.6975 2.44955 12.704 2.44597 12.7078 2.44438C12.7252 2.42407 12.8291 2.34376 12.8494 2.34379C12.8171 2.36633 12.7338 2.43207 12.7215 2.44047ZM2.58671 2.76957C2.48674 2.73434 2.90455 2.76098 2.99199 2.80571C2.97816 2.81111 2.59969 2.76661 2.58671 2.76957ZM5.68632 2.77739C5.70646 2.76834 5.43662 2.56773 5.53105 2.66215C5.55504 2.68547 5.68024 2.78003 5.68632 2.77739ZM12.3621 2.61625C12.3353 2.65822 12.3124 2.67949 12.2117 2.76957C12.3557 2.63039 12.2114 2.74708 12.3621 2.61625ZM11.8562 1.93266C11.8136 1.9497 11.1854 2.54675 11.115 2.64457C11.1928 2.55662 11.8188 1.97105 11.8543 1.95122C11.8618 1.94318 11.8605 1.93002 11.8562 1.93266ZM16.0193 2.36039C16.0066 2.3363 15.9778 2.43152 16.0018 2.44829C16.0182 2.45598 16.0286 2.37524 16.0193 2.36039ZM11.6307 2.3145C11.5667 2.35398 11.5315 2.43725 11.618 2.35649C11.6438 2.33247 11.6375 2.31044 11.6307 2.3145ZM11.5633 2.07036C11.5118 2.13187 11.3473 2.28028 11.2586 2.37211C11.2365 2.3697 11.4949 2.13268 11.5633 2.07036ZM17.9412 1.5977C17.8617 1.32537 17.435 0.378868 17.95 1.33891H17.949C18.0437 1.59833 17.9578 1.44741 17.9627 1.46C18.0918 1.99186 18.0801 1.83328 18.1101 1.91508C18.1486 2.07982 18.0858 2.08201 18.1248 2.3311C18.0575 1.89866 18.1017 2.30073 18.076 2.30766C17.9912 2.38028 18.0789 1.70657 17.9363 1.45122C17.924 1.4189 17.9779 1.68132 17.9412 1.5977ZM18.1385 1.92485C18.1687 1.84763 18.2097 2.26061 18.1971 2.29594C18.1969 2.318 18.1101 2.02353 18.1385 1.92485ZM5.03496 2.14457C5.04687 2.15126 5.18981 2.25061 5.19511 2.2559C5.30639 2.35293 4.89034 2.06463 5.03496 2.14457ZM13.283 2.03618C13.2898 2.03472 13.1257 2.16227 13.0467 2.21098C12.8957 2.29942 13.2675 2.03803 13.283 2.03618ZM12.2644 1.835C12.2056 1.87542 12.0365 2.00402 12.0144 2.0352C12.0736 1.983 12.2457 1.86005 12.2644 1.835ZM12.9344 1.26762C12.7962 1.34406 12.6621 1.42674 12.531 1.51372C12.6782 1.45891 12.4053 1.6227 12.3016 1.66508C12.2695 1.69675 12.2379 1.72965 12.2068 1.76176C12.1222 1.7716 12.1411 1.84187 12.0066 1.90336C11.8881 2.06082 12.4248 1.57954 12.5291 1.57524C11.8842 2.01351 12.9809 1.32346 12.492 1.57329C12.8837 1.34859 12.6134 1.48579 12.6668 1.44145C12.725 1.39305 12.9527 1.27429 12.9344 1.26762ZM4.16972 1.6934C4.15657 1.65924 4.44348 1.8201 4.53984 1.87309C4.55154 1.90489 4.27479 1.73646 4.16972 1.6934ZM12.823 1.25493C12.7228 1.33472 12.6263 1.37409 12.4842 1.46782C12.4465 1.49298 12.4609 1.49344 12.4568 1.49614C12.3919 1.53997 12.4348 1.49928 12.3943 1.52641C12.3596 1.54126 11.8658 1.93264 11.9285 1.86821C11.9631 1.80853 12.6893 1.31061 12.823 1.25493ZM3.97343 1.72661C4.03941 1.76945 4.15188 1.78706 4.09355 1.74711C4.02889 1.71551 3.96649 1.72211 3.97343 1.72661ZM13.7576 1.7061C13.7488 1.69026 14.0585 1.5777 14.1355 1.55375C14.0566 1.58963 13.8732 1.65697 13.7576 1.7061ZM16.3641 1.42582C16.4062 1.48229 16.4469 1.54591 16.4754 1.60844C16.5514 1.60575 16.466 1.54624 16.4451 1.51664C16.4267 1.48888 16.4304 1.44929 16.3641 1.42582ZM3.59257 1.45707C3.61499 1.45191 3.82685 1.53119 3.89824 1.55864C3.84598 1.55369 3.69702 1.49235 3.59257 1.45707ZM3.49101 1.54887C3.32902 1.47655 3.32785 1.5201 3.45097 1.55571C3.49291 1.56833 3.49554 1.55198 3.49101 1.54887ZM12.9666 1.30961C12.951 1.31433 12.6635 1.48897 12.6844 1.48637C12.7222 1.46192 13.1412 1.225 12.9666 1.30961ZM2.26835 1.35258C2.14078 1.3521 1.95837 1.36499 1.92265 1.37993C2.00202 1.3684 2.16797 1.36538 2.26835 1.3643C2.31686 1.36329 2.34701 1.36109 2.33671 1.35258C2.31864 1.35283 2.29494 1.3524 2.26835 1.35258ZM17.5066 1.01567C17.3989 0.836337 17.6915 1.22307 17.7273 1.35844C17.7176 1.35506 17.5238 1.02609 17.5066 1.01567ZM2.2664 1.21879C2.84932 1.22255 3.06894 1.30954 3.0457 1.30473C3.01918 1.31009 2.747 1.24459 2.2664 1.23735C2.16093 1.23676 2.04932 1.24002 1.93242 1.25004C1.92874 1.23468 1.92465 1.23864 2.02812 1.22954C2.11134 1.22273 2.19105 1.21958 2.2664 1.21879ZM15.1834 1.2852C15.2188 1.29226 15.067 1.30191 15.0125 1.3018C14.8902 1.29905 15.1704 1.28047 15.1834 1.2852ZM13.2732 1.09672C13.2431 1.10604 12.9915 1.22912 12.9764 1.25102C13.0981 1.19877 13.3384 1.07186 13.2732 1.09672ZM14.2732 0.833051C14.0608 0.86785 13.7223 0.959628 13.5242 1.03618C13.4674 1.05728 13.4155 1.08664 13.368 1.10649C13.2924 1.13828 13.3544 1.09887 13.3494 1.10063L13.2752 1.13481C13.2101 1.16939 13.1853 1.19706 13.3426 1.127C13.2702 1.16331 13.1988 1.20079 13.1287 1.24028C13.4037 1.12113 13.3732 1.10489 13.4529 1.07133C13.566 1.02718 13.5679 1.0575 13.5486 1.07426C13.6323 1.0186 14.033 0.881462 14.2732 0.833051ZM15.8914 1.05571C16.0112 1.0615 16.2109 1.14929 16.3152 1.19243C16.3256 1.19715 16.309 1.08866 16.4168 1.21391C16.4865 1.28246 15.988 1.09342 15.8914 1.05571ZM13.8416 1.002C13.4809 1.13552 13.6105 1.07014 13.5428 1.08598C13.4016 1.12527 13.4702 1.15796 13.4881 1.15336C13.5594 1.13113 13.7922 1.02176 13.8416 1.002ZM18.0184 0.830121C18.0311 0.84245 18.1612 1.0791 18.1609 1.08891C18.2521 1.31329 17.8544 0.602324 18.0184 0.830121ZM14.49 0.726606C14.259 0.746965 14.0084 0.842575 13.9793 0.851606C13.9443 0.860364 13.9953 0.831172 13.9871 0.833051C13.9659 0.833845 13.5965 0.955265 13.5799 0.96684C13.5676 0.972367 13.6412 0.968334 13.5691 1.00297C13.7055 0.920763 14.3998 0.752123 14.4383 0.756879C14.4665 0.751158 14.2487 0.760859 14.5867 0.722699L14.49 0.726606ZM13.8699 0.822309C13.6946 0.864768 13.3358 1.02743 13.4764 0.943402C13.5477 0.90116 13.6043 0.897929 13.6141 0.894574C13.7095 0.86067 13.9104 0.796729 13.8699 0.822309ZM13.8894 0.87309C13.9851 0.853345 13.726 0.933733 13.6629 0.955121C13.5229 0.996489 13.8711 0.874122 13.8894 0.87309ZM14.1199 0.721723C14.2845 0.688625 13.5568 0.889761 13.5174 0.918012C13.5598 0.884804 14.0952 0.717081 14.1199 0.721723ZM13.618 0.849652C13.646 0.844395 13.6004 0.872367 13.5223 0.902387C13.4915 0.907123 13.5522 0.862413 13.618 0.849652ZM14.3777 0.792035C14.2553 0.813486 14.068 0.853315 14.0066 0.883832C14.125 0.850175 14.3133 0.815524 14.3777 0.792035ZM14.1268 0.707074C14.1018 0.705834 13.5691 0.87684 13.6658 0.831098C13.7295 0.78811 14.2646 0.661441 14.1268 0.707074ZM16.1443 0.743207C16.0421 0.695091 16.2813 0.754911 16.3484 0.796918C16.3428 0.809801 16.1627 0.749092 16.1443 0.743207ZM15.657 0.615277C15.7879 0.656048 15.4493 0.641881 15.409 0.606488C15.4066 0.598102 15.632 0.605775 15.657 0.615277ZM15.6414 0.537152C15.7456 0.565981 15.5099 0.550149 15.4353 0.538129C15.4317 0.520906 15.625 0.531661 15.6414 0.537152ZM15.3328 0.251996C15.6865 0.319576 15.3835 0.294238 16.1512 0.377973C15.8185 0.350614 16.1243 0.407609 16.0584 0.413129C16.0059 0.415872 15.8168 0.367896 15.9217 0.420942C15.7879 0.346795 15.232 0.320919 15.1941 0.322309H15.1951C15.1791 0.318381 15.2212 0.236849 15.3328 0.251996ZM15.6102 0.257856C15.6177 0.246086 15.7411 0.255465 15.8719 0.27934C16.0268 0.305991 16.182 0.353109 16.2283 0.367231C16.1986 0.370007 16.0348 0.332825 15.8719 0.308637C15.7334 0.287112 15.6042 0.271614 15.6102 0.257856Z';


/***/ }),

/***/ "./src/app/pages/main-page/header/nav/Nav.js":
/*!***************************************************!*\
  !*** ./src/app/pages/main-page/header/nav/Nav.js ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Nav)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _components_anchor_Anchor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components/anchor/Anchor */ "./src/app/components/anchor/Anchor.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");




const children = ['about me', 'portfolio', 'price', 'faq', 'contacts'].map(
  (content) => {
    return new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'li',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.nav_item],
      children: [new _components_anchor_Anchor__WEBPACK_IMPORTED_MODULE_1__["default"](content, `#${content.split(' ')[0]}`)],
    });
  }
);

const ul = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'ul',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.nav_menu],
  children,
});

class Nav extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      element: 'nav',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.nav],
      children: [ul],
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/pages/main-page/main/Main.js":
/*!**********************************************!*\
  !*** ./src/app/pages/main-page/main/Main.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Main)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _sections_hero_Hero__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sections/hero/Hero */ "./src/app/pages/main-page/main/sections/hero/Hero.js");
/* harmony import */ var _sections_about_About__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sections/about/About */ "./src/app/pages/main-page/main/sections/about/About.js");
/* harmony import */ var _sections_portfolio_Portfolio__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sections/portfolio/Portfolio */ "./src/app/pages/main-page/main/sections/portfolio/Portfolio.js");
/* harmony import */ var _sections_price_Price__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./sections/price/Price */ "./src/app/pages/main-page/main/sections/price/Price.js");
/* harmony import */ var _sections_faq_Faq__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./sections/faq/Faq */ "./src/app/pages/main-page/main/sections/faq/Faq.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");








class Main extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      element: 'main',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_6__.main],
      children: [
        new _sections_hero_Hero__WEBPACK_IMPORTED_MODULE_1__["default"](),
        new _sections_about_About__WEBPACK_IMPORTED_MODULE_2__["default"](),
        new _sections_portfolio_Portfolio__WEBPACK_IMPORTED_MODULE_3__["default"](),
        new _sections_price_Price__WEBPACK_IMPORTED_MODULE_4__["default"](),
        new _sections_faq_Faq__WEBPACK_IMPORTED_MODULE_5__["default"](),
      ],
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/pages/main-page/main/sections/about/About.js":
/*!**************************************************************!*\
  !*** ./src/app/pages/main-page/main/sections/about/About.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ About)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");
/* harmony import */ var _cards_cards__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./cards/cards */ "./src/app/pages/main-page/main/sections/about/cards/cards.js");




class About extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      id: 'about',
      element: 'section',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.about],
      children: [
        new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
          element: 'div',
          classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.about_container],
          children: _cards_cards__WEBPACK_IMPORTED_MODULE_2__.cards,
        }),
      ],
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/pages/main-page/main/sections/about/cards/cards.js":
/*!********************************************************************!*\
  !*** ./src/app/pages/main-page/main/sections/about/cards/cards.js ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   cards: () => (/* binding */ cards)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _components_title_Title__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components/title/Title */ "./src/app/components/title/Title.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");




const cards = [
  new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
    element: 'div',
    classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.about_card],
    children: [
      new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'div',
        classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.about_photo],
        title: 'photographer',
      }),
      new _components_title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]('h2', 'about me', 'dark'),
      new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'p',
        content:
          'Hi! I’m Vera, a photographer with 5 years of experience. For me, photography is more than just an image. It’s a way to feel the moment, capture the atmosphere, and freeze time. I work with people, stories, and emotions.',
        classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.about_text],
      }),
    ],
  }),
  new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
    element: 'div',
    classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.about_card],
    children: [
      new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'p',
        content:
          'I shoot all across Europe. I love natural light, genuine emotions, and beautiful details. Each shot is a small piece of art. My goal is to create timeless images that tell your unique story.',
        classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.about_text],
      }),
      new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'div',
        classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.about_photo],
        title: 'photographer',
      }),
    ],
  }),
  new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
    element: 'div',
    classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.about_card],
    children: [
      new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'div',
        classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.about_photo],
        title: 'photographer',
      }),
      new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'p',
        content: 'Seeing with heart. Shooting with soul.',
        classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.about_text],
      }),
    ],
  }),
];


/***/ }),

/***/ "./src/app/pages/main-page/main/sections/faq/Faq.js":
/*!**********************************************************!*\
  !*** ./src/app/pages/main-page/main/sections/faq/Faq.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Faq)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _components_title_Title__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components/title/Title */ "./src/app/components/title/Title.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");
/* harmony import */ var _list__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./list */ "./src/app/pages/main-page/main/sections/faq/list.js");





const localStorageObject = { openAccordionElement: 0 };

function createFaqItems(faqList, { openAccordionElement }) {
  const opened = openAccordionElement ?? 0;
  return faqList.map(({ question, answer }, index) => {
    let object = null;
    if (index === opened) {
      object = { open: '' };
    }
    return new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'details',
      name: 'faq',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.faq_item],
      attributes: object,
      children: [
        new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
          element: 'summary',
          classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.faq_item_title],
          content: question,
        }),
        new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
          element: 'p',
          classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.faq_item_text],
          content: answer,
        }),
      ],
    });
  });
}

const faqList = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'div',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.faq_list],
  children: createFaqItems(_list__WEBPACK_IMPORTED_MODULE_3__.list, localStorageObject),
});

const faqHeader = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'header',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.faq_header],
  children: [
    new _components_title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]('h2', 'Frequently Asked Questions'),
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'p',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.faq_header_text],
      content: 'Everything You Wanted to Ask (and a Bit More)',
    }),
  ],
});

class Faq extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      id: 'faq',
      element: 'section',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.faq],
      children: [
        new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
          element: 'div',
          classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.faq_container],
          children: [faqHeader, faqList],
        }),
      ],
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/pages/main-page/main/sections/faq/list.js":
/*!***********************************************************!*\
  !*** ./src/app/pages/main-page/main/sections/faq/list.js ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   list: () => (/* binding */ list)
/* harmony export */ });
const list = [
  {
    question: 'How do I book a shoot?',
    answer:
      'Super simple – just message me through any convenient platform (Instagram, Telegram, WhatsApp, or the contact form on this site). We’ll discuss your preferred date, city, and session type. Once confirmed, I’ll reserve the date for you and send over preparation tips.',
  },
  {
    question: ' Can I choose the location myself?',
    answer:
      ' Absolutely! If there’s a special place you love or have in mind — I’m happy to shoot there. If you’re unsure, I can suggest beautiful spots with great lighting and atmosphere, tailored to your vision and mood.',
  },
  {
    question: ' How long does the shoot take?',
    answer:
      ' That depends on the package you choose. On average, sessions last from 1 to 4 hours. We’ll plan the pace and type of shoot together — from relaxed city strolls and love stories to more dynamic or editorial sessions.',
  },
  {
    question: ' When will I receive the photos?',
    answer:
      ' You’ll receive your edited photos within 7–14 days. For event and wedding sessions — up to 30 days. I deliver them in a stylish online gallery, where you can download them in full quality or easily share with friends and family.',
  },
  {
    question: ' Will you help me pose?',
    answer:
      ' Definitely! I’ll guide you gently throughout the session — where to look, how to move, how to relax. The goal is to make you feel comfortable and natural. My approach is relaxed, and I’ll never force awkward poses. The result? Real, expressive, and beautiful photos.',
  },
  {
    question: ' What should I wear?',
    answer:
      ' After booking, I’ll send you a style guide with suggestions for colors, textures, and combinations. The most important thing is that you feel confident in your outfit. I’m also happy to help you coordinate looks or plan something cohesive for couples or groups.',
  },
  {
    question: ' Do you retouch the photos?',
    answer:
      ' Yes, all photos are color-corrected and lightly retouched. My editing style is clean and natural — no overdone filters or fake skin. Just you, at your best. Extra retouching is available upon request.',
  },
  {
    question: ' Can I get the raw files?',
    answer:
      ' I don’t deliver RAW files. My work includes not only shooting, but also careful selection and editing to create a complete and polished result. You’ll receive only the best images, ready for printing, sharing, or publishing.',
  },
];


/***/ }),

/***/ "./src/app/pages/main-page/main/sections/hero/Hero.js":
/*!************************************************************!*\
  !*** ./src/app/pages/main-page/main/sections/hero/Hero.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Hero)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _blocks_hero_bar__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./blocks/hero-bar */ "./src/app/pages/main-page/main/sections/hero/blocks/hero-bar.js");
/* harmony import */ var _blocks_hero_main__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./blocks/hero-main */ "./src/app/pages/main-page/main/sections/hero/blocks/hero-main.js");
/* harmony import */ var _blocks_hero_photo__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./blocks/hero-photo */ "./src/app/pages/main-page/main/sections/hero/blocks/hero-photo.js");
/* harmony import */ var _blocks_hero_vera__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./blocks/hero-vera */ "./src/app/pages/main-page/main/sections/hero/blocks/hero-vera.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");








class Hero extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      id: 'hero',
      element: 'section',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_5__.hero],
      children: [
        new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
          element: 'div',
          classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_5__.hero_container],
          children: [
            _blocks_hero_bar__WEBPACK_IMPORTED_MODULE_1__.heroBar,
            new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
              element: 'div',
              classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_5__.hero_content],
              children: [_blocks_hero_main__WEBPACK_IMPORTED_MODULE_2__.heroMain, _blocks_hero_photo__WEBPACK_IMPORTED_MODULE_3__.heroPhoto, _blocks_hero_vera__WEBPACK_IMPORTED_MODULE_4__.heroVera],
            }),
          ],
        }),
      ],
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/pages/main-page/main/sections/hero/blocks/hero-bar.js":
/*!***********************************************************************!*\
  !*** ./src/app/pages/main-page/main/sections/hero/blocks/hero-bar.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   heroBar: () => (/* binding */ heroBar)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");



const heroBar = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'div',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.hero_bar],
  children: [
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'p',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.hero_bar_promo],
      content: 'Best Photographer by MAX',
    }),
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'span',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.hero_bar_line],
    }),
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'p',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.hero_bar_year],
      content: '2025',
    }),
  ],
});


/***/ }),

/***/ "./src/app/pages/main-page/main/sections/hero/blocks/hero-main.js":
/*!************************************************************************!*\
  !*** ./src/app/pages/main-page/main/sections/hero/blocks/hero-main.js ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   heroMain: () => (/* binding */ heroMain)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _components_counter_Counter__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components/counter/Counter */ "./src/app/components/counter/Counter.js");
/* harmony import */ var _components_scroll_Scroll__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/scroll/Scroll */ "./src/app/components/scroll/Scroll.js");
/* harmony import */ var _components_title_Title__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components/title/Title */ "./src/app/components/title/Title.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");






const heroMain = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'div',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_4__.hero_main],
  children: [
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_4__.hero_main_content],
      children: [
        new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
          element: 'div',
          classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_4__.hero_main_counters],
          children: [
            new _components_counter_Counter__WEBPACK_IMPORTED_MODULE_1__["default"]('+', '487', 'Photo sessions'),
            new _components_counter_Counter__WEBPACK_IMPORTED_MODULE_1__["default"]('+', '356', 'Satisfied clients'),
          ],
        }),
        new _components_title_Title__WEBPACK_IMPORTED_MODULE_3__["default"]('h1', 'Professional photographer'),
        new _components_title_Title__WEBPACK_IMPORTED_MODULE_3__["default"]('h3', 'Capture the Moment. Tell Your Story.'),
      ],
    }),
    new _components_scroll_Scroll__WEBPACK_IMPORTED_MODULE_2__["default"](),
  ],
});


/***/ }),

/***/ "./src/app/pages/main-page/main/sections/hero/blocks/hero-photo.js":
/*!*************************************************************************!*\
  !*** ./src/app/pages/main-page/main/sections/hero/blocks/hero-photo.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   heroPhoto: () => (/* binding */ heroPhoto)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");

// import photo from './photo.webp';


const heroPhoto = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'div',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.hero_photo],
  children: [
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      title: 'The girl in the mountains',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.hero_photo_img],
    }),
  ],
});


/***/ }),

/***/ "./src/app/pages/main-page/main/sections/hero/blocks/hero-vera.js":
/*!************************************************************************!*\
  !*** ./src/app/pages/main-page/main/sections/hero/blocks/hero-vera.js ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   heroVera: () => (/* binding */ heroVera)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _vera_webp__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./vera.webp */ "./src/app/pages/main-page/main/sections/hero/blocks/vera.webp");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");




const heroVera = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'div',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.hero_vera],
  children: [
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'img',
      src: _vera_webp__WEBPACK_IMPORTED_MODULE_1__,
      alt: 'vera',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.hero_vera_img],
    }),
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'p',
      content:
        'Hi! I’m Vera, a photographer. For me, photography is more than just an image.',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.hero_vera_text],
    }),
  ],
});


/***/ }),

/***/ "./src/app/pages/main-page/main/sections/hero/blocks/vera.webp":
/*!*********************************************************************!*\
  !*** ./src/app/pages/main-page/main/sections/hero/blocks/vera.webp ***!
  \*********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "assets/images/vera.a2e6a514..webp";

/***/ }),

/***/ "./src/app/pages/main-page/main/sections/portfolio/Portfolio.js":
/*!**********************************************************************!*\
  !*** ./src/app/pages/main-page/main/sections/portfolio/Portfolio.js ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Portfolio)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _components_title_Title__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components/title/Title */ "./src/app/components/title/Title.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");




const photos = Array.from({ length: 12 }).map(() => {
  return new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
    element: 'div',
    classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_photo],
    title: 'Portfolio photo',
  });
});

const header = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'header',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_header],
  children: [
    new _components_title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]('h2', 'my portfolio'),
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'p',
      content:
        'Every shoot is a story. Here you’ll find portraits, love stories, family sessions, and more.',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_text],
    }),
  ],
});

function mouseEnterSlider({ target }) {
  const isMobileDevice =
    /mobile|iphone|ipad|ipod|android|blackberry|mini|windows\sce|palm/i.test(
      navigator.userAgent
    );
  if (isMobileDevice) return;

  if (target.classList.contains(_styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_slider_left)) {
    target.nextElementSibling.className = _styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_clip + ' ' + _styles_modules__WEBPACK_IMPORTED_MODULE_2__.move_left;
  } else if (target.classList.contains(_styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_slider_right)) {
    target.previousElementSibling.className = _styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_clip + ' ' + _styles_modules__WEBPACK_IMPORTED_MODULE_2__.move_right;
  } else {
    target.className = _styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_clip + ' ' + _styles_modules__WEBPACK_IMPORTED_MODULE_2__.move_stop;
  }
}

let x1 = null;

const slider = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'div',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_slider],
  children: [
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_slider_left],
      event: { mouseenter: (event) => mouseEnterSlider(event) },
    }),
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_clip],
      children: photos,
      event: {
        mouseenter: (event) => mouseEnterSlider(event),
        touchstart: (event) => {
          x1 = event.touches[0].clientX;
        },
        touchmove: (event) => {
          const element = event.currentTarget;
          const currentLeft = parseInt(window.getComputedStyle(element).left);
          let x2 = event.touches[0].clientX;
          let xDiff = x2 - x1;
          element.style.left = currentLeft + xDiff + 'px';
          // ((x1 = null), (x2 = null));
        },
      },
    }),
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_slider_right],
      event: { mouseenter: (event) => mouseEnterSlider(event) },
    }),
  ],
});

class Portfolio extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      id: 'portfolio',
      element: 'section',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio],
      children: [
        new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
          element: 'div',
          classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_container],
          children: [header, slider],
        }),
      ],
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/pages/main-page/main/sections/price/Price.js":
/*!**************************************************************!*\
  !*** ./src/app/pages/main-page/main/sections/price/Price.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Price)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _components_title_Title__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/components/title/Title */ "./src/app/components/title/Title.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");
/* harmony import */ var _components_card_Card__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components/card/Card */ "./src/app/components/card/Card.js");
/* harmony import */ var _cards__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./cards */ "./src/app/pages/main-page/main/sections/price/cards.js");







const header = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'header',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.price_header],
  children: [
    new _components_title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]('h2', 'Packages & Pricing', 'dark'),
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'p',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.price_text],
      content:
        'Choose the package that suits your story. All options are customizable to your needs.',
    }),
  ],
});

const priceCards = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'div',
  classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.price_cards],
  children: _cards__WEBPACK_IMPORTED_MODULE_4__.cards.map((card) => {
    return new _components_card_Card__WEBPACK_IMPORTED_MODULE_3__["default"](card);
  }),
});

class Price extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      id: 'price',
      element: 'section',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.price],
      children: [
        new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
          element: 'div',
          classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.price_container],
          children: [header, priceCards],
        }),
      ],
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/pages/main-page/main/sections/price/cards.js":
/*!**************************************************************!*\
  !*** ./src/app/pages/main-page/main/sections/price/cards.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   cards: () => (/* binding */ cards)
/* harmony export */ });
const cards = [
  {
    title: 'Mini',
    items: [
      'Up to 1 hour of shooting',
      '1 outfit / 1 location',
      '20 edited photos',
      'Online gallery',
      'Delivery within 7 days',
    ],
    cost: '€150',
    text: 'For short sessions and quick results',
  },
  {
    title: 'Classic',
    items: [
      'Up to 2 hours of shooting',
      '2 outfits / 2 locations',
      '40+ edited photos',
      'Online gallery',
      'Pre-shoot consultation',
      'Posing guidance',
      'Delivery within 10 days',
    ],
    cost: '€280',
    text: 'Perfect for couples, portraits, or lifestyle',
  },
  {
    title: 'Story',
    items: [
      'Up to 4 hours of shooting',
      '3–4 outfits and locations',
      '80+ edited photos',
      'Online gallery + backup link',
      'Custom route planning',
      'Moodboard and styling help',
      'Includes breaks and travel time',
      'Delivery within 14 days',
    ],
    cost: '€450',
    text: 'For when you want to capture everything',
  },
  {
    title: 'Wedding',
    items: [
      'Up to 8 hours of shooting',
      'All key moments covered',
      '250+ artistically edited photos',
      'Custom timeline planning',
      'Online gallery + USB drive',
      'Delivery within 21 days',
      'Extras: photo album, prints',
      'Optional second-day shoot',
    ],
    cost: '€900',
    text: 'Full-day or partial wedding coverage',
  },
];


/***/ }),

/***/ "./src/app/styles.modules.scss":
/*!*************************************!*\
  !*** ./src/app/styles.modules.scss ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   about: () => (/* binding */ _1),
/* harmony export */   about_card: () => (/* binding */ _2),
/* harmony export */   about_container: () => (/* binding */ _3),
/* harmony export */   about_photo: () => (/* binding */ _4),
/* harmony export */   about_text: () => (/* binding */ _5),
/* harmony export */   anchor: () => (/* binding */ _6),
/* harmony export */   app: () => (/* binding */ _7),
/* harmony export */   burger: () => (/* binding */ _8),
/* harmony export */   burger_active: () => (/* binding */ _9),
/* harmony export */   burger_btm_line: () => (/* binding */ _a),
/* harmony export */   burger_top_line: () => (/* binding */ _b),
/* harmony export */   button: () => (/* binding */ _c),
/* harmony export */   counter: () => (/* binding */ _d),
/* harmony export */   counter_char: () => (/* binding */ _e),
/* harmony export */   counter_inner: () => (/* binding */ _f),
/* harmony export */   counter_inner_number: () => (/* binding */ _10),
/* harmony export */   counter_inner_text: () => (/* binding */ _11),
/* harmony export */   faq: () => (/* binding */ _12),
/* harmony export */   faq_container: () => (/* binding */ _13),
/* harmony export */   faq_header: () => (/* binding */ _14),
/* harmony export */   faq_header_text: () => (/* binding */ _15),
/* harmony export */   faq_item: () => (/* binding */ _16),
/* harmony export */   faq_item_text: () => (/* binding */ _17),
/* harmony export */   faq_item_title: () => (/* binding */ _18),
/* harmony export */   faq_list: () => (/* binding */ _19),
/* harmony export */   footer: () => (/* binding */ _1a),
/* harmony export */   form: () => (/* binding */ _1b),
/* harmony export */   form_container: () => (/* binding */ _1c),
/* harmony export */   header: () => (/* binding */ _1d),
/* harmony export */   header_container: () => (/* binding */ _1e),
/* harmony export */   hero: () => (/* binding */ _1f),
/* harmony export */   hero_bar: () => (/* binding */ _20),
/* harmony export */   hero_bar_line: () => (/* binding */ _21),
/* harmony export */   hero_bar_promo: () => (/* binding */ _22),
/* harmony export */   hero_bar_year: () => (/* binding */ _23),
/* harmony export */   hero_container: () => (/* binding */ _24),
/* harmony export */   hero_content: () => (/* binding */ _25),
/* harmony export */   hero_main: () => (/* binding */ _26),
/* harmony export */   hero_main_content: () => (/* binding */ _27),
/* harmony export */   hero_main_counters: () => (/* binding */ _28),
/* harmony export */   hero_photo: () => (/* binding */ _29),
/* harmony export */   hero_photo_img: () => (/* binding */ _2a),
/* harmony export */   hero_vera: () => (/* binding */ _2b),
/* harmony export */   hero_vera_img: () => (/* binding */ _2c),
/* harmony export */   hero_vera_text: () => (/* binding */ _2d),
/* harmony export */   input: () => (/* binding */ _2e),
/* harmony export */   links_container: () => (/* binding */ _2f),
/* harmony export */   logo: () => (/* binding */ _30),
/* harmony export */   logo_path: () => (/* binding */ _31),
/* harmony export */   logo_svg: () => (/* binding */ _32),
/* harmony export */   main: () => (/* binding */ _33),
/* harmony export */   main_page: () => (/* binding */ _34),
/* harmony export */   move_left: () => (/* binding */ _35),
/* harmony export */   move_right: () => (/* binding */ _36),
/* harmony export */   move_stop: () => (/* binding */ _37),
/* harmony export */   nav: () => (/* binding */ _38),
/* harmony export */   nav_item: () => (/* binding */ _39),
/* harmony export */   nav_menu: () => (/* binding */ _3a),
/* harmony export */   nav_open: () => (/* binding */ _3b),
/* harmony export */   opacity_1: () => (/* binding */ _3c),
/* harmony export */   portfolio: () => (/* binding */ _3d),
/* harmony export */   portfolio_clip: () => (/* binding */ _3e),
/* harmony export */   portfolio_container: () => (/* binding */ _3f),
/* harmony export */   portfolio_header: () => (/* binding */ _40),
/* harmony export */   portfolio_photo: () => (/* binding */ _41),
/* harmony export */   portfolio_slider: () => (/* binding */ _42),
/* harmony export */   portfolio_slider_left: () => (/* binding */ _43),
/* harmony export */   portfolio_slider_right: () => (/* binding */ _44),
/* harmony export */   portfolio_text: () => (/* binding */ _45),
/* harmony export */   price: () => (/* binding */ _46),
/* harmony export */   price_card: () => (/* binding */ _47),
/* harmony export */   price_card_bottom: () => (/* binding */ _48),
/* harmony export */   price_card_list: () => (/* binding */ _49),
/* harmony export */   price_card_list_item: () => (/* binding */ _4a),
/* harmony export */   price_card_text: () => (/* binding */ _4b),
/* harmony export */   price_card_top: () => (/* binding */ _4c),
/* harmony export */   price_cards: () => (/* binding */ _4d),
/* harmony export */   price_container: () => (/* binding */ _4e),
/* harmony export */   price_header: () => (/* binding */ _4f),
/* harmony export */   price_text: () => (/* binding */ _50),
/* harmony export */   scroll: () => (/* binding */ _51),
/* harmony export */   scroll_arrow: () => (/* binding */ _52),
/* harmony export */   scroll_text: () => (/* binding */ _53),
/* harmony export */   title: () => (/* binding */ _54),
/* harmony export */   title_h1: () => (/* binding */ _55),
/* harmony export */   title_h2: () => (/* binding */ _56),
/* harmony export */   title_h2_dark: () => (/* binding */ _57),
/* harmony export */   title_h3: () => (/* binding */ _58),
/* harmony export */   title_h3_dark: () => (/* binding */ _59),
/* harmony export */   title_h4: () => (/* binding */ _5a),
/* harmony export */   title_h4_dark: () => (/* binding */ _5b)
/* harmony export */ });
// extracted by mini-css-extract-plugin
var _1 = "src-app-about";
var _2 = "src-app-about_card";
var _3 = "src-app-about_container";
var _4 = "src-app-about_photo";
var _5 = "src-app-about_text";
var _6 = "src-app-anchor";
var _7 = "src-app-app";
var _8 = "src-app-burger";
var _9 = "src-app-burger_active";
var _a = "src-app-burger_btm_line";
var _b = "src-app-burger_top_line";
var _c = "src-app-button";
var _d = "src-app-counter";
var _e = "src-app-counter_char";
var _f = "src-app-counter_inner";
var _10 = "src-app-counter_inner_number";
var _11 = "src-app-counter_inner_text";
var _12 = "src-app-faq";
var _13 = "src-app-faq_container";
var _14 = "src-app-faq_header";
var _15 = "src-app-faq_header_text";
var _16 = "src-app-faq_item";
var _17 = "src-app-faq_item_text";
var _18 = "src-app-faq_item_title";
var _19 = "src-app-faq_list";
var _1a = "src-app-footer";
var _1b = "src-app-form";
var _1c = "src-app-form_container";
var _1d = "src-app-header";
var _1e = "src-app-header_container";
var _1f = "src-app-hero";
var _20 = "src-app-hero_bar";
var _21 = "src-app-hero_bar_line";
var _22 = "src-app-hero_bar_promo";
var _23 = "src-app-hero_bar_year";
var _24 = "src-app-hero_container";
var _25 = "src-app-hero_content";
var _26 = "src-app-hero_main";
var _27 = "src-app-hero_main_content";
var _28 = "src-app-hero_main_counters";
var _29 = "src-app-hero_photo";
var _2a = "src-app-hero_photo_img";
var _2b = "src-app-hero_vera";
var _2c = "src-app-hero_vera_img";
var _2d = "src-app-hero_vera_text";
var _2e = "src-app-input";
var _2f = "src-app-links_container";
var _30 = "src-app-logo";
var _31 = "src-app-logo_path";
var _32 = "src-app-logo_svg";
var _33 = "src-app-main";
var _34 = "src-app-main_page";
var _35 = "src-app-move_left";
var _36 = "src-app-move_right";
var _37 = "src-app-move_stop";
var _38 = "src-app-nav";
var _39 = "src-app-nav_item";
var _3a = "src-app-nav_menu";
var _3b = "src-app-nav_open";
var _3c = "src-app-opacity_1";
var _3d = "src-app-portfolio";
var _3e = "src-app-portfolio_clip";
var _3f = "src-app-portfolio_container";
var _40 = "src-app-portfolio_header";
var _41 = "src-app-portfolio_photo";
var _42 = "src-app-portfolio_slider";
var _43 = "src-app-portfolio_slider_left";
var _44 = "src-app-portfolio_slider_right";
var _45 = "src-app-portfolio_text";
var _46 = "src-app-price";
var _47 = "src-app-price_card";
var _48 = "src-app-price_card_bottom";
var _49 = "src-app-price_card_list";
var _4a = "src-app-price_card_list_item";
var _4b = "src-app-price_card_text";
var _4c = "src-app-price_card_top";
var _4d = "src-app-price_cards";
var _4e = "src-app-price_container";
var _4f = "src-app-price_header";
var _50 = "src-app-price_text";
var _51 = "src-app-scroll";
var _52 = "src-app-scroll_arrow";
var _53 = "src-app-scroll_text";
var _54 = "src-app-title";
var _55 = "src-app-title_h1";
var _56 = "src-app-title_h2";
var _57 = "src-app-title_h2_dark";
var _58 = "src-app-title_h3";
var _59 = "src-app-title_h3_dark";
var _5a = "src-app-title_h4";
var _5b = "src-app-title_h4_dark";



/***/ }),

/***/ "./src/app/utils/getScrollWidth.js":
/*!*****************************************!*\
  !*** ./src/app/utils/getScrollWidth.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__() {
  let div = document.createElement('div');
  div.style.overflowY = 'scroll';
  div.style.width = '50px';
  div.style.height = '50px';
  document.body.append(div);
  let scrollWidth = div.offsetWidth - div.clientWidth;
  div.remove();
  return scrollWidth;
}


/***/ }),

/***/ "./src/app/utils/toggleBodyScroll.js":
/*!*******************************************!*\
  !*** ./src/app/utils/toggleBodyScroll.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_getScrollWidth__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/utils/getScrollWidth */ "./src/app/utils/getScrollWidth.js");


/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__() {
  if (document.body.style.overflow === 'hidden') {
    document.body.style.overflow = '';
    document.body.style.marginRight = `0px`;
  } else {
    document.body.style.overflow = 'hidden';
    document.body.style.marginRight = `${(0,_utils_getScrollWidth__WEBPACK_IMPORTED_MODULE_0__["default"])()}px`;
  }
  return document.body;
}


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _app_App__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/App */ "./src/app/App.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");



const app = new _app_App__WEBPACK_IMPORTED_MODULE_0__["default"]();
document.body.append(app.element);
setTimeout(() => {
  app.element.classList.add(_styles_modules__WEBPACK_IMPORTED_MODULE_1__.opacity_1);
  // console.log(
  //   '\x1b[36m%s\x1b[0m',
  //   ' All HTML elements of this website were created using `createElement()`, which is why the `index.html` file is empty. To check the validity of the HTML markup, it is logged in the console. Click "Copy" at the bottom and paste it into a validator.'
  // );

  // const str = new XMLSerializer().serializeToString(document);
  // console.log(str);
}, 600);

})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFpbi5kYjQ4ZWU0MC5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUErQztBQUNQO0FBQ0Q7O0FBRXhCLGtCQUFrQiw2REFBUztBQUMxQztBQUNBO0FBQ0E7QUFDQSxnQkFBZ0IsZ0RBQUc7QUFDbkIscUJBQXFCLHVEQUFRO0FBQzdCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7OztBQ2RlO0FBQ2Y7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7Ozs7QUN4SStDO0FBQ0w7O0FBRTNCLHFCQUFxQiw2REFBUztBQUM3QztBQUNBO0FBQ0E7QUFDQTtBQUNBLGlCQUFpQixtREFBTSxDQUFDLEVBQUUsMkJBQTJCO0FBQ3JEO0FBQ0EsWUFBWSxzQ0FBc0M7QUFDbEQ7QUFDQTs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNaK0M7QUFDNkI7O0FBRTVFLG9CQUFvQiw2REFBUztBQUM3QjtBQUNBLFlBQVksNERBQWU7QUFDM0IsQ0FBQzs7QUFFRCxvQkFBb0IsNkRBQVM7QUFDN0I7QUFDQSxZQUFZLDREQUFlO0FBQzNCLENBQUM7O0FBRWMscUJBQXFCLDZEQUFTO0FBQzdDO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLG1EQUFNO0FBQ3RCO0FBQ0E7QUFDQTtBQUNBLFlBQVksaUJBQWlCO0FBQzdCO0FBQ0E7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDeEIrQztBQUNMOztBQUUzQixxQkFBcUIsNkRBQVM7QUFDN0M7QUFDQTtBQUNBO0FBQ0EsaUJBQWlCLG1EQUFNLENBQUMsRUFBRSwyQkFBMkI7QUFDckQ7QUFDQSxZQUFZLHFDQUFxQztBQUNqRDtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDWCtDO0FBQ0Y7QUFDRztBQVF0Qjs7QUFFWCxtQkFBbUIsNkRBQVM7QUFDM0M7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSxnQkFBZ0IsdURBQVU7QUFDMUI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0Esc0JBQXNCLCtEQUFLO0FBQzNCLHFCQUFxQiwrREFBSztBQUMxQix1QkFBdUIsaUVBQU07QUFDN0IscUJBQXFCLDZEQUFTO0FBQzlCO0FBQ0EsZ0JBQWdCLDREQUFlO0FBQy9CO0FBQ0EsS0FBSzs7QUFFTCxxQkFBcUIsNkRBQVM7QUFDOUI7QUFDQSxnQkFBZ0IsNERBQWU7QUFDL0I7QUFDQSxtQkFBbUIsNkRBQVM7QUFDNUI7QUFDQSxvQkFBb0IsaUVBQW9CO0FBQ3hDO0FBQ0EsU0FBUztBQUNULE9BQU87QUFDUCxLQUFLOztBQUVMLHdCQUF3Qiw2REFBUztBQUNqQztBQUNBLGdCQUFnQiwyREFBYztBQUM5QjtBQUNBLEtBQUs7O0FBRUwsMkJBQTJCLDZEQUFTO0FBQ3BDO0FBQ0EsZ0JBQWdCLDhEQUFpQjtBQUNqQztBQUNBLEtBQUs7O0FBRUw7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDaEUrQztBQU9yQjs7QUFFWCxzQkFBc0IsNkRBQVM7QUFDOUM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLG9EQUFPO0FBQ3ZCO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsVUFBVSw2REFBUztBQUNuQjtBQUNBLGtCQUFrQiwwREFBYTtBQUMvQjtBQUNBLE9BQU87QUFDUDtBQUNBOztBQUVBO0FBQ0EsZUFBZSw2REFBUztBQUN4QjtBQUNBLGdCQUFnQix5REFBWTtBQUM1QjtBQUNBLEtBQUs7QUFDTDs7QUFFQTtBQUNBLGVBQWUsNkRBQVM7QUFDeEI7QUFDQSxnQkFBZ0IsaUVBQW9CO0FBQ3BDO0FBQ0EsS0FBSztBQUNMOztBQUVBO0FBQ0EsZUFBZSw2REFBUztBQUN4QjtBQUNBLGdCQUFnQiwrREFBa0I7QUFDbEM7QUFDQSxLQUFLO0FBQ0w7QUFDQTs7Ozs7Ozs7Ozs7Ozs7Ozs7QUN0RCtDO0FBQ047O0FBRTFCLG9CQUFvQiw2REFBUztBQUM1Qyx5REFBeUQsa0RBQUs7QUFDOUQsWUFBWSw4Q0FBOEM7QUFDMUQ7QUFDQTs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNQK0M7QUFDc0I7O0FBRXJFLGlCQUFpQiw2REFBUztBQUMxQjtBQUNBO0FBQ0EsWUFBWSx3REFBVztBQUN2QixDQUFDOztBQUVELGtCQUFrQiw2REFBUztBQUMzQjtBQUNBLFlBQVkseURBQVk7QUFDeEI7QUFDQSxnQkFBZ0IsK0RBQStEO0FBQy9FO0FBQ0EsUUFBUSw2REFBUztBQUNqQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsT0FBTztBQUNQLEtBQUs7QUFDTCxRQUFRLDZEQUFTO0FBQ2pCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxPQUFPO0FBQ1AsS0FBSztBQUNMO0FBQ0EsQ0FBQzs7QUFFYyxxQkFBcUIsNkRBQVM7QUFDN0M7QUFDQTtBQUNBO0FBQ0E7QUFDQSxnQkFBZ0IsbURBQU07QUFDdEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7OztBQ25EK0M7QUFDTjs7QUFFMUIsb0JBQW9CLDZEQUFTO0FBQzVDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxNQUFNLGtEQUFLO0FBQ1gsU0FBUyxrREFBSyxDQUFDLEdBQUcsUUFBUTtBQUMxQixTQUFTLGtEQUFLLENBQUMsR0FBRyxRQUFRLEVBQUUsMkJBQTJCO0FBQ3ZEO0FBQ0E7QUFDQSxZQUFZLDJCQUEyQjtBQUN2QztBQUNBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ2hCK0M7QUFDTTtBQUNOO0FBQ007QUFDUjs7QUFFOUIsdUJBQXVCLDZEQUFTO0FBQy9DO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixzREFBUztBQUN6QixxQkFBcUIsc0VBQU0sUUFBUSxrRUFBSSxRQUFRLHNFQUFNO0FBQ3JEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNoQitDO0FBQ0w7QUFDUjtBQUNIOztBQUVoQixxQkFBcUIsNkRBQVM7QUFDN0M7QUFDQTtBQUNBO0FBQ0E7QUFDQSxnQkFBZ0IsbURBQU07QUFDdEIscUJBQXFCLGtEQUFJLFFBQVEsb0RBQUs7QUFDdEM7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNoQitDO0FBQ0Y7QUFDQTtBQUNHO0FBQ1E7O0FBRXhELHNCQUFzQiwrREFBSztBQUMzQjtBQUNBOztBQUVBLHVCQUF1QiwrREFBSztBQUM1QjtBQUNBO0FBQ0E7O0FBRUEsbUJBQW1CLGlFQUFNOztBQUV6QixrQkFBa0IsNkRBQVM7QUFDM0I7QUFDQSxZQUFZLGlEQUFJO0FBQ2hCO0FBQ0EsQ0FBQzs7QUFFRCxrQkFBa0IsK0RBQUs7QUFDdkI7QUFDQTtBQUNBO0FBQ0E7O0FBRWUsbUJBQW1CLDZEQUFTO0FBQzNDO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQiwyREFBYztBQUM5QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ3ZDK0M7QUFDQztBQUNHOztBQUVuRDtBQUNBLE1BQU0saUVBQU07QUFDWixNQUFNLGlFQUFNO0FBQ1osTUFBTSxpRUFBTTtBQUNaLE1BQU0saUVBQU07QUFDWixNQUFNLGlFQUFNO0FBQ1o7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDs7QUFFZSxvQkFBb0IsNkRBQVM7QUFDNUM7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLDREQUFlO0FBQy9CO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQzVCK0M7QUFDQztBQUNqQjtBQUNIO0FBT0Y7QUFDOEI7O0FBRWpELGtDQUFrQyxRQUFRO0FBQ2pELDZDQUE2QyxtREFBTTtBQUNuRDtBQUNBLDhDQUE4QyxtREFBTTtBQUNwRDtBQUNBOztBQUVBO0FBQ0E7QUFDQSxJQUFJLHdDQUF3QyxxREFBUTtBQUNwRDtBQUNBO0FBQ0E7O0FBRUE7QUFDQSxtQ0FBbUMsMERBQWEsQ0FBQztBQUNqRCxvQ0FBb0MscURBQVEsQ0FBQztBQUM3QyxJQUFJLG1FQUFnQjtBQUNwQjtBQUNBOztBQUVBLGlCQUFpQixrREFBSTtBQUNyQixnQkFBZ0IsZ0RBQUc7QUFDbkIsdUJBQXVCLGlFQUFNOztBQUU3QixzQkFBc0IsNkRBQVM7QUFDL0I7QUFDQSxZQUFZLDZEQUFnQjtBQUM1QjtBQUNBLENBQUM7O0FBRWMscUJBQXFCLDZEQUFTO0FBQzdDO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLG1EQUFNO0FBQ3RCO0FBQ0EsZUFBZSx3Q0FBd0M7QUFDdkQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDeEQrQztBQUNWO0FBQzZCOztBQUVsRSxpQkFBaUIsNkRBQVM7QUFDMUI7QUFDQTtBQUNBLFlBQVksMkRBQVM7QUFDckIsZ0JBQWdCLG9CQUFvQiw4Q0FBTyxFQUFFO0FBQzdDLENBQUM7O0FBRUQsZ0JBQWdCLDZEQUFTO0FBQ3pCO0FBQ0E7QUFDQSxZQUFZLDBEQUFRO0FBQ3BCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQSxDQUFDOztBQUVjLG1CQUFtQiw2REFBUztBQUMzQztBQUNBO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixzREFBSTtBQUNwQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7OztBQ25DTztBQUNQOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNEK0M7QUFDQztBQUNXOztBQUUzRDtBQUNBO0FBQ0EsZUFBZSw2REFBUztBQUN4QjtBQUNBLGdCQUFnQixxREFBUTtBQUN4QixxQkFBcUIsaUVBQU0sY0FBYyxzQkFBc0I7QUFDL0QsS0FBSztBQUNMO0FBQ0E7O0FBRUEsZUFBZSw2REFBUztBQUN4QjtBQUNBLFlBQVkscURBQVE7QUFDcEI7QUFDQSxDQUFDOztBQUVjLGtCQUFrQiw2REFBUztBQUMxQztBQUNBO0FBQ0E7QUFDQSxnQkFBZ0IsZ0RBQUc7QUFDbkI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDOUIrQztBQUNQO0FBQ0c7QUFDWTtBQUNaO0FBQ047QUFDRzs7QUFFekIsbUJBQW1CLDZEQUFTO0FBQzNDO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixpREFBSTtBQUNwQjtBQUNBLFlBQVksMkRBQUk7QUFDaEIsWUFBWSw2REFBSztBQUNqQixZQUFZLHFFQUFTO0FBQ3JCLFlBQVksNkRBQUs7QUFDakIsWUFBWSx5REFBRztBQUNmO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDeEIrQztBQUNXO0FBQ1I7O0FBRW5DLG9CQUFvQiw2REFBUztBQUM1QztBQUNBO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixrREFBSztBQUNyQjtBQUNBLFlBQVksNkRBQVM7QUFDckI7QUFDQSxvQkFBb0IsNERBQWU7QUFDbkMsa0JBQWtCO0FBQ2xCLFNBQVM7QUFDVDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ3JCK0M7QUFDRjtBQUMwQjs7QUFFaEU7QUFDUCxNQUFNLDZEQUFTO0FBQ2Y7QUFDQSxjQUFjLHVEQUFVO0FBQ3hCO0FBQ0EsVUFBVSw2REFBUztBQUNuQjtBQUNBLGtCQUFrQix3REFBVztBQUM3QjtBQUNBLE9BQU87QUFDUCxVQUFVLCtEQUFLO0FBQ2YsVUFBVSw2REFBUztBQUNuQjtBQUNBO0FBQ0E7QUFDQSxrQkFBa0IsdURBQVU7QUFDNUIsT0FBTztBQUNQO0FBQ0EsR0FBRztBQUNILE1BQU0sNkRBQVM7QUFDZjtBQUNBLGNBQWMsdURBQVU7QUFDeEI7QUFDQSxVQUFVLDZEQUFTO0FBQ25CO0FBQ0E7QUFDQTtBQUNBLGtCQUFrQix1REFBVTtBQUM1QixPQUFPO0FBQ1AsVUFBVSw2REFBUztBQUNuQjtBQUNBLGtCQUFrQix3REFBVztBQUM3QjtBQUNBLE9BQU87QUFDUDtBQUNBLEdBQUc7QUFDSCxNQUFNLDZEQUFTO0FBQ2Y7QUFDQSxjQUFjLHVEQUFVO0FBQ3hCO0FBQ0EsVUFBVSw2REFBUztBQUNuQjtBQUNBLGtCQUFrQix3REFBVztBQUM3QjtBQUNBLE9BQU87QUFDUCxVQUFVLDZEQUFTO0FBQ25CO0FBQ0E7QUFDQSxrQkFBa0IsdURBQVU7QUFDNUIsT0FBTztBQUNQO0FBQ0EsR0FBRztBQUNIOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDeEQrQztBQUNGO0FBVW5CO0FBQ3VCOztBQUVqRCw2QkFBNkI7O0FBRTdCLG1DQUFtQyxzQkFBc0I7QUFDekQ7QUFDQSx3QkFBd0Isa0JBQWtCO0FBQzFDO0FBQ0E7QUFDQSxpQkFBaUI7QUFDakI7QUFDQSxlQUFlLDZEQUFTO0FBQ3hCO0FBQ0E7QUFDQSxnQkFBZ0IscURBQVE7QUFDeEI7QUFDQTtBQUNBLFlBQVksNkRBQVM7QUFDckI7QUFDQSxvQkFBb0IsMkRBQWM7QUFDbEM7QUFDQSxTQUFTO0FBQ1QsWUFBWSw2REFBUztBQUNyQjtBQUNBLG9CQUFvQiwwREFBYTtBQUNqQztBQUNBLFNBQVM7QUFDVDtBQUNBLEtBQUs7QUFDTCxHQUFHO0FBQ0g7O0FBRUEsb0JBQW9CLDZEQUFTO0FBQzdCO0FBQ0EsWUFBWSxxREFBUTtBQUNwQiwyQkFBMkIsdUNBQWU7QUFDMUMsQ0FBQzs7QUFFRCxzQkFBc0IsNkRBQVM7QUFDL0I7QUFDQSxZQUFZLHVEQUFVO0FBQ3RCO0FBQ0EsUUFBUSwrREFBSztBQUNiLFFBQVEsNkRBQVM7QUFDakI7QUFDQSxnQkFBZ0IsNERBQWU7QUFDL0I7QUFDQSxLQUFLO0FBQ0w7QUFDQSxDQUFDOztBQUVjLGtCQUFrQiw2REFBUztBQUMxQztBQUNBO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixnREFBRztBQUNuQjtBQUNBLFlBQVksNkRBQVM7QUFDckI7QUFDQSxvQkFBb0IsMERBQWE7QUFDakM7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUNoRk87QUFDUDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDekMrQztBQUNIO0FBQ0U7QUFDRTtBQUNGOztBQUV3Qjs7QUFFdkQsbUJBQW1CLDZEQUFTO0FBQzNDO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLGlEQUFJO0FBQ3BCO0FBQ0EsWUFBWSw2REFBUztBQUNyQjtBQUNBLG9CQUFvQiwyREFBYztBQUNsQztBQUNBLFlBQVkscURBQU87QUFDbkIsZ0JBQWdCLDZEQUFTO0FBQ3pCO0FBQ0Esd0JBQXdCLHlEQUFZO0FBQ3BDLHlCQUF5Qix1REFBUSxFQUFFLHlEQUFTLEVBQUUsdURBQVE7QUFDdEQsYUFBYTtBQUNiO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNoQytDO0FBTXJCOztBQUVuQixvQkFBb0IsNkRBQVM7QUFDcEM7QUFDQSxZQUFZLHFEQUFRO0FBQ3BCO0FBQ0EsUUFBUSw2REFBUztBQUNqQjtBQUNBLGdCQUFnQiwyREFBYztBQUM5QjtBQUNBLEtBQUs7QUFDTCxRQUFRLDZEQUFTO0FBQ2pCO0FBQ0EsZ0JBQWdCLDBEQUFhO0FBQzdCLEtBQUs7QUFDTCxRQUFRLDZEQUFTO0FBQ2pCO0FBQ0EsZ0JBQWdCLDBEQUFhO0FBQzdCO0FBQ0EsS0FBSztBQUNMO0FBQ0EsQ0FBQzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUMzQjhDO0FBQ0k7QUFDSDtBQUNIO0FBS25COztBQUVuQixxQkFBcUIsNkRBQVM7QUFDckM7QUFDQSxZQUFZLHNEQUFTO0FBQ3JCO0FBQ0EsUUFBUSw2REFBUztBQUNqQjtBQUNBLGdCQUFnQiw4REFBaUI7QUFDakM7QUFDQSxZQUFZLDZEQUFTO0FBQ3JCO0FBQ0Esb0JBQW9CLCtEQUFrQjtBQUN0QztBQUNBLGdCQUFnQixtRUFBTztBQUN2QixnQkFBZ0IsbUVBQU87QUFDdkI7QUFDQSxTQUFTO0FBQ1QsWUFBWSwrREFBSztBQUNqQixZQUFZLCtEQUFLO0FBQ2pCO0FBQ0EsS0FBSztBQUNMLFFBQVEsaUVBQU07QUFDZDtBQUNBLENBQUM7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDaEM4QztBQUMvQztBQUM4RDs7QUFFdkQsc0JBQXNCLDZEQUFTO0FBQ3RDO0FBQ0EsWUFBWSx1REFBVTtBQUN0QjtBQUNBLFFBQVEsNkRBQVM7QUFDakI7QUFDQTtBQUNBLGdCQUFnQiwyREFBYztBQUM5QixLQUFLO0FBQ0w7QUFDQSxDQUFDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNkOEM7QUFDaEI7QUFDNkM7O0FBRXJFLHFCQUFxQiw2REFBUztBQUNyQztBQUNBLFlBQVksc0RBQVM7QUFDckI7QUFDQSxRQUFRLDZEQUFTO0FBQ2pCO0FBQ0EsV0FBVyx1Q0FBSTtBQUNmO0FBQ0EsZ0JBQWdCLDBEQUFhO0FBQzdCLEtBQUs7QUFDTCxRQUFRLDZEQUFTO0FBQ2pCO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQiwyREFBYztBQUM5QixLQUFLO0FBQ0w7QUFDQSxDQUFDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDckI4QztBQUNGO0FBY25COztBQUUxQiw0QkFBNEIsWUFBWTtBQUN4QyxhQUFhLDZEQUFTO0FBQ3RCO0FBQ0EsY0FBYyw0REFBZTtBQUM3QjtBQUNBLEdBQUc7QUFDSCxDQUFDOztBQUVELG1CQUFtQiw2REFBUztBQUM1QjtBQUNBLFlBQVksNkRBQWdCO0FBQzVCO0FBQ0EsUUFBUSwrREFBSztBQUNiLFFBQVEsNkRBQVM7QUFDakI7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLDJEQUFjO0FBQzlCLEtBQUs7QUFDTDtBQUNBLENBQUM7O0FBRUQsNEJBQTRCLFFBQVE7QUFDcEM7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxnQ0FBZ0Msa0VBQXFCO0FBQ3JELDBDQUEwQywyREFBYyxTQUFTLHNEQUFTO0FBQzFFLElBQUksbUNBQW1DLG1FQUFzQjtBQUM3RCw4Q0FBOEMsMkRBQWMsU0FBUyx1REFBVTtBQUMvRSxJQUFJO0FBQ0osdUJBQXVCLDJEQUFjLFNBQVMsc0RBQVM7QUFDdkQ7QUFDQTs7QUFFQTs7QUFFQSxtQkFBbUIsNkRBQVM7QUFDNUI7QUFDQSxZQUFZLDZEQUFnQjtBQUM1QjtBQUNBLFFBQVEsNkRBQVM7QUFDakI7QUFDQSxnQkFBZ0Isa0VBQXFCO0FBQ3JDLGVBQWUsZ0RBQWdEO0FBQy9ELEtBQUs7QUFDTCxRQUFRLDZEQUFTO0FBQ2pCO0FBQ0EsZ0JBQWdCLDJEQUFjO0FBQzlCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1QsT0FBTztBQUNQLEtBQUs7QUFDTCxRQUFRLDZEQUFTO0FBQ2pCO0FBQ0EsZ0JBQWdCLG1FQUFzQjtBQUN0QyxlQUFlLGdEQUFnRDtBQUMvRCxLQUFLO0FBQ0w7QUFDQSxDQUFDOztBQUVjLHdCQUF3Qiw2REFBUztBQUNoRDtBQUNBO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixzREFBUztBQUN6QjtBQUNBLFlBQVksNkRBQVM7QUFDckI7QUFDQSxvQkFBb0IsZ0VBQW1CO0FBQ3ZDO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUM5RytDO0FBQ0Y7QUFPbkI7O0FBRWdCO0FBQ1Y7O0FBRWhDLG1CQUFtQiw2REFBUztBQUM1QjtBQUNBLFlBQVkseURBQVk7QUFDeEI7QUFDQSxRQUFRLCtEQUFLO0FBQ2IsUUFBUSw2REFBUztBQUNqQjtBQUNBLGdCQUFnQix1REFBVTtBQUMxQjtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0EsQ0FBQzs7QUFFRCx1QkFBdUIsNkRBQVM7QUFDaEM7QUFDQSxZQUFZLHdEQUFXO0FBQ3ZCLFlBQVkseUNBQUs7QUFDakIsZUFBZSw2REFBSTtBQUNuQixHQUFHO0FBQ0gsQ0FBQzs7QUFFYyxvQkFBb0IsNkRBQVM7QUFDNUM7QUFDQTtBQUNBO0FBQ0E7QUFDQSxnQkFBZ0Isa0RBQUs7QUFDckI7QUFDQSxZQUFZLDZEQUFTO0FBQ3JCO0FBQ0Esb0JBQW9CLDREQUFlO0FBQ25DO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7O0FDcERPO0FBQ1A7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ3pEQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ3E5RDs7Ozs7Ozs7Ozs7Ozs7O0FDNUZyOUQsNkJBQWUsc0NBQVk7QUFDM0I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7O0FDVG9EOztBQUVwRCw2QkFBZSxzQ0FBWTtBQUMzQjtBQUNBO0FBQ0E7QUFDQSxJQUFJO0FBQ0o7QUFDQSx5Q0FBeUMsaUVBQWMsR0FBRztBQUMxRDtBQUNBO0FBQ0E7Ozs7Ozs7VUNYQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBOztVQUVBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBOzs7OztXQ3RCQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLHlDQUF5Qyx3Q0FBd0M7V0FDakY7V0FDQTtXQUNBLEU7Ozs7O1dDUEE7V0FDQTtXQUNBO1dBQ0E7V0FDQSxHQUFHO1dBQ0g7V0FDQTtXQUNBLENBQUMsSTs7Ozs7V0NQRCx3Rjs7Ozs7V0NBQTtXQUNBO1dBQ0E7V0FDQSx1REFBdUQsaUJBQWlCO1dBQ3hFO1dBQ0EsZ0RBQWdELGFBQWE7V0FDN0QsRTs7Ozs7V0NOQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQSxrQzs7Ozs7Ozs7Ozs7OztBQ2xCNEI7QUFDaUI7O0FBRTdDLGdCQUFnQixnREFBRztBQUNuQjtBQUNBO0FBQ0EsNEJBQTRCLHNEQUFTO0FBQ3JDO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9BcHAuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9jb21wb25lbnRzL0NvbXBvbmVudC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL2NvbXBvbmVudHMvYW5jaG9yL0FuY2hvci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL2NvbXBvbmVudHMvYnVyZ2VyL0J1cmdlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL2NvbXBvbmVudHMvYnV0dG9uL0J1dHRvbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL2NvbXBvbmVudHMvY2FyZC9DYXJkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvY29tcG9uZW50cy9jb3VudGVyL0NvdW50ZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9jb21wb25lbnRzL2lucHV0L0lucHV0LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvY29tcG9uZW50cy9zY3JvbGwvU2Nyb2xsLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvY29tcG9uZW50cy90aXRsZS9UaXRsZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL01haW5QYWdlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL2Zvb3Rlci9Gb290ZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvZm9vdGVyL2Zvcm0vRm9ybS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9mb290ZXIvbGlua3MvTGlua3MuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvaGVhZGVyL0hlYWRlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9oZWFkZXIvbG9nby9Mb2dvLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL2hlYWRlci9sb2dvL3N2Zy1wYXRoLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL2hlYWRlci9uYXYvTmF2LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vTWFpbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9tYWluL3NlY3Rpb25zL2Fib3V0L0Fib3V0LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vc2VjdGlvbnMvYWJvdXQvY2FyZHMvY2FyZHMuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9mYXEvRmFxLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vc2VjdGlvbnMvZmFxL2xpc3QuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9oZXJvL0hlcm8uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9oZXJvL2Jsb2Nrcy9oZXJvLWJhci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9tYWluL3NlY3Rpb25zL2hlcm8vYmxvY2tzL2hlcm8tbWFpbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9tYWluL3NlY3Rpb25zL2hlcm8vYmxvY2tzL2hlcm8tcGhvdG8uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9oZXJvL2Jsb2Nrcy9oZXJvLXZlcmEuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9wb3J0Zm9saW8vUG9ydGZvbGlvLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vc2VjdGlvbnMvcHJpY2UvUHJpY2UuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9wcmljZS9jYXJkcy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3N0eWxlcy5tb2R1bGVzLnNjc3M/NzEzMiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3V0aWxzL2dldFNjcm9sbFdpZHRoLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvdXRpbHMvdG9nZ2xlQm9keVNjcm9sbC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2dsb2JhbCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL3B1YmxpY1BhdGgiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgTWFpblBhZ2UgZnJvbSAnQC9wYWdlcy9NYWluUGFnZSc7XG5pbXBvcnQgeyBhcHAgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXBwIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFthcHBdLFxuICAgICAgY2hpbGRyZW46IFtuZXcgTWFpblBhZ2UoKV0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbXBvbmVudCB7XG4gICNlbGVtZW50ID0gbnVsbDtcbiAgI2NoaWxkcmVuID0gW107XG5cbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBjb25zdCB7XG4gICAgICBlbGVtZW50LFxuICAgICAgY2xhc3NlcyxcbiAgICAgIGNvbnRlbnQsXG4gICAgICBjaGlsZHJlbixcbiAgICAgIGF0dHJpYnV0ZXMsXG4gICAgICBzcmMsXG4gICAgICBhbHQsXG4gICAgICBuYW1lc3BhY2UsXG4gICAgICBocmVmLFxuICAgICAgdHlwZSxcbiAgICAgIHBsYWNlaG9sZGVyLFxuICAgICAgbmFtZSxcbiAgICAgIGV2ZW50LFxuICAgICAgdGl0bGUsXG4gICAgICBpZCxcbiAgICB9ID0gcHJvcHM7XG4gICAgaWYgKGVsZW1lbnQpIHRoaXMuY3JlYXRlRWxlbWVudChlbGVtZW50KTtcbiAgICBpZiAobmFtZXNwYWNlICYmIGVsZW1lbnQpIHRoaXMuY3JlYXRlRWxlbWVudE5TKG5hbWVzcGFjZSwgZWxlbWVudCk7XG4gICAgaWYgKGV2ZW50KSB0aGlzLmFkZExpc3RlbmVyKGV2ZW50KTtcbiAgICBpZiAoY2xhc3NlcykgdGhpcy5zZXRDbGFzc2VzKGNsYXNzZXMpO1xuICAgIGlmIChjaGlsZHJlbikgdGhpcy5hcHBlbmRDaGlsZHJlbihjaGlsZHJlbik7XG4gICAgaWYgKGF0dHJpYnV0ZXMpIHRoaXMuc2V0QXR0cmlidXRlcyhhdHRyaWJ1dGVzKTtcbiAgICBpZiAoY29udGVudCkgdGhpcy5zZXRUZXh0Q29udGVudChjb250ZW50KTtcbiAgICBpZiAocGxhY2Vob2xkZXIpIHRoaXMuc2V0UGxhY2Vob2xkZXIocGxhY2Vob2xkZXIpO1xuICAgIGlmICh0eXBlKSB0aGlzLnNldFR5cGUodHlwZSk7XG4gICAgaWYgKG5hbWUpIHRoaXMuc2V0TmFtZShuYW1lKTtcbiAgICBpZiAoaHJlZikgdGhpcy5zZXRIcmVmKGhyZWYpO1xuICAgIGlmIChzcmMpIHRoaXMuc2V0U3JjKHNyYyk7XG4gICAgaWYgKGFsdCkgdGhpcy5zZXRBbHQoYWx0KTtcbiAgICBpZiAodGl0bGUpIHRoaXMuc2V0VGl0bGUodGl0bGUpO1xuICAgIGlmIChpZCkgdGhpcy5zZXRJZChpZCk7XG4gIH1cblxuICBnZXQgZWxlbWVudCgpIHtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIGdldCBjaGlsZHJlbigpIHtcbiAgICByZXR1cm4gdGhpcy4jY2hpbGRyZW47XG4gIH1cblxuICBjcmVhdGVFbGVtZW50KGVsZW1lbnQpIHtcbiAgICB0aGlzLiNlbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChlbGVtZW50KTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIGNyZWF0ZUVsZW1lbnROUyhuYW1lc3BhY2UsIGVsZW1lbnQpIHtcbiAgICB0aGlzLiNlbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudE5TKG5hbWVzcGFjZSwgZWxlbWVudCk7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBzZXRDbGFzc2VzKGNsYXNzZXMpIHtcbiAgICBpZiAodHlwZW9mIGNsYXNzZXMgPT09ICdzdHJpbmcnKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LmNsYXNzTGlzdC5hZGQoY2xhc3Nlcyk7XG4gICAgfSBlbHNlIGlmIChBcnJheS5pc0FycmF5KGNsYXNzZXMpKSB7XG4gICAgICBjbGFzc2VzLmZvckVhY2goKGMpID0+IHRoaXMuI2VsZW1lbnQuY2xhc3NMaXN0LmFkZChjKSk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgc2V0QXR0cmlidXRlcyhhdHRyaWJ1dGVzKSB7XG4gICAgT2JqZWN0LmVudHJpZXMoYXR0cmlidXRlcykuZm9yRWFjaCgoW2tleSwgdmFsdWVdKSA9PlxuICAgICAgdGhpcy4jZWxlbWVudC5zZXRBdHRyaWJ1dGUoa2V5LCB2YWx1ZSlcbiAgICApO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgYXBwZW5kQ2hpbGRyZW4oY2hpbGRyZW4pIHtcbiAgICBjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4gdGhpcy5hcHBlbmRDaGlsZChjaGlsZCkpO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgYXBwZW5kQ2hpbGQoY2hpbGQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmFwcGVuZChjaGlsZC5lbGVtZW50KTtcbiAgICB0aGlzLiNjaGlsZHJlbi5wdXNoKGNoaWxkKTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldFRleHRDb250ZW50KGNvbnRlbnQpIHtcbiAgICB0aGlzLiNlbGVtZW50LnRleHRDb250ZW50ID0gY29udGVudDtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldEhyZWYoaHJlZikge1xuICAgIHRoaXMuI2VsZW1lbnQuaHJlZiA9IGhyZWY7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBzZXRUeXBlKHR5cGUpIHtcbiAgICB0aGlzLiNlbGVtZW50LnR5cGUgPSB0eXBlO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgc2V0UGxhY2Vob2xkZXIocGxhY2Vob2xkZXIpIHtcbiAgICB0aGlzLiNlbGVtZW50LnBsYWNlaG9sZGVyID0gcGxhY2Vob2xkZXI7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBzZXROYW1lKG5hbWUpIHtcbiAgICB0aGlzLiNlbGVtZW50Lm5hbWUgPSBuYW1lO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgYWRkTGlzdGVuZXIoZXZlbnQpIHtcbiAgICBjb25zdCBldmVudHMgPSBPYmplY3QuZW50cmllcyhldmVudCk7XG4gICAgZXZlbnRzLmZvckVhY2goKGUpID0+IHtcbiAgICAgIHRoaXMuI2VsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihlWzBdLCBlWzFdKTtcbiAgICB9KTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldFNyYyhzcmMpIHtcbiAgICB0aGlzLiNlbGVtZW50LnNyYyA9IHNyYztcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldEFsdChhbHQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmFsdCA9IGFsdDtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldFRpdGxlKHRpdGxlKSB7XG4gICAgdGhpcy4jZWxlbWVudC50aXRsZSA9IHRpdGxlO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgc2V0SWQoaWQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmlkID0gaWQ7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgeyBhbmNob3IgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQW5jaG9yIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgY29udGVudCA9ICdsaW5rJyxcbiAgICBocmVmID0gJyMnLFxuICAgIG1vZGlmaWVyID0gJycsXG4gICAgY2xhc3NlcyA9IGAke2FuY2hvcn0ke21vZGlmaWVyICYmICdfJyArIG1vZGlmaWVyfWBcbiAgKSB7XG4gICAgc3VwZXIoeyBlbGVtZW50OiAnYScsIGNvbnRlbnQsIGNsYXNzZXMsIGhyZWYgfSk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgeyBidXJnZXIsIGJ1cmdlcl90b3BfbGluZSwgYnVyZ2VyX2J0bV9saW5lIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmNvbnN0IHRvcExpbmUgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2RpdicsXG4gIGNsYXNzZXM6IFtidXJnZXJfdG9wX2xpbmVdLFxufSk7XG5cbmNvbnN0IGJ0bUxpbmUgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2RpdicsXG4gIGNsYXNzZXM6IFtidXJnZXJfYnRtX2xpbmVdLFxufSk7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEJ1cmdlciBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIGV2ZW50LFxuICAgIHByb3BzID0ge1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbYnVyZ2VyXSxcbiAgICAgIGNoaWxkcmVuOiBbdG9wTGluZSwgYnRtTGluZV0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcih7IGV2ZW50LCAuLi5wcm9wcyB9KTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCB7IGJ1dHRvbiB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBCdXR0b24gZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBjb250ZW50ID0gJ2Jvb2sgbm93JyxcbiAgICBtb2RpZmllciA9ICcnLFxuICAgIGNsYXNzZXMgPSBgJHtidXR0b259JHttb2RpZmllciAmJiAnXycgKyBtb2RpZmllcn1gXG4gICkge1xuICAgIHN1cGVyKHsgZWxlbWVudDogJ2J1dHRvbicsIGNvbnRlbnQsIGNsYXNzZXMgfSk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnQC9jb21wb25lbnRzL3RpdGxlL1RpdGxlJztcbmltcG9ydCBCdXR0b24gZnJvbSAnQC9jb21wb25lbnRzL2J1dHRvbi9CdXR0b24nO1xuaW1wb3J0IHtcbiAgcHJpY2VfY2FyZCxcbiAgcHJpY2VfY2FyZF90ZXh0LFxuICBwcmljZV9jYXJkX2xpc3QsXG4gIHByaWNlX2NhcmRfdG9wLFxuICBwcmljZV9jYXJkX2JvdHRvbSxcbiAgcHJpY2VfY2FyZF9saXN0X2l0ZW0sXG59IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDYXJkIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgI2VsZW1lbnQgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIGNhcmQsXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtwcmljZV9jYXJkXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgICB0aGlzLiNlbGVtZW50ID0gdGhpcztcbiAgICB0aGlzLmNyZWF0ZVByaWNlQ2FyZChjYXJkKTtcbiAgfVxuXG4gIGNyZWF0ZVByaWNlQ2FyZChjYXJkKSB7XG4gICAgY29uc3QgdGl0bGUgPSBuZXcgVGl0bGUoJ2gzJywgY2FyZC50aXRsZSwgJ2RhcmsnKTtcbiAgICBjb25zdCBjb3N0ID0gbmV3IFRpdGxlKCdoNCcsIGNhcmQuY29zdCwgJ2RhcmsnKTtcbiAgICBjb25zdCBidXR0b24gPSBuZXcgQnV0dG9uKCk7XG4gICAgY29uc3QgdGV4dCA9IG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ3AnLFxuICAgICAgY2xhc3NlczogW3ByaWNlX2NhcmRfdGV4dF0sXG4gICAgICBjb250ZW50OiBjYXJkLnRleHQsXG4gICAgfSk7XG5cbiAgICBjb25zdCBsaXN0ID0gbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAndWwnLFxuICAgICAgY2xhc3NlczogW3ByaWNlX2NhcmRfbGlzdF0sXG4gICAgICBjaGlsZHJlbjogY2FyZC5pdGVtcy5tYXAoKGUpID0+IHtcbiAgICAgICAgcmV0dXJuIG5ldyBDb21wb25lbnQoe1xuICAgICAgICAgIGVsZW1lbnQ6ICdsaScsXG4gICAgICAgICAgY2xhc3NlczogW3ByaWNlX2NhcmRfbGlzdF9pdGVtXSxcbiAgICAgICAgICBjb250ZW50OiBlLFxuICAgICAgICB9KTtcbiAgICAgIH0pLFxuICAgIH0pO1xuXG4gICAgY29uc3QgY2FyZFRvcCA9IG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbcHJpY2VfY2FyZF90b3BdLFxuICAgICAgY2hpbGRyZW46IFt0aXRsZSwgbGlzdCwgY29zdF0sXG4gICAgfSk7XG5cbiAgICBjb25zdCBjYXJkQm90dG9tID0gbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtwcmljZV9jYXJkX2JvdHRvbV0sXG4gICAgICBjaGlsZHJlbjogW3RleHQsIGJ1dHRvbl0sXG4gICAgfSk7XG5cbiAgICB0aGlzLiNlbGVtZW50LmFwcGVuZENoaWxkcmVuKFtjYXJkVG9wLCBjYXJkQm90dG9tXSk7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQge1xuICBjb3VudGVyLFxuICBjb3VudGVyX2NoYXIsXG4gIGNvdW50ZXJfaW5uZXIsXG4gIGNvdW50ZXJfaW5uZXJfbnVtYmVyLFxuICBjb3VudGVyX2lubmVyX3RleHQsXG59IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDb3VudGVyIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgY2hhcixcbiAgICBudW0sXG4gICAgdGV4dCxcbiAgICBwcm9wcyA9IHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW2NvdW50ZXJdLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuXG4gICAgdGhpcy5hcHBlbmRDaGlsZHJlbihbXG4gICAgICB0aGlzLnNldENoYXIoY2hhciksXG4gICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgIGNsYXNzZXM6IFtjb3VudGVyX2lubmVyXSxcbiAgICAgICAgY2hpbGRyZW46IFt0aGlzLnNldE51bWJlcihudW0pLCB0aGlzLnNldFRleHQodGV4dCldLFxuICAgICAgfSksXG4gICAgXSk7XG4gIH1cblxuICBzZXRDaGFyKGNvbnRlbnQpIHtcbiAgICByZXR1cm4gbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnc3BhbicsXG4gICAgICBjbGFzc2VzOiBbY291bnRlcl9jaGFyXSxcbiAgICAgIGNvbnRlbnQsXG4gICAgfSk7XG4gIH1cblxuICBzZXROdW1iZXIoY29udGVudCkge1xuICAgIHJldHVybiBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdzcGFuJyxcbiAgICAgIGNsYXNzZXM6IFtjb3VudGVyX2lubmVyX251bWJlcl0sXG4gICAgICBjb250ZW50LFxuICAgIH0pO1xuICB9XG5cbiAgc2V0VGV4dChjb250ZW50KSB7XG4gICAgcmV0dXJuIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ3NwYW4nLFxuICAgICAgY2xhc3NlczogW2NvdW50ZXJfaW5uZXJfdGV4dF0sXG4gICAgICBjb250ZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHsgaW5wdXQgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgSW5wdXQgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcih0eXBlID0gJ3RleHQnLCBwbGFjZWhvbGRlciA9ICcnLCBjbGFzc2VzID0gaW5wdXQpIHtcbiAgICBzdXBlcih7IGVsZW1lbnQ6ICdpbnB1dCcsIHBsYWNlaG9sZGVyLCBjbGFzc2VzLCB0eXBlIH0pO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHsgc2Nyb2xsLCBzY3JvbGxfdGV4dCwgc2Nyb2xsX2Fycm93IH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmNvbnN0IHRleHQgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ3NwYW4nLFxuICBjb250ZW50OiAnU2Nyb2xsIGRvd24nLFxuICBjbGFzc2VzOiBbc2Nyb2xsX3RleHRdLFxufSk7XG5cbmNvbnN0IGFycm93ID0gbmV3IENvbXBvbmVudCh7XG4gIG5hbWVzcGFjZTogJ2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyxcbiAgY2xhc3NlczogW3Njcm9sbF9hcnJvd10sXG4gIGVsZW1lbnQ6ICdzdmcnLFxuICBhdHRyaWJ1dGVzOiB7IHdpZHRoOiAnMjQnLCBoZWlnaHQ6ICcyNCcsIHZpZXdCb3g6ICcwIDAgMjQgMjQnLCBmaWxsOiAnbm9uZScgfSxcbiAgY2hpbGRyZW46IFtcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIG5hbWVzcGFjZTogJ2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyxcbiAgICAgIGVsZW1lbnQ6ICdwYXRoJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHtcbiAgICAgICAgZDogJ00xMiA1VjE5JyxcbiAgICAgICAgc3Ryb2tlOiAnd2hpdGUnLFxuICAgICAgICAnc3Ryb2tlLXdpZHRoJzogJzEuNScsXG4gICAgICAgICdzdHJva2UtbGluZWNhcCc6ICdyb3VuZCcsXG4gICAgICAgICdzdHJva2UtbGluZWpvaW4nOiAncm91bmQnLFxuICAgICAgfSxcbiAgICB9KSxcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIG5hbWVzcGFjZTogJ2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyxcbiAgICAgIGVsZW1lbnQ6ICdwYXRoJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHtcbiAgICAgICAgZDogJ00xOSAxMkwxMiAxOUw1IDEyJyxcbiAgICAgICAgc3Ryb2tlOiAnd2hpdGUnLFxuICAgICAgICAnc3Ryb2tlLXdpZHRoJzogJzEuNScsXG4gICAgICAgICdzdHJva2UtbGluZWNhcCc6ICdyb3VuZCcsXG4gICAgICAgICdzdHJva2UtbGluZWpvaW4nOiAncm91bmQnLFxuICAgICAgfSxcbiAgICB9KSxcbiAgXSxcbn0pO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTY3JvbGwgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGVsZW1lbnQ6ICdhJyxcbiAgICAgIGhyZWY6ICcjYWJvdXQnLFxuICAgICAgY2xhc3NlczogW3Njcm9sbF0sXG4gICAgICBjaGlsZHJlbjogW3RleHQsIGFycm93XSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCB7IHRpdGxlIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRpdGxlIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgZWxlbWVudCA9ICdoMScsXG4gICAgY29udGVudCA9ICdIZWFkZXItMScsXG4gICAgbW9kaWZpZXIgPSAnJyxcbiAgICBjbGFzc2VzID0gW1xuICAgICAgdGl0bGUsXG4gICAgICBgJHt0aXRsZX1fJHtlbGVtZW50fWAsXG4gICAgICBgJHt0aXRsZX1fJHtlbGVtZW50fSR7bW9kaWZpZXIgJiYgJ18nICsgbW9kaWZpZXJ9YCxcbiAgICBdXG4gICkge1xuICAgIHN1cGVyKHsgZWxlbWVudCwgY29udGVudCwgY2xhc3NlcyB9KTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBIZWFkZXIgZnJvbSAnQC9wYWdlcy9tYWluLXBhZ2UvaGVhZGVyL0hlYWRlcic7XG5pbXBvcnQgTWFpbiBmcm9tICdAL3BhZ2VzL21haW4tcGFnZS9tYWluL01haW4nO1xuaW1wb3J0IEZvb3RlciBmcm9tICdAL3BhZ2VzL21haW4tcGFnZS9mb290ZXIvRm9vdGVyJztcbmltcG9ydCB7IG1haW5fcGFnZSB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBNYWluUGFnZSBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIHByb3BzID0ge1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbbWFpbl9wYWdlXSxcbiAgICAgIGNoaWxkcmVuOiBbbmV3IEhlYWRlcigpLCBuZXcgTWFpbigpLCBuZXcgRm9vdGVyKCldLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHsgZm9vdGVyIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5pbXBvcnQgTGlua3MgZnJvbSAnLi9saW5rcy9MaW5rcyc7XG5pbXBvcnQgRm9ybSBmcm9tICcuL2Zvcm0vRm9ybSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEZvb3RlciBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIHByb3BzID0ge1xuICAgICAgaWQ6ICdjb250YWN0cycsXG4gICAgICBlbGVtZW50OiAnZm9vdGVyJyxcbiAgICAgIGNsYXNzZXM6IFtmb290ZXJdLFxuICAgICAgY2hpbGRyZW46IFtuZXcgRm9ybSgpLCBuZXcgTGlua3MoKV0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnQC9jb21wb25lbnRzL3RpdGxlL1RpdGxlJztcbmltcG9ydCBJbnB1dCBmcm9tICdAL2NvbXBvbmVudHMvaW5wdXQvSW5wdXQnO1xuaW1wb3J0IEJ1dHRvbiBmcm9tICdAL2NvbXBvbmVudHMvYnV0dG9uL0J1dHRvbic7XG5pbXBvcnQgeyBmb3JtLCBmb3JtX2NvbnRhaW5lciB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5jb25zdCBpbnB1dE5hbWUgPSBuZXcgSW5wdXQoJ3RleHQnLCAneW91ciBuYW1lJyk7XG5pbnB1dE5hbWUuZWxlbWVudC5uYW1lID0gJ25hbWUnO1xuaW5wdXROYW1lLmVsZW1lbnQuYXV0b2NvbXBsZXRlID0gJ29uJztcblxuY29uc3QgaW5wdXRQaG9uZSA9IG5ldyBJbnB1dCgndGVsJywgJysxJyk7XG5pbnB1dFBob25lLmVsZW1lbnQubmFtZSA9ICdwaG9uZSc7XG5pbnB1dFBob25lLmVsZW1lbnQuYXV0b2NvbXBsZXRlID0gJ29uJztcbmlucHV0UGhvbmUuZWxlbWVudC5pbnB1dG1vZGUgPSAndGVsJztcblxuY29uc3QgYnV0dG9uID0gbmV3IEJ1dHRvbigpO1xuXG5jb25zdCBibGFuayA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnZm9ybScsXG4gIGNsYXNzZXM6IFtmb3JtXSxcbiAgY2hpbGRyZW46IFtpbnB1dE5hbWUsIGlucHV0UGhvbmUsIGJ1dHRvbl0sXG59KTtcblxuY29uc3QgdGl0bGUgPSBuZXcgVGl0bGUoXG4gICdoMycsXG4gICdMaWtlIG15IHBvcnRmb2xpbz8gU2lnbiB1cCBmb3IgYSBzaG9vdCEnLFxuICAnZGFyaydcbik7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEZvcm0gZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW2Zvcm1fY29udGFpbmVyXSxcbiAgICAgIGNoaWxkcmVuOiBbdGl0bGUsIGJsYW5rXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBBbmNob3IgZnJvbSAnQC9jb21wb25lbnRzL2FuY2hvci9BbmNob3InO1xuaW1wb3J0IHsgbGlua3NfY29udGFpbmVyIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmNvbnN0IGNoaWxkcmVuID0gW1xuICBuZXcgQW5jaG9yKCdpbnN0YWdyYW0nLCAnaHR0cHM6Ly93d3cuaW5zdGFncmFtLmNvbS8nKSxcbiAgbmV3IEFuY2hvcigndGVsZWdyYW0nLCAnaHR0cHM6Ly90Lm1lL3RlbGVncmFtJyksXG4gIG5ldyBBbmNob3IoJ3doYXRzYXBwJywgJ3doYXRzYXBwOi8vc2VuZD9waG9uZT0rMTIzNDk4NDM1NzInKSxcbiAgbmV3IEFuY2hvcignRXVyb3BlJywgJyMnKSxcbiAgbmV3IEFuY2hvcignKzEgMjM0IDk4NDM1NzInLCAndGVsOisxMjM0OTg0MzU3MicpLFxuXTtcbmNoaWxkcmVuLmZvckVhY2goKGEpID0+XG4gIGEuc2V0QXR0cmlidXRlcyh7XG4gICAgcmVsOiAnbm9vcGVuJyxcbiAgICB0YXJnZXQ6ICdfYmxhbmsnLFxuICB9KVxuKTtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTGlua3MgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW2xpbmtzX2NvbnRhaW5lcl0sXG4gICAgICBjaGlsZHJlbixcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBCdXJnZXIgZnJvbSAnQC9jb21wb25lbnRzL2J1cmdlci9CdXJnZXInO1xuaW1wb3J0IExvZ28gZnJvbSAnLi9sb2dvL0xvZ28nO1xuaW1wb3J0IE5hdiBmcm9tICcuL25hdi9OYXYnO1xuaW1wb3J0IHtcbiAgaGVhZGVyLFxuICBoZWFkZXJfY29udGFpbmVyLFxuICBidXJnZXIsXG4gIGJ1cmdlcl9hY3RpdmUsXG4gIG5hdl9vcGVuLFxufSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcbmltcG9ydCB0b2dnbGVCb2R5U2Nyb2xsIGZyb20gJ0AvdXRpbHMvdG9nZ2xlQm9keVNjcm9sbCc7XG5cbmV4cG9ydCBjb25zdCB0b2dnbGVOYXZNZW51ID0gZnVuY3Rpb24gKHsgdGFyZ2V0IH0pIHtcbiAgbGV0IGJ1cmdlck1lbnUgPSB0YXJnZXQuY2xhc3NMaXN0LmNvbnRhaW5zKGJ1cmdlcilcbiAgICA/IHRhcmdldFxuICAgIDogdGFyZ2V0LnBhcmVudEVsZW1lbnQuY2xhc3NMaXN0LmNvbnRhaW5zKGJ1cmdlcilcbiAgICAgID8gdGFyZ2V0LnBhcmVudEVsZW1lbnRcbiAgICAgIDogbnVsbDtcblxuICBpZiAoYnVyZ2VyTWVudSkge1xuICAgIHRvZ2dsZU1lbnUoYnVyZ2VyTWVudSk7XG4gIH0gZWxzZSBpZiAobmF2LmVsZW1lbnQuY2xhc3NMaXN0LmNvbnRhaW5zKG5hdl9vcGVuKSkge1xuICAgIGJ1cmdlck1lbnUgPSBldmVudC5jdXJyZW50VGFyZ2V0Lmxhc3RDaGlsZDtcbiAgICB0b2dnbGVNZW51KGJ1cmdlck1lbnUpO1xuICB9XG5cbiAgZnVuY3Rpb24gdG9nZ2xlTWVudShidXJnZXJNZW51KSB7XG4gICAgYnVyZ2VyTWVudS5jbGFzc0xpc3QudG9nZ2xlKGAke2J1cmdlcl9hY3RpdmV9YCk7XG4gICAgbmF2LmVsZW1lbnQuY2xhc3NMaXN0LnRvZ2dsZShgJHtuYXZfb3Blbn1gKTtcbiAgICB0b2dnbGVCb2R5U2Nyb2xsKCk7XG4gIH1cbn07XG5cbmNvbnN0IGxvZ28gPSBuZXcgTG9nbygpO1xuY29uc3QgbmF2ID0gbmV3IE5hdigpO1xuY29uc3QgYnVyZ2VyTWVudSA9IG5ldyBCdXJnZXIoKTtcblxuY29uc3QgY29udGFpbmVyID0gbmV3IENvbXBvbmVudCh7XG4gIGVsZW1lbnQ6ICdkaXYnLFxuICBjbGFzc2VzOiBbaGVhZGVyX2NvbnRhaW5lcl0sXG4gIGNoaWxkcmVuOiBbbG9nbywgbmF2XSxcbn0pO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBIZWFkZXIgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGlkOiAnaGVhZGVyJyxcbiAgICAgIGVsZW1lbnQ6ICdoZWFkZXInLFxuICAgICAgY2xhc3NlczogW2hlYWRlcl0sXG4gICAgICBjaGlsZHJlbjogW2NvbnRhaW5lciwgYnVyZ2VyTWVudV0sXG4gICAgICBldmVudDogeyBjbGljazogKGV2ZW50KSA9PiB0b2dnbGVOYXZNZW51KGV2ZW50KSB9LFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHsgc3ZnUGF0aCB9IGZyb20gJy4vc3ZnLXBhdGgnO1xuaW1wb3J0IHsgbG9nbywgbG9nb19zdmcsIGxvZ29fcGF0aCB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMuc2Nzcyc7XG5cbmNvbnN0IHBhdGggPSBuZXcgQ29tcG9uZW50KHtcbiAgbmFtZXNwYWNlOiAnaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnLFxuICBlbGVtZW50OiAncGF0aCcsXG4gIGNsYXNzZXM6IFtsb2dvX3BhdGhdLFxuICBhdHRyaWJ1dGVzOiB7IGZpbGw6ICcjRkYzQzNDJywgZDogc3ZnUGF0aCB9LFxufSk7XG5cbmNvbnN0IHN2ZyA9IG5ldyBDb21wb25lbnQoe1xuICBuYW1lc3BhY2U6ICdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZycsXG4gIGVsZW1lbnQ6ICdzdmcnLFxuICBjbGFzc2VzOiBbbG9nb19zdmddLFxuICBhdHRyaWJ1dGVzOiB7XG4gICAgd2lkdGg6IDE5LFxuICAgIGhlaWdodDogMTcsXG4gICAgdmlld0JveDogJzAgMCAxOSAxNycsXG4gICAgZmlsbDogJ25vbmUnLFxuICB9LFxuICBjaGlsZHJlbjogW3BhdGhdLFxufSk7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIExvZ28gZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGVsZW1lbnQ6ICdhJyxcbiAgICAgIGhyZWY6ICcjJyxcbiAgICAgIGNsYXNzZXM6IFtsb2dvXSxcbiAgICAgIGNoaWxkcmVuOiBbc3ZnXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiZXhwb3J0IGNvbnN0IHN2Z1BhdGggPVxuICAnTTE2LjIzNDIgMC40NTkwMjdDMTYuNTc2IDAuNTU0NjYgMTYuOTk0OSAwLjc2NjUxNSAxNy4yNzcxIDEuMTMwOUMxNy4xNTA3IDAuOTE4NjQzIDE2Ljk2MTggMC43MjQ4MjUgMTYuNzc3MSAwLjU4NTk4MUMxNy4yMDQ2IDAuODIxODAxIDE3LjUwNTIgMS4yNTU1OSAxNy42NzM2IDEuNjk1MzZDMTcuNTA3MiAxLjEzMTE5IDE3LjUyMDEgMS4yMDg5MSAxNy42NTAyIDEuNDM2NTdDMTcuNzcyOSAxLjY3ODE3IDE3LjgyNjEgMi4wMjczNSAxNy44MzA5IDIuMDM5MTFDMTcuODQ0NiAyLjAzMzM1IDE3LjgyMzIgMS42MDYwOCAxNy43ODk4IDEuNTExNzZDMTguMDMwNSAxLjkzNzI3IDE3Ljk2NTEgMy4wMTkzMiAxOC4wNzIxIDIuMzgxODhDMTguMDU3OCAyLjQ5NjMyIDE4LjA4MzYgMi43NzAxOSAxOC4wODY3IDIuNzc5MzRDMTguMTQxNyAyLjc0ODU1IDE4LjExNTggMi4xMTg4NyAxOC4xNDYzIDIuMjE4NzlDMTguMTk0IDIuMzM3ODUgMTguMTQxOSAyLjUwODI2IDE4LjEzMjYgMi42ODg1MkMxOC4wNDY3IDMuNTQyMTIgMTguMjcxNiAzLjM1Njk0IDE4LjAwNzYgNC4xMTEzN0MxOC4wMTk0IDQuMDk4NTUgMTguMDMxIDQuMDg1MiAxOC4wNDI4IDQuMDcyMzFDMTcuNzYwMyA0Ljg1MzY1IDE3LjQwNSA1LjUxOTMgMTcuMDI3MSA2LjE2NzA0QzE2LjkzODEgNi40NDg1MyAxNi41Njg3IDcuMTIwODYgMTYuMzU1MyA3LjQzMTY4QzE2LjMxNDYgNy40OTI5NyAxNi4wODcgNy43ODExMiAxNi4wNjYyIDcuODAxOEMxNi4wMjk0IDcuODM4ODggMTYuMTgyNSA3LjYwMzM0IDE2LjA5NjUgNy42OTgyOUMxNi4wNzk1IDcuNzE5MyAxNS43MjE1IDguMjIyNTggMTUuNzcwMyA4LjIwNTEyQzE1LjgxMjQgOC4xNTExMiAxNS45MjA5IDcuOTY0NzMgMTUuOTQ4IDcuOTM3NTRDMTYuMTM3MSA3Ljc3MDI4IDE1LjAxMDEgOS4yOTMzOSAxNC45NjM3IDkuMzc0MDdDMTQuOTk2OSA5LjM0NjM0IDE1LjAzMDEgOS4zMTc4OSAxNS4wNjMzIDkuMjkwMDhDMTQuOTg4MSA5LjM4MzMxIDE0LjkxMzEgOS40NzYyOCAxNC44Mzc3IDkuNTY4NEMxNC44NTk0IDkuNTI0ODQgMTQuODgxNSA5LjQ4MTE4IDE0LjkwMzEgOS40Mzc1NEMxNC44MTY5IDkuNTQzNzEgMTQuNzExIDkuNjk0MjUgMTQuNjI3NyA5Ljc5MDA4QzE0LjYxNDYgOS44MDQ0OCAxNC42MjU4IDkuNzQ4MTYgMTQuNTk1NSA5Ljc4NjE4QzE0LjU2NTUgOS44MjQxOCAxNC41OTgzIDkuODM3MDcgMTQuNTU4NCA5Ljg5NTU1QzE0LjUxMzYgOS45NjEzNyAxNC4yNzA1IDEwLjIzODIgMTQuMTkzMiAxMC4zMzc5QzEzLjkwNTYgMTAuNzEwOCAxMy42MjI3IDExLjA5NTggMTMuMzEzMyAxMS40NTMyQzEzLjYwMzUgMTEuMDU2MiAxMy4yNzEzIDExLjQyNTkgMTMuMTkzMiAxMS41MzgxQzEzLjE3NjQgMTEuNTYyNyAxMy4yMjY4IDExLjYwMDMgMTIuOTA2IDExLjk2MjlDMTIuNjk3OCAxMi4xOTc1IDEyLjgxMjYgMTEuOTIzNyAxMi41MTY0IDEyLjM0NTdDMTIuODE2OSAxMi4wODMzIDEyLjU2NzggMTIuMzc0NCAxMi4zNjUgMTIuNjE2M0MxMi4zMjggMTIuNjYwOSAxMi4wNDQzIDEyLjk3ODggMTEuOTE4NyAxMy4xMjhDMTEuODc1NiAxMy4xNzk1IDExLjgzMzUgMTMuMjc2OCAxMS43NzcxIDEzLjM0MjhDMTEuNzM4NCAxMy4zODgyIDExLjY5NiAxMy40MTE1IDExLjYzOTQgMTMuNDc3NkMxMS4zNjg5IDEzLjc5MzcgMTEuMDk4NSAxNC4xMDA5IDEwLjgyMDEgMTQuNDAyNEMxMC45MTU3IDE0LjE3NjkgMTAuNjczNiAxNC41MTQ5IDEwLjY1MDIgMTQuNTM1MkMxMC41NjgzIDE0LjU5NDIgMTAuODYxOCAxNC4yNTcxIDEwLjczNTIgMTQuMzc4QzEwLjU2MjYgMTQuNTc0NCAxMC40MjA4IDE0LjczNTEgMTAuMjQgMTQuOTM3NUMxMC4zODA5IDE0Ljc5NzggMTAuMTIyNSAxNS4xNjM0IDEwLjAzMDEgMTUuMjI1NkMxMC4wNzIxIDE1LjIzODkgOS43OTk5NyAxNS40OTY2IDkuNTM1OTMgMTUuNzM5M0w4LjY5NDEzIDE2LjYyMDJMNy45MjI2NSAxNS43MjY2QzcuNzU3MyAxNS41MDczIDcuNjE2MSAxNS4zMTI3IDcuNTYxMzIgMTUuMjYyN0M3LjUzNTUxIDE1LjIzOTIgNy42NjA1NiAxNS40NDA2IDcuMzE1MjMgMTUuMDAzOUM3LjI3NzQ3IDE0Ljk1NiA3LjMwNzMxIDE0Ljk2MDQgNy4yODQ5NiAxNC45MzY2QzcuMjcxNCAxNC45MjI3IDcuMTQyNTcgMTQuODY4NSA3LjA5NzQ2IDE0Ljc1NzlDNy4wNzc2MSAxNC43MTMxIDcuMjk3MDYgMTQuOTEzOSA2Ljg3NzczIDE0LjQzMTdDNi45ODYxMSAxNC42NjgxIDYuMzA0NTYgMTMuNzg0MiA2LjE4MzM5IDEzLjYwNDVDNi4yMDE0MSAxMy42NDA4IDYuMjIwNjQgMTMuNjc4NyA2LjI0MTAxIDEzLjcxNzhDNi4xMjk4OCAxMy41NDIxIDYuMDkzNDkgMTMuNTMxNCA2LjA2NTIzIDEzLjQ5NDJDNS45NTQ5MiAxMy4zNDgyIDUuODA3MjggMTMuMTI2OCA1LjcwMjkyIDEyLjk5NzFDNS41NzY4MyAxMi44NDAzIDUuNTQ1OTIgMTIuODY0MyA1LjQwOTk2IDEyLjY2NTFDNS40MzgyMSAxMi43MTU0IDUuNDY2ODIgMTIuNzY2NCA1LjQ5NDkyIDEyLjgxNjRDNS4zOTI3MyAxMi42ODIyIDUuMjk5MjkgMTIuNTU2NyA1LjIwMDk3IDEyLjQyNThDNS40NjkyMiAxMi42ODkgNS4xNTYxNSAxMi4zNjQyIDUuMTMzNTkgMTIuMzM3QzUuMTAyNTQgMTIuMjk5NiA1LjE2MTY5IDEyLjM0MTEgNS4xMTAxNSAxMi4yNzg0QzUuMTA0NjUgMTIuMjcxOSA1LjA5NTg0IDEyLjI5NDEgNS4wMTczOCAxMi4xOTU0QzQuODU1OTQgMTEuOTkxNSA0LjkwMTc0IDEyLjAxMDIgNC44MzU3NCAxMS45MjM5QzQuODI5NTcgMTEuOTE1OSA0LjgzNjYzIDExLjk1NDYgNC43MTk1MyAxMS44MDY3QzQuMzQ2MDkgMTEuMzMyNSA0LjczMjM0IDExLjgwMjUgNC43NDc4NSAxMS44MTg0QzQuNzY3NzggMTEuODM4NCA0LjcwNSAxMS42MzQ4IDQuOTg5MDYgMTIuMDUwOEM0Ljg5MzY4IDExLjkxMjEgNC45MDc5NCAxMS44NzcxIDQuODk3MjYgMTEuODYxNEM0Ljg4Nzc4IDExLjg0OCA0LjcwNzQ4IDExLjYxNzYgNC42OTQxMyAxMS42MDE2QzQuNTk2OTEgMTEuNDkxIDQuNjU2OTEgMTEuNjA3NCA0LjYzNjUyIDExLjU4N0M0LjYxNzI1IDExLjU2NjcgNC40Mjk3NiAxMS4yNjkgNC4zMjY5NSAxMS4yNDEzQzQuMjc0MTIgMTEuMDY3MyA0LjQzMTEyIDExLjI4NzkgNC42MDgyIDExLjUwNzlDNC42NDI2NyAxMS41MzMgNC40NjgzNCAxMS4yODEgNC40NTU4NSAxMS4yNjM3QzQuMjE0MDIgMTAuOTM4NiA0LjMwNzQ0IDExLjE0ODIgNC4yMjkyOSAxMS4wOTY3QzQuMTg4MTMgMTEuMDY5MyA0LjExNjM1IDEwLjkxNDIgNC4xNzE2NyAxMS4wNjU1QzMuOTQ5MjYgMTAuNzcwMyA0LjEwMjg1IDEwLjkzNDkgNC4wOTE2IDEwLjkxMzFDNC4wNzQ2OCAxMC44ODA5IDMuOTkwNTEgMTAuNzg2OCAzLjk4MTI0IDEwLjc3MTVDMy45NjkzNyAxMC43NTA5IDQuMDI5NCAxMC44MDc3IDMuOTc5MjkgMTAuNzI5NUMzLjk3MDggMTAuNzE2NiAzLjg2MDg1IDEwLjYxMDggMy45NjQ2NCAxMC43NzU0QzMuODE1NCAxMC41NjM1IDMuODA5NzUgMTAuNTkyOSAzLjc5NDcyIDEwLjQ5NDJDMy42MjE3NSAxMC40MDAyIDMuNzU5MDMgMTAuMzU4NiAzLjcyMjQ2IDEwLjI5ODlDMy42MjUxMSAxMC4xNDEzIDMuNjAyMTggMTAuMjIwOCAzLjU5MzU1IDEwLjIxNjhDMy41MzY3MyAxMC4xNzQyIDMuMjU2MzYgOS43MzU5MSAzLjE3NTU4IDkuNjM0ODFDMy4yNDMzNCA5LjY0OTA1IDMuNDExMjYgOS45NzI4MSAzLjQ2NTYyIDEwLjAzMzJDMy42NDU2NiAxMC4yMzQ0IDMuMjY3NTMgOS43MDk0MSAzLjQyODUxIDkuODMzMDVDMy4zNjgxNCA5Ljc3NTk4IDMuMzA4MDMgOS43MTg4OCAzLjI0Nzg1IDkuNjYxMThDMy4xOTM3NyA5LjUxNDk0IDMuMzI4MyA5LjY4MDE5IDMuMDg3NjkgOS4zNTU1MUMzLjAyMjk3IDkuMzIwMjggMy4yNTM1OSA5LjU4NzkyIDMuMTkyMTggOS41NDQ5NkMzLjE1NTc3IDkuNTE5NTEgMy4wMjE3IDkuMzMwMDkgMy4wMTE1MiA5LjMyOTE0QzMuMDAwODkgOS4zMzA5OCAzLjEyODgzIDkuNDk3NSAzLjA5OTQxIDkuNDgwNTFDMy4wMzA0NyA5LjQzOTUgMi42MjI4NiA4Ljc4MTU2IDIuOTY2NiA5LjI1ODgzQzIuODc0MTYgOS4xMjM1OCAyLjg3OTA0IDkuMDE1OTIgMi43ODMgOC45MDgyNUMyLjcyMjQxIDguODM5OTYgMi45MzU2MSA5LjMyMTY2IDIuNTE5MzMgOC42NjIxNUMyLjUzNTQzIDguNjMzMTkgMi42OTc5IDguOTE4MDMgMi43MDQ4OCA4LjkyMzg3QzIuNzE0NCA4LjkzMDUzIDIuNzM3MDggOC44NDM0MSAyLjczNDE3IDguODMzMDVDMi43MjE2MSA4Ljc5Nzc2IDIuMjU2MTggOC4xNDkzNyAyLjE5NzA2IDcuOTg3MzVDMi4yMDAzNiA4LjA2NzU3IDEuODcyMTMgNy40NzQ5NiAxLjgyNjk1IDcuNDE4MDFDMS44MTQyNCA3LjQwMjk5IDEuODMwOTMgNy40Nzc1MyAxLjgxODE2IDcuNDYwOThDMS43Mzk2MyA3LjM1ODg5IDEuNTk0NjkgNy4wMjg3MSAxLjUxNTQyIDYuODg0ODFDMS40MjY5OCA2LjcyNTE0IDEuNDIxODcgNi43NTQ5OCAxLjQxNjc5IDYuNzQ2MTRDMS4zNzkwMSA2LjY3NTQ1IDEuNDIxODYgNi43MjQ0OCAxLjM5ODI0IDYuNjgxNjhDMS4zNjE5NiA2LjYxOTcxIDEuMTIwMDQgNi4xNTYxNSAxLjEwNzIyIDYuMTMyODZDMS4xMDMwNiA2LjEyNjUzIDEuMTIwMjUgNi4yMTE1MSAxLjA2NjIgNi4xMTQzQzEuMDU3MDEgNi4wOTYyMSAxLjA4NTQgNi4xMDA2NyAwLjkyNDYwMyA1Ljc5Mzk5QzAuNzM2NjQ1IDUuNDI4MjMgMS4wMTg3NiA2LjA2Njk1IDAuOTIwNjk3IDUuOTI0ODVDMC44NDAyMTEgNS42NjcwNSAwLjgxMTM0NiA1LjY5MzAxIDAuNzgzOTc4IDUuNjI3QzAuNzc1MTg4IDUuNjA0ODEgMC43Mjg0MjIgNS40MjMwOCAwLjY0NjI4MyA1LjIzMDUxQzAuNzA3OTg0IDUuMzY1MzMgMC43NzM5NjggNS41MDIyNSAwLjgzNjcxMyA1LjYyNjAyQzAuNzg1NjE5IDUuNTAyOTIgMC42NjMzOTUgNS4yMzgwMyAwLjYyNjc1MiA1LjEyN0MwLjYwODM5OCA1LjA3MjQ4IDAuNjQ5NzkgNS4xMDU3NiAwLjYwNDI5MSA0Ljk5MTI1QzAuNTk1NTE3IDQuOTY3MzggMC40OTM2NTUgNC44OTI3NyAwLjY0MzM1MyA1LjE4NjU3QzAuNjMxNiA1LjIxOTg5IDAuNTg1ODkyIDUuMDY4MDggMC41NTQ0ODYgNS4wMDM5NUMwLjU0ODU5NCA0Ljk5Mjg1IDAuNDk5MTY2IDQuOTcyMzkgMC40ODcxMDMgNC44NzAxNkMwLjQ5MDc3IDQuODQ5NzQgMC42NjQ0NDEgNS4wNDAyNiAwLjM4NzQ5NCA0LjQ1NzA3QzAuMzc4OTQ5IDQuNDM4MTYgMC4zODY0MjQgNC41MTA1OCAwLjM3NzcyOCA0LjQ5MjIzQzAuMzcwOTQ4IDQuNDc4MTQgMC4zMzA3MDMgNC4zMjAyOCAwLjMyMzA0MSA0LjI5Nzg5QzAuMzE1NjAxIDQuMjc5NSAwLjMyMzY0NSA0LjM2NzE0IDAuMzE0MjUyIDQuMzQ0NzdDMC4yNjU1NzcgNC4yMjg3OCAwLjI4NTM4NyA0LjA1ODQgMC4zNDU1MDIgNC4zMDM3NUMwLjMzMDAxOSA0LjIxOTc1IDAuMzE2NTI1IDQuMTM2MDcgMC4zMDU0NjMgNC4wNTM3NUMwLjI4MDY0MiA0LjE1MDEgMC4yNjMwODcgMy45MzMwMiAwLjI0Mjk2MyAzLjgxNjQ1QzAuMTM2NjE3IDMuMDE3ODYgMC4xNzI1NzggMy41NTQ1NCAwLjE0MTQgMy40MTg5OUMwLjExMTAyNCAzLjE4ODc2IDAuMTc5MzY2IDMuMzY0NTcgMC4xNzc1MzMgMi45OTEyNUMwLjE3NzcxNyAyLjk3NDExIDAuMTYxMTA1IDMuMDcyMDEgMC4xNTUwNzIgMy4wNzYyMkMwLjE1ODkwMiAzLjA2Njc0IDAuMTMwNjYxIDMuMDI0MjMgMC4xODQzNjkgMi43ODkxMUwwLjIwNzgwNyAyLjcwNDE0QzAuMTkxMzk5IDIuNzc5NjYgMC4xODA1MDQgMi44NTI2MiAwLjE3MzYyNyAyLjkxNDExQzAuMjA5ODA1IDIuODU5OCAwLjI5MDQzOSAyLjM4NjQ3IDAuMzIwMTExIDIuMzUzNTZDMC40MDgyNDMgMi4xNTQxOCAwLjQ0NDE4MiAyLjEyMTA4IDAuNDc4MzE0IDIuMDY3NDNDMC41MTc1NTEgMi4wMTkwNiAwLjU2MTM2NCAxLjkxNTEzIDAuODA4MzkyIDEuNjkyNDNDMC44NTM3IDEuNjUyNzIgMC45NjUxMzUgMS41ODQyMSAxLjA3NDAyIDEuNTE5NTdDMS4yODk5NCAxLjQwMjMgMS4xNDc0MSAxLjQ1MTM0IDAuOTMyNDE2IDEuNTg1QzAuNzIxNDUxIDEuNzEwNzggMC41MDcwNTYgMS45Njc3NCAwLjQ5MTAxIDEuOTgxNDlDMC40ODA0MTYgMS45ODY1NiAwLjY5MDk5NiAxLjY5NjczIDAuOTg2MTI3IDEuNTI3MzlDMS4yNzcxNiAxLjM1MjIyIDEuNTQyMjkgMS4zMDIyMSAxLjU2NzE4IDEuMjk1OTRDMS43MjY4OCAxLjI2MDcyIDEuMDc5MDMgMS40NjMxOSAxLjIxMjY5IDEuNDQ3MzFDMS4yMjg2MSAxLjQ0MzQ0IDEuMzc0NjcgMS4zNzQ0NCAxLjU5MjU3IDEuMzIyMzFDMS44MDY1NCAxLjI3MTI1IDIuMDI0MjggMS4yNDgwMiAyLjI2NzM4IDEuMjQ2MTRDMi41Mzg2IDEuMjQzOTIgMi43ODEzMyAxLjI3Njg0IDIuODc0OCAxLjI5NDk3QzMuMTU1MTUgMS4zNTA1NSAzLjI1NzIgMS40NDIyNyAzLjI3NTE5IDEuMzgwOUMzLjMzNjE4IDEuNDYwMDQgMy40MTI1NyAxLjQzODE0IDMuNDQ2MDkgMS40NDgyOUMzLjg0NjEgMS41ODI1MiAzLjg0MzM0IDEuNTg4MzQgNC4xNjY3OSAxLjcyNjYxQzQuMjM2NzMgMS43NTgxMSA0LjI4Njc3IDEuODA0MDEgNC4zMTIzIDEuODEzNTJDNC4zMjcxOCAxLjgxOTAzIDQuMzA5OTcgMS43ODczMSA0LjM4MTYzIDEuODE3NDNDNC40ODc2IDEuODUzODcgNS4wMTY5MiAyLjE5OTg4IDUuMDQ0NzIgMi4yMzkzQzUuMDc3MjQgMi4yNzI3IDQuODIxMSAyLjA5ODg0IDQuODU4MiAyLjE0NDU3QzUuMDQ3MjYgMi4yNjY1MyA1LjIyMzU1IDIuMzg1MDQgNS40MDAxOSAyLjUyMDU1QzUuNDcyNTkgMi41NzY1NCA1LjQyODUxIDIuNTU3ODUgNS40NTk3NiAyLjU4MjA3QzUuNDc3NjMgMi41OTQyNCA1LjcyNzE2IDIuNzggNS43MTg1NSAyLjc2ODZDNS43MDc0NSAyLjcyOTY1IDQuOTEwNyAyLjE1NjcyIDUuMTMxNjMgMi4yOTIwNEM1LjE3NjAxIDIuMzE3MiA1LjMwMjc1IDIuNDQzOTMgNS4yOTk2IDIuMzk5NDZDNi4wMDkzNSAyLjkyODY1IDYuNjEzNjUgMy41MzYwOCA3LjE2NTgxIDQuMTcyODlDNi44Mjg1NyAzLjgyNjA2IDYuNDYzNzUgMy40MTU3NiA2LjA3Njk1IDMuMDcwMzZDNi4wMjQ4MyAzLjAyMjYyIDUuODQ1MjQgMi44NjE5OSA1Ljg1NjI0IDIuODk0NTdDNi4xOTA2MiAzLjE4NDQzIDYuNTg0MDkgMy41NTgwOCA2Ljg1ODIgMy44NzAxNkM2Ljg2NyAzLjg4MDEzIDYuODIzMDYgMy44NTU1NyA2Ljg1NTI3IDMuODkzNkM2LjkxNjMzIDMuOTY0MjMgNy4xMzQ4OCA0LjE3MjQ4IDcuMTYyODggNC4yMTQ4OUM3LjE1NTM1IDQuMjEwNzcgNy4wNDEwNiA0LjEwOTMgNy4wNjUyMyA0LjE1NDM0QzcuMTMwNjcgNC4yNzU4OCA3LjIwNDAxIDQuMjUzNCA3LjI3OTEgNC4zNDE4NEM3LjM0MDQyIDQuNDEwNTkgNy42ODk5NCA0Ljg4NzY2IDcuNzk2NjcgNC45OTQxOEM3LjkxMTc4IDUuMTAzMTYgNy41MzQ2MSA0LjY0MjcxIDcuNTc0OTkgNC42NjYwNkM3Ljg0NDY0IDQuOTY3MzUgOC4wNzU3OSA1LjMwNDA0IDguMjk4NjMgNS42MTAzOUM4LjMwMjE0IDUuNjE0OCA4LjI3OTc3IDUuNTYwMTggOC4zMzA4NSA1LjYyNzk3QzguNDIwNTQgNS43NDc3MSA4LjQyMzMxIDUuNzg2NDYgOC40NjM2NyA1Ljg0OTY1QzguNDk0MzggNS44OTcyNCA4LjU3OTYgNi4wMjU4NCA4LjYzMjYxIDYuMTA3NDZDOC43MzU3MyA1Ljg5OTU4IDguODM1NjQgNS43MTExMyA4LjkxOTcyIDUuNTgwMTJDOC44MTY2MyA1Ljc1OTk2IDguNzI2NiA1LjkzOTI4IDguNjQxNCA2LjEyMjExQzguNjUyMDUgNi4xMzg3NCA4LjY2MTk3IDYuMTUxOTMgOC42Njc3NyA2LjE2MjE1QzkuMDExODcgNS40NTMwOCA5LjQwMzU2IDQuNzY5NDUgOS44NDU1IDQuMTE1MjhDOS45NjIwMiAzLjk1MTIxIDkuOTIxOSA0LjA1NDYgMTAuMTA2MiAzLjc4MTI5QzEwLjA0OSAzLjg0NjE5IDkuOTkyODQgMy45MTAxMyA5LjkzNjMyIDMuOTc2NjFDMTAuMDMyNCAzLjgzNzk0IDEwLjQ5NzkgMy4yNDA0MyAxMC41NzYgMy4xNDY1M0MxMC41ODU2IDMuMTMzOTYgMTAuNTgwMiAzLjEwMDkgMTAuNzAxOSAyLjk1NTEyQzEwLjgxMDcgMi44MjYyNiAxMC44NDMxIDIuODE3OTEgMTAuOTA2IDIuNzUyOTdDMTAuOTU5MSAyLjY5ODQ1IDExLjAxMzggMi42MzMwMSAxMS4wMzAxIDIuNjE3MjNDMTEuMDQyNCAyLjYwNTM5IDExLjA1NTEgMi42MDc1NiAxMS4wODQ4IDIuNTc5MTRDMTEuMTc5OSAyLjQ4ODMzIDExLjA4NDcgMi41NDQxNCAxMS4yMDEgMi40NzQ2NUMxMS4xNzk4IDIuNDk4MDkgMTEuMTU4NCAyLjUyMTM1IDExLjEzNzUgMi41NDQ5N0MxMS4yNTA5IDIuNDM0MTQgMTEuNDE2NCAyLjI5NDMyIDExLjI1NjYgMi40NjM5MUMxMS4yMjk0IDIuNDkzMzEgMTEuMjQ2NCAyLjQ2MjE1IDExLjIyNTQgMi40ODM0NEMxMC40MzUzIDMuMzQxNTEgMTEuMDY5MSAyLjY2MDU4IDExLjM1MzMgMi4zNjQzQzExLjQzNTEgMi4yOTc1IDExLjg3MzEgMS44OTczMyAxMS44OTQzIDEuODkwNjdDMTEuOTE3MyAxLjg3NzU0IDExLjg0NzQgMS45NDk3NyAxMS45NTY4IDEuODc0MDdDMTEuOTcyNiAxLjg0OTkyIDEyLjYxOTUgMS4zODMwOSAxMi4zOTYzIDEuNTYzNTJDMTIuMzQ3OSAxLjU5ODE2IDEyLjAzODcgMS44MjE2NyAxMS45Njk1IDEuODgxODhDMTIuMTUyNyAxLjc2NzM5IDEyLjU0MzMgMS40NDQzMiAxMi41OTc1IDEuNDE3MDRDMTIuNzk1NyAxLjI5NzUzIDEyLjIzNzggMS42NzgwNCAxMi42Nzk1IDEuNDAyMzlDMTMuMDI1NyAxLjIwMTczIDEyLjY5MTEgMS4zNzQwMiAxMi44MjAxIDEuMjg5MTFDMTIuODkxMyAxLjIzNjk0IDEzLjMwOTUgMS4wNTYzIDEzLjI4OTggMS4wMzgxM0MxMy40MzI0IDAuOTcyNjUxIDEzLjM1NjEgMS4wMjI1OCAxMy4zNzI4IDEuMDE2NjRDMTMuMzg5NyAxLjAwODIxIDEzLjY3NjcgMC44ODcwNTcgMTMuNzc2MiAwLjg2NDMwMUMxMy43ODc1IDAuODYxNTM3IDEzLjc1NiAwLjg4NjU5NiAxMy43Njg0IDAuODgzODMyQzEzLjc5MjMgMC44NzU1ODcgMTQuMDc0NyAwLjc5MjExNyAxNC4wOTA2IDAuNzg5MTA2QzE0LjA5NzkgMC43ODYzMTIgMTQuMDI1OCAwLjc5MTYwNSAxNC4wNTM1IDAuNzgxMjkzQzE0LjA4NTYgMC43NjY4ODggMTQuMzY4NCAwLjcwOTUyOSAxNC4zODU1IDAuNzA1MTIxQzE0LjQwNjUgMC42OTI2MzMgMTQuMDU1NyAwLjc3MDggMTQuMTExMSAwLjc0NTE2QzE0LjI3MzEgMC43MDc3MzUgMTQuNTM3NCAwLjY1NDg0OSAxNC42NDYzIDAuNjMyODU2QzE0LjYxOTUgMC42Mzg0NDkgMTQuNDU5IDAuNjYwOTMxIDE0LjQwNDEgMC42Njk5NjVDMTQuNDIyNiAwLjY0NDkwOSAxNC42OTczIDAuNjA4NjcyIDE0LjY3ODUgMC42MjIxMTNDMTQuNzE3NiAwLjYxMTA1MyAxNC42ODQyIDAuNjEyNDc4IDE0LjcyMDUgMC42MDE2MDZDMTQuNzMzOCAwLjU5ODAxMyAxNC44MzcxIDAuNTg5NDg3IDE0Ljg1ODIgMC41ODUwMDRDMTQuODUxMSAwLjU4NDAwOSAxNC43NTE2IDAuNTgzNjg4IDE0Ljc3MjMgMC41NzgxNjhDMTQuODEyMSAwLjU2NDI1MyAxNS4xMzg4IDAuNTU0NDQyIDE1LjE2NjggMC41NTk2MTNDMTUuMjQyNCAwLjU2NDc5NCAxNC45NzY2IDAuNTcyNDUgMTQuOTUyOSAwLjU4NDAyN0MxNC45NjEzIDAuNTg0ODIgMTUuMTc1NiAwLjU5Nzc1MyAxNS4xODA1IDAuNjAwNjI5QzE1LjE5MzMgMC42MTUxMzkgMTQuOTQyNyAwLjYwNzQ1NSAxNC45NzE1IDAuNjIyMTEzQzE1LjAzMzMgMC42MjI3NTEgMTUuMDk1NyAwLjYyNDc0NyAxNS4xNTggMC42Mjc5NzNDMTQuOTE4NSAwLjYzNTYwNCAxNC40ODEyIDAuNjgwNDE3IDE0LjM3NDggMC43MjE3MjNDMTQuNzE4MyAwLjY1MTIyMSAxNS4wODc5IDAuNjQ3Njc4IDE1LjA4NzcgMC42ODU1OUMxNS4wODc1IDAuNzAwNzUxIDE0LjkzODkgMC43MTU0NTIgMTQuOTQ1MSAwLjcxOTc3QzE0Ljk2ODcgMC43MzEzODYgMTUuMTcxNyAwLjcxMjE3NiAxNS4xODI0IDAuNzEzOTFDMTUuMTg4OCAwLjcxNDgyNCAxNS4xOTIyIDAuNzE2MDEzIDE1LjE5MjIgMC43MTY4NEMxNS4xODY3IDAuNzIyOTA5IDE0Ljg5NjMgMC43MzU5NTkgMTQuODgyNiAwLjc0MzIwN0MxNC44NTg4IDAuNzUxMzQzIDE0Ljk5IDAuNzcyNjYzIDE0Ljk5IDAuNzc5MzRDMTQuOTg0MyAwLjc3OTY3NiAxNC43ODExIDAuNzk5NTgxIDE0Ljg1MDQgMC44MDU3MDdDMTQuOTE5NSAwLjgxMDIyNSAxNS4wOTUxIDAuODA1MTI0IDE1LjEwNzIgMC44MDY2ODRDMTUuMTQxMSAwLjgxMDQ1MSAxNC44MjggMC44MzA0MjIgMTQuODIwMSAwLjgzNzkzNEMxNC44MjY1IDAuODM5NDkxIDE0Ljk4MzEgMC44NDA4NTggMTQuOTg4MSAwLjg0NDc3QzE0Ljk4MjIgMC44NDg0NzQgMTQuODY0MyAwLjg2Mjc5MSAxNC44MTgyIDAuODc3OTczQzE0Ljc4MjQgMC44ODkxNDggMTQuODg4MiAwLjg4NTg4NiAxNC44NzA5IDAuODg4NzE1QzE0Ljg1ODUgMC44ODc4OTkgMTQuNTY1NiAwLjkyMTY5IDE0LjU1MjUgMC45Mjc3NzdDMTQuNTMyMyAwLjkzMzAyIDE0LjYwMDUgMC45MzI2NjIgMTQuNTkxNiAwLjkzNjU2N0MxNC41NzgxIDAuOTQxODA0IDE0LjQ4NTIgMC45NTMzNTcgMTQuNDk3OCAwLjk1NTEyMUMxNC41MTI0IDAuOTUyNDIyIDE0Ljg3MjQgMC45NDIyNDUgMTQuODY4OSAwLjk1NTEyMUMxNC44NjAzIDAuOTY4MDc0IDE0LjQ4NzUgMC45NzUxNDcgMTQuODQyNiAwLjk5ODA5QzE0Ljg0NDkgMC45OTgwNjMgMTQuOTI0MiAwLjk4NzU4MyAxNC45MzE0IDAuOTg3MzQ4QzE0Ljk4NDQgMC45OTU0NTYgMTQuNzE0NSAxLjAyODUxIDE1LjA0NjcgMS4wMDY4OEMxNC40MzE4IDEuMDcxMDUgMTQuOTcxMyAxLjAzMjU4IDE0Ljg4MTYgMS4wNjU0N0MxNC44NDczIDEuMDc2MTkgMTQuNjE0IDEuMTA4OTYgMTQuNjEyMSAxLjExMjM1QzE0LjYzNjYgMS4xMjEzMSAxNC43MTA3IDEuMTAxMjIgMTQuNzM3MSAxLjEwNDU0QzE0Ljc0NjEgMS4xMDYwNCAxNC41NDQ3IDEuMTQ5NDMgMTQuNTkyNiAxLjE1MTQxQzE0LjYxODIgMS4xNTAxOSAxNC44Mzg5IDEuMTIxNDYgMTQuODQ3NSAxLjEyMzA5QzE0LjkzNDMgMS4xMjM2NSAxNC44MzAyIDEuMTQxMjUgMTQuODQ4NCAxLjE0NTU1QzE0Ljg2MTIgMS4xNDc2OSAxNC45OTQyIDEuMTM4NjUgMTQuOTk3OCAxLjEzOTY5QzE0Ljk5NjIgMS4xNDEwMSAxNC44MjYxIDEuMTY4OSAxNC43ODg5IDEuMTc5NzNDMTQuNzYxIDEuMTg2OTYgMTQuODY3MiAxLjE4MjU3IDE0Ljg0NzUgMS4xODY1N0MxNC43MjkgMS4yMDc1OSAxNC40NzU2IDEuMjE5NjggMTQuNzIyNSAxLjIyMzY4QzE0LjczNzIgMS4yMjM4NiAxNC44MjYzIDEuMjEyODYgMTQuODMxOCAxLjIxMjkzQzE0Ljg4OTQgMS4yMTgxNyAxNC43MjA2IDEuMjM2NTYgMTQuNjkyMiAxLjI1MTAyQzE0LjY0MzYgMS4yNzM0NiAxNC44ODE1IDEuMjMzMDEgMTQuNjg0NCAxLjI3MDU1QzE0LjgzNTYgMS4yNjA0MSAxNC45MTY0IDEuMjUxNDEgMTUuMDkyNiAxLjI0MTI1QzE0LjYwNzcgMS4yNzk4NiAxNC40NDkzIDEuMzU2NzggMTQuOTc3MyAxLjI5NTk0QzE0LjgwOTIgMS4zMDgyNSAxNC44MzAxIDEuMzMyMDkgMTQuNzgwMSAxLjMzNzkzQzE0Ljc0ODUgMS4zNDAwMiAxNC41MDQ1IDEuMzU3NTMgMTQuNjIyOCAxLjM5MDY3QzE0LjYzOTMgMS4zOTM0OSAxNC43OCAxLjM2NDY2IDE0LjczODEgMS4zODM4M0MxNC4zOTAyIDEuNDM2MzIgMTQuNzMxNCAxLjM5MjMgMTQuNzMyMiAxLjM5NTU1QzE0LjcyOCAxLjQwNDcyIDEzLjg5MzMgMS41OTA0NCAxMy43NjM1IDEuNjc3NzhDMTMuNjA2NCAxLjc0OTAxIDEzLjQ4MjEgMS44NDM2NyAxMy40NDkgMS44NjEzN0MxMy4zNDA0IDEuOTE5NzkgMTMuNDIzNyAxLjg1OTMxIDEzLjM5NzMgMS44NjgyMUMxMy4zNjY3IDEuODc2MSAxMy4wODExIDIuMDc2NDUgMTMuMDY1MiAyLjA4ODkxQzEzLjAxMDIgMi4xMTkwNCAxMy4wNDY1IDIuMDc5MDggMTMuMDQ4NiAyLjA3NDI2QzEyLjk2OTEgMi4xMDg0NiAxMi41ODk4IDIuNDAzNDQgMTIuNDg3MSAyLjQ5MjIzQzEyLjQ5NzkgMi40OTUwNyAxMi43MDYxIDIuMzI3OTggMTIuNTg1NyAyLjQ0NjMzQzEyLjQ0OTYgMi41ODI4OCAxMi40MTE3IDIuNTYxMTEgMTIuNDA1MSAyLjU2MTU3QzExLjcyMTcgMy4xNTgzMSAxMS4xNDU2IDMuODk1OTggMTAuNjQ3MyA0LjY4MTY4QzEwLjY3MzYgNC42ODIzIDEwLjk5MzkgNC4xNjczNyAxMS4wMDc2IDQuMTYwMkMxMS4wNjExIDQuMTA0MzMgMTAuNDk5NiA0Ljk1Njk1IDEwLjQzNjMgNS4wNjY0NUMxMC40ODkyIDQuOTg4MDUgMTAuNTQzMSA0LjkwOTEgMTAuNTk4NCA0LjgzMDEyQzEwLjUzNjUgNC45ODYxOCAxMC4zMjE1IDUuMjc1NjYgMTAuMjE5NSA1LjQ5MjIzQzEwLjE4NzEgNS41NjA4MyAxMC4yNjY2IDUuNDM5NTcgMTAuMjY3NCA1LjQ0MDQ3QzEwLjIzNTUgNS41MjI2MyAxMC4xNjI3IDUuNjM4NzIgMTAuMTk3MSA1LjU0MTA2QzEwLjExMjggNS43MzA0NSAxMC4xMDk5IDUuNjk5MjggMTAuMDM1IDUuODQwODZDMTAuMDMyOSA1Ljg0NTggMTAuMDcyOCA1Ljc5NTI1IDEwLjAyMTMgNS45MDcyN0M5Ljk5NTA2IDUuOTYyMjggOS44NTYzMiA2LjI0NDAxIDkuODQ2NDggNi4yOTIwNEM5Ljg0Mjk5IDYuMzEwMDIgOS45NTgxOSA2LjE4NDc2IDkuOTI4NTEgNi4xNDk0NkMxMC4xMDA0IDUuODQ4NTMgOS45NjEzNCA2LjA0MDE1IDEwLjAyMjMgNS45MjA5NEMxMC4wMzI1IDUuOTAyNjYgMTAuMDI3NSA1Ljk1Njk1IDEwLjE3NjYgNS42NTA0M0MxMC4xODExIDUuNzI4MTIgOS45Nzc3OCA2LjA1NzY1IDkuOTUyOTIgNi4xMjIxMUM5LjkwMDkzIDYuMjQ5NzYgMTAuMTcyMSA1Ljc1NDkgMTAuMTk2MSA1LjY0NjUzQzEwLjIwMjUgNS43MDM1MSAxMC4yMTgxIDUuNjEzNjEgMTAuMjgwMSA1LjUwMjk3QzEwLjM0ODUgNS4zODEzNyAxMC4zMjgyIDUuNDM4NDkgMTAuMzY0MSA1LjM3NDA3QzEwLjQ2MzggNS4xOTc2MSAxMC40MDMgNS4yNTkxNyAxMC41MDU3IDUuMTIzMDlDMTAuMzY4MSA1LjIzMTggMTAuNjQ0NSA0Ljg2OTQ0IDEwLjcyOTMgNC43Njg2QzEwLjYxODUgNC45NTE2NyAxMC41MTIgNS4xMzcxIDEwLjQwOSA1LjMyNjIxQzEwLjQxNzcgNS4zMTc0MiAxMC40MjY2IDUuMzA4NjYgMTAuNDM1MyA1LjI5OTg1QzEwLjQwNzIgNS4zNDg1OSAxMC4zODAxIDUuMzk2MDEgMTAuMzUyMyA1LjQ0NTM2QzEwLjM1MzkgNS40MzU5MSAxMC4zNTU4IDUuNDI2MTMgMTAuMzU3MiA1LjQxNzA0QzEwLjIzMzEgNS42ODU1NiAxMC4xODM0IDUuNzM0MzIgMTAuMTcwNyA1Ljc1Njg4QzEwLjAyNzUgNi4wMjQwNCA5Ljg3MTQ5IDYuMzQ2NzggOS43NDQ5MiA2LjYyODk1QzkuNzI3MDggNi42NzAxMiA5Ljc1NTggNi42NTE4NCA5LjYwODIgNi45NTMxN0M5LjU2MDQ4IDcuMDUyMjkgOS41ODM3NyA2Ljk1MjQgOS41Mzk4NCA3LjA2NDVDOS41MjQyOSA3LjIyMzkxIDkuNDkxNDcgNy4yMDgzIDkuNDc1MzggNy4yNDgwOUM5LjQyNTg1IDcuMzcyMzMgOS40MTE3MSA3LjQ0MzY1IDkuNDA2MDUgNy40NTkwM0M5LjM4Mzg4IDcuNTIwMDMgOS4zNTAyMiA3LjYwOTY5IDkuMzI4OSA3LjY3Mjg5TDguODk1MzEgOC45NDgyOUw4LjE5MTIxIDcuNzc5MzRDOC4xNDI4NSA3LjcwMDkxIDguMDcwNTcgNy41ODg2MSA4LjAxOTMzIDcuNTEyNzRDOC4wMTg2NiA3LjUxMjg4IDguMDUzNjcgNy41OTI3IDcuOTk1ODkgNy40OTcxMUM3Ljk3NDcxIDcuNDYxNjYgNy44MjY4NCA3LjEyNDk5IDcuNjIyODUgNi44NzdDNy42NjYxMyA2Ljk0NDcgNy43MTI1IDcuMDE4NjMgNy43NTU2NiA3LjA4NzkzQzcuNzA1MzkgNi45OTk1OCA3LjI5MDE5IDYuNDYxMjQgNy4zNzM4MiA2LjYwNDU0QzcuNDI4NzMgNi42OTQ3OSA3LjYwNzYzIDYuODcxMzUgNy41OTE2IDYuOTE3MDRDNy40NzY5NCA2LjcxNzYzIDYuNjg3NDEgNS43NDU4MiA2LjYyMzgyIDUuNjcyODlDNi42MTc3OCA1LjY2MzI2IDYuNjgwMyA1LjcxNjI1IDYuNjY5NzIgNS43MDEyMUM2LjY2MDYxIDUuNjg3NjIgNi40NzM1MyA1LjQ3NTggNi40NTA5NyA1LjQ0MzRDNi40Mzk0NSA1LjQyNTUyIDYuNTI4NDEgNS41MTQ3OCA2LjUyNTE5IDUuNTAzOTVDNi41MTk2OSA1LjQ5MTEgNi4yOTM1MiA1LjIyODg3IDYuMjYzNDcgNS4yMjE3MkM2LjMyODkxIDUuMjgyNjMgNi40ODQ5OCA1LjQ2ODA0IDYuMzg5NDUgNS4zODE4OEM2LjM3NzE2IDUuMzcwNjEgNi4zMjg1OCA1LjI5OTY5IDYuMzEzMjggNS4yODYxOEM2LjE3MzAxIDUuMTYxMDQgNi41NDg3OSA1LjU3MTgzIDYuNjAzMzEgNS42Mzk2OUM2LjM1OTQgNS4zODUzOCA2LjAxMzQ0IDQuOTcwNTIgNS43MTU2MiA0LjcwMTIxQzUuNjEwMzIgNC41Nzc3MiA1LjkwMTc4IDQuODU0NzggNS43ODAwNyA0LjcxNzgyQzUuNTM2MDEgNC40NDY3NyA1LjY4MDM4IDQuNjQyNjkgNS42ODQzNyA0LjY1MzM2QzUuNjA3NDYgNC41OTcyOCA1LjQyNTk3IDQuMzIzMTYgNS4zODQ1NiA0LjM2NzIzQzUuMjg4OTYgNC4yNjk1NCA1LjMyNjk2IDQuMjkyNiA1LjE3NjU2IDQuMTcyODlDNS4xOTI5MSA0LjE5MjM1IDUuMjA5MTUgNC4yMTE5MSA1LjIyNTM4IDQuMjMxNDlDNS4wNDQzNyA0LjExNTc1IDQuNzUxNDUgMy43NzcyNiA0Ljc3NzE0IDMuNzg5MTFDNC44NjA4MiAzLjgyODY3IDUuMDI2MSAzLjk5NzAyIDUuMDQxNzkgNC4wMDk4MUM1LjA2NTEgNC4wMjgzNiA1LjE3MDQ1IDQuMDMyMTEgNS4zNzg3MSA0LjI5MDA4QzUuNTA3OTMgNC4zNDc4OCA1LjAwNTYxIDMuOTI5MzcgNS4yNDg4MiA0LjEwMjU4QzUuMDk4NzQgMy45NjU0MyA0LjQ2MTY2IDMuNDUxNTQgNC4zNTAzOCAzLjQxNTA4QzQuMzM4MDIgMy40MTEwOCA0LjM2ODM5IDMuNDc2NjQgNC4yMTM2NyAzLjM1NTUxQzQuMTM5NDQgMy4yOTc5MiA0LjMzMTc5IDMuNDE2MDggNC4zMDA1OCAzLjM4NTc5QzQuMjUzMDggMy4zMzg5NiAzLjg0Mjk0IDMuMDcxMTYgMy4zODk0NSAyLjkwNTMyQzIuOTM2ODIgMi43Mjg0IDIuNDYyMDcgMi43MDE1IDIuMzE3MTggMi43MTA5OEMyLjI5ODUxIDIuNzExMzkgMi4zMDQzNCAyLjY5ODIzIDIuMjg2OTEgMi42OTgyOUgyLjI4NTkzQzIuMjEzNjUgMi42OTgzIDIuMDI2MjkgMi43Mzg4NCAxLjk1NDg4IDIuNzU0OTNDMi4xMjM1NyAyLjczOTEzIDEuODAyNzEgMi44MjEzNiAxLjc5NzY1IDIuODQ2NzJDMS43NDgxIDIuODc4NDkgMS43NDIyNyAyLjg1NzAxIDEuNzIyNDUgMi44NzExNEMxLjY0ODQyIDIuODkyODggMS42NjQ2OCAzLjIyOTgzIDEuNjU1MDcgMy40Mzg1MkMxLjcwMzA5IDMuNDE4NjMgMS42OTcyMSAzLjgwMDk4IDEuNzY2NCAzLjk5NDE4QzEuODEwMDUgNC4xMzAwNiAxLjkyNyA0LjMyODgxIDEuODc1NzggNC4xMjc5N0MxLjk2NTg0IDQuMzgyNSAyLjA4NDY3IDQuNjIzMzEgMi4yMDE5NSA0Ljg1ODQ0QzIuMjE5OTMgNC44OTQzOSAyLjE4MDE1IDQuODUxNjEgMi4yMTE3MSA0LjkxMzEzQzIuMjE0ODEgNC45MTg3OSAyLjIzMzgxIDQuOTE5OTcgMi4yNjI0OSA0Ljk3MzY4QzIuNTA5MjIgNS40MjUyNiAyLjM2NjIgNS4yMjA3OCAyLjQwMTE3IDUuMzExNTdDMi40MjE2MiA1LjM2MjM5IDIuNDM3ODkgNS4zOTY3OSAyLjQ1MDk3IDUuNDIyODlDMi4zMDExMiA1LjE1NjE5IDIuMTQ2ODYgNC44NTUyMSAyLjEwNzIyIDQuNzY5NTdDMi4xMDIyMyA0Ljg1NDQxIDIuNDExNDQgNS4zNjY3NSAyLjQ4NjEzIDUuNTE0NjlDMi40ODg2OSA1LjUyMDA5IDIuNDYwODcgNS41MTIyNSAyLjQ2MzY3IDUuNTE3NjJDMi40OTE0MSA1LjU3NDE4IDIuNzA3OTMgNS45MzcxOCAyLjY4NjMyIDUuODQ5NjVDMi42Nzk1NCA1LjgyNDk4IDIuNTgwNTQgNS42NTUwOSAyLjQ3MjQ2IDUuNDYxOTZDMi41MDQ5MyA1LjUxMTYxIDIuNTAzOCA1LjQ2MzEyIDIuNTA5NTYgNS40NzA3NUMyLjU3OTQ0IDUuNTc2MDEgMi43MjU5MSA1Ljg3NjQyIDIuNzc5MSA1Ljk3MDc1QzIuNzkxNTYgNS45OTMwOCAyLjgwMzA5IDUuOTg1IDIuODA1NDYgNS45ODgzMkMyLjg1NTQ1IDYuMDc4NjkgMi43OTc0MSA2LjA2MzM4IDIuODkwNDIgNi4xMzI4NkMyLjk0MTc1IDYuMzIxMjUgMi43MDI1IDUuODM1MDYgMi42OTQxMyA1Ljg4NTc5QzIuNjc4NzkgNS45MjYzNiAzLjMyNzQ5IDYuOTQxNyAzLjM3MTg3IDYuOTIwOTRDMy4zNzA1MyA2LjkyNzEzIDMuMzc1ODMgNi45NDQzNCAzLjM4OTQ1IDYuOTc2NjFDMy40MTg0NyA3LjA0NzU0IDMuNjA5NzQgNy4zMjY0IDMuNjUwMTkgNy4zNzExNEMzLjY1NzQ0IDcuMzc3ODggMy42ODk4NyA3LjM1MjQ1IDMuNjk3MDYgNy4zNjIzNUMzLjcxNzAxIDcuMzkxMzUgMy45MjM5MyA3Ljc0OTE1IDQuMDMzOTggNy44NjEzN0MzLjk5MDQ3IDcuNzg5MzUgMy45NDY4MyA3LjcxNzI5IDMuOTA0MSA3LjY0NTU1QzQuMTk0MDMgOC4wNTk0NyA0LjE2MTkzIDcuOTg4MTUgNC4wNzQwMiA3Ljg0MjgyQzQuMDY5MjkgNy44MzU4OCA0LjA2NTggNy44Mjc5OCA0LjA2MTMyIDcuODIxMzNDMy45OTM0NyA3LjcwOTEgMy45MDU2NyA3LjU2NzQgMy45MDcwMyA3LjU2MzUyQzMuOTE1MTUgNy41NTY5OSA0LjQxMzIzIDguMjQ2MjYgNC4yODU5MyA4LjEzMzgzQzQuMjY1MTMgOC4xMTQxMiA0LjA1MTY4IDcuNzg0NTIgNC4xNDIzOCA3Ljk2QzQuMTU4MjMgNy45OTExNSA0LjMxNDkzIDguMTk1OSA0LjMyMDExIDguMjA4MDVDNC4zNTQyOCA4LjI5MTg0IDQuMDA2OTggNy44NTI5MyA0LjAyMzI0IDcuOTI0ODVDNC4xMjQxNSA4LjAyMDE4IDQuMjE0ODQgOC4xNzE2MyA0LjMxMTMyIDguMjkzMDFDNC4zNTUwOSA4LjM0Nzk4IDQuMzgyOSA4LjM0OTcyIDQuMzg4NDcgOC4zNTY0OUM0LjQ2OTgxIDguNDU4OTcgNC40MDgyNCA4LjQxMzMxIDQuNDM0MzcgOC40NDgyOUM0LjQ0OTg0IDguNDY4NTEgNC42MzkzMyA4LjY0NzM3IDQuNTU3NDIgOC42NDY1M0M1LjEwNDEgOS4zMDA2IDQuNzM0NDYgOC44MDc3OSA0LjQyNDYgOC4zODg3MUM0LjU0MDU0IDguNTA3OSA0LjcyMzggOC43NzUxNiA0LjgxNTIzIDguODg3NzRDNC44NDc4NyA4LjkyNzg5IDQuODQ3MDUgOC44OTA4IDQuOTAzMTIgOC45NTgwNUM1LjAxNzQ5IDkuMDk3OCA1LjUyMzgyIDkuNzk4NTIgNS42NTk5NiA5Ljk3OTU0QzUuNTY3NyA5Ljg3NDc0IDUuNTcyODkgOS45MjEzNiA1LjY0MDQyIDEwLjAwNDlDNS43MDc3IDEwLjA4NzkgNS42NzkwMSA5Ljk5ODc3IDUuNjk0MTMgMTAuMDExOEM1LjcxMTUxIDEwLjAyODYgNi4wMDc3MiAxMC40Mjc5IDYuMDY1MjMgMTAuNDkyMkM1LjgyMDU0IDEwLjIwNDcgNS44NTI4IDEwLjI4NTYgNi4wNTE1NiAxMC41MzkxQzYuMDE2NzkgMTAuNTA3MSA1Ljk4MTEzIDEwLjQ3MzcgNS45NDcwNiAxMC40NDI0QzYuMDczMjMgMTAuNTg1MyA2LjI5MTg2IDEwLjkxNjYgNi4zNjc5NiAxMC45OTIyQzYuMzc5OTMgMTEuMDA0MSA2LjM1ODYxIDEwLjk0NTMgNi4zNjUwMyAxMC45NTEyQzYuNDMwNjkgMTEuMDE4MiA2LjYyMzExIDExLjI4ODEgNi42Mzc0OSAxMS4yOTRDNi42NTAyNiAxMS4zIDYuNTc2NTYgMTEuMTgxNSA2LjYxNjAxIDExLjIxNTlDNi42MjQyOCAxMS4yMjMgNi42ODYzMyAxMS4zNDUgNi43NzQyMSAxMS40NDA1QzYuODA2NzQgMTEuNDc1OCA2LjgwNDY4IDExLjQ0MDcgNi44MTMyOCAxMS40NDkzQzYuODg0NSAxMS41MjAzIDYuODIgMTEuNDk2MSA2Ljk0NTExIDExLjYzODdDNy4wMzY5IDExLjc0MzEgNy4xMjk0MiAxMS44MDExIDcuMjQwMDMgMTEuOTUwMkM2Ljg3ODc0IDExLjQ1MTQgNy4xOTQ0NiAxMS44NTg0IDcuMzczODIgMTIuMDUwOEM3LjQwMjQgMTIuMDgxMiA3LjQwOTc4IDEyLjAzMjQgNy41NTY0NCAxMi4yMzM0QzcuMTYwNzMgMTEuODY5NiA3LjYyNTQ4IDEyLjM3MjEgNy43MTM2NyAxMi40NzU2QzcuNzE4NTkgMTIuNDgxOCA3LjcwMTY0IDEyLjUwMDEgNy43NDY4NyAxMi41NTM4QzcuNzUwNzEgMTIuNTU4MSA3Ljc1ODc5IDEyLjU0MDkgNy44MDE1NiAxMi41ODg5QzguMjAwNTEgMTMuMDM1IDcuOTM1OTMgMTIuNzU3MiA3Ljk5Njg3IDEyLjg1MzZDOC4wMjE1IDEyLjg5MzEgOC4yMzk1NiAxMy4xMDg5IDguMjg3ODggMTMuMTYzMUM4LjI5OTQyIDEzLjE3NjMgOC4yODE1MSAxMy4xODE1IDguMzI1OTcgMTMuMjMxNUM4LjQwNzM3IDEzLjMyMyA4LjUwMTMzIDEzLjQwMjggOC41NTQ0OSAxMy40NjFDOC41NjAyOSAxMy40Njc1IDguNTQxODEgMTMuNDg4MiA4LjY0NTMxIDEzLjU5MThDOC42NzY3NyAxMy42MjM3IDguNzE5NTIgMTMuNjU4IDguNjgxNDQgMTMuNjAyNkM4LjU3MzAyIDEzLjQ0MDQgOC4yNzU0NSAxMy4xNjg0IDguMTQ0MzMgMTIuOTc2NkM4LjAyNjIzIDEyLjgwNDQgOC40NTUyIDEzLjI5NDQgOC40ODgwOCAxMy4zMzExQzguNDk1MjUgMTMuMzM5NSA4LjM5NzU5IDEzLjI0OTMgOC40ODUxNSAxMy4zNTM2QzguNTQxODkgMTMuNDIxIDguNjQ3MTEgMTMuNTAwNCA4Ljc0Mjk2IDEzLjU5NDhDOC44Mjc1OCAxMy41Mzg0IDguOTIyMjIgMTMuNDc1MiA4Ljk2MjY5IDEzLjQyMzlDOS4wMjc3NSAxMy4zNDIxIDguOTczMDkgMTMuMzM2NiA4Ljk3NzM0IDEzLjMyODJDOC45ODQ4MyAxMy4zMTUxIDkuMDczNzggMTMuMjE3IDkuMDk5NDEgMTMuMTc2OEM5LjEyODkyIDEzLjEzMDIgOS4wOTc4NiAxMy4xMzkxIDkuMTQ5MjEgMTMuMDY3NEM5LjI2MTc2IDEyLjkwNjYgOS4yOTU5NSAxMi45MzggOS4zMTEzMiAxMi45MjQ4QzkuNDk2MjMgMTIuNzU5MiA5LjM3NjY0IDEyLjc5NjggOS40MDggMTIuNzUxQzkuNDQ1MjcgMTIuNzAwMSA5LjkxNDkzIDEyLjE3NDcgOS45OTM5NCAxMi4wNDk4QzkuOTYyOTUgMTIuMTAyOCA5LjkzMzQyIDEyLjE1MjkgOS45MDExNyAxMi4yMDcxQzkuOTkyNTQgMTIuMTQyNSAxMC4wMjY5IDEyLjAyNDUgMTAuMDY5MSAxMi4wNTY3QzEwLjAxNzIgMTEuOTg1MSAxMC4yMDI0IDExLjg0NzcgMTAuMjQ0OSAxMS43OTJDMTAuMjYxNCAxMS43NzAzIDEwLjI0OTMgMTEuNzYyNCAxMC4yNzAzIDExLjczNTRDMTAuMzUzNyAxMS42Mjg3IDEwLjUzOTkgMTEuNDE0NyAxMC41Nzk5IDExLjM1MjZDMTAuNzQ0MSAxMS4wOTU1IDEwLjIyMiAxMS42NjMgMTAuMTc1NiAxMS43MTM5QzEwLjI1ODMgMTEuNjE0NyAxMC42NzE0IDExLjA2NTQgMTAuNDQxMiAxMS4yODcyQzEwLjQwNTQgMTEuMzIxOCAxMC4zODEgMTEuNDE1MiAxMC4zNjUgMTEuNDM3NUMxMC4yNTY5IDExLjU4ODIgMTAuMzIxIDExLjQ1MjcgMTAuMzA5NCAxMS40NjJDMTAuMjg5MyAxMS40NzkgMTAuMjQwNiAxMS41OTE3IDEwLjIxNTYgMTEuNjE2M0MxMC4yMDc5IDExLjYyMzYgMTAuMjI4NCAxMS41NDk2IDEwLjExMzEgMTEuNjkxNEMxMC4xNTE2IDExLjU5NjMgMTAuNDc1OCAxMS4yMjk2IDEwLjUxNDQgMTEuMTY5QzEwLjUyNTQgMTEuMTUwMSAxMC4zODc1IDExLjIyMSAxMC43MDE5IDEwLjkyNDhDMTAuNjk0NSAxMC45MjQ5IDEwLjY4NyAxMC45MjQ4IDEwLjY3OTUgMTAuOTI0OEMxMC44MjI4IDEwLjczODYgMTAuOTcxNCAxMC41NDI5IDExLjExNSAxMC4zNTI2QzExLjExMDQgMTAuMzgxOCAxMS4wNTE5IDEwLjUwNDggMTEuMTQ5MiAxMC4zNjkyQzExLjIwNTMgMTAuMjkwNyAxMS4xMzY5IDEwLjMyNjggMTEuMTQxNCAxMC4zMTk0QzExLjE4OTMgMTAuMjQ5NSAxMi4xMzA3IDkuMDE3NDIgMTIuMjk2NyA4Ljc3MjVDMTIuMzU1NiA4LjY4OTQ4IDEyLjQ5OTggOC40NDM1MiAxMi41MTE1IDguNDI1ODJDMTIuNTg0NiA4LjMxOTUzIDEyLjg1OSA3Ljk1Njk3IDEyLjkwNyA3Ljg3OTkzQzEyLjkzNzMgNy44MzE4NyAxMi44ODUgNy44NjAzMyAxMi45MTQ4IDcuODE5MzhDMTIuOTQyNCA3Ljc4MTgxIDEyLjkzNjMgNy44MzcwNiAxMi45NDUxIDcuODI2MjFDMTMuMDIxNCA3LjczNjcxIDEzLjQ3OTcgNi45OTA0MyAxMy42MTAyIDYuODMwMTJDMTMuNTM3NCA2LjkzMTk0IDEzLjIzMDcgNy40OTExNyAxMy4yNTI3IDcuNDkwMjhDMTMuMjYxMiA3LjQ4MzkxIDEzLjM1ODkgNy4zNzMwMiAxMy4zNjggNy4zNDE4NEMxMy40MTYyIDcuMzExODggMTMuNDU4MyA3LjExOTgyIDEzLjUyMzIgNy4wNDU5NEMxMy41MzA2IDcuMDM3NTggMTMuNTM5OSA3LjA5NjMgMTMuNjQxNCA2Ljk1NDE0QzEzLjY3NjUgNi45MDQ4MSAxMy43MzU0IDYuNzU3NyAxMy44NDk0IDYuNjQzNkMxMy45NjcxIDYuNDM5NjkgMTQuNjE5NiA1LjQ0NTU2IDE0LjYxMzEgNS4zNTE2MUMxNC42MDkyIDUuMzUzMTYgMTQuNTE3OSA1LjQ4NjYyIDE0LjU1NzQgNS4zNzk5M0MxNC42MTAyIDUuMjM1NzUgMTQuNjE0MSA1LjM5NDE0IDE0LjcwNDkgNS4yNDQxOEMxNC43MjI0IDUuMjE3NSAxNC45MzI2IDQuODA0OCAxNC45MzczIDQuNzgxMjlDMTQuOTYyNSA0LjYzMjI4IDE0Ljc1ODggNC45ODY2NSAxNC43NTM3IDQuOTgyNDZDMTQuNzQ5MSA0Ljk2NDQ5IDE0Ljg5NzMgNC42NTkyNSAxNC45MDggNC42NDI2MkMxNC45MTcyIDQuNjMxOTUgMTQuODQ0MyA0LjkxMzM3IDE0Ljk3NjQgNC41OTg2OEMxNC45NTI4IDQuNjI5ODcgMTQuOTI4MSA0LjY2MDkzIDE0LjkwNDEgNC42OTI0M0MxNC45NjMyIDQuNTQzMTIgMTUuMDA2IDQuNTQ5NzUgMTUuMDI1MiA0LjUxNjY0QzE1LjA4NDggNC40MTI2IDE1LjA3NzQgNC4yODA0MSAxNS4yMjgzIDQuMTM3NzRDMTUuMjY3OCA0LjEwMTExIDE1LjI1NTIgNC4xODU5NiAxNS4yNjA1IDQuMTgxNjhDMTUuMzExMSA0LjEzODM2IDE1LjI3MjQgNC4wMzczMiAxNS4zNTgyIDMuOTgwNTFDMTUuMzYzOCAzLjk3NzA5IDE1LjMxOTEgNC4xNzUgMTUuNDUyOSAzLjg1MTYxQzE1LjQzOSAzLjg3MTQzIDE1LjQyNTEgMy44OTIxMiAxNS40MTA5IDMuOTEyMTVDMTUuNDE4NyAzLjg2NjQ2IDE1LjU0MTcgMy41MjI3NSAxNS41NTU1IDMuNDg0NDJDMTUuNjA1NyAzLjM2MjU3IDE1LjYwNzUgMy40ODM2NiAxNS42NDM0IDMuMzU4NDRDMTUuNTY3OSAzLjQyMzcxIDE1LjY3NjEgMy4wMzQyIDE1LjcxMDcgMy4wNzMyOUMxNS42NjkyIDMuMDA5NjMgMTUuNzc3IDIuNzA5NzEgMTUuNzgxIDIuNjA1NTFDMTUuNzkwMSAyLjUyMjg3IDE1Ljc1OTkgMi40MDc5NiAxNS43NTk2IDIuMzk2NTNDMTUuNzYxMyAyLjM3OTk3IDE1LjgwMjIgMi4zNzg4NSAxNS44MDY0IDIuMzQ3N0MxNS44MDg0IDIuMzMzMTUgMTUuNzU5NyAyLjI3NDkxIDE1Ljc5NTcgMi4yNjg2QzE1LjgwMzMgMi4yNjY4IDE1Ljg1OTkgMi4yMjk0NiAxNS44Nzc3IDIuMjIxNzJDMTUuOTA5IDIuMjA4MjkgMTUuODc5NSAyLjI4MjcxIDE1LjkxNzggMi4yNzU0M0MxNS45NTkxIDIuMjU2MjkgMTUuOTA4MSAyLjE5Nzg5IDE1LjkwOCAyLjE5ODI5QzE1LjkwNzMgMi4xNjM0NyAxNS45NTA1IDIuMTM4MDUgMTUuOTYzNyAyLjEzMDlDMTUuOTg4NyAyLjEwNTkgMTUuOTQ1MyAyLjA3NDA3IDE1Ljk0MTIgMi4wNjkzOEMxNS45Mzk1IDIuMDUxNzQgMTUuOTkyNCAyLjA1Mjg4IDE2LjAwNjYgMi4wMzgxM0MxNi4wMjg3IDIuMDE4MzggMTUuOTg4NyAxLjkzNDY0IDE2LjAwNzYgMS45MzU1OUMxNi4wNDM2IDEuOTM5OTQgMTYuMDcxNCAyLjAxMjAzIDE2LjA3NCAyLjAxNjY0QzE2LjEyOTcgMi4wMzU3IDE2LjEyOTMgMS45NDA5NSAxNi4xMTk5IDEuODk1NTVDMTYuMTE5NiAxLjg4Mjg5IDE2LjE1NyAxLjg5MjQyIDE2LjE1MzEgMS44ODU3OUMxNi4wODYgMS43ODIxNyAxNi4wODIxIDEuOTQyNSAxNi4wMjYyIDEuODk2NTNDMTUuOTcxNiAxLjg1ODA2IDE2LjA2MDYgMS44NjI5IDE2LjA2ODIgMS44NjEzN0MxNi4wNjkxIDEuODU3MzcgMTUuOTg4NyAxLjgxMTI1IDE1Ljk3NTQgMS43OTEwNkMxNS45ODM5IDEuNzc2NzYgMTYuMjI3OCAxLjgzMjU0IDE2LjI0MyAxLjgxMDU5QzE2LjE3NDYgMS43NjA3IDE2LjEwNzEgMS43Mjg3NCAxNi4wMDg2IDEuNjk1MzZDMTYuMDIzNiAxLjY0NzYgMTYuMTMzNCAxLjc0MDYzIDE2LjE0MTQgMS43NDMyMUMxNi4xNjg4IDEuNzQ4MzIgMTYuMTE5OCAxLjY5MDg5IDE2LjEyNzcgMS42Nzg3NUMxNi4xMzM5IDEuNjcwMzcgMTYuMjMyNiAxLjY4OTkyIDE2LjE2NTggMS42MzM4M0MxNi4xNDI5IDEuNjE1NTQgMTYuMDYzMSAxLjYwNzc5IDE1Ljk2NDYgMS41MzkxMUMxNi4zNzIgMS42NjUzIDE2LjEyMTMgMS41Mjc3NCAxNi4xMTAxIDEuNTAyQzE2LjEwMzMgMS40ODAxMSAxNi4zMzA5IDEuNTM5NzQgMTYuMDcxMSAxLjQzMTY4QzE2LjA5MzUgMS4zNDExNSAxNi4wODg2IDEuNDA0NDggMTYuMTcwNyAxLjQyMzg3QzE2LjI2MzcgMS40NTI0IDE2LjA5NSAxLjMxMDcxIDE2LjM3NTggMS41MTI3NEMxNi4zOTY5IDEuNDYyNzEgMTYuMTI2OCAxLjMyMTc3IDE2LjEwNjIgMS4zMTkzOEMxNi4wOTUgMS4zMTExOSAxNi4xNjY4IDEuMzE2OCAxNi4xNDYzIDEuMzAwODJDMTUuOTA3NyAxLjEyNjE2IDE2LjA3NzcgMS4yMjgxMiAxNi4wMTM1IDEuMTUwNDNDMTYuMDEyMyAxLjE0MTA3IDE1LjcxNjYgMS4wNTI5MSAxNS45NDYxIDEuMDk3N0MxNi4zNDExIDEuMTg2NzcgMTYuNDUxNyAxLjM3MzI0IDE2LjU4MzggMS4zMDU3MUMxNi4zNjAzIDEuMDQ2NjYgMTUuOTM1OSAxLjAzMTQ5IDE1Ljg0MTYgMS4wMTc2MkMxNS42ODc5IDAuOTkxMzE3IDE1Ljg1MDcgMC45OTM5OTQgMTUuODM0OCAwLjk4MzQ0MkMxNS44MjY5IDAuOTc4NjA3IDE1LjY5NzkgMC45NTkyNDggMTUuNyAwLjk1ODA1MUMxNS42NjE0IDAuOTAyNjY0IDE1LjgwNDYgMC45MTU0NDQgMTUuOTg4MSAwLjk3MjY5OUMxNi4xNTk3IDEuMDI0MjEgMTYuMzU5NCAxLjEzNTAzIDE2LjQ1MzkgMS4xODU1OUMxNi40MTI5IDEuMTQzMzcgMTYuMzY2OSAxLjEwMjczIDE2LjMxNzIgMS4wNjM1MkMxNi4zOTM1IDEuMDk3NjkgMTYuNDY1IDEuMTM2NjUgMTYuNTMxIDEuMTc5NzNDMTYuMjEzNSAwLjk2MjI1NSAxNi41Mjk1IDEuMTUyMjggMTYuNjUyMSAxLjE1MTQxQzE2LjY4IDEuMTQ5NTggMTYuNDQ3MSAxLjAxNzAzIDE2LjcyNDQgMS4xNjAyQzE2LjU0NjIgMS4wMTE0OSAxNi42MTY4IDEuMDM5NzIgMTYuNDE5NyAwLjk1OTAyN0MxNi40NDMyIDAuOTIwNTc2IDE2Ljg3OTggMS4xNDY0MSAxNy4wMTA1IDEuMzIzMjlDMTYuNzg5MiAxLjAzMjE2IDE2LjY4NTQgMS4wMjc0NSAxNi42MzI2IDEuMDA0OTNDMTYuNTcwOCAwLjk4OTczNiAxNi41MjkgMC45NTkzODEgMTYuMjcwMyAwLjgyMjMwOUMxNi4xNjIyIDAuODIzODY4IDE2LjQxMDIgMC45MTMwMDIgMTYuMzkwNCAwLjkxNTA4MkMxNi4yOTY4IDAuODk4MzM1IDE2LjE2MDIgMC44MDA5MzggMTUuOTI3NSAwLjgzNTk4MUMxNS44OTE3IDAuODQzMTIzIDE2LjAyNTIgMC45MTMyNDkgMTUuODEzMyAwLjg2OTE4NEMxNS43ODI1IDAuODYyNzQzIDE1LjY3NSAwLjgxMDQ2MSAxNS42NzM2IDAuODA3NjZDMTUuNjkzNyAwLjc4MDczIDE1LjgxMjMgMC44MDk4NzQgMTUuODI2IDAuODAwODI0QzE1LjgyNzYgMC43ODg4ODMgMTUuNjg5OSAwLjc3MzkyNiAxNS42OTAyIDAuNzcxNTI3QzE1LjY5MTkgMC43MzU2OSAxNS44MDI2IDAuNzc0Mzc4IDE1Ljc4OTggMC43NjE3NjJDMTUuNzY3NyAwLjczMzA2MiAxNS4yNDAxIDAuNTc3NjYxIDE1LjkzNjMgMC43MDkwMjdDMTUuMzQ5OCAwLjY1Njk3MSAxNS44NDA3IDAuNzE0Mjg2IDE2LjA4NjcgMC43NzA1NTFDMTYuMTQ1MiAwLjc4MzQxNSAxNi4xNjY3IDAuNzY3MjE0IDE2LjI0ODggMC43ODgxMjlDMTYuMzQ3IDAuODExMzU3IDE2LjQ5MDMgMC44ODk5ODIgMTYuNTQxOCAwLjkxNjA1OUMxNi42IDAuOTQ5NzAzIDE2LjI5ODkgMC42OTg0MTggMTYuNzYxNSAxLjAxMjc0QzE2LjY2NzcgMC45MDgwNiAxNi40ODA5IDAuODAxMzQgMTYuMjk5NiAwLjczODMyNEMxNi4xMzIzIDAuNjc3OTA4IDE1Ljk0OTIgMC42NDA0OSAxNS44MTQzIDAuNjAwNjI5QzE1LjU4NDggMC41MzEwNDMgMTUuNjY4NiAwLjUyMDIzMiAxNS44MjQgMC41MzAzMTdDMTYuMDEwNiAwLjU0NDA4MiAxNi4yNTU4IDAuNjEzMDk3IDE2LjMwMDYgMC42Mjc5NzNDMTYuMzI1MyAwLjYzNDY2MSAxNi4yNTQ0IDAuNTc5NDcgMTYuMjcwMyAwLjU4MzA1MUMxNi4yODQ2IDAuNTY1MDkxIDE2LjgyNzMgMC44NDcwNDkgMTYuODY5OSAwLjg4MTg3OUMxNi45MzI0IDAuODk2MTY5IDE2LjY5MjIgMC43NTYwODggMTYuNjg1MyAwLjcyOTUzNUMxNi42ODg4IDAuNjc0NjgxIDE3LjMwNzYgMS4xNjk5MSAxNi45OSAwLjg3NDA2N0MxNi43NzQzIDAuNjU5MTc4IDE2LjI3MjEgMC41MzY3NjkgMTYuMjM0MiAwLjQ1OTAyN1pNOS4zMDE1NiAxNC40Njc4TDkuMzI4OSAxNC40Njg4QzkuMzI1ODkgMTQuNDU5OSA5LjMzMzYxIDE0LjQ2MDEgOS4zNDA2MiAxNC40NTlMOS4yOTc2NSAxNC40NTgxQzkuMjk5MTYgMTQuNDYxIDkuMjk5NTcgMTQuNDY0NiA5LjMwMTU2IDE0LjQ2NzhaTTguMTQ5MjEgMTQuNDZIOC4xODI0MkM4LjE4NDkxIDE0LjQ1NzIgOC4xODc2IDE0LjQ1MzQgOC4xOTEyMSAxNC40NDkzSDguMTU5OTZDOC4xNTE0OSAxNC40NTc1IDguMTQ5MjcgMTQuNDYxMiA4LjE0OTIxIDE0LjQ2Wk05LjI3ODEyIDE0LjQxMTJDOS4yODI4NiAxNC40MjEgOS4yODUxIDE0LjQyOTkgOS4yOTA4MSAxNC40NDU0TDkuMzU0MjkgMTQuNDQ2M0M5LjM1MjMzIDE0LjQ1MDEgOS4zMzM3IDE0LjQzNDggOS4zMjY5NSAxNC40MjY4QzkuMzIyNTIgMTQuNDIxMiA5LjMxOTU5IDE0LjQxNTcgOS4zMTcxOCAxNC40MTEySDkuMjc4MTJaTTguMTg4MjggMTQuNDIxOUM4LjE4MjIgMTQuNDI4MyA4LjE3NjE0IDE0LjQzMyA4LjE3MTY3IDE0LjQzNzVIOC4yMDE5NUM4LjIxMDUyIDE0LjQyNzcgOC4yMjA3NiAxNC40MTU3IDguMjMyMjIgMTQuNDAyNEg4LjIwNTg1QzguMTk4NTYgMTQuNDEwMSA4LjE5MzI5IDE0LjQxNjkgOC4xODgyOCAxNC40MjE5Wk04LjEyNDggMTQuNDM3NUg4LjE0MzM1QzguMTQ3ODggMTQuNDI3NSA4LjE1NDM1IDE0LjQxMzIgOC4xNjA5MyAxNC40MDE0SDguMTQ4MjRDOC4xMzU0MyAxNC40MTggOC4xMTg1MyAxNC40Mzk2IDguMTI0OCAxNC40Mzc1Wk0xMS4wODM4IDE0LjA4NEMxMS4wNzQ3IDE0LjA3MiAxMC44OTgzIDE0LjI1NDYgMTAuOTAyMSAxNC4yODgxQzEwLjkzMjYgMTQuMjUyNiAxMS4wODYgMTQuMDk1IDExLjA4MzggMTQuMDg0Wk04LjExNzk2IDEzLjA4MDFDOC4wODkzNiAxMy4wNzcgOC4yNDE5MyAxMy4yNDMzIDguMjQzOTQgMTMuMjQ4MUM4LjI0Nzg2IDEzLjI1NzEgOC4yMjg2OCAxMy4zMTc1IDguMjQwMDMgMTMuMzM0QzguMjU2NjkgMTMuMzU3MyA4LjQ0MjgzIDEzLjU3NTggOC41Nzg5IDEzLjczODNDOC41ODU5MyAxMy43MzA2IDguNTkyMjggMTMuNzI0NCA4LjU5NjQ4IDEzLjcxOThDOC42MTAxNyAxMy43MTggOC42MDM5OCAxMy43Mjk5IDguNTg4NjcgMTMuNzVDOC41OTgzMyAxMy43NjE2IDguNjA3MDMgMTMuNzczNCA4LjYxNjAxIDEzLjc4NDJDOC42MjMyMiAxMy43NzIgOC42Mjg0OCAxMy43NjA2IDguNjMxNjMgMTMuNzQ5MUM4LjYwODY4IDEzLjcxNzMgOC41OTM5NiAxMy43MDY4IDguNTgxODMgMTMuNzAzMkM4LjU1ODc4IDEzLjcyMyA4LjU1Nzg0IDEzLjcxNjUgOC41NjcxOCAxMy42OTczQzguNTYzNTUgMTMuNjk2OCA4LjU2MDY0IDEzLjY5NzkgOC41NTgzOSAxMy42OTU0QzguNTI2NzYgMTMuNjU3OSA4LjQ3NDQ4IDEzLjU2NDMgOC40MDk5NiAxMy40OTYxQzguNDczIDEzLjU1NjggOC41MjU2NyAxMy42MDUxIDguNTg3NjkgMTMuNjY0MUM4LjU4OTY4IDEzLjY2MTQgOC41OTIzOCAxMy42NTkxIDguNTk0NTMgMTMuNjU2M0M4LjQ2NzU0IDEzLjQ5NjIgOC4xMzgzNiAxMy4wODcyIDguMTE3OTYgMTMuMDgwMVpNOC42MDYyNCAxMy42ODE3QzguNjE0MzUgMTMuNjg5NCA4LjYyMzEzIDEzLjY5NjkgOC42MzE2MyAxMy43MDUxQzguNjI4MjcgMTMuNjk3OSA4LjYyMzEyIDEzLjY5MDcgOC42MTYwMSAxMy42ODQ2VjEzLjY4MzZDOC42MTQyMyAxMy42ODE0IDguNjEyMDggMTMuNjc5MiA4LjYxMDE1IDEzLjY3NjhDOC42MDg3OCAxMy42NzgzIDguNjA3NzIgMTMuNjgwMSA4LjYwNjI0IDEzLjY4MTdaTTkuMDg3NjkgMTMuMDAxQzkuMDk2MDQgMTIuOTk0MiA5LjIzNjQxIDEyLjc4NTcgOS4yMDk3NiAxMi44OTI2TDkuMTg1MzUgMTIuOTMxN0M5LjE0NjY2IDEyLjk4MzEgOS4wNzM1NiAxMy4wNjE3IDkuMDQ1NyAxMy4wODc5QzkuMDQwMDYgMTMuMDkzIDkuMDMzMzQgMTMuMDQ1MiA4Ljk3OTI5IDEzLjExMzNDOC45Mzc0NyAxMy4xNjY2IDkuMDMwMjggMTMuMTEzOCA4Ljk0MDIzIDEzLjIxMUM4Ljg1MDY3IDEzLjMwNzQgOC45NDQ5MSAxMy4xNTU5IDguOTM2MzIgMTMuMTYzMUM4LjkyMzE3IDEzLjE3NSA4LjgwNjA2IDEzLjMzODIgOC43OTQ3MiAxMy4zMTg0QzguNzg2MDUgMTMuMzA0NiA4LjkzMTM2IDEzLjE0OTUgOC45NjY2IDEzLjEwMjZDOS4wMDk4NyAxMy4wNDQ2IDguOTMzNTEgMTMuMDk0NCA5LjAxNjQgMTMuMDA0OUM5LjA2OTI5IDEyLjk0NzcgOS4wNzU2NCAxMy4wMTE0IDkuMDg3NjkgMTMuMDAxWk05LjU1NzQyIDEyLjc1M0M5LjUyNDgyIDEyLjc4MDMgOS4zNTQ4MSAxMy4wMDc1IDkuNDI1NTggMTIuOTQ1NEM5LjQ4NjgyIDEyLjg5MTkgOS42MDgyOSAxMi43MTE1IDkuNTU3NDIgMTIuNzUzWk05LjU3MjA2IDEyLjY1NDNDOS41NTUxOSAxMi42NzI0IDkuMjkyNjIgMTIuOTY2MyA5LjM2NTAzIDEyLjkyMDlDOS4zOTI2MiAxMi45MDI3IDkuODQ0ODMgMTIuMzY5IDkuNTcyMDYgMTIuNjU0M1pNOC4wMjMyNCAxMi44MDY3QzcuOTcwNDkgMTIuNzEwMSA4LjIwNDYzIDEyLjk4ODIgOC4xMDcyMiAxMi45MDYzQzguMTAyNzYgMTIuOTAyMyA4LjAyODU0IDEyLjgxNDIgOC4wMjMyNCAxMi44MDY3Wk03Ljc2MjQ5IDEyLjY0MjZDNy43ODU2IDEyLjcwMTYgNy44OTIwNCAxMi44MjM1IDcuODc2NzUgMTIuNzczNUM3Ljg3NTQ0IDEyLjc2OSA3Ljc5MDM2IDEyLjY1MTcgNy43NjI0OSAxMi42NDI2Wk05LjY5OTAyIDEyLjc1QzkuNjk5NTEgMTIuNzcwNyA5Ljc0MDg2IDEyLjcxMDkgOS43NzgxMiAxMi42NzU4VjEyLjY3NjhDOS44MjAyIDEyLjYzNzMgOS45Mjc4MiAxMi41MjM2IDkuOTgwMjcgMTIuNDIxOUM5Ljg4MzkgMTIuNTM0OCA5Ljc5MDA5IDEyLjY0NDQgOS42OTkwMiAxMi43NVpNOS43NjI0OSAxMi4yMTI5QzkuNzQyMTYgMTIuMjc4OCA5LjYwNzQzIDEyLjQxMzUgOS41NDI3NyAxMi40ODU0QzkuNTY0NDcgMTIuNDI2IDkuNjk4NjUgMTIuMjc3OCA5Ljc2MjQ5IDEyLjIxMjlaTTcuNTU5MzcgMTIuMzY1M0M3LjUzOTIxIDEyLjMyMzEgNy40MzcxNCAxMi4yNDA3IDcuNDcyNDYgMTIuMzEwNkM3LjQ5ODc4IDEyLjM0NiA3LjU1ODA3IDEyLjM2ODUgNy41NTkzNyAxMi4zNjUzWk0xMC4wOTk0IDEyLjI0NjFDMTAuMjQyNiAxMi4xNTU2IDEwLjE0MTkgMTIuMTcyMyAxMC4wMzg5IDEyLjI3MDZDMTAuMDI5OCAxMi4zMTg4IDEwLjA3NiAxMi4yNjEgMTAuMDk5NCAxMi4yNDYxWk03LjI0Mzk0IDEyLjA4MzFDNy4yNTI4NyAxMi4wOTYyIDcuNDEwOTggMTIuMjk1MSA3LjQxOTcyIDEyLjI4NDJDNy4zODUzOSAxMi4yMjc3IDcuMTYzNzQgMTEuOTU5NSA3LjI0Mzk0IDEyLjA4MzFaTTkuOTk3ODUgMTIuMTI3QzkuOTc1MiAxMi4xNDQ4IDkuODg0OTQgMTIuMjY2NCA5Ljg5NTMxIDEyLjI3NDVDOS45MjA4MyAxMi4yNzgxIDEwLjAzNDMgMTIuMDk5IDkuOTk3ODUgMTIuMTI3Wk05Ljg3MTg3IDExLjk3ODZDOS44NDI0NCAxMi4wMjkxIDkuODY3MjYgMTIuMDUyNCA5LjgyMTA5IDEyLjEwMjZDOS42NzMxMSAxMi4yNjQxIDkuNzY4NDQgMTIuMTIyMyA5Ljg3MTg3IDExLjk3ODZaTTEwLjIxMDcgMTIuMTY1MUMxMC4zNDQ5IDEyLjA2NTUgMTAuMzExNSAxMS45ODc5IDEwLjIzMzIgMTIuMDgzMUMxMC4yMDI3IDEyLjEyMDEgMTAuMTkxNyAxMi4xNzkgMTAuMjEwNyAxMi4xNjUxWk03LjEyOTY4IDExLjg2NTNDNy4xNjAwNyAxMS45MzMxIDcuMzA4MzggMTIuMDcxMyA3LjI4MTA1IDEyLjAyNjRDNy4yNTkyNCAxMS45OTIyIDcuMDk5OTYgMTEuNzk4NSA3LjEyOTY4IDExLjg2NTNaTTEwLjA4MDkgMTEuNzA5QzEwLjE0MjMgMTEuNjcyNSAxMC4wMDc5IDExLjgyMjUgMTAuMDA2NiAxMS44MjYyQzEwLjAwNjIgMTEuODM0MyAxMC4xNDczIDExLjc5NDIgOS45MTU4MSAxMS45ODkzQzkuODgyMDcgMTIuMDE3NyA5Ljk2MTk2IDExLjg4NDkgOS45NTE5NSAxMS44OTE2QzkuOTI2NjggMTEuOTEzMiA5LjkwNzc5IDExLjkzMTYgOS44OTQzMyAxMS45NDczQzkuOTc2NTggMTEuODM0OSAxMC4wNjc3IDExLjcxNjkgMTAuMDgwOSAxMS43MDlaTTEwLjM4OTQgMTEuODIwNEMxMC40MDY1IDExLjc3MDkgMTAuMjQzMyAxMS45NTYyIDEwLjIzNjEgMTEuOTY4OEMxMC4xOTE3IDEyLjA0NjUgMTAuMzU1MSAxMS45MTc4IDEwLjM4OTQgMTEuODIwNFpNNy4wMzEwNSAxMS43NzA2QzYuOTE5MTggMTEuNjc3MSA3LjExMjIzIDExLjg5OTMgNy4xNzc1MyAxMS45NzU2QzcuMTkzNDEgMTEuOTcwOSA3LjAzOTIyIDExLjc3NzcgNy4wMzEwNSAxMS43NzA2Wk0xMC4xNTAyIDExLjc0NDJDMTAuMTY3IDExLjc0ODYgMTAuMDIwMyAxMS45NTI4IDkuOTgwMjcgMTEuOTQwNUMxMC4wMTU2IDExLjkwMTYgMTAuMTM4NCAxMS43NDMxIDEwLjE1MDIgMTEuNzQ0MlpNMTAuNzIxNSAxMS40OTkxQzEwLjY5NzIgMTEuNTEzMyAxMC41NDc3IDExLjczOTUgMTAuNTM4OSAxMS43NDcxQzEwLjUyNSAxMS43NTk2IDEwLjU1MzggMTEuNjc0NCAxMC40Njk1IDExLjc4ODFDMTAuNDgzMyAxMS43ODc4IDEwLjQ1MyAxMS44NzE3IDEwLjQ2NDYgMTEuODYzM0MxMC41MDM0IDExLjgzMTYgMTAuNzg3NCAxMS40NjI5IDEwLjcyMTUgMTEuNDk5MVpNMTAuNDk4OCAxMS42ODE3QzEwLjUwNDEgMTEuNjcxNiAxMC40MjEyIDExLjcwNjMgMTAuNDAyMSAxMS43NTY5QzEwLjM4ODEgMTEuNzk1MyAxMC40NzQ3IDExLjcyMjIgMTAuNDk4OCAxMS42ODE3Wk02LjUxNTQyIDExLjAzODFDNi41ODkzNSAxMS4wODgxIDYuODk0NjIgMTEuNDg4MSA2LjgzMTgzIDExLjQ0NzNDNi43ODE5NiAxMS40MTU1IDYuNTU2MTUgMTEuMTE2OCA2LjUxNTQyIDExLjAzODFaTTEwLjgyNSAxMC44MDk2QzEwLjgwMjcgMTAuODAzMyAxMC42MzE3IDExLjA1MjkgMTAuNTc3OSAxMS4xMDU1QzEwLjU3NDEgMTEuMTcyMyAxMC43MTAyIDEwLjk0NTIgMTAuNzQ2OSAxMC45MTMxTDEwLjczNzEgMTAuOTg1NEMxMC43MzkgMTEuMDA0OSAxMC43NTk3IDEwLjk4NjcgMTAuODQwNiAxMC44MzIxQzEwLjcyMTEgMTAuOTY4IDEwLjgyOTMgMTAuODE2MiAxMC44MjUgMTAuODA5NlpNMTAuODY4OSAxMC43NjI3QzEwLjk2MDcgMTAuNjQxIDEwLjg0NjkgMTAuNjkxMSAxMC44MDc0IDEwLjc4MDNDMTAuODA1NSAxMC43ODU3IDEwLjg2MjMgMTAuNzcwNyAxMC44Njg5IDEwLjc2MjdaTTYuMTM1NTQgMTAuNTE4NkM2LjE2OTUzIDEwLjU2NjYgNi4yODExMSAxMC42OTA4IDYuMjYyNDkgMTAuNjkyNEM2LjIwMjYzIDEwLjYyMzcgNi4xMzc0NSAxMC41NTY1IDYuMTM1NTQgMTAuNTE4NlpNNi4wMDk1NiAxMC41ODAxQzUuOTc3MDIgMTAuNTI5NSA1Ljk4MTk4IDEwLjUwMzMgNS45NjA3NCAxMC40ODQ0QzUuOTUzMzYgMTAuNDc4NiA1LjkzNzE5IDEwLjQ4ODIgNS45MTM4NiAxMC40NjY4QzUuOTQ1IDEwLjUwMzYgNS45Nzc3MiAxMC41NDI2IDYuMDA5NTYgMTAuNTgwMVpNMTQuNTkzNSA5Ljg4ODcxQzE0LjU3MTQgOS45NjcwNyAxNC4zMzUxIDEwLjIxMzIgMTQuMzYyMSAxMC4xNTgyQzE0LjM3MDMgMTAuMTQzOSAxNC41OTczIDkuODU3MzcgMTQuNTkzNSA5Ljg4ODcxWk01LjUxNjQgOS44NTU1MUM1LjQ1NTA5IDkuNzU5NjUgNS4zMTUzNiA5LjYwMTc4IDUuMzYzMDggOS42ODk1QzUuMzczNTIgOS43MDg3IDUuNTAzNSA5Ljg1NTUyIDUuNTE2NCA5Ljg1NTUxWk0xMS42NjE5IDkuNjg3NTRDMTEuNTk3NSA5Ljc0MjQ5IDExLjUyNDcgOS44NzQ2NyAxMS41NjgyIDkuODM3OTNDMTEuNTc5MSA5LjgyNzk0IDExLjY3NTkgOS42OTIzMyAxMS42NjE5IDkuNjg3NTRaTTMuMTIyODUgOS4zOTQ1N0MzLjIwODI3IDkuNTEyNjUgMy4zNTY1NiA5LjU5NTI0IDMuMjQzOTQgOS40NTMxN0MzLjIzMTUgOS40Mzc5OSAzLjEyMjYgOS4zNzU3IDMuMTIyODUgOS4zOTQ1N1pNNS4yNDAwMyA5LjUxMzcxQzUuMjA2NzUgOS40NjAwMSA1LjA3NTA4IDkuMjk2NzYgNS4xMjA4OSA5LjM3Nzk3QzUuMTQwNjkgOS40MTMwNiA1LjIyMTA3IDkuNTEwNDYgNS4yNDAwMyA5LjUxMzcxWk0xMi42MDA0IDguMzgzODNDMTIuNTYzNSA4LjQ1MjM2IDEyLjI5NDUgOC43OTY0NiAxMi4zMDI1IDguODA5NjFDMTIuMzEzMyA4LjgyMzE1IDEyLjU5OTIgOC40MjM4IDEyLjYwMDQgOC4zODM4M1pNMi4zMjU5NyA4LjIzMjQ2QzIuMzMyOTIgOC4yNDc5NiAyLjI5MzI5IDguMjY2MiAyLjI5ODYzIDguMjgzMjVDMi4zMDEyMiA4LjI5MTggMi40NjM4NyA4LjUxNDA3IDIuNDgwMjcgOC41NDU5NEMyLjQ4NDg2IDguNTU1MTQgMi40ODc3NyA4LjU2MzAxIDIuNDkwMDMgOC41Njg0QzIuNDc4ODMgOC41MjYzNiAyLjYxMzI2IDguNzMyOTUgMi41OTY0OCA4LjczNTM5QzIuNTg4MjIgOC43MzM2MSAyLjUwMjMgOC41OTY0OSAyLjQ5Njg3IDguNTg1OThDMi40OTU4NSA4LjU4MzY0IDIuNDk0NzEgOC41ODExIDIuNDkzOTQgOC41NzkxNEMyLjQ5NzQ4IDguNjE2NTIgMi4xODU5IDguMTMwMTEgMi4yMzMyIDguMjQ5MDdDMi4xMzE5OCA4LjExNDUzIDIuMjc2MDkgOC4yNDg0NCAyLjE5ODA0IDguMTQ5NDZDMi4xNzE1MyA4LjExNTY2IDIuMTA1ODQgOC4xMDg0OSAyLjAwOTU2IDcuOTA0MzRWNy45MDMzNkMxLjk4MjA0IDcuODQ0NyAyLjAyOTY4IDcuODk5NzggMi4wMjgxMiA3Ljg4ODcxQzIuMDI3ODMgNy44ODQ5OCAxLjkzOTM4IDcuNjkyMDggMi4wMzM5OCA3LjgzNzkzQzIuMTc1NjUgOC4wNTQ2OSAyLjAxNTI4IDcuODc5NjIgMi4wODc2OSA3Ljk5NzExQzIuMDk4NjUgOC4wMTQ0MiAyLjI1Njk1IDguMjE2MTMgMi4yNTU2NiA4LjIwMjE5QzIuMjU1MzcgOC4yMDA0NyAyLjIwODc1IDguMTM2NDggMi4yMDM5IDguMTI0MDdDMi4xODU2MyA4LjA3NzU5IDIuMjEwNDkgOC4wODkwNiAyLjIwNzgxIDguMDgzMDVDMi4xOTY5NyA4LjA2MzUgMS45NTYwNiA3LjcyNjM3IDEuOTQzMTYgNy42NTkyMkMxLjkzOTM0IDcuNjQxNzQgMi4zMTA5MyA4LjIwNDkyIDIuMzI1OTcgOC4yMzI0NlpNMi40NTM5IDguMzM4OTFDMi40OTY5NCA4LjQ1ODMyIDIuNjA5MiA4LjYyNTgyIDIuNjEzMDggOC41NjM1MkMyLjQ4NzEyIDguMzc1MzggMi42MDE3NCA4LjYwNzEyIDIuNDUzOSA4LjMzODkxWk00LjMxNDI1IDguMTcyODlDNC4yNTYyMiA4LjA1NjE3IDQuNTEyMjUgOC40MTk4IDQuNDEyODggOC4zMTM1MkM0LjQwNzk0IDguMzA4MjUgNC4zMTgwNiA4LjE4MDAyIDQuMzE0MjUgOC4xNzI4OVpNMi4wOTE2IDcuNjgwNzFDMi4wMTE0MSA3LjU4MzIxIDIuMTQ3MiA3Ljg0Mjc0IDIuMTg1MzUgNy44Nzc5N0MyLjIwMzE4IDcuODkzNjEgMi4xMjY4OSA3LjcyNDA3IDIuMDkxNiA3LjY4MDcxWk04LjIzODA4IDcuNzAxMjFDOC4xOTIyOSA3LjYyMDUgOC4xODQgNy42NDI1MSA4LjE4NzMgNy42NDk0NkM4LjIxNzk0IDcuNzA4NTcgOC4yODkxOCA3Ljc5Mjk1IDguMjM4MDggNy43MDEyMVpNMS4yMDc4MSA2LjQyNjhDMS4yMTQ2NSA2LjQzNzQ5IDEuMjkxNTYgNi42MTQ4MyAxLjMzNjcxIDYuNjkzNEMxLjQ3MjE3IDYuOTI4NzkgMS40NjA1NSA2Ljg1NzYzIDEuNDY4NTUgNi44NzExNEMxLjQ3NzU5IDYuODg2MSAxLjU0ODc1IDcuMDQ1NDcgMS41OTc0NSA3LjEyNzk3QzEuNzIwNzMgNy4zMzY0NyAxLjc4Mjc0IDcuNDE0MDQgMS45MzUzNSA3LjcwMjE5QzEuODI1MDkgNy41NTEwNiAxLjg0ODEyIDcuNjU2MiAxLjc1MDc4IDcuNDczNjhDMS43NjM0MSA3LjQ4NjA5IDEuNzc2MTggNy40OTgzOCAxLjc4ODg2IDcuNTEwNzlDMS42MzEwNiA3LjI2ODYyIDEuNDcxMzkgNi45NDg0MSAxLjMxMTMyIDYuNjU0MzRDMS4yNjkwNyA2LjU3NjczIDEuMjk0MDQgNi42Nzk4NiAxLjI0NDkyIDYuNTczMjlDMS4yMDU1IDYuNDg3NSAxLjE3OTMgNi4zODQ4NiAxLjIwNzgxIDYuNDI2OFpNMy42OTkwMiA3LjI4NDIyQzMuNzIwNDUgNy4yOTQ2OSAzLjg4NjM3IDcuNTExNDkgMy44Nzc3MyA3LjUzMzI1QzMuODY1NjUgNy41NjQ0MSAzLjcyNTI5IDcuMzI3NzYgMy42OTkwMiA3LjI4NDIyWk03LjkzMDQ2IDcuNDA2MjlDNy41Nzg2IDYuOTEyNDIgNy41Nzc5NCA2LjgyMDUzIDcuODc0OCA3LjI4NjE4QzcuODc4NiA3LjI5MjI3IDcuOTU2NjggNy40MzU0NyA3LjkzMDQ2IDcuNDA2MjlaTTEzLjM2OCA3LjM0MTg0QzEzLjM2IDcuMzQ2ODQgMTMuMzUyMSA3LjM0Nzg3IDEzLjM0MzUgNy4zNDI4MkMxMy4zNjUgNy4zMzAxMSAxMy4zNzA5IDcuMzMxNzggMTMuMzY4IDcuMzQxODRaTTYuODYwMTUgNS44NzIxMUM2Ljg5MDY1IDUuOTA3NTMgNi44NzM5NSA1Ljg2MjEgNi45MDcwMyA1LjkwMjM5QzcuMDE2ODQgNi4wMzY3MiA3LjEwMTM5IDYuMTYyMTYgNy4xOTk5OSA2LjI4OTExQzcuMjA4ODUgNi4zMDA0NiA3LjE0OTU0IDYuMjA1NzYgNy4yMjQ0MSA2LjMwMjc4QzcuMjM0NjMgNi4zMTYwNiA3LjI5NTg3IDYuNDIxNzEgNy4zODQ1NiA2LjUzNjE4QzcuNjIwOTggNi43NzE2MiA3LjcyMTM5IDYuOTkyNjcgNy45Njk1MyA3LjMyOTE0QzcuOTYwODYgNy4zMDY4MyA3LjgwMjE1IDcuMDUyOTcgNy43ODk4NCA3LjAzNTJDNy41OTc3NyA2Ljc0MjExIDcuMjI1MzIgNi4yNDI4NiA2Ljk5NDkyIDUuOTZDNi45MzYwNSA1Ljg4Njk3IDYuOTU2MTQgNS45Mjg0OCA2LjkzMDQ2IDUuODk3NUM2LjkxMDExIDUuODczMDIgNi45NDg2NCA1Ljg4ODYzIDYuODc2NzUgNS44MTI1NEM2Ljg0MjQ0IDUuNzc2MjggNi45MjI0NSA1LjkwNjggNi44OTgyNCA1Ljg4MzgzQzYuODgyMzggNS44NjgzMSA2LjgxNzI1IDUuNzc2NjUgNi43ODg4NiA1Ljc1Mjk3QzYuNzgyNzcgNS43NDk1NiA2LjgzOTE3IDUuODQ3NjkgNi44NjAxNSA1Ljg3MjExWk0zLjI1NzYxIDYuNzI1NjNDMy4wODcwMSA2LjQxNjg0IDQuMDI1MDcgNy44NTAxNiAzLjQzOTI1IDcuMDQ3ODlDMy40NzI0OSA3LjA4MTU5IDMuNTA2MjcgNy4xMTU3MSAzLjUzOTg0IDcuMTQ5NDZDMy40NzY0MyA3LjA0MTk2IDMuMzg5MjcgNi45MTUyNSAzLjM3MzgyIDYuOTE4MDFDMy4zNzQxNiA2LjkxNDQ1IDMuMzcyMzYgNi45MDgwNSAzLjM2ODk0IDYuODk4NDhDMy4zNjUxIDYuODg4MzEgMy4yODUyNCA2Ljc3Nzg4IDMuMjU3NjEgNi43MjU2M1pNOC4xNTIxNCA3LjI0MDI4QzguMTUwNTkgNy4yNDQ0IDguMTQ5NzkgNy4yNDg4MiA4LjE0ODI0IDcuMjUyOTdMOC4xNTggNy4yNTEwMkM4LjE1OTYgNy4yNDY5IDguMTYyMjkgNy4yNDMyOCA4LjE2Mzg2IDcuMjM5M0w4LjE1MjE0IDcuMjQwMjhaTTkuMjU0NjggNy4xMzY3NkM5LjI1Njk1IDcuMTQwNzMgOS4yNTkzMiA3LjE0NDU4IDkuMjYxNTIgNy4xNDg0OEw5LjI3MzI0IDcuMTQ3NUM5LjI3MDgxIDcuMTQzMzQgOS4yNjc4NiA3LjEzODk4IDkuMjY1NDIgNy4xMzQ4MUw5LjI1NDY4IDcuMTM2NzZaTTcuMjg2OTEgNi40Mjc3OEM3LjI3MzU3IDYuNDI5NDIgNy40MDA4MSA2LjU4NjAzIDcuNDIyNjUgNi41OTY3MkM3LjM5NjI4IDYuNTYwNTcgNy4yOTI5OCA2LjQyOTcyIDcuMjg2OTEgNi40Mjc3OFpNOS43NzMyNCA2LjM4MzgzQzkuNzgwNzIgNi4zNDYxMiA5LjY5ODEzIDYuNTE4NiA5LjY3OTQ5IDYuNTcyMzFDOS42ODIxOCA2LjU5MjY5IDkuNzcyOTggNi4zODY1OSA5Ljc3MzI0IDYuMzgzODNaTTkuNzQxMDEgNi41MzIyN0M5Ljc0MTkzIDYuNTQ2NDYgOS44MzQ1MSA2LjM1NTk3IDkuODI5ODggNi4zMzg5MUM5LjgwOTM4IDYuMzgzMzggOS43NDE4MSA2LjUxNzE0IDkuNzQxMDEgNi41MzIyN1pNNy4xNDkyMSA2LjI1OTgxQzcuMjQxODggNi40MTE5NyA3LjEzODM2IDYuMjQ2MjYgNy4xMjQ4IDYuMjYyNzRDNy4xOTcyMyA2LjM1NTY1IDcuMzgwOTkgNi42MDIwMiA3LjI3MTI4IDYuNDIyODlDNy4yNDkxMSA2LjM4Njk5IDcuMTgyODUgNi4zMDUxIDcuMTQ5MjEgNi4yNTk4MVpNMTMuOTkzOSA2LjI0MzIxQzE0LjA3ODMgNi4xMzg2OCAxNC4wODMxIDYuMjY0NTUgMTQuMDAwOCA2LjM0MjgyQzEzLjk5MDMgNi4zNTE3NSAxMy44OCA2LjM4NDA2IDEzLjk5MzkgNi4yNDMyMVpNMS4xNzc1MyA2LjEzMjg2QzEuMTgyNzggNi4xNDcxNyAxLjI2ODM2IDYuMzA1MDkgMS4yNzUxOSA2LjI5NDk2QzEuMjQ5MTUgNi4yMzI2NiAxLjE0MjAyIDYuMDM5MjQgMS4xNzc1MyA2LjEzMjg2Wk0xMC40NDMyIDUuMDA2ODhDMTAuNDA1MyA1LjA1ODY2IDEwLjMwOTIgNS4yNTI2NiAxMC4yOTg2IDUuMjk4ODdDMTAuMjkyMyA1LjMwNSAxMC4yNzg1IDUuMzIzOTYgMTAuMjU0NyA1LjM1ODQ0QzEwLjIwNDYgNS40MDAzMiA5LjQzOTYzIDYuOTM4NzIgOS45NzQ0MSA1LjkxNDExQzkuOTkwOTEgNS44ODM0OCA5Ljk1Nzg2IDUuOTIwODEgMTAuMDI2MiA1Ljc5MzAxQzEwLjAzMDggNS43ODQ0NyAxMC4wNDIxIDUuNzg0MyAxMC4wNTY0IDUuNzU3ODZDMTAuMDkgNS42OTM2IDEwLjI2ODIgNS4zNzY4NSAxMC4yOTg2IDUuMzA5NjFDMTAuMzAwNSA1LjMwOTk2IDEwLjMwNDIgNS4zMDY2IDEwLjMxMDMgNS4yOTg4N0MxMC4zNjU0IDUuMjI3ODUgMTAuNDczMiA0Ljk2NDA4IDEwLjQ0MzIgNS4wMDY4OFpNOC42MjE4NyA2LjE2NjA2QzguNjMwMiA2LjE3ODc4IDguNjM4ODggNi4xOTEzNCA4LjY0NzI2IDYuMjA0MTRDOC42NTMyNiA2LjE5MTY5IDguNjU5NzggNi4xNzk0OCA4LjY2NTgxIDYuMTY3MDRDOC42NTU2NCA2LjE2MDA0IDguNjQwODggNi4xNDk2NCA4LjYzMjYxIDYuMTQyNjJDOC42MjkgNi4xNTA0MiA4LjYyNTQ3IDYuMTU4MjUgOC42MjE4NyA2LjE2NjA2Wk03LjAwNzYxIDYuMTExMzdDNy4wMzk0MyA2LjE0OTc3IDcuMTExNzYgNi4yMDI4MyA3LjA1MTU2IDYuMTIzMDlDNy4wMzQ0NSA2LjExMjU0IDYuOTM3MDIgNi4wMjU2IDcuMDA3NjEgNi4xMTEzN1pNOC42MTExMyA2LjE0OTQ2QzguNjE0MjEgNi4xNDMxNyA4LjYxNzgxIDYuMTM3MTYgOC42MjA4OSA2LjEzMDlDOC41NTIgNi4wNDAzOSA4LjU0OTM2IDUuOTk1NDkgOC41NDM3NCA1Ljk4NTM5QzguNTIxOTIgNS45NTE4OCA4LjQ5MDUxIDUuOTIzODEgOC40Njk1MyA1Ljg5MjYyQzguNDM0OTMgNS44NDExNyA4LjQyMjU2IDUuODA4MDggOC4zNzc3MyA1Ljc0MzIxQzguMzQ2NDIgNS42OTgwNiA4LjM2MjkyIDUuNzUxNyA4LjMzMjgxIDUuNzA4MDVDOC4zMjE4NyA1LjY5MTY2IDguMjI5NDcgNS40OTQyMiA4LjE4NTM1IDUuNTAzOTVDOC4xOTM5MSA1LjUxNTAyIDguMzkwNSA1LjgxMjYxIDguNjExMTMgNi4xNDk0NlpNNi41NzMwNCA1LjU2ODRDNi42MTI5NyA1LjYwMzQ5IDcuMDc3OTUgNi4xOTQwNiA2Ljk5Mjk2IDYuMDU3NjZDNi45ODE3IDYuMDMzNjEgNi41Njk4MyA1LjUxOTU2IDYuNTczMDQgNS41Njg0Wk0xNC4yNjQ0IDUuODQ5NjVDMTQuMjc1MSA1Ljg3NDA4IDE0LjE5MzggNS45ODg2MyAxNC4xNTkgNi4wMzYxOEMxNC4xNDQ4IDYuMDIzMjcgMTQuMjM3NSA1LjkwMDE2IDE0LjI2NDQgNS44NDk2NVpNOC4yMjczNCA1LjYxNDNDOC4yMzkyMSA1LjYzMjk0IDguMzg0ODMgNS44Mzc2MSA4LjM5NTMxIDUuODM1QzguMzU3MTIgNS43NzI2IDguMTYxNTYgNS41MDQwNiA4LjIyNzM0IDUuNjE0M1pNNi42ODMzOSA1LjczNTM5QzYuNzA5MTMgNS43Nzg1NCA2Ljc5Nzk2IDUuODU4OTQgNi43NjE1MiA1Ljc5NTk0QzYuNzIyMyA1Ljc0NTk0IDYuNjc3ODUgNS43MjU5MSA2LjY4MzM5IDUuNzM1MzlaTTYuNDE3NzcgNS4yNTc4NkM2LjQwNjAzIDUuMjQwNTcgNi4yMDc5OSA1LjA0NjA1IDYuMjc0MjEgNS4xMzk2OUM2LjMyMDEgNS4yMDQ0NSA2LjM0MzY5IDUuMjAxMTUgNi4zNTYyNCA1LjIxNDg5QzYuMzcyMTYgNS4yMzEzNCA2LjY0NDc4IDUuNTc1NzYgNi40MTc3NyA1LjI1Nzg2Wk0xMC41MDE4IDUuMDQyMDRDMTAuNDk4NiA1LjA2NDAxIDEwLjM0MDUgNS4zMTk4MSAxMC4zMjc5IDUuMzI5MTRDMTAuMzgzOSA1LjIyODQ1IDEwLjQ0NDEgNS4xMjk5IDEwLjUwMTggNS4wNDIwNFpNMTQuNzE5NSA1LjA1NDczQzE0LjcxNzUgNS4wNjA1OSAxNC42NjMzIDUuMTU1NzEgMTQuNjU5IDUuMTYxMThDMTQuNTg2MiA1LjIzNjYxIDE0Ljc1MzQgNC45Mzk4NCAxNC43MTk1IDUuMDU0NzNaTTUuOTI2NTYgNC44ODc3NEM1LjkwNTA1IDQuODgxNDIgNi4wNTA5OCA1LjAyNjE5IDYuMDc4OSA1LjAzNjE4QzYuMDQxNTcgNC45OTM3MiA1Ljk0NTI2IDQuODk0MTUgNS45MjY1NiA0Ljg4Nzc0Wk0xMC41NTc0IDQuODMxMUMxMC41NDk2IDQuODQxNTkgMTAuNDQ4OSA0Ljk5ODc0IDEwLjQ3MjUgNC45ODI0NkMxMC41MDY2IDQuOTU4MDEgMTAuNTkxNCA0Ljc4NzY5IDEwLjU1NzQgNC44MzExWk0wLjQ4NzEwMyA0LjU1OTYxQzAuNDc0MjEgNC41NjgxMSAwLjU1MjYwMyA0Ljc3NTIxIDAuNTUyNTMzIDQuNzQ2MTRDMC41NTEzNTcgNC43MzU0MyAwLjQ5NjMxOCA0LjU1MjYyIDAuNDg3MTAzIDQuNTU5NjFaTTEwLjc3OTEgNC41NDEwNkMxMC43OTA0IDQuNTI3ODkgMTAuODY3IDQuNTEyODUgMTAuNzUxOCA0LjY1MjM5QzEwLjczMTMgNC42Nzc1NCAxMC43ODggNC41NjQwNCAxMC42NjU4IDQuNzQ1MTZDMTAuNzUzNSA0LjYwODE4IDEwLjcxMjUgNC42MjEzMSAxMC43NzkxIDQuNTQxMDZaTTUuNDczNDMgNC40MTAyQzUuNTA4NDEgNC40NDY1OCA1LjgzMjc0IDQuNzU3MDQgNS43MzEyNCA0LjYzNDgxQzUuNzE1MTkgNC42MTMzOCA1LjM2MjUyIDQuMjgzMzEgNS40NzM0MyA0LjQxMDJaTTkuOTQ4MDQgMy45MTAyQzkuOTg0MzQgMy44ODQxMSA5LjgwMjEgNC4xMzczOSA5Ljc5NTcgNC4xNDY1M0M5LjczNjA5IDQuMjE4NTkgOS44ODg2OSAzLjk3NDk0IDkuOTQ4MDQgMy45MTAyWk0xNS4yOTQ3IDMuOTEwMkMxNS4zMTIyIDMuOTE1NTEgMTUuMjM5MyA0LjA4OTc1IDE1LjIzMTIgNC4xMDA2M0MxNS4xODk2IDQuMTUzNzIgMTUuMjQ4MiAzLjk2NjA3IDE1LjI5NDcgMy45MTAyWk02Ljc0Mjk2IDMuNjg3NTRDNi43NTk1NCAzLjY4Njg0IDYuODg4MDYgMy44MzgyOSA2LjkzNzMgMy44ODk2OUM2LjkyMDg1IDMuODg5MSA2Ljc5Mzc4IDMuNzM3NDggNi43NDI5NiAzLjY4NzU0Wk0wLjE1NzAyNSAzLjU0MjA0QzAuMTU5MTMxIDMuNDAyMDQgMC4yNDU4NDEgNC4wODQ2OCAwLjE4MDQ2MyAzLjc3MDU1QzAuMTc1OTQyIDMuNzU0NiAwLjE1NTc4OSAzLjU1NDY4IDAuMTU3MDI1IDMuNTQyMDRaTTQuNDkwMDMgMy42NTA0M0M0LjQ2MTQ3IDMuNTk4MDggNC42MTAxNyAzLjY5NTc0IDQuNjk4MDQgMy43NzU0M0M0LjcxODA5IDMuNzkzMzUgNC43ODA3MSAzLjg3NDAzIDQuNjg3MyAzLjgxMDU5QzQuNzA5MDMgMy43ODY1NyA0LjU3NzE3IDMuNjczOTkgNC40OTAwMyAzLjY1MDQzWk0xNS40MzM0IDMuNDgwNTFDMTUuNDA3MSAzLjU3MjY0IDE1LjM3ODEgMy42NjgyMiAxNS4zNDU1IDMuNzY1NjdDMTUuMzM3MyAzLjY5NzYgMTUuNDEzNyAzLjU2Mzg4IDE1LjQzMzQgMy40ODA1MVpNMTUuNjMxNiAzLjUxNTY3QzE1LjU5MTcgMy41MzIyOSAxNS41NjU5IDMuNjc5MzUgMTUuNTI1MiAzLjc2MDc5QzE1LjU3MzcgMy43MzUzNiAxNS42MDI1IDMuNTk0OTUgMTUuNjMxNiAzLjUxNTY3Wk0xMS40NDUxIDMuNzExOTZDMTEuNTQwMSAzLjU1NTAzIDExLjU5MiAzLjU1NzcyIDExLjU4MjggMy41NzAzNkMxMS40NzQgMy43Mjg4NSAxMS41MjcgMy42MjAzNyAxMS41MjUyIDMuNjE4MjFDMTEuNTE0NiAzLjYyNzE4IDExLjQzNjggMy43NDU5MiAxMS40NDUxIDMuNzExOTZaTTE1LjU3NSAzLjUyMDU1QzE1LjU3MTkgMy41MjM3NiAxNS41MDkxIDMuNzAxOTYgMTUuNTIyMyAzLjcxMDk4QzE1LjU1NTIgMy42MzE4NiAxNS42MTgxIDMuNDg1MTMgMTUuNTc1IDMuNTIwNTVaTTE1LjcxMjcgMy40NDE0NUMxNS42ODE5IDMuNDU0ODQgMTUuNjMzOCAzLjYxNDMxIDE1LjYxMTEgMy42ODI2NkMxNS42NTI3IDMuNjY0NTUgMTUuNjgwNyAzLjUxNTM2IDE1LjcxMjcgMy40NDE0NVpNNC40MTU4MSAzLjUyNTQzQzQuNDU2OTIgMy41MzQ1NyA0LjU1Nzk5IDMuNjA5MzUgNC42MjQ4IDMuNjU5MjJDNC42MDMzOSAzLjY1Njk1IDQuNDY1NzQgMy41NTY4IDQuNDE1ODEgMy41MjU0M1pNMC4xMDYyNDQgMy4xNDk0NkMwLjEyMTM1MyAzLjA2NjA0IDAuMTEzODMgMy4xOTA5NiAwLjExNzk2MyAzLjMzODkxQzAuMTIwMjgzIDMuNDY5OTIgMC4xMzUwMyAzLjYyNDg5IDAuMTQwNDI0IDMuNjQzNkMwLjExMzkzMSAzLjY4MjAzIDAuMDg5MTAxIDMuMjA5NCAwLjEwNjI0NCAzLjE0OTQ2Wk0xLjcwNjgzIDMuMzU3NDdDMS43MTc2IDMuMzgzODIgMS43NTgyMiAzLjU5MjU0IDEuNzU0NjggMy42MjdDMS43Mjk3NiAzLjU1MTM1IDEuNzE1OTkgMy40MzQzNSAxLjcwNjgzIDMuMzU3NDdaTTQuMTU3MDMgMy40MDgyNUMzLjgyOTgxIDMuMjQwMDQgMy45NTE1NyAzLjE5NDU4IDQuMzUwMzggMy40ODA1MUM0LjMzNTU1IDMuNDc1NCA0LjMyMDI3IDMuNDcwODIgNC4zMDU0NiAzLjQ2NTg2QzQuNzY3ODggMy43OTE1OSA0LjMzNTE1IDMuNDg3NSA0LjIxNDY0IDMuNDIxOTJDNC4xNjk0NSAzLjM5NjI4IDQuMTk4ODMgMy40MzA1OSA0LjE1OCAzLjQwODI1SDQuMTU3MDNaTTE1LjM5NDMgMy4zNTY0OUMxNS4zOTAxIDMuMzgxNzYgMTUuMzQ3IDMuNDc5NjkgMTUuMzMxOCAzLjUyNTQzQzE1LjMxNjMgMy40NTkyNyAxNS40MTA1IDMuMjY1MjMgMTUuMzk0MyAzLjM1NjQ5Wk0xNS40MzQ0IDMuNDc3NThMMTUuNDMzNCAzLjQ4MDUxQzE1LjQzMzkgMy40Nzg2MiAxNS40MzM4IDMuNDc2NTQgMTUuNDM0NCAzLjQ3NDY1VjMuNDc3NThaTTEuNjc4NTEgMy4xNzM4N0MxLjY4NzM4IDMuMTgzOTUgMS42OTYxOSAzLjMzMjE3IDEuNjg5MjUgMy4zNTM1NkMxLjY3NjcxIDMuMzA4ODEgMS42Nzg0MSAzLjIyNTUxIDEuNjc4NTEgMy4xNzM4N1pNMTUuNzMwMyAzLjExODIxQzE1LjY5NTYgMy4xNTQ4OSAxNS42NjI5IDMuMzY5OTYgMTUuNjgyNCAzLjMzODkxQzE1LjY5MTEgMy4zMjUyOCAxNS43NTExIDMuMDk2NTUgMTUuNzMwMyAzLjExODIxWk0xMS43NDMgMy4yMzkzQzExLjc2MjEgMy4yMjM4NyAxMS43MTg2IDMuMjg3MjcgMTEuNjkxMiAzLjMxNjQ1QzExLjY0MjQgMy4zNjgzMiAxMS42ODExIDMuMjg5NyAxMS43NDMgMy4yMzkzWk0zLjc0Nzg1IDMuMTYzMTNDMy43Njc0MyAzLjE3MDEzIDMuODk1OTkgMy4yNDk1NiAzLjk0NjA5IDMuMjc1NDNDMy44Njc4MiAzLjI1NDA5IDMuNjIzMDMgMy4xMTYgMy43NDc4NSAzLjE2MzEzWk0xMC43OTY3IDIuOTQ3MzFDMTAuNzg1IDIuOTU4MDQgMTAuNTg3OSAzLjE4NTY3IDEwLjU5MDYgMy4xOTYzM0MxMC42MTk1IDMuMTYyMjQgMTAuOTA5MSAyLjgyODk4IDEwLjc5NjcgMi45NDczMVpNMTAuODg0NiAyLjk4MjQ3QzEwLjgzOTIgMy4wMzYyMSAxMC43MDc5IDMuMTc5MzggMTAuNzA4OCAzLjE5NDM4QzEwLjc1MjIgMy4xMzg2NSAxMC44ODM1IDIuOTk3NzYgMTAuODg0NiAyLjk4MjQ3Wk0xMC44ODA3IDIuODExNTdDMTAuODc4MiAyLjgxNTUgMTAuOTMzMSAyLjc3NTE0IDEwLjgzODcgMi44Nzg5NUMxMC44MzA5IDIuODg3ODkgMTAuODAyMiAyLjg5MyAxMC42OTEyIDMuMDMzMjVDMTAuNjY4NiAzLjA2MTg3IDEwLjY0MTMgMy4xMTI3NSAxMC42NDQzIDMuMTEwMzlDMTAuNzgwOSAyLjk4MjE2IDExLjEyMjUgMi41MzE3NiAxMC44ODA3IDIuODExNTdaTTMuNDE0ODQgMy4wMTg2QzMuNTA5OTkgMy4wNTY3MyAzLjM5NTgyIDMuMDQwNjMgMy4zNDk0MSAzLjAxMjc0QzMuMzMyMTUgMy4wMDIyMSAzLjM5MDU2IDMuMDA5MDcgMy40MTQ4NCAzLjAxODZaTTEyLjE5OCAyLjg4ODcyQzEyLjI5MjYgMi44MTI4OCAxMS45OTE3IDMuMTA4ODkgMTIuMDgwOSAzLjAwMzk1QzEyLjA4NTQgMi45OTgwMyAxMi4xOTMgMi44OTIyNSAxMi4xOTggMi44ODg3MlpNMi45MTU4MSAyLjg2MzMyQzIuNjEzNTEgMi43MzUyNSAzLjIwOTUgMi44OTgzMSAzLjM4NjUyIDIuOTczNjhDMy4yMDkxMiAyLjkzNDI4IDIuOTkyOTMgMi44NjU5MyAzLjI4MTA1IDIuOTg2MzdDMi44NDg3NSAyLjg1NTQ0IDMuMDMyNjggMi44OTM4IDMuMDE3MzggMi44ODM4M0MyLjk5NzQ5IDIuODc2MDUgMi45Mjg0NyAyLjg2ODcxIDIuOTE1ODEgMi44NjMzMlpNNS43NjE1MiAyLjcwMzE3QzUuODI1NTkgMi43MzI4NiA1Ljk2ODMxIDIuODY1NDMgNi4wNjAzNSAyLjk0ODI5QzYuMDA4OTkgMi45MjE4NiA1Ljg0MzU1IDIuNzcwNDkgNS43NjE1MiAyLjcwMzE3Wk0zLjE5OTk5IDIuODczMDlDMy4yNDEwMSAyLjg4MDcyIDMuMzI2OTUgMi45MjY4NiAzLjI5Mjc3IDIuOTI0ODVDMy4yNDgyNSAyLjkyMTcxIDMuMTkwNDMgMi44NzE4NSAzLjE5OTk5IDIuODczMDlaTTEyLjcyMTUgMi40NDA0N0MxMi43MTcgMi40NDMzMSAxMi43MTMyIDIuNDQ2IDEyLjcxMDcgMi40NDczMUMxMi42Nzc3IDIuNDc5OTMgMTIuMjc5NyAyLjgxNTI1IDEyLjI1ODYgMi44Mzc5M0MxMi4xMzI1IDIuOTI5NjEgMTIuNjYzMSAyLjQ1OTk2IDEyLjY4ODMgMi40NTUxMkMxMi42OTc1IDIuNDQ5NTUgMTIuNzA0IDIuNDQ1OTcgMTIuNzA3OCAyLjQ0NDM4QzEyLjcyNTIgMi40MjQwNyAxMi44MjkxIDIuMzQzNzYgMTIuODQ5NCAyLjM0Mzc5QzEyLjgxNzEgMi4zNjYzMyAxMi43MzM4IDIuNDMyMDcgMTIuNzIxNSAyLjQ0MDQ3Wk0yLjU4NjcxIDIuNzY5NTdDMi40ODY3NCAyLjczNDM0IDIuOTA0NTUgMi43NjA5OCAyLjk5MTk5IDIuODA1NzFDMi45NzgxNiAyLjgxMTExIDIuNTk5NjkgMi43NjY2MSAyLjU4NjcxIDIuNzY5NTdaTTUuNjg2MzIgMi43NzczOUM1LjcwNjQ2IDIuNzY4MzQgNS40MzY2MiAyLjU2NzczIDUuNTMxMDUgMi42NjIxNUM1LjU1NTA0IDIuNjg1NDcgNS42ODAyNCAyLjc4MDAzIDUuNjg2MzIgMi43NzczOVpNMTIuMzYyMSAyLjYxNjI1QzEyLjMzNTMgMi42NTgyMiAxMi4zMTI0IDIuNjc5NDkgMTIuMjExNyAyLjc2OTU3QzEyLjM1NTcgMi42MzAzOSAxMi4yMTE0IDIuNzQ3MDggMTIuMzYyMSAyLjYxNjI1Wk0xMS44NTYyIDEuOTMyNjZDMTEuODEzNiAxLjk0OTcgMTEuMTg1NCAyLjU0Njc1IDExLjExNSAyLjY0NDU3QzExLjE5MjggMi41NTY2MiAxMS44MTg4IDEuOTcxMDUgMTEuODU0MyAxLjk1MTIyQzExLjg2MTggMS45NDMxOCAxMS44NjA1IDEuOTMwMDIgMTEuODU2MiAxLjkzMjY2Wk0xNi4wMTkzIDIuMzYwMzlDMTYuMDA2NiAyLjMzNjMgMTUuOTc3OCAyLjQzMTUyIDE2LjAwMTggMi40NDgyOUMxNi4wMTgyIDIuNDU1OTggMTYuMDI4NiAyLjM3NTI0IDE2LjAxOTMgMi4zNjAzOVpNMTEuNjMwNyAyLjMxNDVDMTEuNTY2NyAyLjM1Mzk4IDExLjUzMTUgMi40MzcyNSAxMS42MTggMi4zNTY0OUMxMS42NDM4IDIuMzMyNDcgMTEuNjM3NSAyLjMxMDQ0IDExLjYzMDcgMi4zMTQ1Wk0xMS41NjMzIDIuMDcwMzZDMTEuNTExOCAyLjEzMTg3IDExLjM0NzMgMi4yODAyOCAxMS4yNTg2IDIuMzcyMTFDMTEuMjM2NSAyLjM2OTcgMTEuNDk0OSAyLjEzMjY4IDExLjU2MzMgMi4wNzAzNlpNMTcuOTQxMiAxLjU5NzdDMTcuODYxNyAxLjMyNTM3IDE3LjQzNSAwLjM3ODg2OCAxNy45NSAxLjMzODkxSDE3Ljk0OUMxOC4wNDM3IDEuNTk4MzMgMTcuOTU3OCAxLjQ0NzQxIDE3Ljk2MjcgMS40NkMxOC4wOTE4IDEuOTkxODYgMTguMDgwMSAxLjgzMzI4IDE4LjExMDEgMS45MTUwOEMxOC4xNDg2IDIuMDc5ODIgMTguMDg1OCAyLjA4MjAxIDE4LjEyNDggMi4zMzExQzE4LjA1NzUgMS44OTg2NiAxOC4xMDE3IDIuMzAwNzMgMTguMDc2IDIuMzA3NjZDMTcuOTkxMiAyLjM4MDI4IDE4LjA3ODkgMS43MDY1NyAxNy45MzYzIDEuNDUxMjJDMTcuOTI0IDEuNDE4OSAxNy45Nzc5IDEuNjgxMzIgMTcuOTQxMiAxLjU5NzdaTTE4LjEzODUgMS45MjQ4NUMxOC4xNjg3IDEuODQ3NjMgMTguMjA5NyAyLjI2MDYxIDE4LjE5NzEgMi4yOTU5NEMxOC4xOTY5IDIuMzE4IDE4LjExMDEgMi4wMjM1MyAxOC4xMzg1IDEuOTI0ODVaTTUuMDM0OTYgMi4xNDQ1N0M1LjA0Njg3IDIuMTUxMjYgNS4xODk4MSAyLjI1MDYxIDUuMTk1MTEgMi4yNTU5QzUuMzA2MzkgMi4zNTI5MyA0Ljg5MDM0IDIuMDY0NjMgNS4wMzQ5NiAyLjE0NDU3Wk0xMy4yODMgMi4wMzYxOEMxMy4yODk4IDIuMDM0NzIgMTMuMTI1NyAyLjE2MjI3IDEzLjA0NjcgMi4yMTA5OEMxMi44OTU3IDIuMjk5NDIgMTMuMjY3NSAyLjAzODAzIDEzLjI4MyAyLjAzNjE4Wk0xMi4yNjQ0IDEuODM1QzEyLjIwNTYgMS44NzU0MiAxMi4wMzY1IDIuMDA0MDIgMTIuMDE0NCAyLjAzNTJDMTIuMDczNiAxLjk4MyAxMi4yNDU3IDEuODYwMDUgMTIuMjY0NCAxLjgzNVpNMTIuOTM0NCAxLjI2NzYyQzEyLjc5NjIgMS4zNDQwNiAxMi42NjIxIDEuNDI2NzQgMTIuNTMxIDEuNTEzNzJDMTIuNjc4MiAxLjQ1ODkxIDEyLjQwNTMgMS42MjI3IDEyLjMwMTYgMS42NjUwOEMxMi4yNjk1IDEuNjk2NzUgMTIuMjM3OSAxLjcyOTY1IDEyLjIwNjggMS43NjE3NkMxMi4xMjIyIDEuNzcxNiAxMi4xNDExIDEuODQxODcgMTIuMDA2NiAxLjkwMzM2QzExLjg4ODEgMi4wNjA4MiAxMi40MjQ4IDEuNTc5NTQgMTIuNTI5MSAxLjU3NTI0QzExLjg4NDIgMi4wMTM1MSAxMi45ODA5IDEuMzIzNDYgMTIuNDkyIDEuNTczMjlDMTIuODgzNyAxLjM0ODU5IDEyLjYxMzQgMS40ODU3OSAxMi42NjY4IDEuNDQxNDVDMTIuNzI1IDEuMzkzMDUgMTIuOTUyNyAxLjI3NDI5IDEyLjkzNDQgMS4yNjc2MlpNNC4xNjk3MiAxLjY5MzRDNC4xNTY1NyAxLjY1OTI0IDQuNDQzNDggMS44MjAxIDQuNTM5ODQgMS44NzMwOUM0LjU1MTU0IDEuOTA0ODkgNC4yNzQ3OSAxLjczNjQ2IDQuMTY5NzIgMS42OTM0Wk0xMi44MjMgMS4yNTQ5M0MxMi43MjI4IDEuMzM0NzIgMTIuNjI2MyAxLjM3NDA5IDEyLjQ4NDIgMS40Njc4MkMxMi40NDY1IDEuNDkyOTggMTIuNDYwOSAxLjQ5MzQ0IDEyLjQ1NjggMS40OTYxNEMxMi4zOTE5IDEuNTM5OTcgMTIuNDM0OCAxLjQ5OTI4IDEyLjM5NDMgMS41MjY0MUMxMi4zNTk2IDEuNTQxMjYgMTEuODY1OCAxLjkzMjY0IDExLjkyODUgMS44NjgyMUMxMS45NjMxIDEuODA4NTMgMTIuNjg5MyAxLjMxMDYxIDEyLjgyMyAxLjI1NDkzWk0zLjk3MzQzIDEuNzI2NjFDNC4wMzk0MSAxLjc2OTQ1IDQuMTUxODggMS43ODcwNiA0LjA5MzU1IDEuNzQ3MTFDNC4wMjg4OSAxLjcxNTUxIDMuOTY2NDkgMS43MjIxMSAzLjk3MzQzIDEuNzI2NjFaTTEzLjc1NzYgMS43MDYxQzEzLjc0ODggMS42OTAyNiAxNC4wNTg1IDEuNTc3NyAxNC4xMzU1IDEuNTUzNzVDMTQuMDU2NiAxLjU4OTYzIDEzLjg3MzIgMS42NTY5NyAxMy43NTc2IDEuNzA2MVpNMTYuMzY0MSAxLjQyNTgyQzE2LjQwNjIgMS40ODIyOSAxNi40NDY5IDEuNTQ1OTEgMTYuNDc1NCAxLjYwODQ0QzE2LjU1MTQgMS42MDU3NSAxNi40NjYgMS41NDYyNCAxNi40NDUxIDEuNTE2NjRDMTYuNDI2NyAxLjQ4ODg4IDE2LjQzMDQgMS40NDkyOSAxNi4zNjQxIDEuNDI1ODJaTTMuNTkyNTcgMS40NTcwN0MzLjYxNDk5IDEuNDUxOTEgMy44MjY4NSAxLjUzMTE5IDMuODk4MjQgMS41NTg2NEMzLjg0NTk4IDEuNTUzNjkgMy42OTcwMiAxLjQ5MjM1IDMuNTkyNTcgMS40NTcwN1pNMy40OTEwMSAxLjU0ODg3QzMuMzI5MDIgMS40NzY1NSAzLjMyNzg1IDEuNTIwMSAzLjQ1MDk3IDEuNTU1NzFDMy40OTI5MSAxLjU2ODMzIDMuNDk1NTQgMS41NTE5OCAzLjQ5MTAxIDEuNTQ4ODdaTTEyLjk2NjYgMS4zMDk2MUMxMi45NTEgMS4zMTQzMyAxMi42NjM1IDEuNDg4OTcgMTIuNjg0NCAxLjQ4NjM3QzEyLjcyMjIgMS40NjE5MiAxMy4xNDEyIDEuMjI1IDEyLjk2NjYgMS4zMDk2MVpNMi4yNjgzNSAxLjM1MjU4QzIuMTQwNzggMS4zNTIxIDEuOTU4MzcgMS4zNjQ5OSAxLjkyMjY1IDEuMzc5OTNDMi4wMDIwMiAxLjM2ODQgMi4xNjc5NyAxLjM2NTM4IDIuMjY4MzUgMS4zNjQzQzIuMzE2ODYgMS4zNjMyOSAyLjM0NzAxIDEuMzYxMDkgMi4zMzY3MSAxLjM1MjU4QzIuMzE4NjQgMS4zNTI4MyAyLjI5NDk0IDEuMzUyNCAyLjI2ODM1IDEuMzUyNThaTTE3LjUwNjYgMS4wMTU2N0MxNy4zOTg5IDAuODM2MzM3IDE3LjY5MTUgMS4yMjMwNyAxNy43MjczIDEuMzU4NDRDMTcuNzE3NiAxLjM1NTA2IDE3LjUyMzggMS4wMjYwOSAxNy41MDY2IDEuMDE1NjdaTTIuMjY2NCAxLjIxODc5QzIuODQ5MzIgMS4yMjI1NSAzLjA2ODk0IDEuMzA5NTQgMy4wNDU3IDEuMzA0NzNDMy4wMTkxOCAxLjMxMDA5IDIuNzQ3IDEuMjQ0NTkgMi4yNjY0IDEuMjM3MzVDMi4xNjA5MyAxLjIzNjc2IDIuMDQ5MzIgMS4yNDAwMiAxLjkzMjQyIDEuMjUwMDRDMS45Mjg3NCAxLjIzNDY4IDEuOTI0NjUgMS4yMzg2NCAyLjAyODEyIDEuMjI5NTRDMi4xMTEzNCAxLjIyMjczIDIuMTkxMDUgMS4yMTk1OCAyLjI2NjQgMS4yMTg3OVpNMTUuMTgzNCAxLjI4NTJDMTUuMjE4OCAxLjI5MjI2IDE1LjA2NyAxLjMwMTkxIDE1LjAxMjUgMS4zMDE4QzE0Ljg5MDIgMS4yOTkwNSAxNS4xNzA0IDEuMjgwNDcgMTUuMTgzNCAxLjI4NTJaTTEzLjI3MzIgMS4wOTY3MkMxMy4yNDMxIDEuMTA2MDQgMTIuOTkxNSAxLjIyOTEyIDEyLjk3NjQgMS4yNTEwMkMxMy4wOTgxIDEuMTk4NzcgMTMuMzM4NCAxLjA3MTg2IDEzLjI3MzIgMS4wOTY3MlpNMTQuMjczMiAwLjgzMzA1MUMxNC4wNjA4IDAuODY3ODUgMTMuNzIyMyAwLjk1OTYyOCAxMy41MjQyIDEuMDM2MThDMTMuNDY3NCAxLjA1NzI4IDEzLjQxNTUgMS4wODY2NCAxMy4zNjggMS4xMDY0OUMxMy4yOTI0IDEuMTM4MjggMTMuMzU0NCAxLjA5ODg3IDEzLjM0OTQgMS4xMDA2M0wxMy4yNzUyIDEuMTM0ODFDMTMuMjEwMSAxLjE2OTM5IDEzLjE4NTMgMS4xOTcwNiAxMy4zNDI2IDEuMTI3QzEzLjI3MDIgMS4xNjMzMSAxMy4xOTg4IDEuMjAwNzkgMTMuMTI4NyAxLjI0MDI4QzEzLjQwMzcgMS4xMjExMyAxMy4zNzMyIDEuMTA0ODkgMTMuNDUyOSAxLjA3MTMzQzEzLjU2NiAxLjAyNzE4IDEzLjU2NzkgMS4wNTc1IDEzLjU0ODYgMS4wNzQyNkMxMy42MzIzIDEuMDE4NiAxNC4wMzMgMC44ODE0NjIgMTQuMjczMiAwLjgzMzA1MVpNMTUuODkxNCAxLjA1NTcxQzE2LjAxMTIgMS4wNjE1IDE2LjIxMDkgMS4xNDkyOSAxNi4zMTUyIDEuMTkyNDNDMTYuMzI1NiAxLjE5NzE1IDE2LjMwOSAxLjA4ODY2IDE2LjQxNjggMS4yMTM5MUMxNi40ODY1IDEuMjgyNDYgMTUuOTg4IDEuMDkzNDIgMTUuODkxNCAxLjA1NTcxWk0xMy44NDE2IDEuMDAyQzEzLjQ4MDkgMS4xMzU1MiAxMy42MTA1IDEuMDcwMTQgMTMuNTQyOCAxLjA4NTk4QzEzLjQwMTYgMS4xMjUyNyAxMy40NzAyIDEuMTU3OTYgMTMuNDg4MSAxLjE1MzM2QzEzLjU1OTQgMS4xMzExMyAxMy43OTIyIDEuMDIxNzYgMTMuODQxNiAxLjAwMlpNMTguMDE4NCAwLjgzMDEyMUMxOC4wMzExIDAuODQyNDUgMTguMTYxMiAxLjA3OTEgMTguMTYwOSAxLjA4ODkxQzE4LjI1MjEgMS4zMTMyOSAxNy44NTQ0IDAuNjAyMzI0IDE4LjAxODQgMC44MzAxMjFaTTE0LjQ5IDAuNzI2NjA2QzE0LjI1OSAwLjc0Njk2NSAxNC4wMDg0IDAuODQyNTc1IDEzLjk3OTMgMC44NTE2MDZDMTMuOTQ0MyAwLjg2MDM2NCAxMy45OTUzIDAuODMxMTcyIDEzLjk4NzEgMC44MzMwNTFDMTMuOTY1OSAwLjgzMzg0NSAxMy41OTY1IDAuOTU1MjY1IDEzLjU3OTkgMC45NjY4NEMxMy41Njc2IDAuOTcyMzY3IDEzLjY0MTIgMC45NjgzMzQgMTMuNTY5MSAxLjAwMjk3QzEzLjcwNTUgMC45MjA3NjMgMTQuMzk5OCAwLjc1MjEyMyAxNC40MzgzIDAuNzU2ODc5QzE0LjQ2NjUgMC43NTExNTggMTQuMjQ4NyAwLjc2MDg1OSAxNC41ODY3IDAuNzIyNjk5TDE0LjQ5IDAuNzI2NjA2Wk0xMy44Njk5IDAuODIyMzA5QzEzLjY5NDYgMC44NjQ3NjggMTMuMzM1OCAxLjAyNzQzIDEzLjQ3NjQgMC45NDM0MDJDMTMuNTQ3NyAwLjkwMTE2IDEzLjYwNDMgMC44OTc5MjkgMTMuNjE0MSAwLjg5NDU3NEMxMy43MDk1IDAuODYwNjcgMTMuOTEwNCAwLjc5NjcyOSAxMy44Njk5IDAuODIyMzA5Wk0xMy44ODk0IDAuODczMDlDMTMuOTg1MSAwLjg1MzM0NSAxMy43MjYgMC45MzM3MzMgMTMuNjYyOSAwLjk1NTEyMUMxMy41MjI5IDAuOTk2NDg5IDEzLjg3MTEgMC44NzQxMjIgMTMuODg5NCAwLjg3MzA5Wk0xNC4xMTk5IDAuNzIxNzIzQzE0LjI4NDUgMC42ODg2MjUgMTMuNTU2OCAwLjg4OTc2MSAxMy41MTc0IDAuOTE4MDEyQzEzLjU1OTggMC44ODQ4MDQgMTQuMDk1MiAwLjcxNzA4MSAxNC4xMTk5IDAuNzIxNzIzWk0xMy42MTggMC44NDk2NTJDMTMuNjQ2IDAuODQ0Mzk1IDEzLjYwMDQgMC44NzIzNjcgMTMuNTIyMyAwLjkwMjM4N0MxMy40OTE1IDAuOTA3MTIzIDEzLjU1MjIgMC44NjI0MTMgMTMuNjE4IDAuODQ5NjUyWk0xNC4zNzc3IDAuNzkyMDM1QzE0LjI1NTMgMC44MTM0ODYgMTQuMDY4IDAuODUzMzE1IDE0LjAwNjYgMC44ODM4MzJDMTQuMTI1IDAuODUwMTc1IDE0LjMxMzMgMC44MTU1MjQgMTQuMzc3NyAwLjc5MjAzNVpNMTQuMTI2OCAwLjcwNzA3NEMxNC4xMDE4IDAuNzA1ODM0IDEzLjU2OTEgMC44NzY4NCAxMy42NjU4IDAuODMxMDk4QzEzLjcyOTUgMC43ODgxMSAxNC4yNjQ2IDAuNjYxNDQxIDE0LjEyNjggMC43MDcwNzRaTTE2LjE0NDMgMC43NDMyMDdDMTYuMDQyMSAwLjY5NTA5MSAxNi4yODEzIDAuNzU0OTExIDE2LjM0ODQgMC43OTY5MThDMTYuMzQyOCAwLjgwOTgwMSAxNi4xNjI3IDAuNzQ5MDkyIDE2LjE0NDMgMC43NDMyMDdaTTE1LjY1NyAwLjYxNTI3N0MxNS43ODc5IDAuNjU2MDQ4IDE1LjQ0OTMgMC42NDE4ODEgMTUuNDA5IDAuNjA2NDg4QzE1LjQwNjYgMC41OTgxMDIgMTUuNjMyIDAuNjA1Nzc1IDE1LjY1NyAwLjYxNTI3N1pNMTUuNjQxNCAwLjUzNzE1MkMxNS43NDU2IDAuNTY1OTgxIDE1LjUwOTkgMC41NTAxNDkgMTUuNDM1MyAwLjUzODEyOUMxNS40MzE3IDAuNTIwOTA2IDE1LjYyNSAwLjUzMTY2MSAxNS42NDE0IDAuNTM3MTUyWk0xNS4zMzI4IDAuMjUxOTk2QzE1LjY4NjUgMC4zMTk1NzYgMTUuMzgzNSAwLjI5NDIzOCAxNi4xNTEyIDAuMzc3OTczQzE1LjgxODUgMC4zNTA2MTQgMTYuMTI0MyAwLjQwNzYwOSAxNi4wNTg0IDAuNDEzMTI5QzE2LjAwNTkgMC40MTU4NzIgMTUuODE2OCAwLjM2Nzg5NiAxNS45MjE3IDAuNDIwOTQyQzE1Ljc4NzkgMC4zNDY3OTUgMTUuMjMyIDAuMzIwOTE5IDE1LjE5NDEgMC4zMjIzMDlIMTUuMTk1MUMxNS4xNzkxIDAuMzE4MzgxIDE1LjIyMTIgMC4yMzY4NDkgMTUuMzMyOCAwLjI1MTk5NlpNMTUuNjEwMiAwLjI1Nzg1NkMxNS42MTc3IDAuMjQ2MDg2IDE1Ljc0MTEgMC4yNTU0NjUgMTUuODcxOSAwLjI3OTM0QzE2LjAyNjggMC4zMDU5OTEgMTYuMTgyIDAuMzUzMTA5IDE2LjIyODMgMC4zNjcyMzFDMTYuMTk4NiAwLjM3MDAwNyAxNi4wMzQ4IDAuMzMyODI1IDE1Ljg3MTkgMC4zMDg2MzdDMTUuNzMzNCAwLjI4NzExMiAxNS42MDQyIDAuMjcxNjE0IDE1LjYxMDIgMC4yNTc4NTZaJztcbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgQW5jaG9yIGZyb20gJ0AvY29tcG9uZW50cy9hbmNob3IvQW5jaG9yJztcbmltcG9ydCB7IG5hdiwgbmF2X21lbnUsIG5hdl9pdGVtIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmNvbnN0IGNoaWxkcmVuID0gWydhYm91dCBtZScsICdwb3J0Zm9saW8nLCAncHJpY2UnLCAnZmFxJywgJ2NvbnRhY3RzJ10ubWFwKFxuICAoY29udGVudCkgPT4ge1xuICAgIHJldHVybiBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdsaScsXG4gICAgICBjbGFzc2VzOiBbbmF2X2l0ZW1dLFxuICAgICAgY2hpbGRyZW46IFtuZXcgQW5jaG9yKGNvbnRlbnQsIGAjJHtjb250ZW50LnNwbGl0KCcgJylbMF19YCldLFxuICAgIH0pO1xuICB9XG4pO1xuXG5jb25zdCB1bCA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAndWwnLFxuICBjbGFzc2VzOiBbbmF2X21lbnVdLFxuICBjaGlsZHJlbixcbn0pO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBOYXYgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGVsZW1lbnQ6ICduYXYnLFxuICAgICAgY2xhc3NlczogW25hdl0sXG4gICAgICBjaGlsZHJlbjogW3VsXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBIZXJvIGZyb20gJy4vc2VjdGlvbnMvaGVyby9IZXJvJztcbmltcG9ydCBBYm91dCBmcm9tICcuL3NlY3Rpb25zL2Fib3V0L0Fib3V0JztcbmltcG9ydCBQb3J0Zm9saW8gZnJvbSAnLi9zZWN0aW9ucy9wb3J0Zm9saW8vUG9ydGZvbGlvJztcbmltcG9ydCBQcmljZSBmcm9tICcuL3NlY3Rpb25zL3ByaWNlL1ByaWNlJztcbmltcG9ydCBGYXEgZnJvbSAnLi9zZWN0aW9ucy9mYXEvRmFxJztcbmltcG9ydCB7IG1haW4gfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTWFpbiBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIHByb3BzID0ge1xuICAgICAgZWxlbWVudDogJ21haW4nLFxuICAgICAgY2xhc3NlczogW21haW5dLFxuICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgbmV3IEhlcm8oKSxcbiAgICAgICAgbmV3IEFib3V0KCksXG4gICAgICAgIG5ldyBQb3J0Zm9saW8oKSxcbiAgICAgICAgbmV3IFByaWNlKCksXG4gICAgICAgIG5ldyBGYXEoKSxcbiAgICAgIF0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgeyBhYm91dCwgYWJvdXRfY29udGFpbmVyIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5pbXBvcnQgeyBjYXJkcyBhcyBjaGlsZHJlbiB9IGZyb20gJy4vY2FyZHMvY2FyZHMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBYm91dCBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIHByb3BzID0ge1xuICAgICAgaWQ6ICdhYm91dCcsXG4gICAgICBlbGVtZW50OiAnc2VjdGlvbicsXG4gICAgICBjbGFzc2VzOiBbYWJvdXRdLFxuICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgICAgY2xhc3NlczogW2Fib3V0X2NvbnRhaW5lcl0sXG4gICAgICAgICAgY2hpbGRyZW4sXG4gICAgICAgIH0pLFxuICAgICAgXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBUaXRsZSBmcm9tICdAL2NvbXBvbmVudHMvdGl0bGUvVGl0bGUnO1xuaW1wb3J0IHsgYWJvdXRfY2FyZCwgYWJvdXRfcGhvdG8sIGFib3V0X3RleHQgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGNvbnN0IGNhcmRzID0gW1xuICBuZXcgQ29tcG9uZW50KHtcbiAgICBlbGVtZW50OiAnZGl2JyxcbiAgICBjbGFzc2VzOiBbYWJvdXRfY2FyZF0sXG4gICAgY2hpbGRyZW46IFtcbiAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgY2xhc3NlczogW2Fib3V0X3Bob3RvXSxcbiAgICAgICAgdGl0bGU6ICdwaG90b2dyYXBoZXInLFxuICAgICAgfSksXG4gICAgICBuZXcgVGl0bGUoJ2gyJywgJ2Fib3V0IG1lJywgJ2RhcmsnKSxcbiAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAncCcsXG4gICAgICAgIGNvbnRlbnQ6XG4gICAgICAgICAgJ0hpISBJ4oCZbSBWZXJhLCBhIHBob3RvZ3JhcGhlciB3aXRoIDUgeWVhcnMgb2YgZXhwZXJpZW5jZS4gRm9yIG1lLCBwaG90b2dyYXBoeSBpcyBtb3JlIHRoYW4ganVzdCBhbiBpbWFnZS4gSXTigJlzIGEgd2F5IHRvIGZlZWwgdGhlIG1vbWVudCwgY2FwdHVyZSB0aGUgYXRtb3NwaGVyZSwgYW5kIGZyZWV6ZSB0aW1lLiBJIHdvcmsgd2l0aCBwZW9wbGUsIHN0b3JpZXMsIGFuZCBlbW90aW9ucy4nLFxuICAgICAgICBjbGFzc2VzOiBbYWJvdXRfdGV4dF0sXG4gICAgICB9KSxcbiAgICBdLFxuICB9KSxcbiAgbmV3IENvbXBvbmVudCh7XG4gICAgZWxlbWVudDogJ2RpdicsXG4gICAgY2xhc3NlczogW2Fib3V0X2NhcmRdLFxuICAgIGNoaWxkcmVuOiBbXG4gICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ3AnLFxuICAgICAgICBjb250ZW50OlxuICAgICAgICAgICdJIHNob290IGFsbCBhY3Jvc3MgRXVyb3BlLiBJIGxvdmUgbmF0dXJhbCBsaWdodCwgZ2VudWluZSBlbW90aW9ucywgYW5kIGJlYXV0aWZ1bCBkZXRhaWxzLiBFYWNoIHNob3QgaXMgYSBzbWFsbCBwaWVjZSBvZiBhcnQuIE15IGdvYWwgaXMgdG8gY3JlYXRlIHRpbWVsZXNzIGltYWdlcyB0aGF0IHRlbGwgeW91ciB1bmlxdWUgc3RvcnkuJyxcbiAgICAgICAgY2xhc3NlczogW2Fib3V0X3RleHRdLFxuICAgICAgfSksXG4gICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgIGNsYXNzZXM6IFthYm91dF9waG90b10sXG4gICAgICAgIHRpdGxlOiAncGhvdG9ncmFwaGVyJyxcbiAgICAgIH0pLFxuICAgIF0sXG4gIH0pLFxuICBuZXcgQ29tcG9uZW50KHtcbiAgICBlbGVtZW50OiAnZGl2JyxcbiAgICBjbGFzc2VzOiBbYWJvdXRfY2FyZF0sXG4gICAgY2hpbGRyZW46IFtcbiAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgY2xhc3NlczogW2Fib3V0X3Bob3RvXSxcbiAgICAgICAgdGl0bGU6ICdwaG90b2dyYXBoZXInLFxuICAgICAgfSksXG4gICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ3AnLFxuICAgICAgICBjb250ZW50OiAnU2VlaW5nIHdpdGggaGVhcnQuIFNob290aW5nIHdpdGggc291bC4nLFxuICAgICAgICBjbGFzc2VzOiBbYWJvdXRfdGV4dF0sXG4gICAgICB9KSxcbiAgICBdLFxuICB9KSxcbl07XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IFRpdGxlIGZyb20gJ0AvY29tcG9uZW50cy90aXRsZS9UaXRsZSc7XG5pbXBvcnQge1xuICBmYXEsXG4gIGZhcV9jb250YWluZXIsXG4gIGZhcV9oZWFkZXIsXG4gIGZhcV9oZWFkZXJfdGV4dCxcbiAgZmFxX2xpc3QsXG4gIGZhcV9pdGVtLFxuICBmYXFfaXRlbV90aXRsZSxcbiAgZmFxX2l0ZW1fdGV4dCxcbn0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5pbXBvcnQgeyBsaXN0IGFzIGxpc3RPZlF1ZXN0aW9ucyB9IGZyb20gJy4vbGlzdCc7XG5cbmNvbnN0IGxvY2FsU3RvcmFnZU9iamVjdCA9IHsgb3BlbkFjY29yZGlvbkVsZW1lbnQ6IDAgfTtcblxuZnVuY3Rpb24gY3JlYXRlRmFxSXRlbXMoZmFxTGlzdCwgeyBvcGVuQWNjb3JkaW9uRWxlbWVudCB9KSB7XG4gIGNvbnN0IG9wZW5lZCA9IG9wZW5BY2NvcmRpb25FbGVtZW50ID8/IDA7XG4gIHJldHVybiBmYXFMaXN0Lm1hcCgoeyBxdWVzdGlvbiwgYW5zd2VyIH0sIGluZGV4KSA9PiB7XG4gICAgbGV0IG9iamVjdCA9IG51bGw7XG4gICAgaWYgKGluZGV4ID09PSBvcGVuZWQpIHtcbiAgICAgIG9iamVjdCA9IHsgb3BlbjogJycgfTtcbiAgICB9XG4gICAgcmV0dXJuIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RldGFpbHMnLFxuICAgICAgbmFtZTogJ2ZhcScsXG4gICAgICBjbGFzc2VzOiBbZmFxX2l0ZW1dLFxuICAgICAgYXR0cmlidXRlczogb2JqZWN0LFxuICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgICAgZWxlbWVudDogJ3N1bW1hcnknLFxuICAgICAgICAgIGNsYXNzZXM6IFtmYXFfaXRlbV90aXRsZV0sXG4gICAgICAgICAgY29udGVudDogcXVlc3Rpb24sXG4gICAgICAgIH0pLFxuICAgICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgICBlbGVtZW50OiAncCcsXG4gICAgICAgICAgY2xhc3NlczogW2ZhcV9pdGVtX3RleHRdLFxuICAgICAgICAgIGNvbnRlbnQ6IGFuc3dlcixcbiAgICAgICAgfSksXG4gICAgICBdLFxuICAgIH0pO1xuICB9KTtcbn1cblxuY29uc3QgZmFxTGlzdCA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnZGl2JyxcbiAgY2xhc3NlczogW2ZhcV9saXN0XSxcbiAgY2hpbGRyZW46IGNyZWF0ZUZhcUl0ZW1zKGxpc3RPZlF1ZXN0aW9ucywgbG9jYWxTdG9yYWdlT2JqZWN0KSxcbn0pO1xuXG5jb25zdCBmYXFIZWFkZXIgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2hlYWRlcicsXG4gIGNsYXNzZXM6IFtmYXFfaGVhZGVyXSxcbiAgY2hpbGRyZW46IFtcbiAgICBuZXcgVGl0bGUoJ2gyJywgJ0ZyZXF1ZW50bHkgQXNrZWQgUXVlc3Rpb25zJyksXG4gICAgbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAncCcsXG4gICAgICBjbGFzc2VzOiBbZmFxX2hlYWRlcl90ZXh0XSxcbiAgICAgIGNvbnRlbnQ6ICdFdmVyeXRoaW5nIFlvdSBXYW50ZWQgdG8gQXNrIChhbmQgYSBCaXQgTW9yZSknLFxuICAgIH0pLFxuICBdLFxufSk7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEZhcSBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIHByb3BzID0ge1xuICAgICAgaWQ6ICdmYXEnLFxuICAgICAgZWxlbWVudDogJ3NlY3Rpb24nLFxuICAgICAgY2xhc3NlczogW2ZhcV0sXG4gICAgICBjaGlsZHJlbjogW1xuICAgICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgICBjbGFzc2VzOiBbZmFxX2NvbnRhaW5lcl0sXG4gICAgICAgICAgY2hpbGRyZW46IFtmYXFIZWFkZXIsIGZhcUxpc3RdLFxuICAgICAgICB9KSxcbiAgICAgIF0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImV4cG9ydCBjb25zdCBsaXN0ID0gW1xuICB7XG4gICAgcXVlc3Rpb246ICdIb3cgZG8gSSBib29rIGEgc2hvb3Q/JyxcbiAgICBhbnN3ZXI6XG4gICAgICAnU3VwZXIgc2ltcGxlIOKAkyBqdXN0IG1lc3NhZ2UgbWUgdGhyb3VnaCBhbnkgY29udmVuaWVudCBwbGF0Zm9ybSAoSW5zdGFncmFtLCBUZWxlZ3JhbSwgV2hhdHNBcHAsIG9yIHRoZSBjb250YWN0IGZvcm0gb24gdGhpcyBzaXRlKS4gV2XigJlsbCBkaXNjdXNzIHlvdXIgcHJlZmVycmVkIGRhdGUsIGNpdHksIGFuZCBzZXNzaW9uIHR5cGUuIE9uY2UgY29uZmlybWVkLCBJ4oCZbGwgcmVzZXJ2ZSB0aGUgZGF0ZSBmb3IgeW91IGFuZCBzZW5kIG92ZXIgcHJlcGFyYXRpb24gdGlwcy4nLFxuICB9LFxuICB7XG4gICAgcXVlc3Rpb246ICcgQ2FuIEkgY2hvb3NlIHRoZSBsb2NhdGlvbiBteXNlbGY/JyxcbiAgICBhbnN3ZXI6XG4gICAgICAnIEFic29sdXRlbHkhIElmIHRoZXJl4oCZcyBhIHNwZWNpYWwgcGxhY2UgeW91IGxvdmUgb3IgaGF2ZSBpbiBtaW5kIOKAlCBJ4oCZbSBoYXBweSB0byBzaG9vdCB0aGVyZS4gSWYgeW914oCZcmUgdW5zdXJlLCBJIGNhbiBzdWdnZXN0IGJlYXV0aWZ1bCBzcG90cyB3aXRoIGdyZWF0IGxpZ2h0aW5nIGFuZCBhdG1vc3BoZXJlLCB0YWlsb3JlZCB0byB5b3VyIHZpc2lvbiBhbmQgbW9vZC4nLFxuICB9LFxuICB7XG4gICAgcXVlc3Rpb246ICcgSG93IGxvbmcgZG9lcyB0aGUgc2hvb3QgdGFrZT8nLFxuICAgIGFuc3dlcjpcbiAgICAgICcgVGhhdCBkZXBlbmRzIG9uIHRoZSBwYWNrYWdlIHlvdSBjaG9vc2UuIE9uIGF2ZXJhZ2UsIHNlc3Npb25zIGxhc3QgZnJvbSAxIHRvIDQgaG91cnMuIFdl4oCZbGwgcGxhbiB0aGUgcGFjZSBhbmQgdHlwZSBvZiBzaG9vdCB0b2dldGhlciDigJQgZnJvbSByZWxheGVkIGNpdHkgc3Ryb2xscyBhbmQgbG92ZSBzdG9yaWVzIHRvIG1vcmUgZHluYW1pYyBvciBlZGl0b3JpYWwgc2Vzc2lvbnMuJyxcbiAgfSxcbiAge1xuICAgIHF1ZXN0aW9uOiAnIFdoZW4gd2lsbCBJIHJlY2VpdmUgdGhlIHBob3Rvcz8nLFxuICAgIGFuc3dlcjpcbiAgICAgICcgWW914oCZbGwgcmVjZWl2ZSB5b3VyIGVkaXRlZCBwaG90b3Mgd2l0aGluIDfigJMxNCBkYXlzLiBGb3IgZXZlbnQgYW5kIHdlZGRpbmcgc2Vzc2lvbnMg4oCUIHVwIHRvIDMwIGRheXMuIEkgZGVsaXZlciB0aGVtIGluIGEgc3R5bGlzaCBvbmxpbmUgZ2FsbGVyeSwgd2hlcmUgeW91IGNhbiBkb3dubG9hZCB0aGVtIGluIGZ1bGwgcXVhbGl0eSBvciBlYXNpbHkgc2hhcmUgd2l0aCBmcmllbmRzIGFuZCBmYW1pbHkuJyxcbiAgfSxcbiAge1xuICAgIHF1ZXN0aW9uOiAnIFdpbGwgeW91IGhlbHAgbWUgcG9zZT8nLFxuICAgIGFuc3dlcjpcbiAgICAgICcgRGVmaW5pdGVseSEgSeKAmWxsIGd1aWRlIHlvdSBnZW50bHkgdGhyb3VnaG91dCB0aGUgc2Vzc2lvbiDigJQgd2hlcmUgdG8gbG9vaywgaG93IHRvIG1vdmUsIGhvdyB0byByZWxheC4gVGhlIGdvYWwgaXMgdG8gbWFrZSB5b3UgZmVlbCBjb21mb3J0YWJsZSBhbmQgbmF0dXJhbC4gTXkgYXBwcm9hY2ggaXMgcmVsYXhlZCwgYW5kIEnigJlsbCBuZXZlciBmb3JjZSBhd2t3YXJkIHBvc2VzLiBUaGUgcmVzdWx0PyBSZWFsLCBleHByZXNzaXZlLCBhbmQgYmVhdXRpZnVsIHBob3Rvcy4nLFxuICB9LFxuICB7XG4gICAgcXVlc3Rpb246ICcgV2hhdCBzaG91bGQgSSB3ZWFyPycsXG4gICAgYW5zd2VyOlxuICAgICAgJyBBZnRlciBib29raW5nLCBJ4oCZbGwgc2VuZCB5b3UgYSBzdHlsZSBndWlkZSB3aXRoIHN1Z2dlc3Rpb25zIGZvciBjb2xvcnMsIHRleHR1cmVzLCBhbmQgY29tYmluYXRpb25zLiBUaGUgbW9zdCBpbXBvcnRhbnQgdGhpbmcgaXMgdGhhdCB5b3UgZmVlbCBjb25maWRlbnQgaW4geW91ciBvdXRmaXQuIEnigJltIGFsc28gaGFwcHkgdG8gaGVscCB5b3UgY29vcmRpbmF0ZSBsb29rcyBvciBwbGFuIHNvbWV0aGluZyBjb2hlc2l2ZSBmb3IgY291cGxlcyBvciBncm91cHMuJyxcbiAgfSxcbiAge1xuICAgIHF1ZXN0aW9uOiAnIERvIHlvdSByZXRvdWNoIHRoZSBwaG90b3M/JyxcbiAgICBhbnN3ZXI6XG4gICAgICAnIFllcywgYWxsIHBob3RvcyBhcmUgY29sb3ItY29ycmVjdGVkIGFuZCBsaWdodGx5IHJldG91Y2hlZC4gTXkgZWRpdGluZyBzdHlsZSBpcyBjbGVhbiBhbmQgbmF0dXJhbCDigJQgbm8gb3ZlcmRvbmUgZmlsdGVycyBvciBmYWtlIHNraW4uIEp1c3QgeW91LCBhdCB5b3VyIGJlc3QuIEV4dHJhIHJldG91Y2hpbmcgaXMgYXZhaWxhYmxlIHVwb24gcmVxdWVzdC4nLFxuICB9LFxuICB7XG4gICAgcXVlc3Rpb246ICcgQ2FuIEkgZ2V0IHRoZSByYXcgZmlsZXM/JyxcbiAgICBhbnN3ZXI6XG4gICAgICAnIEkgZG9u4oCZdCBkZWxpdmVyIFJBVyBmaWxlcy4gTXkgd29yayBpbmNsdWRlcyBub3Qgb25seSBzaG9vdGluZywgYnV0IGFsc28gY2FyZWZ1bCBzZWxlY3Rpb24gYW5kIGVkaXRpbmcgdG8gY3JlYXRlIGEgY29tcGxldGUgYW5kIHBvbGlzaGVkIHJlc3VsdC4gWW914oCZbGwgcmVjZWl2ZSBvbmx5IHRoZSBiZXN0IGltYWdlcywgcmVhZHkgZm9yIHByaW50aW5nLCBzaGFyaW5nLCBvciBwdWJsaXNoaW5nLicsXG4gIH0sXG5dO1xuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCB7IGhlcm9CYXIgfSBmcm9tICcuL2Jsb2Nrcy9oZXJvLWJhcic7XG5pbXBvcnQgeyBoZXJvTWFpbiB9IGZyb20gJy4vYmxvY2tzL2hlcm8tbWFpbic7XG5pbXBvcnQgeyBoZXJvUGhvdG8gfSBmcm9tICcuL2Jsb2Nrcy9oZXJvLXBob3RvJztcbmltcG9ydCB7IGhlcm9WZXJhIH0gZnJvbSAnLi9ibG9ja3MvaGVyby12ZXJhJztcblxuaW1wb3J0IHsgaGVybywgaGVyb19jb250YWluZXIsIGhlcm9fY29udGVudCB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBIZXJvIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBpZDogJ2hlcm8nLFxuICAgICAgZWxlbWVudDogJ3NlY3Rpb24nLFxuICAgICAgY2xhc3NlczogW2hlcm9dLFxuICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgICAgY2xhc3NlczogW2hlcm9fY29udGFpbmVyXSxcbiAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgaGVyb0JhcixcbiAgICAgICAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgICAgICAgY2xhc3NlczogW2hlcm9fY29udGVudF0sXG4gICAgICAgICAgICAgIGNoaWxkcmVuOiBbaGVyb01haW4sIGhlcm9QaG90bywgaGVyb1ZlcmFdLFxuICAgICAgICAgICAgfSksXG4gICAgICAgICAgXSxcbiAgICAgICAgfSksXG4gICAgICBdLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHtcbiAgaGVyb19iYXIsXG4gIGhlcm9fYmFyX3Byb21vLFxuICBoZXJvX2Jhcl9saW5lLFxuICBoZXJvX2Jhcl95ZWFyLFxufSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGNvbnN0IGhlcm9CYXIgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2RpdicsXG4gIGNsYXNzZXM6IFtoZXJvX2Jhcl0sXG4gIGNoaWxkcmVuOiBbXG4gICAgbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAncCcsXG4gICAgICBjbGFzc2VzOiBbaGVyb19iYXJfcHJvbW9dLFxuICAgICAgY29udGVudDogJ0Jlc3QgUGhvdG9ncmFwaGVyIGJ5IE1BWCcsXG4gICAgfSksXG4gICAgbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnc3BhbicsXG4gICAgICBjbGFzc2VzOiBbaGVyb19iYXJfbGluZV0sXG4gICAgfSksXG4gICAgbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAncCcsXG4gICAgICBjbGFzc2VzOiBbaGVyb19iYXJfeWVhcl0sXG4gICAgICBjb250ZW50OiAnMjAyNScsXG4gICAgfSksXG4gIF0sXG59KTtcbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgQ291bnRlciBmcm9tICdAL2NvbXBvbmVudHMvY291bnRlci9Db3VudGVyJztcbmltcG9ydCBTY3JvbGwgZnJvbSAnQC9jb21wb25lbnRzL3Njcm9sbC9TY3JvbGwnO1xuaW1wb3J0IFRpdGxlIGZyb20gJ0AvY29tcG9uZW50cy90aXRsZS9UaXRsZSc7XG5pbXBvcnQge1xuICBoZXJvX21haW4sXG4gIGhlcm9fbWFpbl9jb250ZW50LFxuICBoZXJvX21haW5fY291bnRlcnMsXG59IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgY29uc3QgaGVyb01haW4gPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2RpdicsXG4gIGNsYXNzZXM6IFtoZXJvX21haW5dLFxuICBjaGlsZHJlbjogW1xuICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbaGVyb19tYWluX2NvbnRlbnRdLFxuICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgICAgY2xhc3NlczogW2hlcm9fbWFpbl9jb3VudGVyc10sXG4gICAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICAgIG5ldyBDb3VudGVyKCcrJywgJzQ4NycsICdQaG90byBzZXNzaW9ucycpLFxuICAgICAgICAgICAgbmV3IENvdW50ZXIoJysnLCAnMzU2JywgJ1NhdGlzZmllZCBjbGllbnRzJyksXG4gICAgICAgICAgXSxcbiAgICAgICAgfSksXG4gICAgICAgIG5ldyBUaXRsZSgnaDEnLCAnUHJvZmVzc2lvbmFsIHBob3RvZ3JhcGhlcicpLFxuICAgICAgICBuZXcgVGl0bGUoJ2gzJywgJ0NhcHR1cmUgdGhlIE1vbWVudC4gVGVsbCBZb3VyIFN0b3J5LicpLFxuICAgICAgXSxcbiAgICB9KSxcbiAgICBuZXcgU2Nyb2xsKCksXG4gIF0sXG59KTtcbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG4vLyBpbXBvcnQgcGhvdG8gZnJvbSAnLi9waG90by53ZWJwJztcbmltcG9ydCB7IGhlcm9fcGhvdG8sIGhlcm9fcGhvdG9faW1nIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBjb25zdCBoZXJvUGhvdG8gPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2RpdicsXG4gIGNsYXNzZXM6IFtoZXJvX3Bob3RvXSxcbiAgY2hpbGRyZW46IFtcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgdGl0bGU6ICdUaGUgZ2lybCBpbiB0aGUgbW91bnRhaW5zJyxcbiAgICAgIGNsYXNzZXM6IFtoZXJvX3Bob3RvX2ltZ10sXG4gICAgfSksXG4gIF0sXG59KTtcbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgdmVyYSBmcm9tICcuL3ZlcmEud2VicCc7XG5pbXBvcnQgeyBoZXJvX3ZlcmEsIGhlcm9fdmVyYV9pbWcsIGhlcm9fdmVyYV90ZXh0IH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBjb25zdCBoZXJvVmVyYSA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnZGl2JyxcbiAgY2xhc3NlczogW2hlcm9fdmVyYV0sXG4gIGNoaWxkcmVuOiBbXG4gICAgbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnaW1nJyxcbiAgICAgIHNyYzogdmVyYSxcbiAgICAgIGFsdDogJ3ZlcmEnLFxuICAgICAgY2xhc3NlczogW2hlcm9fdmVyYV9pbWddLFxuICAgIH0pLFxuICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ3AnLFxuICAgICAgY29udGVudDpcbiAgICAgICAgJ0hpISBJ4oCZbSBWZXJhLCBhIHBob3RvZ3JhcGhlci4gRm9yIG1lLCBwaG90b2dyYXBoeSBpcyBtb3JlIHRoYW4ganVzdCBhbiBpbWFnZS4nLFxuICAgICAgY2xhc3NlczogW2hlcm9fdmVyYV90ZXh0XSxcbiAgICB9KSxcbiAgXSxcbn0pO1xuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBUaXRsZSBmcm9tICdAL2NvbXBvbmVudHMvdGl0bGUvVGl0bGUnO1xuaW1wb3J0IHtcbiAgcG9ydGZvbGlvLFxuICBwb3J0Zm9saW9fY29udGFpbmVyLFxuICBwb3J0Zm9saW9faGVhZGVyLFxuICBwb3J0Zm9saW9fdGV4dCxcbiAgcG9ydGZvbGlvX3NsaWRlcixcbiAgcG9ydGZvbGlvX2NsaXAsXG4gIHBvcnRmb2xpb19waG90byxcbiAgcG9ydGZvbGlvX3NsaWRlcl9sZWZ0LFxuICBwb3J0Zm9saW9fc2xpZGVyX3JpZ2h0LFxuICBtb3ZlX2xlZnQsXG4gIG1vdmVfcmlnaHQsXG4gIG1vdmVfc3RvcCxcbn0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmNvbnN0IHBob3RvcyA9IEFycmF5LmZyb20oeyBsZW5ndGg6IDEyIH0pLm1hcCgoKSA9PiB7XG4gIHJldHVybiBuZXcgQ29tcG9uZW50KHtcbiAgICBlbGVtZW50OiAnZGl2JyxcbiAgICBjbGFzc2VzOiBbcG9ydGZvbGlvX3Bob3RvXSxcbiAgICB0aXRsZTogJ1BvcnRmb2xpbyBwaG90bycsXG4gIH0pO1xufSk7XG5cbmNvbnN0IGhlYWRlciA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnaGVhZGVyJyxcbiAgY2xhc3NlczogW3BvcnRmb2xpb19oZWFkZXJdLFxuICBjaGlsZHJlbjogW1xuICAgIG5ldyBUaXRsZSgnaDInLCAnbXkgcG9ydGZvbGlvJyksXG4gICAgbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAncCcsXG4gICAgICBjb250ZW50OlxuICAgICAgICAnRXZlcnkgc2hvb3QgaXMgYSBzdG9yeS4gSGVyZSB5b3XigJlsbCBmaW5kIHBvcnRyYWl0cywgbG92ZSBzdG9yaWVzLCBmYW1pbHkgc2Vzc2lvbnMsIGFuZCBtb3JlLicsXG4gICAgICBjbGFzc2VzOiBbcG9ydGZvbGlvX3RleHRdLFxuICAgIH0pLFxuICBdLFxufSk7XG5cbmZ1bmN0aW9uIG1vdXNlRW50ZXJTbGlkZXIoeyB0YXJnZXQgfSkge1xuICBjb25zdCBpc01vYmlsZURldmljZSA9XG4gICAgL21vYmlsZXxpcGhvbmV8aXBhZHxpcG9kfGFuZHJvaWR8YmxhY2tiZXJyeXxtaW5pfHdpbmRvd3NcXHNjZXxwYWxtL2kudGVzdChcbiAgICAgIG5hdmlnYXRvci51c2VyQWdlbnRcbiAgICApO1xuICBpZiAoaXNNb2JpbGVEZXZpY2UpIHJldHVybjtcblxuICBpZiAodGFyZ2V0LmNsYXNzTGlzdC5jb250YWlucyhwb3J0Zm9saW9fc2xpZGVyX2xlZnQpKSB7XG4gICAgdGFyZ2V0Lm5leHRFbGVtZW50U2libGluZy5jbGFzc05hbWUgPSBwb3J0Zm9saW9fY2xpcCArICcgJyArIG1vdmVfbGVmdDtcbiAgfSBlbHNlIGlmICh0YXJnZXQuY2xhc3NMaXN0LmNvbnRhaW5zKHBvcnRmb2xpb19zbGlkZXJfcmlnaHQpKSB7XG4gICAgdGFyZ2V0LnByZXZpb3VzRWxlbWVudFNpYmxpbmcuY2xhc3NOYW1lID0gcG9ydGZvbGlvX2NsaXAgKyAnICcgKyBtb3ZlX3JpZ2h0O1xuICB9IGVsc2Uge1xuICAgIHRhcmdldC5jbGFzc05hbWUgPSBwb3J0Zm9saW9fY2xpcCArICcgJyArIG1vdmVfc3RvcDtcbiAgfVxufVxuXG5sZXQgeDEgPSBudWxsO1xuXG5jb25zdCBzbGlkZXIgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2RpdicsXG4gIGNsYXNzZXM6IFtwb3J0Zm9saW9fc2xpZGVyXSxcbiAgY2hpbGRyZW46IFtcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3BvcnRmb2xpb19zbGlkZXJfbGVmdF0sXG4gICAgICBldmVudDogeyBtb3VzZWVudGVyOiAoZXZlbnQpID0+IG1vdXNlRW50ZXJTbGlkZXIoZXZlbnQpIH0sXG4gICAgfSksXG4gICAgbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtwb3J0Zm9saW9fY2xpcF0sXG4gICAgICBjaGlsZHJlbjogcGhvdG9zLFxuICAgICAgZXZlbnQ6IHtcbiAgICAgICAgbW91c2VlbnRlcjogKGV2ZW50KSA9PiBtb3VzZUVudGVyU2xpZGVyKGV2ZW50KSxcbiAgICAgICAgdG91Y2hzdGFydDogKGV2ZW50KSA9PiB7XG4gICAgICAgICAgeDEgPSBldmVudC50b3VjaGVzWzBdLmNsaWVudFg7XG4gICAgICAgIH0sXG4gICAgICAgIHRvdWNobW92ZTogKGV2ZW50KSA9PiB7XG4gICAgICAgICAgY29uc3QgZWxlbWVudCA9IGV2ZW50LmN1cnJlbnRUYXJnZXQ7XG4gICAgICAgICAgY29uc3QgY3VycmVudExlZnQgPSBwYXJzZUludCh3aW5kb3cuZ2V0Q29tcHV0ZWRTdHlsZShlbGVtZW50KS5sZWZ0KTtcbiAgICAgICAgICBsZXQgeDIgPSBldmVudC50b3VjaGVzWzBdLmNsaWVudFg7XG4gICAgICAgICAgbGV0IHhEaWZmID0geDIgLSB4MTtcbiAgICAgICAgICBlbGVtZW50LnN0eWxlLmxlZnQgPSBjdXJyZW50TGVmdCArIHhEaWZmICsgJ3B4JztcbiAgICAgICAgICAvLyAoKHgxID0gbnVsbCksICh4MiA9IG51bGwpKTtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSksXG4gICAgbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtwb3J0Zm9saW9fc2xpZGVyX3JpZ2h0XSxcbiAgICAgIGV2ZW50OiB7IG1vdXNlZW50ZXI6IChldmVudCkgPT4gbW91c2VFbnRlclNsaWRlcihldmVudCkgfSxcbiAgICB9KSxcbiAgXSxcbn0pO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBQb3J0Zm9saW8gZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGlkOiAncG9ydGZvbGlvJyxcbiAgICAgIGVsZW1lbnQ6ICdzZWN0aW9uJyxcbiAgICAgIGNsYXNzZXM6IFtwb3J0Zm9saW9dLFxuICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgICAgY2xhc3NlczogW3BvcnRmb2xpb19jb250YWluZXJdLFxuICAgICAgICAgIGNoaWxkcmVuOiBbaGVhZGVyLCBzbGlkZXJdLFxuICAgICAgICB9KSxcbiAgICAgIF0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnQC9jb21wb25lbnRzL3RpdGxlL1RpdGxlJztcbmltcG9ydCB7XG4gIHByaWNlLFxuICBwcmljZV9jb250YWluZXIsXG4gIHByaWNlX2hlYWRlcixcbiAgcHJpY2VfdGV4dCxcbiAgcHJpY2VfY2FyZHMsXG59IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5pbXBvcnQgQ2FyZCBmcm9tICdAL2NvbXBvbmVudHMvY2FyZC9DYXJkJztcbmltcG9ydCB7IGNhcmRzIH0gZnJvbSAnLi9jYXJkcyc7XG5cbmNvbnN0IGhlYWRlciA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnaGVhZGVyJyxcbiAgY2xhc3NlczogW3ByaWNlX2hlYWRlcl0sXG4gIGNoaWxkcmVuOiBbXG4gICAgbmV3IFRpdGxlKCdoMicsICdQYWNrYWdlcyAmIFByaWNpbmcnLCAnZGFyaycpLFxuICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ3AnLFxuICAgICAgY2xhc3NlczogW3ByaWNlX3RleHRdLFxuICAgICAgY29udGVudDpcbiAgICAgICAgJ0Nob29zZSB0aGUgcGFja2FnZSB0aGF0IHN1aXRzIHlvdXIgc3RvcnkuIEFsbCBvcHRpb25zIGFyZSBjdXN0b21pemFibGUgdG8geW91ciBuZWVkcy4nLFxuICAgIH0pLFxuICBdLFxufSk7XG5cbmNvbnN0IHByaWNlQ2FyZHMgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2RpdicsXG4gIGNsYXNzZXM6IFtwcmljZV9jYXJkc10sXG4gIGNoaWxkcmVuOiBjYXJkcy5tYXAoKGNhcmQpID0+IHtcbiAgICByZXR1cm4gbmV3IENhcmQoY2FyZCk7XG4gIH0pLFxufSk7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFByaWNlIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBpZDogJ3ByaWNlJyxcbiAgICAgIGVsZW1lbnQ6ICdzZWN0aW9uJyxcbiAgICAgIGNsYXNzZXM6IFtwcmljZV0sXG4gICAgICBjaGlsZHJlbjogW1xuICAgICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgICBjbGFzc2VzOiBbcHJpY2VfY29udGFpbmVyXSxcbiAgICAgICAgICBjaGlsZHJlbjogW2hlYWRlciwgcHJpY2VDYXJkc10sXG4gICAgICAgIH0pLFxuICAgICAgXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiZXhwb3J0IGNvbnN0IGNhcmRzID0gW1xuICB7XG4gICAgdGl0bGU6ICdNaW5pJyxcbiAgICBpdGVtczogW1xuICAgICAgJ1VwIHRvIDEgaG91ciBvZiBzaG9vdGluZycsXG4gICAgICAnMSBvdXRmaXQgLyAxIGxvY2F0aW9uJyxcbiAgICAgICcyMCBlZGl0ZWQgcGhvdG9zJyxcbiAgICAgICdPbmxpbmUgZ2FsbGVyeScsXG4gICAgICAnRGVsaXZlcnkgd2l0aGluIDcgZGF5cycsXG4gICAgXSxcbiAgICBjb3N0OiAn4oKsMTUwJyxcbiAgICB0ZXh0OiAnRm9yIHNob3J0IHNlc3Npb25zIGFuZCBxdWljayByZXN1bHRzJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnQ2xhc3NpYycsXG4gICAgaXRlbXM6IFtcbiAgICAgICdVcCB0byAyIGhvdXJzIG9mIHNob290aW5nJyxcbiAgICAgICcyIG91dGZpdHMgLyAyIGxvY2F0aW9ucycsXG4gICAgICAnNDArIGVkaXRlZCBwaG90b3MnLFxuICAgICAgJ09ubGluZSBnYWxsZXJ5JyxcbiAgICAgICdQcmUtc2hvb3QgY29uc3VsdGF0aW9uJyxcbiAgICAgICdQb3NpbmcgZ3VpZGFuY2UnLFxuICAgICAgJ0RlbGl2ZXJ5IHdpdGhpbiAxMCBkYXlzJyxcbiAgICBdLFxuICAgIGNvc3Q6ICfigqwyODAnLFxuICAgIHRleHQ6ICdQZXJmZWN0IGZvciBjb3VwbGVzLCBwb3J0cmFpdHMsIG9yIGxpZmVzdHlsZScsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1N0b3J5JyxcbiAgICBpdGVtczogW1xuICAgICAgJ1VwIHRvIDQgaG91cnMgb2Ygc2hvb3RpbmcnLFxuICAgICAgJzPigJM0IG91dGZpdHMgYW5kIGxvY2F0aW9ucycsXG4gICAgICAnODArIGVkaXRlZCBwaG90b3MnLFxuICAgICAgJ09ubGluZSBnYWxsZXJ5ICsgYmFja3VwIGxpbmsnLFxuICAgICAgJ0N1c3RvbSByb3V0ZSBwbGFubmluZycsXG4gICAgICAnTW9vZGJvYXJkIGFuZCBzdHlsaW5nIGhlbHAnLFxuICAgICAgJ0luY2x1ZGVzIGJyZWFrcyBhbmQgdHJhdmVsIHRpbWUnLFxuICAgICAgJ0RlbGl2ZXJ5IHdpdGhpbiAxNCBkYXlzJyxcbiAgICBdLFxuICAgIGNvc3Q6ICfigqw0NTAnLFxuICAgIHRleHQ6ICdGb3Igd2hlbiB5b3Ugd2FudCB0byBjYXB0dXJlIGV2ZXJ5dGhpbmcnLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdXZWRkaW5nJyxcbiAgICBpdGVtczogW1xuICAgICAgJ1VwIHRvIDggaG91cnMgb2Ygc2hvb3RpbmcnLFxuICAgICAgJ0FsbCBrZXkgbW9tZW50cyBjb3ZlcmVkJyxcbiAgICAgICcyNTArIGFydGlzdGljYWxseSBlZGl0ZWQgcGhvdG9zJyxcbiAgICAgICdDdXN0b20gdGltZWxpbmUgcGxhbm5pbmcnLFxuICAgICAgJ09ubGluZSBnYWxsZXJ5ICsgVVNCIGRyaXZlJyxcbiAgICAgICdEZWxpdmVyeSB3aXRoaW4gMjEgZGF5cycsXG4gICAgICAnRXh0cmFzOiBwaG90byBhbGJ1bSwgcHJpbnRzJyxcbiAgICAgICdPcHRpb25hbCBzZWNvbmQtZGF5IHNob290JyxcbiAgICBdLFxuICAgIGNvc3Q6ICfigqw5MDAnLFxuICAgIHRleHQ6ICdGdWxsLWRheSBvciBwYXJ0aWFsIHdlZGRpbmcgY292ZXJhZ2UnLFxuICB9LFxuXTtcbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxudmFyIF8xID0gXCJzcmMtYXBwLWFib3V0XCI7XG52YXIgXzIgPSBcInNyYy1hcHAtYWJvdXRfY2FyZFwiO1xudmFyIF8zID0gXCJzcmMtYXBwLWFib3V0X2NvbnRhaW5lclwiO1xudmFyIF80ID0gXCJzcmMtYXBwLWFib3V0X3Bob3RvXCI7XG52YXIgXzUgPSBcInNyYy1hcHAtYWJvdXRfdGV4dFwiO1xudmFyIF82ID0gXCJzcmMtYXBwLWFuY2hvclwiO1xudmFyIF83ID0gXCJzcmMtYXBwLWFwcFwiO1xudmFyIF84ID0gXCJzcmMtYXBwLWJ1cmdlclwiO1xudmFyIF85ID0gXCJzcmMtYXBwLWJ1cmdlcl9hY3RpdmVcIjtcbnZhciBfYSA9IFwic3JjLWFwcC1idXJnZXJfYnRtX2xpbmVcIjtcbnZhciBfYiA9IFwic3JjLWFwcC1idXJnZXJfdG9wX2xpbmVcIjtcbnZhciBfYyA9IFwic3JjLWFwcC1idXR0b25cIjtcbnZhciBfZCA9IFwic3JjLWFwcC1jb3VudGVyXCI7XG52YXIgX2UgPSBcInNyYy1hcHAtY291bnRlcl9jaGFyXCI7XG52YXIgX2YgPSBcInNyYy1hcHAtY291bnRlcl9pbm5lclwiO1xudmFyIF8xMCA9IFwic3JjLWFwcC1jb3VudGVyX2lubmVyX251bWJlclwiO1xudmFyIF8xMSA9IFwic3JjLWFwcC1jb3VudGVyX2lubmVyX3RleHRcIjtcbnZhciBfMTIgPSBcInNyYy1hcHAtZmFxXCI7XG52YXIgXzEzID0gXCJzcmMtYXBwLWZhcV9jb250YWluZXJcIjtcbnZhciBfMTQgPSBcInNyYy1hcHAtZmFxX2hlYWRlclwiO1xudmFyIF8xNSA9IFwic3JjLWFwcC1mYXFfaGVhZGVyX3RleHRcIjtcbnZhciBfMTYgPSBcInNyYy1hcHAtZmFxX2l0ZW1cIjtcbnZhciBfMTcgPSBcInNyYy1hcHAtZmFxX2l0ZW1fdGV4dFwiO1xudmFyIF8xOCA9IFwic3JjLWFwcC1mYXFfaXRlbV90aXRsZVwiO1xudmFyIF8xOSA9IFwic3JjLWFwcC1mYXFfbGlzdFwiO1xudmFyIF8xYSA9IFwic3JjLWFwcC1mb290ZXJcIjtcbnZhciBfMWIgPSBcInNyYy1hcHAtZm9ybVwiO1xudmFyIF8xYyA9IFwic3JjLWFwcC1mb3JtX2NvbnRhaW5lclwiO1xudmFyIF8xZCA9IFwic3JjLWFwcC1oZWFkZXJcIjtcbnZhciBfMWUgPSBcInNyYy1hcHAtaGVhZGVyX2NvbnRhaW5lclwiO1xudmFyIF8xZiA9IFwic3JjLWFwcC1oZXJvXCI7XG52YXIgXzIwID0gXCJzcmMtYXBwLWhlcm9fYmFyXCI7XG52YXIgXzIxID0gXCJzcmMtYXBwLWhlcm9fYmFyX2xpbmVcIjtcbnZhciBfMjIgPSBcInNyYy1hcHAtaGVyb19iYXJfcHJvbW9cIjtcbnZhciBfMjMgPSBcInNyYy1hcHAtaGVyb19iYXJfeWVhclwiO1xudmFyIF8yNCA9IFwic3JjLWFwcC1oZXJvX2NvbnRhaW5lclwiO1xudmFyIF8yNSA9IFwic3JjLWFwcC1oZXJvX2NvbnRlbnRcIjtcbnZhciBfMjYgPSBcInNyYy1hcHAtaGVyb19tYWluXCI7XG52YXIgXzI3ID0gXCJzcmMtYXBwLWhlcm9fbWFpbl9jb250ZW50XCI7XG52YXIgXzI4ID0gXCJzcmMtYXBwLWhlcm9fbWFpbl9jb3VudGVyc1wiO1xudmFyIF8yOSA9IFwic3JjLWFwcC1oZXJvX3Bob3RvXCI7XG52YXIgXzJhID0gXCJzcmMtYXBwLWhlcm9fcGhvdG9faW1nXCI7XG52YXIgXzJiID0gXCJzcmMtYXBwLWhlcm9fdmVyYVwiO1xudmFyIF8yYyA9IFwic3JjLWFwcC1oZXJvX3ZlcmFfaW1nXCI7XG52YXIgXzJkID0gXCJzcmMtYXBwLWhlcm9fdmVyYV90ZXh0XCI7XG52YXIgXzJlID0gXCJzcmMtYXBwLWlucHV0XCI7XG52YXIgXzJmID0gXCJzcmMtYXBwLWxpbmtzX2NvbnRhaW5lclwiO1xudmFyIF8zMCA9IFwic3JjLWFwcC1sb2dvXCI7XG52YXIgXzMxID0gXCJzcmMtYXBwLWxvZ29fcGF0aFwiO1xudmFyIF8zMiA9IFwic3JjLWFwcC1sb2dvX3N2Z1wiO1xudmFyIF8zMyA9IFwic3JjLWFwcC1tYWluXCI7XG52YXIgXzM0ID0gXCJzcmMtYXBwLW1haW5fcGFnZVwiO1xudmFyIF8zNSA9IFwic3JjLWFwcC1tb3ZlX2xlZnRcIjtcbnZhciBfMzYgPSBcInNyYy1hcHAtbW92ZV9yaWdodFwiO1xudmFyIF8zNyA9IFwic3JjLWFwcC1tb3ZlX3N0b3BcIjtcbnZhciBfMzggPSBcInNyYy1hcHAtbmF2XCI7XG52YXIgXzM5ID0gXCJzcmMtYXBwLW5hdl9pdGVtXCI7XG52YXIgXzNhID0gXCJzcmMtYXBwLW5hdl9tZW51XCI7XG52YXIgXzNiID0gXCJzcmMtYXBwLW5hdl9vcGVuXCI7XG52YXIgXzNjID0gXCJzcmMtYXBwLW9wYWNpdHlfMVwiO1xudmFyIF8zZCA9IFwic3JjLWFwcC1wb3J0Zm9saW9cIjtcbnZhciBfM2UgPSBcInNyYy1hcHAtcG9ydGZvbGlvX2NsaXBcIjtcbnZhciBfM2YgPSBcInNyYy1hcHAtcG9ydGZvbGlvX2NvbnRhaW5lclwiO1xudmFyIF80MCA9IFwic3JjLWFwcC1wb3J0Zm9saW9faGVhZGVyXCI7XG52YXIgXzQxID0gXCJzcmMtYXBwLXBvcnRmb2xpb19waG90b1wiO1xudmFyIF80MiA9IFwic3JjLWFwcC1wb3J0Zm9saW9fc2xpZGVyXCI7XG52YXIgXzQzID0gXCJzcmMtYXBwLXBvcnRmb2xpb19zbGlkZXJfbGVmdFwiO1xudmFyIF80NCA9IFwic3JjLWFwcC1wb3J0Zm9saW9fc2xpZGVyX3JpZ2h0XCI7XG52YXIgXzQ1ID0gXCJzcmMtYXBwLXBvcnRmb2xpb190ZXh0XCI7XG52YXIgXzQ2ID0gXCJzcmMtYXBwLXByaWNlXCI7XG52YXIgXzQ3ID0gXCJzcmMtYXBwLXByaWNlX2NhcmRcIjtcbnZhciBfNDggPSBcInNyYy1hcHAtcHJpY2VfY2FyZF9ib3R0b21cIjtcbnZhciBfNDkgPSBcInNyYy1hcHAtcHJpY2VfY2FyZF9saXN0XCI7XG52YXIgXzRhID0gXCJzcmMtYXBwLXByaWNlX2NhcmRfbGlzdF9pdGVtXCI7XG52YXIgXzRiID0gXCJzcmMtYXBwLXByaWNlX2NhcmRfdGV4dFwiO1xudmFyIF80YyA9IFwic3JjLWFwcC1wcmljZV9jYXJkX3RvcFwiO1xudmFyIF80ZCA9IFwic3JjLWFwcC1wcmljZV9jYXJkc1wiO1xudmFyIF80ZSA9IFwic3JjLWFwcC1wcmljZV9jb250YWluZXJcIjtcbnZhciBfNGYgPSBcInNyYy1hcHAtcHJpY2VfaGVhZGVyXCI7XG52YXIgXzUwID0gXCJzcmMtYXBwLXByaWNlX3RleHRcIjtcbnZhciBfNTEgPSBcInNyYy1hcHAtc2Nyb2xsXCI7XG52YXIgXzUyID0gXCJzcmMtYXBwLXNjcm9sbF9hcnJvd1wiO1xudmFyIF81MyA9IFwic3JjLWFwcC1zY3JvbGxfdGV4dFwiO1xudmFyIF81NCA9IFwic3JjLWFwcC10aXRsZVwiO1xudmFyIF81NSA9IFwic3JjLWFwcC10aXRsZV9oMVwiO1xudmFyIF81NiA9IFwic3JjLWFwcC10aXRsZV9oMlwiO1xudmFyIF81NyA9IFwic3JjLWFwcC10aXRsZV9oMl9kYXJrXCI7XG52YXIgXzU4ID0gXCJzcmMtYXBwLXRpdGxlX2gzXCI7XG52YXIgXzU5ID0gXCJzcmMtYXBwLXRpdGxlX2gzX2RhcmtcIjtcbnZhciBfNWEgPSBcInNyYy1hcHAtdGl0bGVfaDRcIjtcbnZhciBfNWIgPSBcInNyYy1hcHAtdGl0bGVfaDRfZGFya1wiO1xuZXhwb3J0IHsgXzEgYXMgXCJhYm91dFwiLCBfMiBhcyBcImFib3V0X2NhcmRcIiwgXzMgYXMgXCJhYm91dF9jb250YWluZXJcIiwgXzQgYXMgXCJhYm91dF9waG90b1wiLCBfNSBhcyBcImFib3V0X3RleHRcIiwgXzYgYXMgXCJhbmNob3JcIiwgXzcgYXMgXCJhcHBcIiwgXzggYXMgXCJidXJnZXJcIiwgXzkgYXMgXCJidXJnZXJfYWN0aXZlXCIsIF9hIGFzIFwiYnVyZ2VyX2J0bV9saW5lXCIsIF9iIGFzIFwiYnVyZ2VyX3RvcF9saW5lXCIsIF9jIGFzIFwiYnV0dG9uXCIsIF9kIGFzIFwiY291bnRlclwiLCBfZSBhcyBcImNvdW50ZXJfY2hhclwiLCBfZiBhcyBcImNvdW50ZXJfaW5uZXJcIiwgXzEwIGFzIFwiY291bnRlcl9pbm5lcl9udW1iZXJcIiwgXzExIGFzIFwiY291bnRlcl9pbm5lcl90ZXh0XCIsIF8xMiBhcyBcImZhcVwiLCBfMTMgYXMgXCJmYXFfY29udGFpbmVyXCIsIF8xNCBhcyBcImZhcV9oZWFkZXJcIiwgXzE1IGFzIFwiZmFxX2hlYWRlcl90ZXh0XCIsIF8xNiBhcyBcImZhcV9pdGVtXCIsIF8xNyBhcyBcImZhcV9pdGVtX3RleHRcIiwgXzE4IGFzIFwiZmFxX2l0ZW1fdGl0bGVcIiwgXzE5IGFzIFwiZmFxX2xpc3RcIiwgXzFhIGFzIFwiZm9vdGVyXCIsIF8xYiBhcyBcImZvcm1cIiwgXzFjIGFzIFwiZm9ybV9jb250YWluZXJcIiwgXzFkIGFzIFwiaGVhZGVyXCIsIF8xZSBhcyBcImhlYWRlcl9jb250YWluZXJcIiwgXzFmIGFzIFwiaGVyb1wiLCBfMjAgYXMgXCJoZXJvX2JhclwiLCBfMjEgYXMgXCJoZXJvX2Jhcl9saW5lXCIsIF8yMiBhcyBcImhlcm9fYmFyX3Byb21vXCIsIF8yMyBhcyBcImhlcm9fYmFyX3llYXJcIiwgXzI0IGFzIFwiaGVyb19jb250YWluZXJcIiwgXzI1IGFzIFwiaGVyb19jb250ZW50XCIsIF8yNiBhcyBcImhlcm9fbWFpblwiLCBfMjcgYXMgXCJoZXJvX21haW5fY29udGVudFwiLCBfMjggYXMgXCJoZXJvX21haW5fY291bnRlcnNcIiwgXzI5IGFzIFwiaGVyb19waG90b1wiLCBfMmEgYXMgXCJoZXJvX3Bob3RvX2ltZ1wiLCBfMmIgYXMgXCJoZXJvX3ZlcmFcIiwgXzJjIGFzIFwiaGVyb192ZXJhX2ltZ1wiLCBfMmQgYXMgXCJoZXJvX3ZlcmFfdGV4dFwiLCBfMmUgYXMgXCJpbnB1dFwiLCBfMmYgYXMgXCJsaW5rc19jb250YWluZXJcIiwgXzMwIGFzIFwibG9nb1wiLCBfMzEgYXMgXCJsb2dvX3BhdGhcIiwgXzMyIGFzIFwibG9nb19zdmdcIiwgXzMzIGFzIFwibWFpblwiLCBfMzQgYXMgXCJtYWluX3BhZ2VcIiwgXzM1IGFzIFwibW92ZV9sZWZ0XCIsIF8zNiBhcyBcIm1vdmVfcmlnaHRcIiwgXzM3IGFzIFwibW92ZV9zdG9wXCIsIF8zOCBhcyBcIm5hdlwiLCBfMzkgYXMgXCJuYXZfaXRlbVwiLCBfM2EgYXMgXCJuYXZfbWVudVwiLCBfM2IgYXMgXCJuYXZfb3BlblwiLCBfM2MgYXMgXCJvcGFjaXR5XzFcIiwgXzNkIGFzIFwicG9ydGZvbGlvXCIsIF8zZSBhcyBcInBvcnRmb2xpb19jbGlwXCIsIF8zZiBhcyBcInBvcnRmb2xpb19jb250YWluZXJcIiwgXzQwIGFzIFwicG9ydGZvbGlvX2hlYWRlclwiLCBfNDEgYXMgXCJwb3J0Zm9saW9fcGhvdG9cIiwgXzQyIGFzIFwicG9ydGZvbGlvX3NsaWRlclwiLCBfNDMgYXMgXCJwb3J0Zm9saW9fc2xpZGVyX2xlZnRcIiwgXzQ0IGFzIFwicG9ydGZvbGlvX3NsaWRlcl9yaWdodFwiLCBfNDUgYXMgXCJwb3J0Zm9saW9fdGV4dFwiLCBfNDYgYXMgXCJwcmljZVwiLCBfNDcgYXMgXCJwcmljZV9jYXJkXCIsIF80OCBhcyBcInByaWNlX2NhcmRfYm90dG9tXCIsIF80OSBhcyBcInByaWNlX2NhcmRfbGlzdFwiLCBfNGEgYXMgXCJwcmljZV9jYXJkX2xpc3RfaXRlbVwiLCBfNGIgYXMgXCJwcmljZV9jYXJkX3RleHRcIiwgXzRjIGFzIFwicHJpY2VfY2FyZF90b3BcIiwgXzRkIGFzIFwicHJpY2VfY2FyZHNcIiwgXzRlIGFzIFwicHJpY2VfY29udGFpbmVyXCIsIF80ZiBhcyBcInByaWNlX2hlYWRlclwiLCBfNTAgYXMgXCJwcmljZV90ZXh0XCIsIF81MSBhcyBcInNjcm9sbFwiLCBfNTIgYXMgXCJzY3JvbGxfYXJyb3dcIiwgXzUzIGFzIFwic2Nyb2xsX3RleHRcIiwgXzU0IGFzIFwidGl0bGVcIiwgXzU1IGFzIFwidGl0bGVfaDFcIiwgXzU2IGFzIFwidGl0bGVfaDJcIiwgXzU3IGFzIFwidGl0bGVfaDJfZGFya1wiLCBfNTggYXMgXCJ0aXRsZV9oM1wiLCBfNTkgYXMgXCJ0aXRsZV9oM19kYXJrXCIsIF81YSBhcyBcInRpdGxlX2g0XCIsIF81YiBhcyBcInRpdGxlX2g0X2RhcmtcIiB9XG4iLCJleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiAoKSB7XG4gIGxldCBkaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgZGl2LnN0eWxlLm92ZXJmbG93WSA9ICdzY3JvbGwnO1xuICBkaXYuc3R5bGUud2lkdGggPSAnNTBweCc7XG4gIGRpdi5zdHlsZS5oZWlnaHQgPSAnNTBweCc7XG4gIGRvY3VtZW50LmJvZHkuYXBwZW5kKGRpdik7XG4gIGxldCBzY3JvbGxXaWR0aCA9IGRpdi5vZmZzZXRXaWR0aCAtIGRpdi5jbGllbnRXaWR0aDtcbiAgZGl2LnJlbW92ZSgpO1xuICByZXR1cm4gc2Nyb2xsV2lkdGg7XG59XG4iLCJpbXBvcnQgZ2V0U2Nyb2xsV2lkdGggZnJvbSAnQC91dGlscy9nZXRTY3JvbGxXaWR0aCc7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uICgpIHtcbiAgaWYgKGRvY3VtZW50LmJvZHkuc3R5bGUub3ZlcmZsb3cgPT09ICdoaWRkZW4nKSB7XG4gICAgZG9jdW1lbnQuYm9keS5zdHlsZS5vdmVyZmxvdyA9ICcnO1xuICAgIGRvY3VtZW50LmJvZHkuc3R5bGUubWFyZ2luUmlnaHQgPSBgMHB4YDtcbiAgfSBlbHNlIHtcbiAgICBkb2N1bWVudC5ib2R5LnN0eWxlLm92ZXJmbG93ID0gJ2hpZGRlbic7XG4gICAgZG9jdW1lbnQuYm9keS5zdHlsZS5tYXJnaW5SaWdodCA9IGAke2dldFNjcm9sbFdpZHRoKCl9cHhgO1xuICB9XG4gIHJldHVybiBkb2N1bWVudC5ib2R5O1xufVxuIiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18uZyA9IChmdW5jdGlvbigpIHtcblx0aWYgKHR5cGVvZiBnbG9iYWxUaGlzID09PSAnb2JqZWN0JykgcmV0dXJuIGdsb2JhbFRoaXM7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIHRoaXMgfHwgbmV3IEZ1bmN0aW9uKCdyZXR1cm4gdGhpcycpKCk7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHRpZiAodHlwZW9mIHdpbmRvdyA9PT0gJ29iamVjdCcpIHJldHVybiB3aW5kb3c7XG5cdH1cbn0pKCk7IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsInZhciBzY3JpcHRVcmw7XG5pZiAoX193ZWJwYWNrX3JlcXVpcmVfXy5nLmltcG9ydFNjcmlwdHMpIHNjcmlwdFVybCA9IF9fd2VicGFja19yZXF1aXJlX18uZy5sb2NhdGlvbiArIFwiXCI7XG52YXIgZG9jdW1lbnQgPSBfX3dlYnBhY2tfcmVxdWlyZV9fLmcuZG9jdW1lbnQ7XG5pZiAoIXNjcmlwdFVybCAmJiBkb2N1bWVudCkge1xuXHRpZiAoZG9jdW1lbnQuY3VycmVudFNjcmlwdCAmJiBkb2N1bWVudC5jdXJyZW50U2NyaXB0LnRhZ05hbWUudG9VcHBlckNhc2UoKSA9PT0gJ1NDUklQVCcpXG5cdFx0c2NyaXB0VXJsID0gZG9jdW1lbnQuY3VycmVudFNjcmlwdC5zcmM7XG5cdGlmICghc2NyaXB0VXJsKSB7XG5cdFx0dmFyIHNjcmlwdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZShcInNjcmlwdFwiKTtcblx0XHRpZihzY3JpcHRzLmxlbmd0aCkge1xuXHRcdFx0dmFyIGkgPSBzY3JpcHRzLmxlbmd0aCAtIDE7XG5cdFx0XHR3aGlsZSAoaSA+IC0xICYmICghc2NyaXB0VXJsIHx8ICEvXmh0dHAocz8pOi8udGVzdChzY3JpcHRVcmwpKSkgc2NyaXB0VXJsID0gc2NyaXB0c1tpLS1dLnNyYztcblx0XHR9XG5cdH1cbn1cbi8vIFdoZW4gc3VwcG9ydGluZyBicm93c2VycyB3aGVyZSBhbiBhdXRvbWF0aWMgcHVibGljUGF0aCBpcyBub3Qgc3VwcG9ydGVkIHlvdSBtdXN0IHNwZWNpZnkgYW4gb3V0cHV0LnB1YmxpY1BhdGggbWFudWFsbHkgdmlhIGNvbmZpZ3VyYXRpb25cbi8vIG9yIHBhc3MgYW4gZW1wdHkgc3RyaW5nIChcIlwiKSBhbmQgc2V0IHRoZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB2YXJpYWJsZSBmcm9tIHlvdXIgY29kZSB0byB1c2UgeW91ciBvd24gbG9naWMuXG5pZiAoIXNjcmlwdFVybCkgdGhyb3cgbmV3IEVycm9yKFwiQXV0b21hdGljIHB1YmxpY1BhdGggaXMgbm90IHN1cHBvcnRlZCBpbiB0aGlzIGJyb3dzZXJcIik7XG5zY3JpcHRVcmwgPSBzY3JpcHRVcmwucmVwbGFjZSgvXmJsb2I6LywgXCJcIikucmVwbGFjZSgvIy4qJC8sIFwiXCIpLnJlcGxhY2UoL1xcPy4qJC8sIFwiXCIpLnJlcGxhY2UoL1xcL1teXFwvXSskLywgXCIvXCIpO1xuX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gc2NyaXB0VXJsOyIsImltcG9ydCBBcHAgZnJvbSAnLi9hcHAvQXBwJztcbmltcG9ydCB7IG9wYWNpdHlfMSB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5jb25zdCBhcHAgPSBuZXcgQXBwKCk7XG5kb2N1bWVudC5ib2R5LmFwcGVuZChhcHAuZWxlbWVudCk7XG5zZXRUaW1lb3V0KCgpID0+IHtcbiAgYXBwLmVsZW1lbnQuY2xhc3NMaXN0LmFkZChvcGFjaXR5XzEpO1xuICAvLyBjb25zb2xlLmxvZyhcbiAgLy8gICAnXFx4MWJbMzZtJXNcXHgxYlswbScsXG4gIC8vICAgJyBBbGwgSFRNTCBlbGVtZW50cyBvZiB0aGlzIHdlYnNpdGUgd2VyZSBjcmVhdGVkIHVzaW5nIGBjcmVhdGVFbGVtZW50KClgLCB3aGljaCBpcyB3aHkgdGhlIGBpbmRleC5odG1sYCBmaWxlIGlzIGVtcHR5LiBUbyBjaGVjayB0aGUgdmFsaWRpdHkgb2YgdGhlIEhUTUwgbWFya3VwLCBpdCBpcyBsb2dnZWQgaW4gdGhlIGNvbnNvbGUuIENsaWNrIFwiQ29weVwiIGF0IHRoZSBib3R0b20gYW5kIHBhc3RlIGl0IGludG8gYSB2YWxpZGF0b3IuJ1xuICAvLyApO1xuXG4gIC8vIGNvbnN0IHN0ciA9IG5ldyBYTUxTZXJpYWxpemVyKCkuc2VyaWFsaXplVG9TdHJpbmcoZG9jdW1lbnQpO1xuICAvLyBjb25zb2xlLmxvZyhzdHIpO1xufSwgNjAwKTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==