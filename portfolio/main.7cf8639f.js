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
/* harmony import */ var _utils_openModalWindow__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/utils/openModalWindow */ "./src/app/utils/openModalWindow.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");




class Button extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    content = 'book now',
    type = 'button',
    event = { click: () => (0,_utils_openModalWindow__WEBPACK_IMPORTED_MODULE_1__["default"])() },
    modifier = '',
    classes = `${_styles_modules__WEBPACK_IMPORTED_MODULE_2__.button}${modifier && '_' + modifier}`
  ) {
    super({ element: 'button', type, event, content, classes });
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






class Form extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_4__.form_container],
    }
  ) {
    super(props);
    this.appendChildren([this.createTitle(), this.createFormBlank()]);
  }

  createInputName() {
    const inputName = new _components_input_Input__WEBPACK_IMPORTED_MODULE_2__["default"]('text', 'your name');
    inputName.element.name = 'name';
    inputName.element.autocomplete = 'on';
    return inputName;
  }

  createInputPhone() {
    const inputPhone = new _components_input_Input__WEBPACK_IMPORTED_MODULE_2__["default"]('tel', '+1');
    inputPhone.element.name = 'phone';
    inputPhone.element.autocomplete = 'on';
    inputPhone.element.inputmode = 'tel';
    return inputPhone;
  }

  creatButton() {
    return new _components_button_Button__WEBPACK_IMPORTED_MODULE_3__["default"]();
  }

  createFormBlank() {
    const formBlank = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'form',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_4__.form],
      children: [
        this.createInputName(),
        this.createInputPhone(),
        this.creatButton(),
      ],
    });
    return formBlank;
  }

  createTitle() {
    const title = new _components_title_Title__WEBPACK_IMPORTED_MODULE_1__["default"](
      'h3',
      'Like my portfolio? Sign up for a shoot!',
      'dark'
    );
    return title;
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





function createFaqItems(faqList) {
  const opened = localStorage.getItem('openAccordionElement') ?? 0;

  return faqList.map(({ question, answer }, index) => {
    return new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'details',
      name: 'faq',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.faq_item],
      attributes: index === +opened ? { open: '' } : null,
      event: {
        click: () => {
          const localStorageValue = +localStorage.getItem(
            'openAccordionElement'
          );
          if (index === localStorageValue) {
            localStorage.setItem('openAccordionElement', null);
          } else {
            localStorage.setItem('openAccordionElement', index);
          }
        },
      },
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
  children: createFaqItems(_list__WEBPACK_IMPORTED_MODULE_3__.list),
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

module.exports = __webpack_require__.p + "assets/images/vera.c49332f0..webp";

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

function isMobileDevice() {
  const device =
    /mobile|iphone|ipad|ipod|android|blackberry|mini|windows\sce|palm/i.test(
      navigator.userAgent
    );
  const clip = document.querySelector(`.${_styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_clip}`);
  if (device) {
    // console.log('mobile');
    clip.style.zIndex = 20;
  } else {
    // console.log('desktop');
    clip.style.zIndex = 1;
  }
}

setInterval(() => {
  isMobileDevice();
}, 1000);

function mouseEnterSlider({ target }) {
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
          // const element = event.currentTarget;
          // const currentLeft = parseInt(window.getComputedStyle(element).left);
          // let x2 = event.touches[0].clientX;
          // let xDiff = x2 - x1;
          // element.style.left = currentLeft + xDiff + 'px';

          const element = event.currentTarget;
          let x2 = event.touches[0].clientX;
          let xDiff = x2 - x1;
          if (xDiff > 0) {
            element.className = _styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_clip + ' ' + _styles_modules__WEBPACK_IMPORTED_MODULE_2__.move_left;
          } else {
            element.className = _styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_clip + ' ' + _styles_modules__WEBPACK_IMPORTED_MODULE_2__.move_right;
          }
        },
        touchend: (event) => {
          const element = event.currentTarget;
          element.className = _styles_modules__WEBPACK_IMPORTED_MODULE_2__.portfolio_clip + ' ' + _styles_modules__WEBPACK_IMPORTED_MODULE_2__.move_stop;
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
/* harmony export */   layer: () => (/* binding */ _2f),
/* harmony export */   links_container: () => (/* binding */ _30),
/* harmony export */   logo: () => (/* binding */ _31),
/* harmony export */   logo_path: () => (/* binding */ _32),
/* harmony export */   logo_svg: () => (/* binding */ _33),
/* harmony export */   main: () => (/* binding */ _34),
/* harmony export */   main_page: () => (/* binding */ _35),
/* harmony export */   modal_cross: () => (/* binding */ _36),
/* harmony export */   modal_cross_line_1: () => (/* binding */ _37),
/* harmony export */   modal_cross_line_2: () => (/* binding */ _38),
/* harmony export */   modal_window: () => (/* binding */ _39),
/* harmony export */   move_left: () => (/* binding */ _3a),
/* harmony export */   move_right: () => (/* binding */ _3b),
/* harmony export */   move_stop: () => (/* binding */ _3c),
/* harmony export */   nav: () => (/* binding */ _3d),
/* harmony export */   nav_item: () => (/* binding */ _3e),
/* harmony export */   nav_menu: () => (/* binding */ _3f),
/* harmony export */   nav_open: () => (/* binding */ _40),
/* harmony export */   opacity_1: () => (/* binding */ _41),
/* harmony export */   portfolio: () => (/* binding */ _42),
/* harmony export */   portfolio_clip: () => (/* binding */ _43),
/* harmony export */   portfolio_container: () => (/* binding */ _44),
/* harmony export */   portfolio_header: () => (/* binding */ _45),
/* harmony export */   portfolio_photo: () => (/* binding */ _46),
/* harmony export */   portfolio_slider: () => (/* binding */ _47),
/* harmony export */   portfolio_slider_left: () => (/* binding */ _48),
/* harmony export */   portfolio_slider_right: () => (/* binding */ _49),
/* harmony export */   portfolio_text: () => (/* binding */ _4a),
/* harmony export */   price: () => (/* binding */ _4b),
/* harmony export */   price_card: () => (/* binding */ _4c),
/* harmony export */   price_card_bottom: () => (/* binding */ _4d),
/* harmony export */   price_card_list: () => (/* binding */ _4e),
/* harmony export */   price_card_list_item: () => (/* binding */ _4f),
/* harmony export */   price_card_text: () => (/* binding */ _50),
/* harmony export */   price_card_top: () => (/* binding */ _51),
/* harmony export */   price_cards: () => (/* binding */ _52),
/* harmony export */   price_container: () => (/* binding */ _53),
/* harmony export */   price_header: () => (/* binding */ _54),
/* harmony export */   price_text: () => (/* binding */ _55),
/* harmony export */   scroll: () => (/* binding */ _56),
/* harmony export */   scroll_arrow: () => (/* binding */ _57),
/* harmony export */   scroll_text: () => (/* binding */ _58),
/* harmony export */   title: () => (/* binding */ _59),
/* harmony export */   title_h1: () => (/* binding */ _5a),
/* harmony export */   title_h2: () => (/* binding */ _5b),
/* harmony export */   title_h2_dark: () => (/* binding */ _5c),
/* harmony export */   title_h3: () => (/* binding */ _5d),
/* harmony export */   title_h3_dark: () => (/* binding */ _5e),
/* harmony export */   title_h4: () => (/* binding */ _5f),
/* harmony export */   title_h4_dark: () => (/* binding */ _60)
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
var _2f = "src-app-layer";
var _30 = "src-app-links_container";
var _31 = "src-app-logo";
var _32 = "src-app-logo_path";
var _33 = "src-app-logo_svg";
var _34 = "src-app-main";
var _35 = "src-app-main_page";
var _36 = "src-app-modal_cross";
var _37 = "src-app-modal_cross_line_1";
var _38 = "src-app-modal_cross_line_2";
var _39 = "src-app-modal_window";
var _3a = "src-app-move_left";
var _3b = "src-app-move_right";
var _3c = "src-app-move_stop";
var _3d = "src-app-nav";
var _3e = "src-app-nav_item";
var _3f = "src-app-nav_menu";
var _40 = "src-app-nav_open";
var _41 = "src-app-opacity_1";
var _42 = "src-app-portfolio";
var _43 = "src-app-portfolio_clip";
var _44 = "src-app-portfolio_container";
var _45 = "src-app-portfolio_header";
var _46 = "src-app-portfolio_photo";
var _47 = "src-app-portfolio_slider";
var _48 = "src-app-portfolio_slider_left";
var _49 = "src-app-portfolio_slider_right";
var _4a = "src-app-portfolio_text";
var _4b = "src-app-price";
var _4c = "src-app-price_card";
var _4d = "src-app-price_card_bottom";
var _4e = "src-app-price_card_list";
var _4f = "src-app-price_card_list_item";
var _50 = "src-app-price_card_text";
var _51 = "src-app-price_card_top";
var _52 = "src-app-price_cards";
var _53 = "src-app-price_container";
var _54 = "src-app-price_header";
var _55 = "src-app-price_text";
var _56 = "src-app-scroll";
var _57 = "src-app-scroll_arrow";
var _58 = "src-app-scroll_text";
var _59 = "src-app-title";
var _5a = "src-app-title_h1";
var _5b = "src-app-title_h2";
var _5c = "src-app-title_h2_dark";
var _5d = "src-app-title_h3";
var _5e = "src-app-title_h3_dark";
var _5f = "src-app-title_h4";
var _60 = "src-app-title_h4_dark";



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

/***/ "./src/app/utils/openModalWindow.js":
/*!******************************************!*\
  !*** ./src/app/utils/openModalWindow.js ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ openModalWindow)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _toggleBodyScroll__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./toggleBodyScroll */ "./src/app/utils/toggleBodyScroll.js");
/* harmony import */ var _pages_main_page_footer_form_Form__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../pages/main-page/footer/form/Form */ "./src/app/pages/main-page/footer/form/Form.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");





function openModalWindow() {
  if (document.body.firstChild.className === _styles_modules__WEBPACK_IMPORTED_MODULE_3__.layer) return;

  (0,_toggleBodyScroll__WEBPACK_IMPORTED_MODULE_1__["default"])();
  const form = new _pages_main_page_footer_form_Form__WEBPACK_IMPORTED_MODULE_2__["default"]();
  form.setClasses([_styles_modules__WEBPACK_IMPORTED_MODULE_3__.modal_window]);
  form.appendChild(
    new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_3__.modal_cross],
      children: [
        new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
          element: 'div',
          classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_3__.modal_cross_line_1],
        }),
        new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
          element: 'div',
          classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_3__.modal_cross_line_2],
        }),
      ],
    })
  );

  const overlay = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
    element: 'div',
    classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_3__.layer],
    children: [form],
    event: {
      click: (event) => {
        const name = event.target.className;
        if (
          name === _styles_modules__WEBPACK_IMPORTED_MODULE_3__.layer ||
          name === _styles_modules__WEBPACK_IMPORTED_MODULE_3__.modal_cross ||
          name === _styles_modules__WEBPACK_IMPORTED_MODULE_3__.modal_cross_line_1 ||
          name === _styles_modules__WEBPACK_IMPORTED_MODULE_3__.modal_cross_line_2
        ) {
          (overlay.element.remove(), (0,_toggleBodyScroll__WEBPACK_IMPORTED_MODULE_1__["default"])());
        }
      },
    },
  });

  document.body.prepend(overlay.element);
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
}, 600);

})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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REFBUztBQUNyQjtBQUNBLG9CQUFvQiw0REFBZTtBQUNuQztBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7OztBQ3BETztBQUNQO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ3pEQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUM0a0U7Ozs7Ozs7Ozs7Ozs7OztBQ2pHNWtFLDZCQUFlLHNDQUFZO0FBQzNCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ1QrQztBQUNHO0FBQ0s7QUFPN0I7O0FBRVg7QUFDZiw2Q0FBNkMsa0RBQUs7O0FBRWxELEVBQUUsNkRBQWdCO0FBQ2xCLG1CQUFtQix5RUFBSTtBQUN2QixtQkFBbUIseURBQVk7QUFDL0I7QUFDQSxRQUFRLDZEQUFTO0FBQ2pCO0FBQ0EsZ0JBQWdCLHdEQUFXO0FBQzNCO0FBQ0EsWUFBWSw2REFBUztBQUNyQjtBQUNBLG9CQUFvQiwrREFBa0I7QUFDdEMsU0FBUztBQUNULFlBQVksNkRBQVM7QUFDckI7QUFDQSxvQkFBb0IsK0RBQWtCO0FBQ3RDLFNBQVM7QUFDVDtBQUNBLEtBQUs7QUFDTDs7QUFFQSxzQkFBc0IsNkRBQVM7QUFDL0I7QUFDQSxjQUFjLGtEQUFLO0FBQ25CO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxtQkFBbUIsa0RBQUs7QUFDeEIsbUJBQW1CLHdEQUFXO0FBQzlCLG1CQUFtQiwrREFBa0I7QUFDckMsbUJBQW1CLCtEQUFrQjtBQUNyQztBQUNBLHFDQUFxQyw2REFBZ0I7QUFDckQ7QUFDQSxPQUFPO0FBQ1AsS0FBSztBQUNMLEdBQUc7O0FBRUg7QUFDQTs7Ozs7Ozs7Ozs7Ozs7OztBQ3REb0Q7O0FBRXBELDZCQUFlLHNDQUFZO0FBQzNCO0FBQ0E7QUFDQTtBQUNBLElBQUk7QUFDSjtBQUNBLHlDQUF5QyxpRUFBYyxHQUFHO0FBQzFEO0FBQ0E7QUFDQTs7Ozs7OztVQ1hBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7O1dDdEJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0EsRTs7Ozs7V0NQQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLEdBQUc7V0FDSDtXQUNBO1dBQ0EsQ0FBQyxJOzs7OztXQ1BELHdGOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RCxFOzs7OztXQ05BO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLGtDOzs7Ozs7Ozs7Ozs7O0FDbEI0QjtBQUNpQjs7QUFFN0MsZ0JBQWdCLGdEQUFHO0FBQ25CO0FBQ0E7QUFDQSw0QkFBNEIsc0RBQVM7QUFDckMsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvQXBwLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvY29tcG9uZW50cy9Db21wb25lbnQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9jb21wb25lbnRzL2FuY2hvci9BbmNob3IuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9jb21wb25lbnRzL2J1cmdlci9CdXJnZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9jb21wb25lbnRzL2J1dHRvbi9CdXR0b24uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9jb21wb25lbnRzL2NhcmQvQ2FyZC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL2NvbXBvbmVudHMvY291bnRlci9Db3VudGVyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvY29tcG9uZW50cy9pbnB1dC9JbnB1dC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL2NvbXBvbmVudHMvc2Nyb2xsL1Njcm9sbC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL2NvbXBvbmVudHMvdGl0bGUvVGl0bGUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9NYWluUGFnZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9mb290ZXIvRm9vdGVyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL2Zvb3Rlci9mb3JtL0Zvcm0uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvZm9vdGVyL2xpbmtzL0xpbmtzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL2hlYWRlci9IZWFkZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvaGVhZGVyL2xvZ28vTG9nby5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9oZWFkZXIvbG9nby9zdmctcGF0aC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9oZWFkZXIvbmF2L05hdi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9tYWluL01haW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9hYm91dC9BYm91dC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9tYWluL3NlY3Rpb25zL2Fib3V0L2NhcmRzL2NhcmRzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vc2VjdGlvbnMvZmFxL0ZhcS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9tYWluL3NlY3Rpb25zL2ZhcS9saXN0LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vc2VjdGlvbnMvaGVyby9IZXJvLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vc2VjdGlvbnMvaGVyby9ibG9ja3MvaGVyby1iYXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9oZXJvL2Jsb2Nrcy9oZXJvLW1haW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9oZXJvL2Jsb2Nrcy9oZXJvLXBob3RvLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vc2VjdGlvbnMvaGVyby9ibG9ja3MvaGVyby12ZXJhLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vc2VjdGlvbnMvcG9ydGZvbGlvL1BvcnRmb2xpby5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9tYWluL3NlY3Rpb25zL3ByaWNlL1ByaWNlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vc2VjdGlvbnMvcHJpY2UvY2FyZHMuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9zdHlsZXMubW9kdWxlcy5zY3NzPzcxMzIiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC91dGlscy9nZXRTY3JvbGxXaWR0aC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3V0aWxzL29wZW5Nb2RhbFdpbmRvdy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3V0aWxzL3RvZ2dsZUJvZHlTY3JvbGwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvZGVmaW5lIHByb3BlcnR5IGdldHRlcnMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9nbG9iYWwiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9wdWJsaWNQYXRoIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IE1haW5QYWdlIGZyb20gJ0AvcGFnZXMvTWFpblBhZ2UnO1xuaW1wb3J0IHsgYXBwIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEFwcCBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIHByb3BzID0ge1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbYXBwXSxcbiAgICAgIGNoaWxkcmVuOiBbbmV3IE1haW5QYWdlKCldLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICB9XG59XG4iLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBDb21wb25lbnQge1xuICAjZWxlbWVudCA9IG51bGw7XG4gICNjaGlsZHJlbiA9IFtdO1xuXG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgY29uc3Qge1xuICAgICAgZWxlbWVudCxcbiAgICAgIGNsYXNzZXMsXG4gICAgICBjb250ZW50LFxuICAgICAgY2hpbGRyZW4sXG4gICAgICBhdHRyaWJ1dGVzLFxuICAgICAgc3JjLFxuICAgICAgYWx0LFxuICAgICAgbmFtZXNwYWNlLFxuICAgICAgaHJlZixcbiAgICAgIHR5cGUsXG4gICAgICBwbGFjZWhvbGRlcixcbiAgICAgIG5hbWUsXG4gICAgICBldmVudCxcbiAgICAgIHRpdGxlLFxuICAgICAgaWQsXG4gICAgfSA9IHByb3BzO1xuICAgIGlmIChlbGVtZW50KSB0aGlzLmNyZWF0ZUVsZW1lbnQoZWxlbWVudCk7XG4gICAgaWYgKG5hbWVzcGFjZSAmJiBlbGVtZW50KSB0aGlzLmNyZWF0ZUVsZW1lbnROUyhuYW1lc3BhY2UsIGVsZW1lbnQpO1xuICAgIGlmIChldmVudCkgdGhpcy5hZGRMaXN0ZW5lcihldmVudCk7XG4gICAgaWYgKGNsYXNzZXMpIHRoaXMuc2V0Q2xhc3NlcyhjbGFzc2VzKTtcbiAgICBpZiAoY2hpbGRyZW4pIHRoaXMuYXBwZW5kQ2hpbGRyZW4oY2hpbGRyZW4pO1xuICAgIGlmIChhdHRyaWJ1dGVzKSB0aGlzLnNldEF0dHJpYnV0ZXMoYXR0cmlidXRlcyk7XG4gICAgaWYgKGNvbnRlbnQpIHRoaXMuc2V0VGV4dENvbnRlbnQoY29udGVudCk7XG4gICAgaWYgKHBsYWNlaG9sZGVyKSB0aGlzLnNldFBsYWNlaG9sZGVyKHBsYWNlaG9sZGVyKTtcbiAgICBpZiAodHlwZSkgdGhpcy5zZXRUeXBlKHR5cGUpO1xuICAgIGlmIChuYW1lKSB0aGlzLnNldE5hbWUobmFtZSk7XG4gICAgaWYgKGhyZWYpIHRoaXMuc2V0SHJlZihocmVmKTtcbiAgICBpZiAoc3JjKSB0aGlzLnNldFNyYyhzcmMpO1xuICAgIGlmIChhbHQpIHRoaXMuc2V0QWx0KGFsdCk7XG4gICAgaWYgKHRpdGxlKSB0aGlzLnNldFRpdGxlKHRpdGxlKTtcbiAgICBpZiAoaWQpIHRoaXMuc2V0SWQoaWQpO1xuICB9XG5cbiAgZ2V0IGVsZW1lbnQoKSB7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBnZXQgY2hpbGRyZW4oKSB7XG4gICAgcmV0dXJuIHRoaXMuI2NoaWxkcmVuO1xuICB9XG5cbiAgY3JlYXRlRWxlbWVudChlbGVtZW50KSB7XG4gICAgdGhpcy4jZWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoZWxlbWVudCk7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBjcmVhdGVFbGVtZW50TlMobmFtZXNwYWNlLCBlbGVtZW50KSB7XG4gICAgdGhpcy4jZWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnROUyhuYW1lc3BhY2UsIGVsZW1lbnQpO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgc2V0Q2xhc3NlcyhjbGFzc2VzKSB7XG4gICAgaWYgKHR5cGVvZiBjbGFzc2VzID09PSAnc3RyaW5nJykge1xuICAgICAgdGhpcy4jZWxlbWVudC5jbGFzc0xpc3QuYWRkKGNsYXNzZXMpO1xuICAgIH0gZWxzZSBpZiAoQXJyYXkuaXNBcnJheShjbGFzc2VzKSkge1xuICAgICAgY2xhc3Nlcy5mb3JFYWNoKChjKSA9PiB0aGlzLiNlbGVtZW50LmNsYXNzTGlzdC5hZGQoYykpO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldEF0dHJpYnV0ZXMoYXR0cmlidXRlcykge1xuICAgIE9iamVjdC5lbnRyaWVzKGF0dHJpYnV0ZXMpLmZvckVhY2goKFtrZXksIHZhbHVlXSkgPT5cbiAgICAgIHRoaXMuI2VsZW1lbnQuc2V0QXR0cmlidXRlKGtleSwgdmFsdWUpXG4gICAgKTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIGFwcGVuZENoaWxkcmVuKGNoaWxkcmVuKSB7XG4gICAgY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IHRoaXMuYXBwZW5kQ2hpbGQoY2hpbGQpKTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIGFwcGVuZENoaWxkKGNoaWxkKSB7XG4gICAgdGhpcy4jZWxlbWVudC5hcHBlbmQoY2hpbGQuZWxlbWVudCk7XG4gICAgdGhpcy4jY2hpbGRyZW4ucHVzaChjaGlsZCk7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBzZXRUZXh0Q29udGVudChjb250ZW50KSB7XG4gICAgdGhpcy4jZWxlbWVudC50ZXh0Q29udGVudCA9IGNvbnRlbnQ7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBzZXRIcmVmKGhyZWYpIHtcbiAgICB0aGlzLiNlbGVtZW50LmhyZWYgPSBocmVmO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgc2V0VHlwZSh0eXBlKSB7XG4gICAgdGhpcy4jZWxlbWVudC50eXBlID0gdHlwZTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldFBsYWNlaG9sZGVyKHBsYWNlaG9sZGVyKSB7XG4gICAgdGhpcy4jZWxlbWVudC5wbGFjZWhvbGRlciA9IHBsYWNlaG9sZGVyO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgc2V0TmFtZShuYW1lKSB7XG4gICAgdGhpcy4jZWxlbWVudC5uYW1lID0gbmFtZTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIGFkZExpc3RlbmVyKGV2ZW50KSB7XG4gICAgY29uc3QgZXZlbnRzID0gT2JqZWN0LmVudHJpZXMoZXZlbnQpO1xuICAgIGV2ZW50cy5mb3JFYWNoKChlKSA9PiB7XG4gICAgICB0aGlzLiNlbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoZVswXSwgZVsxXSk7XG4gICAgfSk7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBzZXRTcmMoc3JjKSB7XG4gICAgdGhpcy4jZWxlbWVudC5zcmMgPSBzcmM7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBzZXRBbHQoYWx0KSB7XG4gICAgdGhpcy4jZWxlbWVudC5hbHQgPSBhbHQ7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBzZXRUaXRsZSh0aXRsZSkge1xuICAgIHRoaXMuI2VsZW1lbnQudGl0bGUgPSB0aXRsZTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldElkKGlkKSB7XG4gICAgdGhpcy4jZWxlbWVudC5pZCA9IGlkO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHsgYW5jaG9yIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEFuY2hvciBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIGNvbnRlbnQgPSAnbGluaycsXG4gICAgaHJlZiA9ICcjJyxcbiAgICBtb2RpZmllciA9ICcnLFxuICAgIGNsYXNzZXMgPSBgJHthbmNob3J9JHttb2RpZmllciAmJiAnXycgKyBtb2RpZmllcn1gXG4gICkge1xuICAgIHN1cGVyKHsgZWxlbWVudDogJ2EnLCBjb250ZW50LCBjbGFzc2VzLCBocmVmIH0pO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHsgYnVyZ2VyLCBidXJnZXJfdG9wX2xpbmUsIGJ1cmdlcl9idG1fbGluZSB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5jb25zdCB0b3BMaW5lID0gbmV3IENvbXBvbmVudCh7XG4gIGVsZW1lbnQ6ICdkaXYnLFxuICBjbGFzc2VzOiBbYnVyZ2VyX3RvcF9saW5lXSxcbn0pO1xuXG5jb25zdCBidG1MaW5lID0gbmV3IENvbXBvbmVudCh7XG4gIGVsZW1lbnQ6ICdkaXYnLFxuICBjbGFzc2VzOiBbYnVyZ2VyX2J0bV9saW5lXSxcbn0pO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBCdXJnZXIgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBldmVudCxcbiAgICBwcm9wcyA9IHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW2J1cmdlcl0sXG4gICAgICBjaGlsZHJlbjogW3RvcExpbmUsIGJ0bUxpbmVdLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIoeyBldmVudCwgLi4ucHJvcHMgfSk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgb3Blbk1vZGFsV2luZG93IGZyb20gJ0AvdXRpbHMvb3Blbk1vZGFsV2luZG93JztcbmltcG9ydCB7IGJ1dHRvbiB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBCdXR0b24gZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBjb250ZW50ID0gJ2Jvb2sgbm93JyxcbiAgICB0eXBlID0gJ2J1dHRvbicsXG4gICAgZXZlbnQgPSB7IGNsaWNrOiAoKSA9PiBvcGVuTW9kYWxXaW5kb3coKSB9LFxuICAgIG1vZGlmaWVyID0gJycsXG4gICAgY2xhc3NlcyA9IGAke2J1dHRvbn0ke21vZGlmaWVyICYmICdfJyArIG1vZGlmaWVyfWBcbiAgKSB7XG4gICAgc3VwZXIoeyBlbGVtZW50OiAnYnV0dG9uJywgdHlwZSwgZXZlbnQsIGNvbnRlbnQsIGNsYXNzZXMgfSk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnQC9jb21wb25lbnRzL3RpdGxlL1RpdGxlJztcbmltcG9ydCBCdXR0b24gZnJvbSAnQC9jb21wb25lbnRzL2J1dHRvbi9CdXR0b24nO1xuaW1wb3J0IHtcbiAgcHJpY2VfY2FyZCxcbiAgcHJpY2VfY2FyZF90ZXh0LFxuICBwcmljZV9jYXJkX2xpc3QsXG4gIHByaWNlX2NhcmRfdG9wLFxuICBwcmljZV9jYXJkX2JvdHRvbSxcbiAgcHJpY2VfY2FyZF9saXN0X2l0ZW0sXG59IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDYXJkIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgI2VsZW1lbnQgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIGNhcmQsXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtwcmljZV9jYXJkXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgICB0aGlzLiNlbGVtZW50ID0gdGhpcztcbiAgICB0aGlzLmNyZWF0ZVByaWNlQ2FyZChjYXJkKTtcbiAgfVxuXG4gIGNyZWF0ZVByaWNlQ2FyZChjYXJkKSB7XG4gICAgY29uc3QgdGl0bGUgPSBuZXcgVGl0bGUoJ2gzJywgY2FyZC50aXRsZSwgJ2RhcmsnKTtcbiAgICBjb25zdCBjb3N0ID0gbmV3IFRpdGxlKCdoNCcsIGNhcmQuY29zdCwgJ2RhcmsnKTtcbiAgICBjb25zdCBidXR0b24gPSBuZXcgQnV0dG9uKCk7XG4gICAgY29uc3QgdGV4dCA9IG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ3AnLFxuICAgICAgY2xhc3NlczogW3ByaWNlX2NhcmRfdGV4dF0sXG4gICAgICBjb250ZW50OiBjYXJkLnRleHQsXG4gICAgfSk7XG5cbiAgICBjb25zdCBsaXN0ID0gbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAndWwnLFxuICAgICAgY2xhc3NlczogW3ByaWNlX2NhcmRfbGlzdF0sXG4gICAgICBjaGlsZHJlbjogY2FyZC5pdGVtcy5tYXAoKGUpID0+IHtcbiAgICAgICAgcmV0dXJuIG5ldyBDb21wb25lbnQoe1xuICAgICAgICAgIGVsZW1lbnQ6ICdsaScsXG4gICAgICAgICAgY2xhc3NlczogW3ByaWNlX2NhcmRfbGlzdF9pdGVtXSxcbiAgICAgICAgICBjb250ZW50OiBlLFxuICAgICAgICB9KTtcbiAgICAgIH0pLFxuICAgIH0pO1xuXG4gICAgY29uc3QgY2FyZFRvcCA9IG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbcHJpY2VfY2FyZF90b3BdLFxuICAgICAgY2hpbGRyZW46IFt0aXRsZSwgbGlzdCwgY29zdF0sXG4gICAgfSk7XG5cbiAgICBjb25zdCBjYXJkQm90dG9tID0gbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtwcmljZV9jYXJkX2JvdHRvbV0sXG4gICAgICBjaGlsZHJlbjogW3RleHQsIGJ1dHRvbl0sXG4gICAgfSk7XG5cbiAgICB0aGlzLiNlbGVtZW50LmFwcGVuZENoaWxkcmVuKFtjYXJkVG9wLCBjYXJkQm90dG9tXSk7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQge1xuICBjb3VudGVyLFxuICBjb3VudGVyX2NoYXIsXG4gIGNvdW50ZXJfaW5uZXIsXG4gIGNvdW50ZXJfaW5uZXJfbnVtYmVyLFxuICBjb3VudGVyX2lubmVyX3RleHQsXG59IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDb3VudGVyIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgY2hhcixcbiAgICBudW0sXG4gICAgdGV4dCxcbiAgICBwcm9wcyA9IHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW2NvdW50ZXJdLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuXG4gICAgdGhpcy5hcHBlbmRDaGlsZHJlbihbXG4gICAgICB0aGlzLnNldENoYXIoY2hhciksXG4gICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgIGNsYXNzZXM6IFtjb3VudGVyX2lubmVyXSxcbiAgICAgICAgY2hpbGRyZW46IFt0aGlzLnNldE51bWJlcihudW0pLCB0aGlzLnNldFRleHQodGV4dCldLFxuICAgICAgfSksXG4gICAgXSk7XG4gIH1cblxuICBzZXRDaGFyKGNvbnRlbnQpIHtcbiAgICByZXR1cm4gbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnc3BhbicsXG4gICAgICBjbGFzc2VzOiBbY291bnRlcl9jaGFyXSxcbiAgICAgIGNvbnRlbnQsXG4gICAgfSk7XG4gIH1cblxuICBzZXROdW1iZXIoY29udGVudCkge1xuICAgIHJldHVybiBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdzcGFuJyxcbiAgICAgIGNsYXNzZXM6IFtjb3VudGVyX2lubmVyX251bWJlcl0sXG4gICAgICBjb250ZW50LFxuICAgIH0pO1xuICB9XG5cbiAgc2V0VGV4dChjb250ZW50KSB7XG4gICAgcmV0dXJuIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ3NwYW4nLFxuICAgICAgY2xhc3NlczogW2NvdW50ZXJfaW5uZXJfdGV4dF0sXG4gICAgICBjb250ZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHsgaW5wdXQgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgSW5wdXQgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcih0eXBlID0gJ3RleHQnLCBwbGFjZWhvbGRlciA9ICcnLCBjbGFzc2VzID0gaW5wdXQpIHtcbiAgICBzdXBlcih7IGVsZW1lbnQ6ICdpbnB1dCcsIHBsYWNlaG9sZGVyLCBjbGFzc2VzLCB0eXBlIH0pO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHsgc2Nyb2xsLCBzY3JvbGxfdGV4dCwgc2Nyb2xsX2Fycm93IH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmNvbnN0IHRleHQgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ3NwYW4nLFxuICBjb250ZW50OiAnU2Nyb2xsIGRvd24nLFxuICBjbGFzc2VzOiBbc2Nyb2xsX3RleHRdLFxufSk7XG5cbmNvbnN0IGFycm93ID0gbmV3IENvbXBvbmVudCh7XG4gIG5hbWVzcGFjZTogJ2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyxcbiAgY2xhc3NlczogW3Njcm9sbF9hcnJvd10sXG4gIGVsZW1lbnQ6ICdzdmcnLFxuICBhdHRyaWJ1dGVzOiB7IHdpZHRoOiAnMjQnLCBoZWlnaHQ6ICcyNCcsIHZpZXdCb3g6ICcwIDAgMjQgMjQnLCBmaWxsOiAnbm9uZScgfSxcbiAgY2hpbGRyZW46IFtcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIG5hbWVzcGFjZTogJ2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyxcbiAgICAgIGVsZW1lbnQ6ICdwYXRoJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHtcbiAgICAgICAgZDogJ00xMiA1VjE5JyxcbiAgICAgICAgc3Ryb2tlOiAnd2hpdGUnLFxuICAgICAgICAnc3Ryb2tlLXdpZHRoJzogJzEuNScsXG4gICAgICAgICdzdHJva2UtbGluZWNhcCc6ICdyb3VuZCcsXG4gICAgICAgICdzdHJva2UtbGluZWpvaW4nOiAncm91bmQnLFxuICAgICAgfSxcbiAgICB9KSxcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIG5hbWVzcGFjZTogJ2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyxcbiAgICAgIGVsZW1lbnQ6ICdwYXRoJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHtcbiAgICAgICAgZDogJ00xOSAxMkwxMiAxOUw1IDEyJyxcbiAgICAgICAgc3Ryb2tlOiAnd2hpdGUnLFxuICAgICAgICAnc3Ryb2tlLXdpZHRoJzogJzEuNScsXG4gICAgICAgICdzdHJva2UtbGluZWNhcCc6ICdyb3VuZCcsXG4gICAgICAgICdzdHJva2UtbGluZWpvaW4nOiAncm91bmQnLFxuICAgICAgfSxcbiAgICB9KSxcbiAgXSxcbn0pO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTY3JvbGwgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGVsZW1lbnQ6ICdhJyxcbiAgICAgIGhyZWY6ICcjYWJvdXQnLFxuICAgICAgY2xhc3NlczogW3Njcm9sbF0sXG4gICAgICBjaGlsZHJlbjogW3RleHQsIGFycm93XSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCB7IHRpdGxlIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRpdGxlIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgZWxlbWVudCA9ICdoMScsXG4gICAgY29udGVudCA9ICdIZWFkZXItMScsXG4gICAgbW9kaWZpZXIgPSAnJyxcbiAgICBjbGFzc2VzID0gW1xuICAgICAgdGl0bGUsXG4gICAgICBgJHt0aXRsZX1fJHtlbGVtZW50fWAsXG4gICAgICBgJHt0aXRsZX1fJHtlbGVtZW50fSR7bW9kaWZpZXIgJiYgJ18nICsgbW9kaWZpZXJ9YCxcbiAgICBdXG4gICkge1xuICAgIHN1cGVyKHsgZWxlbWVudCwgY29udGVudCwgY2xhc3NlcyB9KTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBIZWFkZXIgZnJvbSAnQC9wYWdlcy9tYWluLXBhZ2UvaGVhZGVyL0hlYWRlcic7XG5pbXBvcnQgTWFpbiBmcm9tICdAL3BhZ2VzL21haW4tcGFnZS9tYWluL01haW4nO1xuaW1wb3J0IEZvb3RlciBmcm9tICdAL3BhZ2VzL21haW4tcGFnZS9mb290ZXIvRm9vdGVyJztcbmltcG9ydCB7IG1haW5fcGFnZSB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBNYWluUGFnZSBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIHByb3BzID0ge1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbbWFpbl9wYWdlXSxcbiAgICAgIGNoaWxkcmVuOiBbbmV3IEhlYWRlcigpLCBuZXcgTWFpbigpLCBuZXcgRm9vdGVyKCldLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHsgZm9vdGVyIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5pbXBvcnQgTGlua3MgZnJvbSAnLi9saW5rcy9MaW5rcyc7XG5pbXBvcnQgRm9ybSBmcm9tICcuL2Zvcm0vRm9ybSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEZvb3RlciBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIHByb3BzID0ge1xuICAgICAgaWQ6ICdjb250YWN0cycsXG4gICAgICBlbGVtZW50OiAnZm9vdGVyJyxcbiAgICAgIGNsYXNzZXM6IFtmb290ZXJdLFxuICAgICAgY2hpbGRyZW46IFtuZXcgRm9ybSgpLCBuZXcgTGlua3MoKV0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnQC9jb21wb25lbnRzL3RpdGxlL1RpdGxlJztcbmltcG9ydCBJbnB1dCBmcm9tICdAL2NvbXBvbmVudHMvaW5wdXQvSW5wdXQnO1xuaW1wb3J0IEJ1dHRvbiBmcm9tICdAL2NvbXBvbmVudHMvYnV0dG9uL0J1dHRvbic7XG5pbXBvcnQgeyBmb3JtLCBmb3JtX2NvbnRhaW5lciB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBGb3JtIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtmb3JtX2NvbnRhaW5lcl0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gICAgdGhpcy5hcHBlbmRDaGlsZHJlbihbdGhpcy5jcmVhdGVUaXRsZSgpLCB0aGlzLmNyZWF0ZUZvcm1CbGFuaygpXSk7XG4gIH1cblxuICBjcmVhdGVJbnB1dE5hbWUoKSB7XG4gICAgY29uc3QgaW5wdXROYW1lID0gbmV3IElucHV0KCd0ZXh0JywgJ3lvdXIgbmFtZScpO1xuICAgIGlucHV0TmFtZS5lbGVtZW50Lm5hbWUgPSAnbmFtZSc7XG4gICAgaW5wdXROYW1lLmVsZW1lbnQuYXV0b2NvbXBsZXRlID0gJ29uJztcbiAgICByZXR1cm4gaW5wdXROYW1lO1xuICB9XG5cbiAgY3JlYXRlSW5wdXRQaG9uZSgpIHtcbiAgICBjb25zdCBpbnB1dFBob25lID0gbmV3IElucHV0KCd0ZWwnLCAnKzEnKTtcbiAgICBpbnB1dFBob25lLmVsZW1lbnQubmFtZSA9ICdwaG9uZSc7XG4gICAgaW5wdXRQaG9uZS5lbGVtZW50LmF1dG9jb21wbGV0ZSA9ICdvbic7XG4gICAgaW5wdXRQaG9uZS5lbGVtZW50LmlucHV0bW9kZSA9ICd0ZWwnO1xuICAgIHJldHVybiBpbnB1dFBob25lO1xuICB9XG5cbiAgY3JlYXRCdXR0b24oKSB7XG4gICAgcmV0dXJuIG5ldyBCdXR0b24oKTtcbiAgfVxuXG4gIGNyZWF0ZUZvcm1CbGFuaygpIHtcbiAgICBjb25zdCBmb3JtQmxhbmsgPSBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdmb3JtJyxcbiAgICAgIGNsYXNzZXM6IFtmb3JtXSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIHRoaXMuY3JlYXRlSW5wdXROYW1lKCksXG4gICAgICAgIHRoaXMuY3JlYXRlSW5wdXRQaG9uZSgpLFxuICAgICAgICB0aGlzLmNyZWF0QnV0dG9uKCksXG4gICAgICBdLFxuICAgIH0pO1xuICAgIHJldHVybiBmb3JtQmxhbms7XG4gIH1cblxuICBjcmVhdGVUaXRsZSgpIHtcbiAgICBjb25zdCB0aXRsZSA9IG5ldyBUaXRsZShcbiAgICAgICdoMycsXG4gICAgICAnTGlrZSBteSBwb3J0Zm9saW8/IFNpZ24gdXAgZm9yIGEgc2hvb3QhJyxcbiAgICAgICdkYXJrJ1xuICAgICk7XG4gICAgcmV0dXJuIHRpdGxlO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IEFuY2hvciBmcm9tICdAL2NvbXBvbmVudHMvYW5jaG9yL0FuY2hvcic7XG5pbXBvcnQgeyBsaW5rc19jb250YWluZXIgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuY29uc3QgY2hpbGRyZW4gPSBbXG4gIG5ldyBBbmNob3IoJ2luc3RhZ3JhbScsICdodHRwczovL3d3dy5pbnN0YWdyYW0uY29tLycpLFxuICBuZXcgQW5jaG9yKCd0ZWxlZ3JhbScsICdodHRwczovL3QubWUvdGVsZWdyYW0nKSxcbiAgbmV3IEFuY2hvcignd2hhdHNhcHAnLCAnd2hhdHNhcHA6Ly9zZW5kP3Bob25lPSsxMjM0OTg0MzU3MicpLFxuICBuZXcgQW5jaG9yKCdFdXJvcGUnLCAnIycpLFxuICBuZXcgQW5jaG9yKCcrMSAyMzQgOTg0MzU3MicsICd0ZWw6KzEyMzQ5ODQzNTcyJyksXG5dO1xuY2hpbGRyZW4uZm9yRWFjaCgoYSkgPT5cbiAgYS5zZXRBdHRyaWJ1dGVzKHtcbiAgICByZWw6ICdub29wZW4nLFxuICAgIHRhcmdldDogJ19ibGFuaycsXG4gIH0pXG4pO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBMaW5rcyBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIHByb3BzID0ge1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbbGlua3NfY29udGFpbmVyXSxcbiAgICAgIGNoaWxkcmVuLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IEJ1cmdlciBmcm9tICdAL2NvbXBvbmVudHMvYnVyZ2VyL0J1cmdlcic7XG5pbXBvcnQgTG9nbyBmcm9tICcuL2xvZ28vTG9nbyc7XG5pbXBvcnQgTmF2IGZyb20gJy4vbmF2L05hdic7XG5pbXBvcnQge1xuICBoZWFkZXIsXG4gIGhlYWRlcl9jb250YWluZXIsXG4gIGJ1cmdlcixcbiAgYnVyZ2VyX2FjdGl2ZSxcbiAgbmF2X29wZW4sXG59IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuaW1wb3J0IHRvZ2dsZUJvZHlTY3JvbGwgZnJvbSAnQC91dGlscy90b2dnbGVCb2R5U2Nyb2xsJztcblxuZXhwb3J0IGNvbnN0IHRvZ2dsZU5hdk1lbnUgPSBmdW5jdGlvbiAoeyB0YXJnZXQgfSkge1xuICBsZXQgYnVyZ2VyTWVudSA9IHRhcmdldC5jbGFzc0xpc3QuY29udGFpbnMoYnVyZ2VyKVxuICAgID8gdGFyZ2V0XG4gICAgOiB0YXJnZXQucGFyZW50RWxlbWVudC5jbGFzc0xpc3QuY29udGFpbnMoYnVyZ2VyKVxuICAgICAgPyB0YXJnZXQucGFyZW50RWxlbWVudFxuICAgICAgOiBudWxsO1xuXG4gIGlmIChidXJnZXJNZW51KSB7XG4gICAgdG9nZ2xlTWVudShidXJnZXJNZW51KTtcbiAgfSBlbHNlIGlmIChuYXYuZWxlbWVudC5jbGFzc0xpc3QuY29udGFpbnMobmF2X29wZW4pKSB7XG4gICAgYnVyZ2VyTWVudSA9IGV2ZW50LmN1cnJlbnRUYXJnZXQubGFzdENoaWxkO1xuICAgIHRvZ2dsZU1lbnUoYnVyZ2VyTWVudSk7XG4gIH1cblxuICBmdW5jdGlvbiB0b2dnbGVNZW51KGJ1cmdlck1lbnUpIHtcbiAgICBidXJnZXJNZW51LmNsYXNzTGlzdC50b2dnbGUoYCR7YnVyZ2VyX2FjdGl2ZX1gKTtcbiAgICBuYXYuZWxlbWVudC5jbGFzc0xpc3QudG9nZ2xlKGAke25hdl9vcGVufWApO1xuICAgIHRvZ2dsZUJvZHlTY3JvbGwoKTtcbiAgfVxufTtcblxuY29uc3QgbG9nbyA9IG5ldyBMb2dvKCk7XG5jb25zdCBuYXYgPSBuZXcgTmF2KCk7XG5jb25zdCBidXJnZXJNZW51ID0gbmV3IEJ1cmdlcigpO1xuXG5jb25zdCBjb250YWluZXIgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2RpdicsXG4gIGNsYXNzZXM6IFtoZWFkZXJfY29udGFpbmVyXSxcbiAgY2hpbGRyZW46IFtsb2dvLCBuYXZdLFxufSk7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEhlYWRlciBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIHByb3BzID0ge1xuICAgICAgaWQ6ICdoZWFkZXInLFxuICAgICAgZWxlbWVudDogJ2hlYWRlcicsXG4gICAgICBjbGFzc2VzOiBbaGVhZGVyXSxcbiAgICAgIGNoaWxkcmVuOiBbY29udGFpbmVyLCBidXJnZXJNZW51XSxcbiAgICAgIGV2ZW50OiB7IGNsaWNrOiAoZXZlbnQpID0+IHRvZ2dsZU5hdk1lbnUoZXZlbnQpIH0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgeyBzdmdQYXRoIH0gZnJvbSAnLi9zdmctcGF0aCc7XG5pbXBvcnQgeyBsb2dvLCBsb2dvX3N2ZywgbG9nb19wYXRoIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcy5zY3NzJztcblxuY29uc3QgcGF0aCA9IG5ldyBDb21wb25lbnQoe1xuICBuYW1lc3BhY2U6ICdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZycsXG4gIGVsZW1lbnQ6ICdwYXRoJyxcbiAgY2xhc3NlczogW2xvZ29fcGF0aF0sXG4gIGF0dHJpYnV0ZXM6IHsgZmlsbDogJyNGRjNDM0MnLCBkOiBzdmdQYXRoIH0sXG59KTtcblxuY29uc3Qgc3ZnID0gbmV3IENvbXBvbmVudCh7XG4gIG5hbWVzcGFjZTogJ2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyxcbiAgZWxlbWVudDogJ3N2ZycsXG4gIGNsYXNzZXM6IFtsb2dvX3N2Z10sXG4gIGF0dHJpYnV0ZXM6IHtcbiAgICB3aWR0aDogMTksXG4gICAgaGVpZ2h0OiAxNyxcbiAgICB2aWV3Qm94OiAnMCAwIDE5IDE3JyxcbiAgICBmaWxsOiAnbm9uZScsXG4gIH0sXG4gIGNoaWxkcmVuOiBbcGF0aF0sXG59KTtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTG9nbyBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIHByb3BzID0ge1xuICAgICAgZWxlbWVudDogJ2EnLFxuICAgICAgaHJlZjogJyMnLFxuICAgICAgY2xhc3NlczogW2xvZ29dLFxuICAgICAgY2hpbGRyZW46IFtzdmddLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICB9XG59XG4iLCJleHBvcnQgY29uc3Qgc3ZnUGF0aCA9XG4gICdNMTYuMjM0MiAwLjQ1OTAyN0MxNi41NzYgMC41NTQ2NiAxNi45OTQ5IDAuNzY2NTE1IDE3LjI3NzEgMS4xMzA5QzE3LjE1MDcgMC45MTg2NDMgMTYuOTYxOCAwLjcyNDgyNSAxNi43NzcxIDAuNTg1OTgxQzE3LjIwNDYgMC44MjE4MDEgMTcuNTA1MiAxLjI1NTU5IDE3LjY3MzYgMS42OTUzNkMxNy41MDcyIDEuMTMxMTkgMTcuNTIwMSAxLjIwODkxIDE3LjY1MDIgMS40MzY1N0MxNy43NzI5IDEuNjc4MTcgMTcuODI2MSAyLjAyNzM1IDE3LjgzMDkgMi4wMzkxMUMxNy44NDQ2IDIuMDMzMzUgMTcuODIzMiAxLjYwNjA4IDE3Ljc4OTggMS41MTE3NkMxOC4wMzA1IDEuOTM3MjcgMTcuOTY1MSAzLjAxOTMyIDE4LjA3MjEgMi4zODE4OEMxOC4wNTc4IDIuNDk2MzIgMTguMDgzNiAyLjc3MDE5IDE4LjA4NjcgMi43NzkzNEMxOC4xNDE3IDIuNzQ4NTUgMTguMTE1OCAyLjExODg3IDE4LjE0NjMgMi4yMTg3OUMxOC4xOTQgMi4zMzc4NSAxOC4xNDE5IDIuNTA4MjYgMTguMTMyNiAyLjY4ODUyQzE4LjA0NjcgMy41NDIxMiAxOC4yNzE2IDMuMzU2OTQgMTguMDA3NiA0LjExMTM3QzE4LjAxOTQgNC4wOTg1NSAxOC4wMzEgNC4wODUyIDE4LjA0MjggNC4wNzIzMUMxNy43NjAzIDQuODUzNjUgMTcuNDA1IDUuNTE5MyAxNy4wMjcxIDYuMTY3MDRDMTYuOTM4MSA2LjQ0ODUzIDE2LjU2ODcgNy4xMjA4NiAxNi4zNTUzIDcuNDMxNjhDMTYuMzE0NiA3LjQ5Mjk3IDE2LjA4NyA3Ljc4MTEyIDE2LjA2NjIgNy44MDE4QzE2LjAyOTQgNy44Mzg4OCAxNi4xODI1IDcuNjAzMzQgMTYuMDk2NSA3LjY5ODI5QzE2LjA3OTUgNy43MTkzIDE1LjcyMTUgOC4yMjI1OCAxNS43NzAzIDguMjA1MTJDMTUuODEyNCA4LjE1MTEyIDE1LjkyMDkgNy45NjQ3MyAxNS45NDggNy45Mzc1NEMxNi4xMzcxIDcuNzcwMjggMTUuMDEwMSA5LjI5MzM5IDE0Ljk2MzcgOS4zNzQwN0MxNC45OTY5IDkuMzQ2MzQgMTUuMDMwMSA5LjMxNzg5IDE1LjA2MzMgOS4yOTAwOEMxNC45ODgxIDkuMzgzMzEgMTQuOTEzMSA5LjQ3NjI4IDE0LjgzNzcgOS41Njg0QzE0Ljg1OTQgOS41MjQ4NCAxNC44ODE1IDkuNDgxMTggMTQuOTAzMSA5LjQzNzU0QzE0LjgxNjkgOS41NDM3MSAxNC43MTEgOS42OTQyNSAxNC42Mjc3IDkuNzkwMDhDMTQuNjE0NiA5LjgwNDQ4IDE0LjYyNTggOS43NDgxNiAxNC41OTU1IDkuNzg2MThDMTQuNTY1NSA5LjgyNDE4IDE0LjU5ODMgOS44MzcwNyAxNC41NTg0IDkuODk1NTVDMTQuNTEzNiA5Ljk2MTM3IDE0LjI3MDUgMTAuMjM4MiAxNC4xOTMyIDEwLjMzNzlDMTMuOTA1NiAxMC43MTA4IDEzLjYyMjcgMTEuMDk1OCAxMy4zMTMzIDExLjQ1MzJDMTMuNjAzNSAxMS4wNTYyIDEzLjI3MTMgMTEuNDI1OSAxMy4xOTMyIDExLjUzODFDMTMuMTc2NCAxMS41NjI3IDEzLjIyNjggMTEuNjAwMyAxMi45MDYgMTEuOTYyOUMxMi42OTc4IDEyLjE5NzUgMTIuODEyNiAxMS45MjM3IDEyLjUxNjQgMTIuMzQ1N0MxMi44MTY5IDEyLjA4MzMgMTIuNTY3OCAxMi4zNzQ0IDEyLjM2NSAxMi42MTYzQzEyLjMyOCAxMi42NjA5IDEyLjA0NDMgMTIuOTc4OCAxMS45MTg3IDEzLjEyOEMxMS44NzU2IDEzLjE3OTUgMTEuODMzNSAxMy4yNzY4IDExLjc3NzEgMTMuMzQyOEMxMS43Mzg0IDEzLjM4ODIgMTEuNjk2IDEzLjQxMTUgMTEuNjM5NCAxMy40Nzc2QzExLjM2ODkgMTMuNzkzNyAxMS4wOTg1IDE0LjEwMDkgMTAuODIwMSAxNC40MDI0QzEwLjkxNTcgMTQuMTc2OSAxMC42NzM2IDE0LjUxNDkgMTAuNjUwMiAxNC41MzUyQzEwLjU2ODMgMTQuNTk0MiAxMC44NjE4IDE0LjI1NzEgMTAuNzM1MiAxNC4zNzhDMTAuNTYyNiAxNC41NzQ0IDEwLjQyMDggMTQuNzM1MSAxMC4yNCAxNC45Mzc1QzEwLjM4MDkgMTQuNzk3OCAxMC4xMjI1IDE1LjE2MzQgMTAuMDMwMSAxNS4yMjU2QzEwLjA3MjEgMTUuMjM4OSA5Ljc5OTk3IDE1LjQ5NjYgOS41MzU5MyAxNS43MzkzTDguNjk0MTMgMTYuNjIwMkw3LjkyMjY1IDE1LjcyNjZDNy43NTczIDE1LjUwNzMgNy42MTYxIDE1LjMxMjcgNy41NjEzMiAxNS4yNjI3QzcuNTM1NTEgMTUuMjM5MiA3LjY2MDU2IDE1LjQ0MDYgNy4zMTUyMyAxNS4wMDM5QzcuMjc3NDcgMTQuOTU2IDcuMzA3MzEgMTQuOTYwNCA3LjI4NDk2IDE0LjkzNjZDNy4yNzE0IDE0LjkyMjcgNy4xNDI1NyAxNC44Njg1IDcuMDk3NDYgMTQuNzU3OUM3LjA3NzYxIDE0LjcxMzEgNy4yOTcwNiAxNC45MTM5IDYuODc3NzMgMTQuNDMxN0M2Ljk4NjExIDE0LjY2ODEgNi4zMDQ1NiAxMy43ODQyIDYuMTgzMzkgMTMuNjA0NUM2LjIwMTQxIDEzLjY0MDggNi4yMjA2NCAxMy42Nzg3IDYuMjQxMDEgMTMuNzE3OEM2LjEyOTg4IDEzLjU0MjEgNi4wOTM0OSAxMy41MzE0IDYuMDY1MjMgMTMuNDk0MkM1Ljk1NDkyIDEzLjM0ODIgNS44MDcyOCAxMy4xMjY4IDUuNzAyOTIgMTIuOTk3MUM1LjU3NjgzIDEyLjg0MDMgNS41NDU5MiAxMi44NjQzIDUuNDA5OTYgMTIuNjY1MUM1LjQzODIxIDEyLjcxNTQgNS40NjY4MiAxMi43NjY0IDUuNDk0OTIgMTIuODE2NEM1LjM5MjczIDEyLjY4MjIgNS4yOTkyOSAxMi41NTY3IDUuMjAwOTcgMTIuNDI1OEM1LjQ2OTIyIDEyLjY4OSA1LjE1NjE1IDEyLjM2NDIgNS4xMzM1OSAxMi4zMzdDNS4xMDI1NCAxMi4yOTk2IDUuMTYxNjkgMTIuMzQxMSA1LjExMDE1IDEyLjI3ODRDNS4xMDQ2NSAxMi4yNzE5IDUuMDk1ODQgMTIuMjk0MSA1LjAxNzM4IDEyLjE5NTRDNC44NTU5NCAxMS45OTE1IDQuOTAxNzQgMTIuMDEwMiA0LjgzNTc0IDExLjkyMzlDNC44Mjk1NyAxMS45MTU5IDQuODM2NjMgMTEuOTU0NiA0LjcxOTUzIDExLjgwNjdDNC4zNDYwOSAxMS4zMzI1IDQuNzMyMzQgMTEuODAyNSA0Ljc0Nzg1IDExLjgxODRDNC43Njc3OCAxMS44Mzg0IDQuNzA1IDExLjYzNDggNC45ODkwNiAxMi4wNTA4QzQuODkzNjggMTEuOTEyMSA0LjkwNzk0IDExLjg3NzEgNC44OTcyNiAxMS44NjE0QzQuODg3NzggMTEuODQ4IDQuNzA3NDggMTEuNjE3NiA0LjY5NDEzIDExLjYwMTZDNC41OTY5MSAxMS40OTEgNC42NTY5MSAxMS42MDc0IDQuNjM2NTIgMTEuNTg3QzQuNjE3MjUgMTEuNTY2NyA0LjQyOTc2IDExLjI2OSA0LjMyNjk1IDExLjI0MTNDNC4yNzQxMiAxMS4wNjczIDQuNDMxMTIgMTEuMjg3OSA0LjYwODIgMTEuNTA3OUM0LjY0MjY3IDExLjUzMyA0LjQ2ODM0IDExLjI4MSA0LjQ1NTg1IDExLjI2MzdDNC4yMTQwMiAxMC45Mzg2IDQuMzA3NDQgMTEuMTQ4MiA0LjIyOTI5IDExLjA5NjdDNC4xODgxMyAxMS4wNjkzIDQuMTE2MzUgMTAuOTE0MiA0LjE3MTY3IDExLjA2NTVDMy45NDkyNiAxMC43NzAzIDQuMTAyODUgMTAuOTM0OSA0LjA5MTYgMTAuOTEzMUM0LjA3NDY4IDEwLjg4MDkgMy45OTA1MSAxMC43ODY4IDMuOTgxMjQgMTAuNzcxNUMzLjk2OTM3IDEwLjc1MDkgNC4wMjk0IDEwLjgwNzcgMy45NzkyOSAxMC43Mjk1QzMuOTcwOCAxMC43MTY2IDMuODYwODUgMTAuNjEwOCAzLjk2NDY0IDEwLjc3NTRDMy44MTU0IDEwLjU2MzUgMy44MDk3NSAxMC41OTI5IDMuNzk0NzIgMTAuNDk0MkMzLjYyMTc1IDEwLjQwMDIgMy43NTkwMyAxMC4zNTg2IDMuNzIyNDYgMTAuMjk4OUMzLjYyNTExIDEwLjE0MTMgMy42MDIxOCAxMC4yMjA4IDMuNTkzNTUgMTAuMjE2OEMzLjUzNjczIDEwLjE3NDIgMy4yNTYzNiA5LjczNTkxIDMuMTc1NTggOS42MzQ4MUMzLjI0MzM0IDkuNjQ5MDUgMy40MTEyNiA5Ljk3MjgxIDMuNDY1NjIgMTAuMDMzMkMzLjY0NTY2IDEwLjIzNDQgMy4yNjc1MyA5LjcwOTQxIDMuNDI4NTEgOS44MzMwNUMzLjM2ODE0IDkuNzc1OTggMy4zMDgwMyA5LjcxODg4IDMuMjQ3ODUgOS42NjExOEMzLjE5Mzc3IDkuNTE0OTQgMy4zMjgzIDkuNjgwMTkgMy4wODc2OSA5LjM1NTUxQzMuMDIyOTcgOS4zMjAyOCAzLjI1MzU5IDkuNTg3OTIgMy4xOTIxOCA5LjU0NDk2QzMuMTU1NzcgOS41MTk1MSAzLjAyMTcgOS4zMzAwOSAzLjAxMTUyIDkuMzI5MTRDMy4wMDA4OSA5LjMzMDk4IDMuMTI4ODMgOS40OTc1IDMuMDk5NDEgOS40ODA1MUMzLjAzMDQ3IDkuNDM5NSAyLjYyMjg2IDguNzgxNTYgMi45NjY2IDkuMjU4ODNDMi44NzQxNiA5LjEyMzU4IDIuODc5MDQgOS4wMTU5MiAyLjc4MyA4LjkwODI1QzIuNzIyNDEgOC44Mzk5NiAyLjkzNTYxIDkuMzIxNjYgMi41MTkzMyA4LjY2MjE1QzIuNTM1NDMgOC42MzMxOSAyLjY5NzkgOC45MTgwMyAyLjcwNDg4IDguOTIzODdDMi43MTQ0IDguOTMwNTMgMi43MzcwOCA4Ljg0MzQxIDIuNzM0MTcgOC44MzMwNUMyLjcyMTYxIDguNzk3NzYgMi4yNTYxOCA4LjE0OTM3IDIuMTk3MDYgNy45ODczNUMyLjIwMDM2IDguMDY3NTcgMS44NzIxMyA3LjQ3NDk2IDEuODI2OTUgNy40MTgwMUMxLjgxNDI0IDcuNDAyOTkgMS44MzA5MyA3LjQ3NzUzIDEuODE4MTYgNy40NjA5OEMxLjczOTYzIDcuMzU4ODkgMS41OTQ2OSA3LjAyODcxIDEuNTE1NDIgNi44ODQ4MUMxLjQyNjk4IDYuNzI1MTQgMS40MjE4NyA2Ljc1NDk4IDEuNDE2NzkgNi43NDYxNEMxLjM3OTAxIDYuNjc1NDUgMS40MjE4NiA2LjcyNDQ4IDEuMzk4MjQgNi42ODE2OEMxLjM2MTk2IDYuNjE5NzEgMS4xMjAwNCA2LjE1NjE1IDEuMTA3MjIgNi4xMzI4NkMxLjEwMzA2IDYuMTI2NTMgMS4xMjAyNSA2LjIxMTUxIDEuMDY2MiA2LjExNDNDMS4wNTcwMSA2LjA5NjIxIDEuMDg1NCA2LjEwMDY3IDAuOTI0NjAzIDUuNzkzOTlDMC43MzY2NDUgNS40MjgyMyAxLjAxODc2IDYuMDY2OTUgMC45MjA2OTcgNS45MjQ4NUMwLjg0MDIxMSA1LjY2NzA1IDAuODExMzQ2IDUuNjkzMDEgMC43ODM5NzggNS42MjdDMC43NzUxODggNS42MDQ4MSAwLjcyODQyMiA1LjQyMzA4IDAuNjQ2MjgzIDUuMjMwNTFDMC43MDc5ODQgNS4zNjUzMyAwLjc3Mzk2OCA1LjUwMjI1IDAuODM2NzEzIDUuNjI2MDJDMC43ODU2MTkgNS41MDI5MiAwLjY2MzM5NSA1LjIzODAzIDAuNjI2NzUyIDUuMTI3QzAuNjA4Mzk4IDUuMDcyNDggMC42NDk3OSA1LjEwNTc2IDAuNjA0MjkxIDQuOTkxMjVDMC41OTU1MTcgNC45NjczOCAwLjQ5MzY1NSA0Ljg5Mjc3IDAuNjQzMzUzIDUuMTg2NTdDMC42MzE2IDUuMjE5ODkgMC41ODU4OTIgNS4wNjgwOCAwLjU1NDQ4NiA1LjAwMzk1QzAuNTQ4NTk0IDQuOTkyODUgMC40OTkxNjYgNC45NzIzOSAwLjQ4NzEwMyA0Ljg3MDE2QzAuNDkwNzcgNC44NDk3NCAwLjY2NDQ0MSA1LjA0MDI2IDAuMzg3NDk0IDQuNDU3MDdDMC4zNzg5NDkgNC40MzgxNiAwLjM4NjQyNCA0LjUxMDU4IDAuMzc3NzI4IDQuNDkyMjNDMC4zNzA5NDggNC40NzgxNCAwLjMzMDcwMyA0LjMyMDI4IDAuMzIzMDQxIDQuMjk3ODlDMC4zMTU2MDEgNC4yNzk1IDAuMzIzNjQ1IDQuMzY3MTQgMC4zMTQyNTIgNC4zNDQ3N0MwLjI2NTU3NyA0LjIyODc4IDAuMjg1Mzg3IDQuMDU4NCAwLjM0NTUwMiA0LjMwMzc1QzAuMzMwMDE5IDQuMjE5NzUgMC4zMTY1MjUgNC4xMzYwNyAwLjMwNTQ2MyA0LjA1Mzc1QzAuMjgwNjQyIDQuMTUwMSAwLjI2MzA4NyAzLjkzMzAyIDAuMjQyOTYzIDMuODE2NDVDMC4xMzY2MTcgMy4wMTc4NiAwLjE3MjU3OCAzLjU1NDU0IDAuMTQxNCAzLjQxODk5QzAuMTExMDI0IDMuMTg4NzYgMC4xNzkzNjYgMy4zNjQ1NyAwLjE3NzUzMyAyLjk5MTI1QzAuMTc3NzE3IDIuOTc0MTEgMC4xNjExMDUgMy4wNzIwMSAwLjE1NTA3MiAzLjA3NjIyQzAuMTU4OTAyIDMuMDY2NzQgMC4xMzA2NjEgMy4wMjQyMyAwLjE4NDM2OSAyLjc4OTExTDAuMjA3ODA3IDIuNzA0MTRDMC4xOTEzOTkgMi43Nzk2NiAwLjE4MDUwNCAyLjg1MjYyIDAuMTczNjI3IDIuOTE0MTFDMC4yMDk4MDUgMi44NTk4IDAuMjkwNDM5IDIuMzg2NDcgMC4zMjAxMTEgMi4zNTM1NkMwLjQwODI0MyAyLjE1NDE4IDAuNDQ0MTgyIDIuMTIxMDggMC40NzgzMTQgMi4wNjc0M0MwLjUxNzU1MSAyLjAxOTA2IDAuNTYxMzY0IDEuOTE1MTMgMC44MDgzOTIgMS42OTI0M0MwLjg1MzcgMS42NTI3MiAwLjk2NTEzNSAxLjU4NDIxIDEuMDc0MDIgMS41MTk1N0MxLjI4OTk0IDEuNDAyMyAxLjE0NzQxIDEuNDUxMzQgMC45MzI0MTYgMS41ODVDMC43MjE0NTEgMS43MTA3OCAwLjUwNzA1NiAxLjk2Nzc0IDAuNDkxMDEgMS45ODE0OUMwLjQ4MDQxNiAxLjk4NjU2IDAuNjkwOTk2IDEuNjk2NzMgMC45ODYxMjcgMS41MjczOUMxLjI3NzE2IDEuMzUyMjIgMS41NDIyOSAxLjMwMjIxIDEuNTY3MTggMS4yOTU5NEMxLjcyNjg4IDEuMjYwNzIgMS4wNzkwMyAxLjQ2MzE5IDEuMjEyNjkgMS40NDczMUMxLjIyODYxIDEuNDQzNDQgMS4zNzQ2NyAxLjM3NDQ0IDEuNTkyNTcgMS4zMjIzMUMxLjgwNjU0IDEuMjcxMjUgMi4wMjQyOCAxLjI0ODAyIDIuMjY3MzggMS4yNDYxNEMyLjUzODYgMS4yNDM5MiAyLjc4MTMzIDEuMjc2ODQgMi44NzQ4IDEuMjk0OTdDMy4xNTUxNSAxLjM1MDU1IDMuMjU3MiAxLjQ0MjI3IDMuMjc1MTkgMS4zODA5QzMuMzM2MTggMS40NjAwNCAzLjQxMjU3IDEuNDM4MTQgMy40NDYwOSAxLjQ0ODI5QzMuODQ2MSAxLjU4MjUyIDMuODQzMzQgMS41ODgzNCA0LjE2Njc5IDEuNzI2NjFDNC4yMzY3MyAxLjc1ODExIDQuMjg2NzcgMS44MDQwMSA0LjMxMjMgMS44MTM1MkM0LjMyNzE4IDEuODE5MDMgNC4zMDk5NyAxLjc4NzMxIDQuMzgxNjMgMS44MTc0M0M0LjQ4NzYgMS44NTM4NyA1LjAxNjkyIDIuMTk5ODggNS4wNDQ3MiAyLjIzOTNDNS4wNzcyNCAyLjI3MjcgNC44MjExIDIuMDk4ODQgNC44NTgyIDIuMTQ0NTdDNS4wNDcyNiAyLjI2NjUzIDUuMjIzNTUgMi4zODUwNCA1LjQwMDE5IDIuNTIwNTVDNS40NzI1OSAyLjU3NjU0IDUuNDI4NTEgMi41NTc4NSA1LjQ1OTc2IDIuNTgyMDdDNS40Nzc2MyAyLjU5NDI0IDUuNzI3MTYgMi43OCA1LjcxODU1IDIuNzY4NkM1LjcwNzQ1IDIuNzI5NjUgNC45MTA3IDIuMTU2NzIgNS4xMzE2MyAyLjI5MjA0QzUuMTc2MDEgMi4zMTcyIDUuMzAyNzUgMi40NDM5MyA1LjI5OTYgMi4zOTk0NkM2LjAwOTM1IDIuOTI4NjUgNi42MTM2NSAzLjUzNjA4IDcuMTY1ODEgNC4xNzI4OUM2LjgyODU3IDMuODI2MDYgNi40NjM3NSAzLjQxNTc2IDYuMDc2OTUgMy4wNzAzNkM2LjAyNDgzIDMuMDIyNjIgNS44NDUyNCAyLjg2MTk5IDUuODU2MjQgMi44OTQ1N0M2LjE5MDYyIDMuMTg0NDMgNi41ODQwOSAzLjU1ODA4IDYuODU4MiAzLjg3MDE2QzYuODY3IDMuODgwMTMgNi44MjMwNiAzLjg1NTU3IDYuODU1MjcgMy44OTM2QzYuOTE2MzMgMy45NjQyMyA3LjEzNDg4IDQuMTcyNDggNy4xNjI4OCA0LjIxNDg5QzcuMTU1MzUgNC4yMTA3NyA3LjA0MTA2IDQuMTA5MyA3LjA2NTIzIDQuMTU0MzRDNy4xMzA2NyA0LjI3NTg4IDcuMjA0MDEgNC4yNTM0IDcuMjc5MSA0LjM0MTg0QzcuMzQwNDIgNC40MTA1OSA3LjY4OTk0IDQuODg3NjYgNy43OTY2NyA0Ljk5NDE4QzcuOTExNzggNS4xMDMxNiA3LjUzNDYxIDQuNjQyNzEgNy41NzQ5OSA0LjY2NjA2QzcuODQ0NjQgNC45NjczNSA4LjA3NTc5IDUuMzA0MDQgOC4yOTg2MyA1LjYxMDM5QzguMzAyMTQgNS42MTQ4IDguMjc5NzcgNS41NjAxOCA4LjMzMDg1IDUuNjI3OTdDOC40MjA1NCA1Ljc0NzcxIDguNDIzMzEgNS43ODY0NiA4LjQ2MzY3IDUuODQ5NjVDOC40OTQzOCA1Ljg5NzI0IDguNTc5NiA2LjAyNTg0IDguNjMyNjEgNi4xMDc0NkM4LjczNTczIDUuODk5NTggOC44MzU2NCA1LjcxMTEzIDguOTE5NzIgNS41ODAxMkM4LjgxNjYzIDUuNzU5OTYgOC43MjY2IDUuOTM5MjggOC42NDE0IDYuMTIyMTFDOC42NTIwNSA2LjEzODc0IDguNjYxOTcgNi4xNTE5MyA4LjY2Nzc3IDYuMTYyMTVDOS4wMTE4NyA1LjQ1MzA4IDkuNDAzNTYgNC43Njk0NSA5Ljg0NTUgNC4xMTUyOEM5Ljk2MjAyIDMuOTUxMjEgOS45MjE5IDQuMDU0NiAxMC4xMDYyIDMuNzgxMjlDMTAuMDQ5IDMuODQ2MTkgOS45OTI4NCAzLjkxMDEzIDkuOTM2MzIgMy45NzY2MUMxMC4wMzI0IDMuODM3OTQgMTAuNDk3OSAzLjI0MDQzIDEwLjU3NiAzLjE0NjUzQzEwLjU4NTYgMy4xMzM5NiAxMC41ODAyIDMuMTAwOSAxMC43MDE5IDIuOTU1MTJDMTAuODEwNyAyLjgyNjI2IDEwLjg0MzEgMi44MTc5MSAxMC45MDYgMi43NTI5N0MxMC45NTkxIDIuNjk4NDUgMTEuMDEzOCAyLjYzMzAxIDExLjAzMDEgMi42MTcyM0MxMS4wNDI0IDIuNjA1MzkgMTEuMDU1MSAyLjYwNzU2IDExLjA4NDggMi41NzkxNEMxMS4xNzk5IDIuNDg4MzMgMTEuMDg0NyAyLjU0NDE0IDExLjIwMSAyLjQ3NDY1QzExLjE3OTggMi40OTgwOSAxMS4xNTg0IDIuNTIxMzUgMTEuMTM3NSAyLjU0NDk3QzExLjI1MDkgMi40MzQxNCAxMS40MTY0IDIuMjk0MzIgMTEuMjU2NiAyLjQ2MzkxQzExLjIyOTQgMi40OTMzMSAxMS4yNDY0IDIuNDYyMTUgMTEuMjI1NCAyLjQ4MzQ0QzEwLjQzNTMgMy4zNDE1MSAxMS4wNjkxIDIuNjYwNTggMTEuMzUzMyAyLjM2NDNDMTEuNDM1MSAyLjI5NzUgMTEuODczMSAxLjg5NzMzIDExLjg5NDMgMS44OTA2N0MxMS45MTczIDEuODc3NTQgMTEuODQ3NCAxLjk0OTc3IDExLjk1NjggMS44NzQwN0MxMS45NzI2IDEuODQ5OTIgMTIuNjE5NSAxLjM4MzA5IDEyLjM5NjMgMS41NjM1MkMxMi4zNDc5IDEuNTk4MTYgMTIuMDM4NyAxLjgyMTY3IDExLjk2OTUgMS44ODE4OEMxMi4xNTI3IDEuNzY3MzkgMTIuNTQzMyAxLjQ0NDMyIDEyLjU5NzUgMS40MTcwNEMxMi43OTU3IDEuMjk3NTMgMTIuMjM3OCAxLjY3ODA0IDEyLjY3OTUgMS40MDIzOUMxMy4wMjU3IDEuMjAxNzMgMTIuNjkxMSAxLjM3NDAyIDEyLjgyMDEgMS4yODkxMUMxMi44OTEzIDEuMjM2OTQgMTMuMzA5NSAxLjA1NjMgMTMuMjg5OCAxLjAzODEzQzEzLjQzMjQgMC45NzI2NTEgMTMuMzU2MSAxLjAyMjU4IDEzLjM3MjggMS4wMTY2NEMxMy4zODk3IDEuMDA4MjEgMTMuNjc2NyAwLjg4NzA1NyAxMy43NzYyIDAuODY0MzAxQzEzLjc4NzUgMC44NjE1MzcgMTMuNzU2IDAuODg2NTk2IDEzLjc2ODQgMC44ODM4MzJDMTMuNzkyMyAwLjg3NTU4NyAxNC4wNzQ3IDAuNzkyMTE3IDE0LjA5MDYgMC43ODkxMDZDMTQuMDk3OSAwLjc4NjMxMiAxNC4wMjU4IDAuNzkxNjA1IDE0LjA1MzUgMC43ODEyOTNDMTQuMDg1NiAwLjc2Njg4OCAxNC4zNjg0IDAuNzA5NTI5IDE0LjM4NTUgMC43MDUxMjFDMTQuNDA2NSAwLjY5MjYzMyAxNC4wNTU3IDAuNzcwOCAxNC4xMTExIDAuNzQ1MTZDMTQuMjczMSAwLjcwNzczNSAxNC41Mzc0IDAuNjU0ODQ5IDE0LjY0NjMgMC42MzI4NTZDMTQuNjE5NSAwLjYzODQ0OSAxNC40NTkgMC42NjA5MzEgMTQuNDA0MSAwLjY2OTk2NUMxNC40MjI2IDAuNjQ0OTA5IDE0LjY5NzMgMC42MDg2NzIgMTQuNjc4NSAwLjYyMjExM0MxNC43MTc2IDAuNjExMDUzIDE0LjY4NDIgMC42MTI0NzggMTQuNzIwNSAwLjYwMTYwNkMxNC43MzM4IDAuNTk4MDEzIDE0LjgzNzEgMC41ODk0ODcgMTQuODU4MiAwLjU4NTAwNEMxNC44NTExIDAuNTg0MDA5IDE0Ljc1MTYgMC41ODM2ODggMTQuNzcyMyAwLjU3ODE2OEMxNC44MTIxIDAuNTY0MjUzIDE1LjEzODggMC41NTQ0NDIgMTUuMTY2OCAwLjU1OTYxM0MxNS4yNDI0IDAuNTY0Nzk0IDE0Ljk3NjYgMC41NzI0NSAxNC45NTI5IDAuNTg0MDI3QzE0Ljk2MTMgMC41ODQ4MiAxNS4xNzU2IDAuNTk3NzUzIDE1LjE4MDUgMC42MDA2MjlDMTUuMTkzMyAwLjYxNTEzOSAxNC45NDI3IDAuNjA3NDU1IDE0Ljk3MTUgMC42MjIxMTNDMTUuMDMzMyAwLjYyMjc1MSAxNS4wOTU3IDAuNjI0NzQ3IDE1LjE1OCAwLjYyNzk3M0MxNC45MTg1IDAuNjM1NjA0IDE0LjQ4MTIgMC42ODA0MTcgMTQuMzc0OCAwLjcyMTcyM0MxNC43MTgzIDAuNjUxMjIxIDE1LjA4NzkgMC42NDc2NzggMTUuMDg3NyAwLjY4NTU5QzE1LjA4NzUgMC43MDA3NTEgMTQuOTM4OSAwLjcxNTQ1MiAxNC45NDUxIDAuNzE5NzdDMTQuOTY4NyAwLjczMTM4NiAxNS4xNzE3IDAuNzEyMTc2IDE1LjE4MjQgMC43MTM5MUMxNS4xODg4IDAuNzE0ODI0IDE1LjE5MjIgMC43MTYwMTMgMTUuMTkyMiAwLjcxNjg0QzE1LjE4NjcgMC43MjI5MDkgMTQuODk2MyAwLjczNTk1OSAxNC44ODI2IDAuNzQzMjA3QzE0Ljg1ODggMC43NTEzNDMgMTQuOTkgMC43NzI2NjMgMTQuOTkgMC43NzkzNEMxNC45ODQzIDAuNzc5Njc2IDE0Ljc4MTEgMC43OTk1ODEgMTQuODUwNCAwLjgwNTcwN0MxNC45MTk1IDAuODEwMjI1IDE1LjA5NTEgMC44MDUxMjQgMTUuMTA3MiAwLjgwNjY4NEMxNS4xNDExIDAuODEwNDUxIDE0LjgyOCAwLjgzMDQyMiAxNC44MjAxIDAuODM3OTM0QzE0LjgyNjUgMC44Mzk0OTEgMTQuOTgzMSAwLjg0MDg1OCAxNC45ODgxIDAuODQ0NzdDMTQuOTgyMiAwLjg0ODQ3NCAxNC44NjQzIDAuODYyNzkxIDE0LjgxODIgMC44Nzc5NzNDMTQuNzgyNCAwLjg4OTE0OCAxNC44ODgyIDAuODg1ODg2IDE0Ljg3MDkgMC44ODg3MTVDMTQuODU4NSAwLjg4Nzg5OSAxNC41NjU2IDAuOTIxNjkgMTQuNTUyNSAwLjkyNzc3N0MxNC41MzIzIDAuOTMzMDIgMTQuNjAwNSAwLjkzMjY2MiAxNC41OTE2IDAuOTM2NTY3QzE0LjU3ODEgMC45NDE4MDQgMTQuNDg1MiAwLjk1MzM1NyAxNC40OTc4IDAuOTU1MTIxQzE0LjUxMjQgMC45NTI0MjIgMTQuODcyNCAwLjk0MjI0NSAxNC44Njg5IDAuOTU1MTIxQzE0Ljg2MDMgMC45NjgwNzQgMTQuNDg3NSAwLjk3NTE0NyAxNC44NDI2IDAuOTk4MDlDMTQuODQ0OSAwLjk5ODA2MyAxNC45MjQyIDAuOTg3NTgzIDE0LjkzMTQgMC45ODczNDhDMTQuOTg0NCAwLjk5NTQ1NiAxNC43MTQ1IDEuMDI4NTEgMTUuMDQ2NyAxLjAwNjg4QzE0LjQzMTggMS4wNzEwNSAxNC45NzEzIDEuMDMyNTggMTQuODgxNiAxLjA2NTQ3QzE0Ljg0NzMgMS4wNzYxOSAxNC42MTQgMS4xMDg5NiAxNC42MTIxIDEuMTEyMzVDMTQuNjM2NiAxLjEyMTMxIDE0LjcxMDcgMS4xMDEyMiAxNC43MzcxIDEuMTA0NTRDMTQuNzQ2MSAxLjEwNjA0IDE0LjU0NDcgMS4xNDk0MyAxNC41OTI2IDEuMTUxNDFDMTQuNjE4MiAxLjE1MDE5IDE0LjgzODkgMS4xMjE0NiAxNC44NDc1IDEuMTIzMDlDMTQuOTM0MyAxLjEyMzY1IDE0LjgzMDIgMS4xNDEyNSAxNC44NDg0IDEuMTQ1NTVDMTQuODYxMiAxLjE0NzY5IDE0Ljk5NDIgMS4xMzg2NSAxNC45OTc4IDEuMTM5NjlDMTQuOTk2MiAxLjE0MTAxIDE0LjgyNjEgMS4xNjg5IDE0Ljc4ODkgMS4xNzk3M0MxNC43NjEgMS4xODY5NiAxNC44NjcyIDEuMTgyNTcgMTQuODQ3NSAxLjE4NjU3QzE0LjcyOSAxLjIwNzU5IDE0LjQ3NTYgMS4yMTk2OCAxNC43MjI1IDEuMjIzNjhDMTQuNzM3MiAxLjIyMzg2IDE0LjgyNjMgMS4yMTI4NiAxNC44MzE4IDEuMjEyOTNDMTQuODg5NCAxLjIxODE3IDE0LjcyMDYgMS4yMzY1NiAxNC42OTIyIDEuMjUxMDJDMTQuNjQzNiAxLjI3MzQ2IDE0Ljg4MTUgMS4yMzMwMSAxNC42ODQ0IDEuMjcwNTVDMTQuODM1NiAxLjI2MDQxIDE0LjkxNjQgMS4yNTE0MSAxNS4wOTI2IDEuMjQxMjVDMTQuNjA3NyAxLjI3OTg2IDE0LjQ0OTMgMS4zNTY3OCAxNC45NzczIDEuMjk1OTRDMTQuODA5MiAxLjMwODI1IDE0LjgzMDEgMS4zMzIwOSAxNC43ODAxIDEuMzM3OTNDMTQuNzQ4NSAxLjM0MDAyIDE0LjUwNDUgMS4zNTc1MyAxNC42MjI4IDEuMzkwNjdDMTQuNjM5MyAxLjM5MzQ5IDE0Ljc4IDEuMzY0NjYgMTQuNzM4MSAxLjM4MzgzQzE0LjM5MDIgMS40MzYzMiAxNC43MzE0IDEuMzkyMyAxNC43MzIyIDEuMzk1NTVDMTQuNzI4IDEuNDA0NzIgMTMuODkzMyAxLjU5MDQ0IDEzLjc2MzUgMS42Nzc3OEMxMy42MDY0IDEuNzQ5MDEgMTMuNDgyMSAxLjg0MzY3IDEzLjQ0OSAxLjg2MTM3QzEzLjM0MDQgMS45MTk3OSAxMy40MjM3IDEuODU5MzEgMTMuMzk3MyAxLjg2ODIxQzEzLjM2NjcgMS44NzYxIDEzLjA4MTEgMi4wNzY0NSAxMy4wNjUyIDIuMDg4OTFDMTMuMDEwMiAyLjExOTA0IDEzLjA0NjUgMi4wNzkwOCAxMy4wNDg2IDIuMDc0MjZDMTIuOTY5MSAyLjEwODQ2IDEyLjU4OTggMi40MDM0NCAxMi40ODcxIDIuNDkyMjNDMTIuNDk3OSAyLjQ5NTA3IDEyLjcwNjEgMi4zMjc5OCAxMi41ODU3IDIuNDQ2MzNDMTIuNDQ5NiAyLjU4Mjg4IDEyLjQxMTcgMi41NjExMSAxMi40MDUxIDIuNTYxNTdDMTEuNzIxNyAzLjE1ODMxIDExLjE0NTYgMy44OTU5OCAxMC42NDczIDQuNjgxNjhDMTAuNjczNiA0LjY4MjMgMTAuOTkzOSA0LjE2NzM3IDExLjAwNzYgNC4xNjAyQzExLjA2MTEgNC4xMDQzMyAxMC40OTk2IDQuOTU2OTUgMTAuNDM2MyA1LjA2NjQ1QzEwLjQ4OTIgNC45ODgwNSAxMC41NDMxIDQuOTA5MSAxMC41OTg0IDQuODMwMTJDMTAuNTM2NSA0Ljk4NjE4IDEwLjMyMTUgNS4yNzU2NiAxMC4yMTk1IDUuNDkyMjNDMTAuMTg3MSA1LjU2MDgzIDEwLjI2NjYgNS40Mzk1NyAxMC4yNjc0IDUuNDQwNDdDMTAuMjM1NSA1LjUyMjYzIDEwLjE2MjcgNS42Mzg3MiAxMC4xOTcxIDUuNTQxMDZDMTAuMTEyOCA1LjczMDQ1IDEwLjEwOTkgNS42OTkyOCAxMC4wMzUgNS44NDA4NkMxMC4wMzI5IDUuODQ1OCAxMC4wNzI4IDUuNzk1MjUgMTAuMDIxMyA1LjkwNzI3QzkuOTk1MDYgNS45NjIyOCA5Ljg1NjMyIDYuMjQ0MDEgOS44NDY0OCA2LjI5MjA0QzkuODQyOTkgNi4zMTAwMiA5Ljk1ODE5IDYuMTg0NzYgOS45Mjg1MSA2LjE0OTQ2QzEwLjEwMDQgNS44NDg1MyA5Ljk2MTM0IDYuMDQwMTUgMTAuMDIyMyA1LjkyMDk0QzEwLjAzMjUgNS45MDI2NiAxMC4wMjc1IDUuOTU2OTUgMTAuMTc2NiA1LjY1MDQzQzEwLjE4MTEgNS43MjgxMiA5Ljk3Nzc4IDYuMDU3NjUgOS45NTI5MiA2LjEyMjExQzkuOTAwOTMgNi4yNDk3NiAxMC4xNzIxIDUuNzU0OSAxMC4xOTYxIDUuNjQ2NTNDMTAuMjAyNSA1LjcwMzUxIDEwLjIxODEgNS42MTM2MSAxMC4yODAxIDUuNTAyOTdDMTAuMzQ4NSA1LjM4MTM3IDEwLjMyODIgNS40Mzg0OSAxMC4zNjQxIDUuMzc0MDdDMTAuNDYzOCA1LjE5NzYxIDEwLjQwMyA1LjI1OTE3IDEwLjUwNTcgNS4xMjMwOUMxMC4zNjgxIDUuMjMxOCAxMC42NDQ1IDQuODY5NDQgMTAuNzI5MyA0Ljc2ODZDMTAuNjE4NSA0Ljk1MTY3IDEwLjUxMiA1LjEzNzEgMTAuNDA5IDUuMzI2MjFDMTAuNDE3NyA1LjMxNzQyIDEwLjQyNjYgNS4zMDg2NiAxMC40MzUzIDUuMjk5ODVDMTAuNDA3MiA1LjM0ODU5IDEwLjM4MDEgNS4zOTYwMSAxMC4zNTIzIDUuNDQ1MzZDMTAuMzUzOSA1LjQzNTkxIDEwLjM1NTggNS40MjYxMyAxMC4zNTcyIDUuNDE3MDRDMTAuMjMzMSA1LjY4NTU2IDEwLjE4MzQgNS43MzQzMiAxMC4xNzA3IDUuNzU2ODhDMTAuMDI3NSA2LjAyNDA0IDkuODcxNDkgNi4zNDY3OCA5Ljc0NDkyIDYuNjI4OTVDOS43MjcwOCA2LjY3MDEyIDkuNzU1OCA2LjY1MTg0IDkuNjA4MiA2Ljk1MzE3QzkuNTYwNDggNy4wNTIyOSA5LjU4Mzc3IDYuOTUyNCA5LjUzOTg0IDcuMDY0NUM5LjUyNDI5IDcuMjIzOTEgOS40OTE0NyA3LjIwODMgOS40NzUzOCA3LjI0ODA5QzkuNDI1ODUgNy4zNzIzMyA5LjQxMTcxIDcuNDQzNjUgOS40MDYwNSA3LjQ1OTAzQzkuMzgzODggNy41MjAwMyA5LjM1MDIyIDcuNjA5NjkgOS4zMjg5IDcuNjcyODlMOC44OTUzMSA4Ljk0ODI5TDguMTkxMjEgNy43NzkzNEM4LjE0Mjg1IDcuNzAwOTEgOC4wNzA1NyA3LjU4ODYxIDguMDE5MzMgNy41MTI3NEM4LjAxODY2IDcuNTEyODggOC4wNTM2NyA3LjU5MjcgNy45OTU4OSA3LjQ5NzExQzcuOTc0NzEgNy40NjE2NiA3LjgyNjg0IDcuMTI0OTkgNy42MjI4NSA2Ljg3N0M3LjY2NjEzIDYuOTQ0NyA3LjcxMjUgNy4wMTg2MyA3Ljc1NTY2IDcuMDg3OTNDNy43MDUzOSA2Ljk5OTU4IDcuMjkwMTkgNi40NjEyNCA3LjM3MzgyIDYuNjA0NTRDNy40Mjg3MyA2LjY5NDc5IDcuNjA3NjMgNi44NzEzNSA3LjU5MTYgNi45MTcwNEM3LjQ3Njk0IDYuNzE3NjMgNi42ODc0MSA1Ljc0NTgyIDYuNjIzODIgNS42NzI4OUM2LjYxNzc4IDUuNjYzMjYgNi42ODAzIDUuNzE2MjUgNi42Njk3MiA1LjcwMTIxQzYuNjYwNjEgNS42ODc2MiA2LjQ3MzUzIDUuNDc1OCA2LjQ1MDk3IDUuNDQzNEM2LjQzOTQ1IDUuNDI1NTIgNi41Mjg0MSA1LjUxNDc4IDYuNTI1MTkgNS41MDM5NUM2LjUxOTY5IDUuNDkxMSA2LjI5MzUyIDUuMjI4ODcgNi4yNjM0NyA1LjIyMTcyQzYuMzI4OTEgNS4yODI2MyA2LjQ4NDk4IDUuNDY4MDQgNi4zODk0NSA1LjM4MTg4QzYuMzc3MTYgNS4zNzA2MSA2LjMyODU4IDUuMjk5NjkgNi4zMTMyOCA1LjI4NjE4QzYuMTczMDEgNS4xNjEwNCA2LjU0ODc5IDUuNTcxODMgNi42MDMzMSA1LjYzOTY5QzYuMzU5NCA1LjM4NTM4IDYuMDEzNDQgNC45NzA1MiA1LjcxNTYyIDQuNzAxMjFDNS42MTAzMiA0LjU3NzcyIDUuOTAxNzggNC44NTQ3OCA1Ljc4MDA3IDQuNzE3ODJDNS41MzYwMSA0LjQ0Njc3IDUuNjgwMzggNC42NDI2OSA1LjY4NDM3IDQuNjUzMzZDNS42MDc0NiA0LjU5NzI4IDUuNDI1OTcgNC4zMjMxNiA1LjM4NDU2IDQuMzY3MjNDNS4yODg5NiA0LjI2OTU0IDUuMzI2OTYgNC4yOTI2IDUuMTc2NTYgNC4xNzI4OUM1LjE5MjkxIDQuMTkyMzUgNS4yMDkxNSA0LjIxMTkxIDUuMjI1MzggNC4yMzE0OUM1LjA0NDM3IDQuMTE1NzUgNC43NTE0NSAzLjc3NzI2IDQuNzc3MTQgMy43ODkxMUM0Ljg2MDgyIDMuODI4NjcgNS4wMjYxIDMuOTk3MDIgNS4wNDE3OSA0LjAwOTgxQzUuMDY1MSA0LjAyODM2IDUuMTcwNDUgNC4wMzIxMSA1LjM3ODcxIDQuMjkwMDhDNS41MDc5MyA0LjM0Nzg4IDUuMDA1NjEgMy45MjkzNyA1LjI0ODgyIDQuMTAyNThDNS4wOTg3NCAzLjk2NTQzIDQuNDYxNjYgMy40NTE1NCA0LjM1MDM4IDMuNDE1MDhDNC4zMzgwMiAzLjQxMTA4IDQuMzY4MzkgMy40NzY2NCA0LjIxMzY3IDMuMzU1NTFDNC4xMzk0NCAzLjI5NzkyIDQuMzMxNzkgMy40MTYwOCA0LjMwMDU4IDMuMzg1NzlDNC4yNTMwOCAzLjMzODk2IDMuODQyOTQgMy4wNzExNiAzLjM4OTQ1IDIuOTA1MzJDMi45MzY4MiAyLjcyODQgMi40NjIwNyAyLjcwMTUgMi4zMTcxOCAyLjcxMDk4QzIuMjk4NTEgMi43MTEzOSAyLjMwNDM0IDIuNjk4MjMgMi4yODY5MSAyLjY5ODI5SDIuMjg1OTNDMi4yMTM2NSAyLjY5ODMgMi4wMjYyOSAyLjczODg0IDEuOTU0ODggMi43NTQ5M0MyLjEyMzU3IDIuNzM5MTMgMS44MDI3MSAyLjgyMTM2IDEuNzk3NjUgMi44NDY3MkMxLjc0ODEgMi44Nzg0OSAxLjc0MjI3IDIuODU3MDEgMS43MjI0NSAyLjg3MTE0QzEuNjQ4NDIgMi44OTI4OCAxLjY2NDY4IDMuMjI5ODMgMS42NTUwNyAzLjQzODUyQzEuNzAzMDkgMy40MTg2MyAxLjY5NzIxIDMuODAwOTggMS43NjY0IDMuOTk0MThDMS44MTAwNSA0LjEzMDA2IDEuOTI3IDQuMzI4ODEgMS44NzU3OCA0LjEyNzk3QzEuOTY1ODQgNC4zODI1IDIuMDg0NjcgNC42MjMzMSAyLjIwMTk1IDQuODU4NDRDMi4yMTk5MyA0Ljg5NDM5IDIuMTgwMTUgNC44NTE2MSAyLjIxMTcxIDQuOTEzMTNDMi4yMTQ4MSA0LjkxODc5IDIuMjMzODEgNC45MTk5NyAyLjI2MjQ5IDQuOTczNjhDMi41MDkyMiA1LjQyNTI2IDIuMzY2MiA1LjIyMDc4IDIuNDAxMTcgNS4zMTE1N0MyLjQyMTYyIDUuMzYyMzkgMi40Mzc4OSA1LjM5Njc5IDIuNDUwOTcgNS40MjI4OUMyLjMwMTEyIDUuMTU2MTkgMi4xNDY4NiA0Ljg1NTIxIDIuMTA3MjIgNC43Njk1N0MyLjEwMjIzIDQuODU0NDEgMi40MTE0NCA1LjM2Njc1IDIuNDg2MTMgNS41MTQ2OUMyLjQ4ODY5IDUuNTIwMDkgMi40NjA4NyA1LjUxMjI1IDIuNDYzNjcgNS41MTc2MkMyLjQ5MTQxIDUuNTc0MTggMi43MDc5MyA1LjkzNzE4IDIuNjg2MzIgNS44NDk2NUMyLjY3OTU0IDUuODI0OTggMi41ODA1NCA1LjY1NTA5IDIuNDcyNDYgNS40NjE5NkMyLjUwNDkzIDUuNTExNjEgMi41MDM4IDUuNDYzMTIgMi41MDk1NiA1LjQ3MDc1QzIuNTc5NDQgNS41NzYwMSAyLjcyNTkxIDUuODc2NDIgMi43NzkxIDUuOTcwNzVDMi43OTE1NiA1Ljk5MzA4IDIuODAzMDkgNS45ODUgMi44MDU0NiA1Ljk4ODMyQzIuODU1NDUgNi4wNzg2OSAyLjc5NzQxIDYuMDYzMzggMi44OTA0MiA2LjEzMjg2QzIuOTQxNzUgNi4zMjEyNSAyLjcwMjUgNS44MzUwNiAyLjY5NDEzIDUuODg1NzlDMi42Nzg3OSA1LjkyNjM2IDMuMzI3NDkgNi45NDE3IDMuMzcxODcgNi45MjA5NEMzLjM3MDUzIDYuOTI3MTMgMy4zNzU4MyA2Ljk0NDM0IDMuMzg5NDUgNi45NzY2MUMzLjQxODQ3IDcuMDQ3NTQgMy42MDk3NCA3LjMyNjQgMy42NTAxOSA3LjM3MTE0QzMuNjU3NDQgNy4zNzc4OCAzLjY4OTg3IDcuMzUyNDUgMy42OTcwNiA3LjM2MjM1QzMuNzE3MDEgNy4zOTEzNSAzLjkyMzkzIDcuNzQ5MTUgNC4wMzM5OCA3Ljg2MTM3QzMuOTkwNDcgNy43ODkzNSAzLjk0NjgzIDcuNzE3MjkgMy45MDQxIDcuNjQ1NTVDNC4xOTQwMyA4LjA1OTQ3IDQuMTYxOTMgNy45ODgxNSA0LjA3NDAyIDcuODQyODJDNC4wNjkyOSA3LjgzNTg4IDQuMDY1OCA3LjgyNzk4IDQuMDYxMzIgNy44MjEzM0MzLjk5MzQ3IDcuNzA5MSAzLjkwNTY3IDcuNTY3NCAzLjkwNzAzIDcuNTYzNTJDMy45MTUxNSA3LjU1Njk5IDQuNDEzMjMgOC4yNDYyNiA0LjI4NTkzIDguMTMzODNDNC4yNjUxMyA4LjExNDEyIDQuMDUxNjggNy43ODQ1MiA0LjE0MjM4IDcuOTZDNC4xNTgyMyA3Ljk5MTE1IDQuMzE0OTMgOC4xOTU5IDQuMzIwMTEgOC4yMDgwNUM0LjM1NDI4IDguMjkxODQgNC4wMDY5OCA3Ljg1MjkzIDQuMDIzMjQgNy45MjQ4NUM0LjEyNDE1IDguMDIwMTggNC4yMTQ4NCA4LjE3MTYzIDQuMzExMzIgOC4yOTMwMUM0LjM1NTA5IDguMzQ3OTggNC4zODI5IDguMzQ5NzIgNC4zODg0NyA4LjM1NjQ5QzQuNDY5ODEgOC40NTg5NyA0LjQwODI0IDguNDEzMzEgNC40MzQzNyA4LjQ0ODI5QzQuNDQ5ODQgOC40Njg1MSA0LjYzOTMzIDguNjQ3MzcgNC41NTc0MiA4LjY0NjUzQzUuMTA0MSA5LjMwMDYgNC43MzQ0NiA4LjgwNzc5IDQuNDI0NiA4LjM4ODcxQzQuNTQwNTQgOC41MDc5IDQuNzIzOCA4Ljc3NTE2IDQuODE1MjMgOC44ODc3NEM0Ljg0Nzg3IDguOTI3ODkgNC44NDcwNSA4Ljg5MDggNC45MDMxMiA4Ljk1ODA1QzUuMDE3NDkgOS4wOTc4IDUuNTIzODIgOS43OTg1MiA1LjY1OTk2IDkuOTc5NTRDNS41Njc3IDkuODc0NzQgNS41NzI4OSA5LjkyMTM2IDUuNjQwNDIgMTAuMDA0OUM1LjcwNzcgMTAuMDg3OSA1LjY3OTAxIDkuOTk4NzcgNS42OTQxMyAxMC4wMTE4QzUuNzExNTEgMTAuMDI4NiA2LjAwNzcyIDEwLjQyNzkgNi4wNjUyMyAxMC40OTIyQzUuODIwNTQgMTAuMjA0NyA1Ljg1MjggMTAuMjg1NiA2LjA1MTU2IDEwLjUzOTFDNi4wMTY3OSAxMC41MDcxIDUuOTgxMTMgMTAuNDczNyA1Ljk0NzA2IDEwLjQ0MjRDNi4wNzMyMyAxMC41ODUzIDYuMjkxODYgMTAuOTE2NiA2LjM2Nzk2IDEwLjk5MjJDNi4zNzk5MyAxMS4wMDQxIDYuMzU4NjEgMTAuOTQ1MyA2LjM2NTAzIDEwLjk1MTJDNi40MzA2OSAxMS4wMTgyIDYuNjIzMTEgMTEuMjg4MSA2LjYzNzQ5IDExLjI5NEM2LjY1MDI2IDExLjMgNi41NzY1NiAxMS4xODE1IDYuNjE2MDEgMTEuMjE1OUM2LjYyNDI4IDExLjIyMyA2LjY4NjMzIDExLjM0NSA2Ljc3NDIxIDExLjQ0MDVDNi44MDY3NCAxMS40NzU4IDYuODA0NjggMTEuNDQwNyA2LjgxMzI4IDExLjQ0OTNDNi44ODQ1IDExLjUyMDMgNi44MiAxMS40OTYxIDYuOTQ1MTEgMTEuNjM4N0M3LjAzNjkgMTEuNzQzMSA3LjEyOTQyIDExLjgwMTEgNy4yNDAwMyAxMS45NTAyQzYuODc4NzQgMTEuNDUxNCA3LjE5NDQ2IDExLjg1ODQgNy4zNzM4MiAxMi4wNTA4QzcuNDAyNCAxMi4wODEyIDcuNDA5NzggMTIuMDMyNCA3LjU1NjQ0IDEyLjIzMzRDNy4xNjA3MyAxMS44Njk2IDcuNjI1NDggMTIuMzcyMSA3LjcxMzY3IDEyLjQ3NTZDNy43MTg1OSAxMi40ODE4IDcuNzAxNjQgMTIuNTAwMSA3Ljc0Njg3IDEyLjU1MzhDNy43NTA3MSAxMi41NTgxIDcuNzU4NzkgMTIuNTQwOSA3LjgwMTU2IDEyLjU4ODlDOC4yMDA1MSAxMy4wMzUgNy45MzU5MyAxMi43NTcyIDcuOTk2ODcgMTIuODUzNkM4LjAyMTUgMTIuODkzMSA4LjIzOTU2IDEzLjEwODkgOC4yODc4OCAxMy4xNjMxQzguMjk5NDIgMTMuMTc2MyA4LjI4MTUxIDEzLjE4MTUgOC4zMjU5NyAxMy4yMzE1QzguNDA3MzcgMTMuMzIzIDguNTAxMzMgMTMuNDAyOCA4LjU1NDQ5IDEzLjQ2MUM4LjU2MDI5IDEzLjQ2NzUgOC41NDE4MSAxMy40ODgyIDguNjQ1MzEgMTMuNTkxOEM4LjY3Njc3IDEzLjYyMzcgOC43MTk1MiAxMy42NTggOC42ODE0NCAxMy42MDI2QzguNTczMDIgMTMuNDQwNCA4LjI3NTQ1IDEzLjE2ODQgOC4xNDQzMyAxMi45NzY2QzguMDI2MjMgMTIuODA0NCA4LjQ1NTIgMTMuMjk0NCA4LjQ4ODA4IDEzLjMzMTFDOC40OTUyNSAxMy4zMzk1IDguMzk3NTkgMTMuMjQ5MyA4LjQ4NTE1IDEzLjM1MzZDOC41NDE4OSAxMy40MjEgOC42NDcxMSAxMy41MDA0IDguNzQyOTYgMTMuNTk0OEM4LjgyNzU4IDEzLjUzODQgOC45MjIyMiAxMy40NzUyIDguOTYyNjkgMTMuNDIzOUM5LjAyNzc1IDEzLjM0MjEgOC45NzMwOSAxMy4zMzY2IDguOTc3MzQgMTMuMzI4MkM4Ljk4NDgzIDEzLjMxNTEgOS4wNzM3OCAxMy4yMTcgOS4wOTk0MSAxMy4xNzY4QzkuMTI4OTIgMTMuMTMwMiA5LjA5Nzg2IDEzLjEzOTEgOS4xNDkyMSAxMy4wNjc0QzkuMjYxNzYgMTIuOTA2NiA5LjI5NTk1IDEyLjkzOCA5LjMxMTMyIDEyLjkyNDhDOS40OTYyMyAxMi43NTkyIDkuMzc2NjQgMTIuNzk2OCA5LjQwOCAxMi43NTFDOS40NDUyNyAxMi43MDAxIDkuOTE0OTMgMTIuMTc0NyA5Ljk5Mzk0IDEyLjA0OThDOS45NjI5NSAxMi4xMDI4IDkuOTMzNDIgMTIuMTUyOSA5LjkwMTE3IDEyLjIwNzFDOS45OTI1NCAxMi4xNDI1IDEwLjAyNjkgMTIuMDI0NSAxMC4wNjkxIDEyLjA1NjdDMTAuMDE3MiAxMS45ODUxIDEwLjIwMjQgMTEuODQ3NyAxMC4yNDQ5IDExLjc5MkMxMC4yNjE0IDExLjc3MDMgMTAuMjQ5MyAxMS43NjI0IDEwLjI3MDMgMTEuNzM1NEMxMC4zNTM3IDExLjYyODcgMTAuNTM5OSAxMS40MTQ3IDEwLjU3OTkgMTEuMzUyNkMxMC43NDQxIDExLjA5NTUgMTAuMjIyIDExLjY2MyAxMC4xNzU2IDExLjcxMzlDMTAuMjU4MyAxMS42MTQ3IDEwLjY3MTQgMTEuMDY1NCAxMC40NDEyIDExLjI4NzJDMTAuNDA1NCAxMS4zMjE4IDEwLjM4MSAxMS40MTUyIDEwLjM2NSAxMS40Mzc1QzEwLjI1NjkgMTEuNTg4MiAxMC4zMjEgMTEuNDUyNyAxMC4zMDk0IDExLjQ2MkMxMC4yODkzIDExLjQ3OSAxMC4yNDA2IDExLjU5MTcgMTAuMjE1NiAxMS42MTYzQzEwLjIwNzkgMTEuNjIzNiAxMC4yMjg0IDExLjU0OTYgMTAuMTEzMSAxMS42OTE0QzEwLjE1MTYgMTEuNTk2MyAxMC40NzU4IDExLjIyOTYgMTAuNTE0NCAxMS4xNjlDMTAuNTI1NCAxMS4xNTAxIDEwLjM4NzUgMTEuMjIxIDEwLjcwMTkgMTAuOTI0OEMxMC42OTQ1IDEwLjkyNDkgMTAuNjg3IDEwLjkyNDggMTAuNjc5NSAxMC45MjQ4QzEwLjgyMjggMTAuNzM4NiAxMC45NzE0IDEwLjU0MjkgMTEuMTE1IDEwLjM1MjZDMTEuMTEwNCAxMC4zODE4IDExLjA1MTkgMTAuNTA0OCAxMS4xNDkyIDEwLjM2OTJDMTEuMjA1MyAxMC4yOTA3IDExLjEzNjkgMTAuMzI2OCAxMS4xNDE0IDEwLjMxOTRDMTEuMTg5MyAxMC4yNDk1IDEyLjEzMDcgOS4wMTc0MiAxMi4yOTY3IDguNzcyNUMxMi4zNTU2IDguNjg5NDggMTIuNDk5OCA4LjQ0MzUyIDEyLjUxMTUgOC40MjU4MkMxMi41ODQ2IDguMzE5NTMgMTIuODU5IDcuOTU2OTcgMTIuOTA3IDcuODc5OTNDMTIuOTM3MyA3LjgzMTg3IDEyLjg4NSA3Ljg2MDMzIDEyLjkxNDggNy44MTkzOEMxMi45NDI0IDcuNzgxODEgMTIuOTM2MyA3LjgzNzA2IDEyLjk0NTEgNy44MjYyMUMxMy4wMjE0IDcuNzM2NzEgMTMuNDc5NyA2Ljk5MDQzIDEzLjYxMDIgNi44MzAxMkMxMy41Mzc0IDYuOTMxOTQgMTMuMjMwNyA3LjQ5MTE3IDEzLjI1MjcgNy40OTAyOEMxMy4yNjEyIDcuNDgzOTEgMTMuMzU4OSA3LjM3MzAyIDEzLjM2OCA3LjM0MTg0QzEzLjQxNjIgNy4zMTE4OCAxMy40NTgzIDcuMTE5ODIgMTMuNTIzMiA3LjA0NTk0QzEzLjUzMDYgNy4wMzc1OCAxMy41Mzk5IDcuMDk2MyAxMy42NDE0IDYuOTU0MTRDMTMuNjc2NSA2LjkwNDgxIDEzLjczNTQgNi43NTc3IDEzLjg0OTQgNi42NDM2QzEzLjk2NzEgNi40Mzk2OSAxNC42MTk2IDUuNDQ1NTYgMTQuNjEzMSA1LjM1MTYxQzE0LjYwOTIgNS4zNTMxNiAxNC41MTc5IDUuNDg2NjIgMTQuNTU3NCA1LjM3OTkzQzE0LjYxMDIgNS4yMzU3NSAxNC42MTQxIDUuMzk0MTQgMTQuNzA0OSA1LjI0NDE4QzE0LjcyMjQgNS4yMTc1IDE0LjkzMjYgNC44MDQ4IDE0LjkzNzMgNC43ODEyOUMxNC45NjI1IDQuNjMyMjggMTQuNzU4OCA0Ljk4NjY1IDE0Ljc1MzcgNC45ODI0NkMxNC43NDkxIDQuOTY0NDkgMTQuODk3MyA0LjY1OTI1IDE0LjkwOCA0LjY0MjYyQzE0LjkxNzIgNC42MzE5NSAxNC44NDQzIDQuOTEzMzcgMTQuOTc2NCA0LjU5ODY4QzE0Ljk1MjggNC42Mjk4NyAxNC45MjgxIDQuNjYwOTMgMTQuOTA0MSA0LjY5MjQzQzE0Ljk2MzIgNC41NDMxMiAxNS4wMDYgNC41NDk3NSAxNS4wMjUyIDQuNTE2NjRDMTUuMDg0OCA0LjQxMjYgMTUuMDc3NCA0LjI4MDQxIDE1LjIyODMgNC4xMzc3NEMxNS4yNjc4IDQuMTAxMTEgMTUuMjU1MiA0LjE4NTk2IDE1LjI2MDUgNC4xODE2OEMxNS4zMTExIDQuMTM4MzYgMTUuMjcyNCA0LjAzNzMyIDE1LjM1ODIgMy45ODA1MUMxNS4zNjM4IDMuOTc3MDkgMTUuMzE5MSA0LjE3NSAxNS40NTI5IDMuODUxNjFDMTUuNDM5IDMuODcxNDMgMTUuNDI1MSAzLjg5MjEyIDE1LjQxMDkgMy45MTIxNUMxNS40MTg3IDMuODY2NDYgMTUuNTQxNyAzLjUyMjc1IDE1LjU1NTUgMy40ODQ0MkMxNS42MDU3IDMuMzYyNTcgMTUuNjA3NSAzLjQ4MzY2IDE1LjY0MzQgMy4zNTg0NEMxNS41Njc5IDMuNDIzNzEgMTUuNjc2MSAzLjAzNDIgMTUuNzEwNyAzLjA3MzI5QzE1LjY2OTIgMy4wMDk2MyAxNS43NzcgMi43MDk3MSAxNS43ODEgMi42MDU1MUMxNS43OTAxIDIuNTIyODcgMTUuNzU5OSAyLjQwNzk2IDE1Ljc1OTYgMi4zOTY1M0MxNS43NjEzIDIuMzc5OTcgMTUuODAyMiAyLjM3ODg1IDE1LjgwNjQgMi4zNDc3QzE1LjgwODQgMi4zMzMxNSAxNS43NTk3IDIuMjc0OTEgMTUuNzk1NyAyLjI2ODZDMTUuODAzMyAyLjI2NjggMTUuODU5OSAyLjIyOTQ2IDE1Ljg3NzcgMi4yMjE3MkMxNS45MDkgMi4yMDgyOSAxNS44Nzk1IDIuMjgyNzEgMTUuOTE3OCAyLjI3NTQzQzE1Ljk1OTEgMi4yNTYyOSAxNS45MDgxIDIuMTk3ODkgMTUuOTA4IDIuMTk4MjlDMTUuOTA3MyAyLjE2MzQ3IDE1Ljk1MDUgMi4xMzgwNSAxNS45NjM3IDIuMTMwOUMxNS45ODg3IDIuMTA1OSAxNS45NDUzIDIuMDc0MDcgMTUuOTQxMiAyLjA2OTM4QzE1LjkzOTUgMi4wNTE3NCAxNS45OTI0IDIuMDUyODggMTYuMDA2NiAyLjAzODEzQzE2LjAyODcgMi4wMTgzOCAxNS45ODg3IDEuOTM0NjQgMTYuMDA3NiAxLjkzNTU5QzE2LjA0MzYgMS45Mzk5NCAxNi4wNzE0IDIuMDEyMDMgMTYuMDc0IDIuMDE2NjRDMTYuMTI5NyAyLjAzNTcgMTYuMTI5MyAxLjk0MDk1IDE2LjExOTkgMS44OTU1NUMxNi4xMTk2IDEuODgyODkgMTYuMTU3IDEuODkyNDIgMTYuMTUzMSAxLjg4NTc5QzE2LjA4NiAxLjc4MjE3IDE2LjA4MjEgMS45NDI1IDE2LjAyNjIgMS44OTY1M0MxNS45NzE2IDEuODU4MDYgMTYuMDYwNiAxLjg2MjkgMTYuMDY4MiAxLjg2MTM3QzE2LjA2OTEgMS44NTczNyAxNS45ODg3IDEuODExMjUgMTUuOTc1NCAxLjc5MTA2QzE1Ljk4MzkgMS43NzY3NiAxNi4yMjc4IDEuODMyNTQgMTYuMjQzIDEuODEwNTlDMTYuMTc0NiAxLjc2MDcgMTYuMTA3MSAxLjcyODc0IDE2LjAwODYgMS42OTUzNkMxNi4wMjM2IDEuNjQ3NiAxNi4xMzM0IDEuNzQwNjMgMTYuMTQxNCAxLjc0MzIxQzE2LjE2ODggMS43NDgzMiAxNi4xMTk4IDEuNjkwODkgMTYuMTI3NyAxLjY3ODc1QzE2LjEzMzkgMS42NzAzNyAxNi4yMzI2IDEuNjg5OTIgMTYuMTY1OCAxLjYzMzgzQzE2LjE0MjkgMS42MTU1NCAxNi4wNjMxIDEuNjA3NzkgMTUuOTY0NiAxLjUzOTExQzE2LjM3MiAxLjY2NTMgMTYuMTIxMyAxLjUyNzc0IDE2LjExMDEgMS41MDJDMTYuMTAzMyAxLjQ4MDExIDE2LjMzMDkgMS41Mzk3NCAxNi4wNzExIDEuNDMxNjhDMTYuMDkzNSAxLjM0MTE1IDE2LjA4ODYgMS40MDQ0OCAxNi4xNzA3IDEuNDIzODdDMTYuMjYzNyAxLjQ1MjQgMTYuMDk1IDEuMzEwNzEgMTYuMzc1OCAxLjUxMjc0QzE2LjM5NjkgMS40NjI3MSAxNi4xMjY4IDEuMzIxNzcgMTYuMTA2MiAxLjMxOTM4QzE2LjA5NSAxLjMxMTE5IDE2LjE2NjggMS4zMTY4IDE2LjE0NjMgMS4zMDA4MkMxNS45MDc3IDEuMTI2MTYgMTYuMDc3NyAxLjIyODEyIDE2LjAxMzUgMS4xNTA0M0MxNi4wMTIzIDEuMTQxMDcgMTUuNzE2NiAxLjA1MjkxIDE1Ljk0NjEgMS4wOTc3QzE2LjM0MTEgMS4xODY3NyAxNi40NTE3IDEuMzczMjQgMTYuNTgzOCAxLjMwNTcxQzE2LjM2MDMgMS4wNDY2NiAxNS45MzU5IDEuMDMxNDkgMTUuODQxNiAxLjAxNzYyQzE1LjY4NzkgMC45OTEzMTcgMTUuODUwNyAwLjk5Mzk5NCAxNS44MzQ4IDAuOTgzNDQyQzE1LjgyNjkgMC45Nzg2MDcgMTUuNjk3OSAwLjk1OTI0OCAxNS43IDAuOTU4MDUxQzE1LjY2MTQgMC45MDI2NjQgMTUuODA0NiAwLjkxNTQ0NCAxNS45ODgxIDAuOTcyNjk5QzE2LjE1OTcgMS4wMjQyMSAxNi4zNTk0IDEuMTM1MDMgMTYuNDUzOSAxLjE4NTU5QzE2LjQxMjkgMS4xNDMzNyAxNi4zNjY5IDEuMTAyNzMgMTYuMzE3MiAxLjA2MzUyQzE2LjM5MzUgMS4wOTc2OSAxNi40NjUgMS4xMzY2NSAxNi41MzEgMS4xNzk3M0MxNi4yMTM1IDAuOTYyMjU1IDE2LjUyOTUgMS4xNTIyOCAxNi42NTIxIDEuMTUxNDFDMTYuNjggMS4xNDk1OCAxNi40NDcxIDEuMDE3MDMgMTYuNzI0NCAxLjE2MDJDMTYuNTQ2MiAxLjAxMTQ5IDE2LjYxNjggMS4wMzk3MiAxNi40MTk3IDAuOTU5MDI3QzE2LjQ0MzIgMC45MjA1NzYgMTYuODc5OCAxLjE0NjQxIDE3LjAxMDUgMS4zMjMyOUMxNi43ODkyIDEuMDMyMTYgMTYuNjg1NCAxLjAyNzQ1IDE2LjYzMjYgMS4wMDQ5M0MxNi41NzA4IDAuOTg5NzM2IDE2LjUyOSAwLjk1OTM4MSAxNi4yNzAzIDAuODIyMzA5QzE2LjE2MjIgMC44MjM4NjggMTYuNDEwMiAwLjkxMzAwMiAxNi4zOTA0IDAuOTE1MDgyQzE2LjI5NjggMC44OTgzMzUgMTYuMTYwMiAwLjgwMDkzOCAxNS45Mjc1IDAuODM1OTgxQzE1Ljg5MTcgMC44NDMxMjMgMTYuMDI1MiAwLjkxMzI0OSAxNS44MTMzIDAuODY5MTg0QzE1Ljc4MjUgMC44NjI3NDMgMTUuNjc1IDAuODEwNDYxIDE1LjY3MzYgMC44MDc2NkMxNS42OTM3IDAuNzgwNzMgMTUuODEyMyAwLjgwOTg3NCAxNS44MjYgMC44MDA4MjRDMTUuODI3NiAwLjc4ODg4MyAxNS42ODk5IDAuNzczOTI2IDE1LjY5MDIgMC43NzE1MjdDMTUuNjkxOSAwLjczNTY5IDE1LjgwMjYgMC43NzQzNzggMTUuNzg5OCAwLjc2MTc2MkMxNS43Njc3IDAuNzMzMDYyIDE1LjI0MDEgMC41Nzc2NjEgMTUuOTM2MyAwLjcwOTAyN0MxNS4zNDk4IDAuNjU2OTcxIDE1Ljg0MDcgMC43MTQyODYgMTYuMDg2NyAwLjc3MDU1MUMxNi4xNDUyIDAuNzgzNDE1IDE2LjE2NjcgMC43NjcyMTQgMTYuMjQ4OCAwLjc4ODEyOUMxNi4zNDcgMC44MTEzNTcgMTYuNDkwMyAwLjg4OTk4MiAxNi41NDE4IDAuOTE2MDU5QzE2LjYgMC45NDk3MDMgMTYuMjk4OSAwLjY5ODQxOCAxNi43NjE1IDEuMDEyNzRDMTYuNjY3NyAwLjkwODA2IDE2LjQ4MDkgMC44MDEzNCAxNi4yOTk2IDAuNzM4MzI0QzE2LjEzMjMgMC42Nzc5MDggMTUuOTQ5MiAwLjY0MDQ5IDE1LjgxNDMgMC42MDA2MjlDMTUuNTg0OCAwLjUzMTA0MyAxNS42Njg2IDAuNTIwMjMyIDE1LjgyNCAwLjUzMDMxN0MxNi4wMTA2IDAuNTQ0MDgyIDE2LjI1NTggMC42MTMwOTcgMTYuMzAwNiAwLjYyNzk3M0MxNi4zMjUzIDAuNjM0NjYxIDE2LjI1NDQgMC41Nzk0NyAxNi4yNzAzIDAuNTgzMDUxQzE2LjI4NDYgMC41NjUwOTEgMTYuODI3MyAwLjg0NzA0OSAxNi44Njk5IDAuODgxODc5QzE2LjkzMjQgMC44OTYxNjkgMTYuNjkyMiAwLjc1NjA4OCAxNi42ODUzIDAuNzI5NTM1QzE2LjY4ODggMC42NzQ2ODEgMTcuMzA3NiAxLjE2OTkxIDE2Ljk5IDAuODc0MDY3QzE2Ljc3NDMgMC42NTkxNzggMTYuMjcyMSAwLjUzNjc2OSAxNi4yMzQyIDAuNDU5MDI3Wk05LjMwMTU2IDE0LjQ2NzhMOS4zMjg5IDE0LjQ2ODhDOS4zMjU4OSAxNC40NTk5IDkuMzMzNjEgMTQuNDYwMSA5LjM0MDYyIDE0LjQ1OUw5LjI5NzY1IDE0LjQ1ODFDOS4yOTkxNiAxNC40NjEgOS4yOTk1NyAxNC40NjQ2IDkuMzAxNTYgMTQuNDY3OFpNOC4xNDkyMSAxNC40Nkg4LjE4MjQyQzguMTg0OTEgMTQuNDU3MiA4LjE4NzYgMTQuNDUzNCA4LjE5MTIxIDE0LjQ0OTNIOC4xNTk5NkM4LjE1MTQ5IDE0LjQ1NzUgOC4xNDkyNyAxNC40NjEyIDguMTQ5MjEgMTQuNDZaTTkuMjc4MTIgMTQuNDExMkM5LjI4Mjg2IDE0LjQyMSA5LjI4NTEgMTQuNDI5OSA5LjI5MDgxIDE0LjQ0NTRMOS4zNTQyOSAxNC40NDYzQzkuMzUyMzMgMTQuNDUwMSA5LjMzMzcgMTQuNDM0OCA5LjMyNjk1IDE0LjQyNjhDOS4zMjI1MiAxNC40MjEyIDkuMzE5NTkgMTQuNDE1NyA5LjMxNzE4IDE0LjQxMTJIOS4yNzgxMlpNOC4xODgyOCAxNC40MjE5QzguMTgyMiAxNC40MjgzIDguMTc2MTQgMTQuNDMzIDguMTcxNjcgMTQuNDM3NUg4LjIwMTk1QzguMjEwNTIgMTQuNDI3NyA4LjIyMDc2IDE0LjQxNTcgOC4yMzIyMiAxNC40MDI0SDguMjA1ODVDOC4xOTg1NiAxNC40MTAxIDguMTkzMjkgMTQuNDE2OSA4LjE4ODI4IDE0LjQyMTlaTTguMTI0OCAxNC40Mzc1SDguMTQzMzVDOC4xNDc4OCAxNC40Mjc1IDguMTU0MzUgMTQuNDEzMiA4LjE2MDkzIDE0LjQwMTRIOC4xNDgyNEM4LjEzNTQzIDE0LjQxOCA4LjExODUzIDE0LjQzOTYgOC4xMjQ4IDE0LjQzNzVaTTExLjA4MzggMTQuMDg0QzExLjA3NDcgMTQuMDcyIDEwLjg5ODMgMTQuMjU0NiAxMC45MDIxIDE0LjI4ODFDMTAuOTMyNiAxNC4yNTI2IDExLjA4NiAxNC4wOTUgMTEuMDgzOCAxNC4wODRaTTguMTE3OTYgMTMuMDgwMUM4LjA4OTM2IDEzLjA3NyA4LjI0MTkzIDEzLjI0MzMgOC4yNDM5NCAxMy4yNDgxQzguMjQ3ODYgMTMuMjU3MSA4LjIyODY4IDEzLjMxNzUgOC4yNDAwMyAxMy4zMzRDOC4yNTY2OSAxMy4zNTczIDguNDQyODMgMTMuNTc1OCA4LjU3ODkgMTMuNzM4M0M4LjU4NTkzIDEzLjczMDYgOC41OTIyOCAxMy43MjQ0IDguNTk2NDggMTMuNzE5OEM4LjYxMDE3IDEzLjcxOCA4LjYwMzk4IDEzLjcyOTkgOC41ODg2NyAxMy43NUM4LjU5ODMzIDEzLjc2MTYgOC42MDcwMyAxMy43NzM0IDguNjE2MDEgMTMuNzg0MkM4LjYyMzIyIDEzLjc3MiA4LjYyODQ4IDEzLjc2MDYgOC42MzE2MyAxMy43NDkxQzguNjA4NjggMTMuNzE3MyA4LjU5Mzk2IDEzLjcwNjggOC41ODE4MyAxMy43MDMyQzguNTU4NzggMTMuNzIzIDguNTU3ODQgMTMuNzE2NSA4LjU2NzE4IDEzLjY5NzNDOC41NjM1NSAxMy42OTY4IDguNTYwNjQgMTMuNjk3OSA4LjU1ODM5IDEzLjY5NTRDOC41MjY3NiAxMy42NTc5IDguNDc0NDggMTMuNTY0MyA4LjQwOTk2IDEzLjQ5NjFDOC40NzMgMTMuNTU2OCA4LjUyNTY3IDEzLjYwNTEgOC41ODc2OSAxMy42NjQxQzguNTg5NjggMTMuNjYxNCA4LjU5MjM4IDEzLjY1OTEgOC41OTQ1MyAxMy42NTYzQzguNDY3NTQgMTMuNDk2MiA4LjEzODM2IDEzLjA4NzIgOC4xMTc5NiAxMy4wODAxWk04LjYwNjI0IDEzLjY4MTdDOC42MTQzNSAxMy42ODk0IDguNjIzMTMgMTMuNjk2OSA4LjYzMTYzIDEzLjcwNTFDOC42MjgyNyAxMy42OTc5IDguNjIzMTIgMTMuNjkwNyA4LjYxNjAxIDEzLjY4NDZWMTMuNjgzNkM4LjYxNDIzIDEzLjY4MTQgOC42MTIwOCAxMy42NzkyIDguNjEwMTUgMTMuNjc2OEM4LjYwODc4IDEzLjY3ODMgOC42MDc3MiAxMy42ODAxIDguNjA2MjQgMTMuNjgxN1pNOS4wODc2OSAxMy4wMDFDOS4wOTYwNCAxMi45OTQyIDkuMjM2NDEgMTIuNzg1NyA5LjIwOTc2IDEyLjg5MjZMOS4xODUzNSAxMi45MzE3QzkuMTQ2NjYgMTIuOTgzMSA5LjA3MzU2IDEzLjA2MTcgOS4wNDU3IDEzLjA4NzlDOS4wNDAwNiAxMy4wOTMgOS4wMzMzNCAxMy4wNDUyIDguOTc5MjkgMTMuMTEzM0M4LjkzNzQ3IDEzLjE2NjYgOS4wMzAyOCAxMy4xMTM4IDguOTQwMjMgMTMuMjExQzguODUwNjcgMTMuMzA3NCA4Ljk0NDkxIDEzLjE1NTkgOC45MzYzMiAxMy4xNjMxQzguOTIzMTcgMTMuMTc1IDguODA2MDYgMTMuMzM4MiA4Ljc5NDcyIDEzLjMxODRDOC43ODYwNSAxMy4zMDQ2IDguOTMxMzYgMTMuMTQ5NSA4Ljk2NjYgMTMuMTAyNkM5LjAwOTg3IDEzLjA0NDYgOC45MzM1MSAxMy4wOTQ0IDkuMDE2NCAxMy4wMDQ5QzkuMDY5MjkgMTIuOTQ3NyA5LjA3NTY0IDEzLjAxMTQgOS4wODc2OSAxMy4wMDFaTTkuNTU3NDIgMTIuNzUzQzkuNTI0ODIgMTIuNzgwMyA5LjM1NDgxIDEzLjAwNzUgOS40MjU1OCAxMi45NDU0QzkuNDg2ODIgMTIuODkxOSA5LjYwODI5IDEyLjcxMTUgOS41NTc0MiAxMi43NTNaTTkuNTcyMDYgMTIuNjU0M0M5LjU1NTE5IDEyLjY3MjQgOS4yOTI2MiAxMi45NjYzIDkuMzY1MDMgMTIuOTIwOUM5LjM5MjYyIDEyLjkwMjcgOS44NDQ4MyAxMi4zNjkgOS41NzIwNiAxMi42NTQzWk04LjAyMzI0IDEyLjgwNjdDNy45NzA0OSAxMi43MTAxIDguMjA0NjMgMTIuOTg4MiA4LjEwNzIyIDEyLjkwNjNDOC4xMDI3NiAxMi45MDIzIDguMDI4NTQgMTIuODE0MiA4LjAyMzI0IDEyLjgwNjdaTTcuNzYyNDkgMTIuNjQyNkM3Ljc4NTYgMTIuNzAxNiA3Ljg5MjA0IDEyLjgyMzUgNy44NzY3NSAxMi43NzM1QzcuODc1NDQgMTIuNzY5IDcuNzkwMzYgMTIuNjUxNyA3Ljc2MjQ5IDEyLjY0MjZaTTkuNjk5MDIgMTIuNzVDOS42OTk1MSAxMi43NzA3IDkuNzQwODYgMTIuNzEwOSA5Ljc3ODEyIDEyLjY3NThWMTIuNjc2OEM5LjgyMDIgMTIuNjM3MyA5LjkyNzgyIDEyLjUyMzYgOS45ODAyNyAxMi40MjE5QzkuODgzOSAxMi41MzQ4IDkuNzkwMDkgMTIuNjQ0NCA5LjY5OTAyIDEyLjc1Wk05Ljc2MjQ5IDEyLjIxMjlDOS43NDIxNiAxMi4yNzg4IDkuNjA3NDMgMTIuNDEzNSA5LjU0Mjc3IDEyLjQ4NTRDOS41NjQ0NyAxMi40MjYgOS42OTg2NSAxMi4yNzc4IDkuNzYyNDkgMTIuMjEyOVpNNy41NTkzNyAxMi4zNjUzQzcuNTM5MjEgMTIuMzIzMSA3LjQzNzE0IDEyLjI0MDcgNy40NzI0NiAxMi4zMTA2QzcuNDk4NzggMTIuMzQ2IDcuNTU4MDcgMTIuMzY4NSA3LjU1OTM3IDEyLjM2NTNaTTEwLjA5OTQgMTIuMjQ2MUMxMC4yNDI2IDEyLjE1NTYgMTAuMTQxOSAxMi4xNzIzIDEwLjAzODkgMTIuMjcwNkMxMC4wMjk4IDEyLjMxODggMTAuMDc2IDEyLjI2MSAxMC4wOTk0IDEyLjI0NjFaTTcuMjQzOTQgMTIuMDgzMUM3LjI1Mjg3IDEyLjA5NjIgNy40MTA5OCAxMi4yOTUxIDcuNDE5NzIgMTIuMjg0MkM3LjM4NTM5IDEyLjIyNzcgNy4xNjM3NCAxMS45NTk1IDcuMjQzOTQgMTIuMDgzMVpNOS45OTc4NSAxMi4xMjdDOS45NzUyIDEyLjE0NDggOS44ODQ5NCAxMi4yNjY0IDkuODk1MzEgMTIuMjc0NUM5LjkyMDgzIDEyLjI3ODEgMTAuMDM0MyAxMi4wOTkgOS45OTc4NSAxMi4xMjdaTTkuODcxODcgMTEuOTc4NkM5Ljg0MjQ0IDEyLjAyOTEgOS44NjcyNiAxMi4wNTI0IDkuODIxMDkgMTIuMTAyNkM5LjY3MzExIDEyLjI2NDEgOS43Njg0NCAxMi4xMjIzIDkuODcxODcgMTEuOTc4NlpNMTAuMjEwNyAxMi4xNjUxQzEwLjM0NDkgMTIuMDY1NSAxMC4zMTE1IDExLjk4NzkgMTAuMjMzMiAxMi4wODMxQzEwLjIwMjcgMTIuMTIwMSAxMC4xOTE3IDEyLjE3OSAxMC4yMTA3IDEyLjE2NTFaTTcuMTI5NjggMTEuODY1M0M3LjE2MDA3IDExLjkzMzEgNy4zMDgzOCAxMi4wNzEzIDcuMjgxMDUgMTIuMDI2NEM3LjI1OTI0IDExLjk5MjIgNy4wOTk5NiAxMS43OTg1IDcuMTI5NjggMTEuODY1M1pNMTAuMDgwOSAxMS43MDlDMTAuMTQyMyAxMS42NzI1IDEwLjAwNzkgMTEuODIyNSAxMC4wMDY2IDExLjgyNjJDMTAuMDA2MiAxMS44MzQzIDEwLjE0NzMgMTEuNzk0MiA5LjkxNTgxIDExLjk4OTNDOS44ODIwNyAxMi4wMTc3IDkuOTYxOTYgMTEuODg0OSA5Ljk1MTk1IDExLjg5MTZDOS45MjY2OCAxMS45MTMyIDkuOTA3NzkgMTEuOTMxNiA5Ljg5NDMzIDExLjk0NzNDOS45NzY1OCAxMS44MzQ5IDEwLjA2NzcgMTEuNzE2OSAxMC4wODA5IDExLjcwOVpNMTAuMzg5NCAxMS44MjA0QzEwLjQwNjUgMTEuNzcwOSAxMC4yNDMzIDExLjk1NjIgMTAuMjM2MSAxMS45Njg4QzEwLjE5MTcgMTIuMDQ2NSAxMC4zNTUxIDExLjkxNzggMTAuMzg5NCAxMS44MjA0Wk03LjAzMTA1IDExLjc3MDZDNi45MTkxOCAxMS42NzcxIDcuMTEyMjMgMTEuODk5MyA3LjE3NzUzIDExLjk3NTZDNy4xOTM0MSAxMS45NzA5IDcuMDM5MjIgMTEuNzc3NyA3LjAzMTA1IDExLjc3MDZaTTEwLjE1MDIgMTEuNzQ0MkMxMC4xNjcgMTEuNzQ4NiAxMC4wMjAzIDExLjk1MjggOS45ODAyNyAxMS45NDA1QzEwLjAxNTYgMTEuOTAxNiAxMC4xMzg0IDExLjc0MzEgMTAuMTUwMiAxMS43NDQyWk0xMC43MjE1IDExLjQ5OTFDMTAuNjk3MiAxMS41MTMzIDEwLjU0NzcgMTEuNzM5NSAxMC41Mzg5IDExLjc0NzFDMTAuNTI1IDExLjc1OTYgMTAuNTUzOCAxMS42NzQ0IDEwLjQ2OTUgMTEuNzg4MUMxMC40ODMzIDExLjc4NzggMTAuNDUzIDExLjg3MTcgMTAuNDY0NiAxMS44NjMzQzEwLjUwMzQgMTEuODMxNiAxMC43ODc0IDExLjQ2MjkgMTAuNzIxNSAxMS40OTkxWk0xMC40OTg4IDExLjY4MTdDMTAuNTA0MSAxMS42NzE2IDEwLjQyMTIgMTEuNzA2MyAxMC40MDIxIDExLjc1NjlDMTAuMzg4MSAxMS43OTUzIDEwLjQ3NDcgMTEuNzIyMiAxMC40OTg4IDExLjY4MTdaTTYuNTE1NDIgMTEuMDM4MUM2LjU4OTM1IDExLjA4ODEgNi44OTQ2MiAxMS40ODgxIDYuODMxODMgMTEuNDQ3M0M2Ljc4MTk2IDExLjQxNTUgNi41NTYxNSAxMS4xMTY4IDYuNTE1NDIgMTEuMDM4MVpNMTAuODI1IDEwLjgwOTZDMTAuODAyNyAxMC44MDMzIDEwLjYzMTcgMTEuMDUyOSAxMC41Nzc5IDExLjEwNTVDMTAuNTc0MSAxMS4xNzIzIDEwLjcxMDIgMTAuOTQ1MiAxMC43NDY5IDEwLjkxMzFMMTAuNzM3MSAxMC45ODU0QzEwLjczOSAxMS4wMDQ5IDEwLjc1OTcgMTAuOTg2NyAxMC44NDA2IDEwLjgzMjFDMTAuNzIxMSAxMC45NjggMTAuODI5MyAxMC44MTYyIDEwLjgyNSAxMC44MDk2Wk0xMC44Njg5IDEwLjc2MjdDMTAuOTYwNyAxMC42NDEgMTAuODQ2OSAxMC42OTExIDEwLjgwNzQgMTAuNzgwM0MxMC44MDU1IDEwLjc4NTcgMTAuODYyMyAxMC43NzA3IDEwLjg2ODkgMTAuNzYyN1pNNi4xMzU1NCAxMC41MTg2QzYuMTY5NTMgMTAuNTY2NiA2LjI4MTExIDEwLjY5MDggNi4yNjI0OSAxMC42OTI0QzYuMjAyNjMgMTAuNjIzNyA2LjEzNzQ1IDEwLjU1NjUgNi4xMzU1NCAxMC41MTg2Wk02LjAwOTU2IDEwLjU4MDFDNS45NzcwMiAxMC41Mjk1IDUuOTgxOTggMTAuNTAzMyA1Ljk2MDc0IDEwLjQ4NDRDNS45NTMzNiAxMC40Nzg2IDUuOTM3MTkgMTAuNDg4MiA1LjkxMzg2IDEwLjQ2NjhDNS45NDUgMTAuNTAzNiA1Ljk3NzcyIDEwLjU0MjYgNi4wMDk1NiAxMC41ODAxWk0xNC41OTM1IDkuODg4NzFDMTQuNTcxNCA5Ljk2NzA3IDE0LjMzNTEgMTAuMjEzMiAxNC4zNjIxIDEwLjE1ODJDMTQuMzcwMyAxMC4xNDM5IDE0LjU5NzMgOS44NTczNyAxNC41OTM1IDkuODg4NzFaTTUuNTE2NCA5Ljg1NTUxQzUuNDU1MDkgOS43NTk2NSA1LjMxNTM2IDkuNjAxNzggNS4zNjMwOCA5LjY4OTVDNS4zNzM1MiA5LjcwODcgNS41MDM1IDkuODU1NTIgNS41MTY0IDkuODU1NTFaTTExLjY2MTkgOS42ODc1NEMxMS41OTc1IDkuNzQyNDkgMTEuNTI0NyA5Ljg3NDY3IDExLjU2ODIgOS44Mzc5M0MxMS41NzkxIDkuODI3OTQgMTEuNjc1OSA5LjY5MjMzIDExLjY2MTkgOS42ODc1NFpNMy4xMjI4NSA5LjM5NDU3QzMuMjA4MjcgOS41MTI2NSAzLjM1NjU2IDkuNTk1MjQgMy4yNDM5NCA5LjQ1MzE3QzMuMjMxNSA5LjQzNzk5IDMuMTIyNiA5LjM3NTcgMy4xMjI4NSA5LjM5NDU3Wk01LjI0MDAzIDkuNTEzNzFDNS4yMDY3NSA5LjQ2MDAxIDUuMDc1MDggOS4yOTY3NiA1LjEyMDg5IDkuMzc3OTdDNS4xNDA2OSA5LjQxMzA2IDUuMjIxMDcgOS41MTA0NiA1LjI0MDAzIDkuNTEzNzFaTTEyLjYwMDQgOC4zODM4M0MxMi41NjM1IDguNDUyMzYgMTIuMjk0NSA4Ljc5NjQ2IDEyLjMwMjUgOC44MDk2MUMxMi4zMTMzIDguODIzMTUgMTIuNTk5MiA4LjQyMzggMTIuNjAwNCA4LjM4MzgzWk0yLjMyNTk3IDguMjMyNDZDMi4zMzI5MiA4LjI0Nzk2IDIuMjkzMjkgOC4yNjYyIDIuMjk4NjMgOC4yODMyNUMyLjMwMTIyIDguMjkxOCAyLjQ2Mzg3IDguNTE0MDcgMi40ODAyNyA4LjU0NTk0QzIuNDg0ODYgOC41NTUxNCAyLjQ4Nzc3IDguNTYzMDEgMi40OTAwMyA4LjU2ODRDMi40Nzg4MyA4LjUyNjM2IDIuNjEzMjYgOC43MzI5NSAyLjU5NjQ4IDguNzM1MzlDMi41ODgyMiA4LjczMzYxIDIuNTAyMyA4LjU5NjQ5IDIuNDk2ODcgOC41ODU5OEMyLjQ5NTg1IDguNTgzNjQgMi40OTQ3MSA4LjU4MTEgMi40OTM5NCA4LjU3OTE0QzIuNDk3NDggOC42MTY1MiAyLjE4NTkgOC4xMzAxMSAyLjIzMzIgOC4yNDkwN0MyLjEzMTk4IDguMTE0NTMgMi4yNzYwOSA4LjI0ODQ0IDIuMTk4MDQgOC4xNDk0NkMyLjE3MTUzIDguMTE1NjYgMi4xMDU4NCA4LjEwODQ5IDIuMDA5NTYgNy45MDQzNFY3LjkwMzM2QzEuOTgyMDQgNy44NDQ3IDIuMDI5NjggNy44OTk3OCAyLjAyODEyIDcuODg4NzFDMi4wMjc4MyA3Ljg4NDk4IDEuOTM5MzggNy42OTIwOCAyLjAzMzk4IDcuODM3OTNDMi4xNzU2NSA4LjA1NDY5IDIuMDE1MjggNy44Nzk2MiAyLjA4NzY5IDcuOTk3MTFDMi4wOTg2NSA4LjAxNDQyIDIuMjU2OTUgOC4yMTYxMyAyLjI1NTY2IDguMjAyMTlDMi4yNTUzNyA4LjIwMDQ3IDIuMjA4NzUgOC4xMzY0OCAyLjIwMzkgOC4xMjQwN0MyLjE4NTYzIDguMDc3NTkgMi4yMTA0OSA4LjA4OTA2IDIuMjA3ODEgOC4wODMwNUMyLjE5Njk3IDguMDYzNSAxLjk1NjA2IDcuNzI2MzcgMS45NDMxNiA3LjY1OTIyQzEuOTM5MzQgNy42NDE3NCAyLjMxMDkzIDguMjA0OTIgMi4zMjU5NyA4LjIzMjQ2Wk0yLjQ1MzkgOC4zMzg5MUMyLjQ5Njk0IDguNDU4MzIgMi42MDkyIDguNjI1ODIgMi42MTMwOCA4LjU2MzUyQzIuNDg3MTIgOC4zNzUzOCAyLjYwMTc0IDguNjA3MTIgMi40NTM5IDguMzM4OTFaTTQuMzE0MjUgOC4xNzI4OUM0LjI1NjIyIDguMDU2MTcgNC41MTIyNSA4LjQxOTggNC40MTI4OCA4LjMxMzUyQzQuNDA3OTQgOC4zMDgyNSA0LjMxODA2IDguMTgwMDIgNC4zMTQyNSA4LjE3Mjg5Wk0yLjA5MTYgNy42ODA3MUMyLjAxMTQxIDcuNTgzMjEgMi4xNDcyIDcuODQyNzQgMi4xODUzNSA3Ljg3Nzk3QzIuMjAzMTggNy44OTM2MSAyLjEyNjg5IDcuNzI0MDcgMi4wOTE2IDcuNjgwNzFaTTguMjM4MDggNy43MDEyMUM4LjE5MjI5IDcuNjIwNSA4LjE4NCA3LjY0MjUxIDguMTg3MyA3LjY0OTQ2QzguMjE3OTQgNy43MDg1NyA4LjI4OTE4IDcuNzkyOTUgOC4yMzgwOCA3LjcwMTIxWk0xLjIwNzgxIDYuNDI2OEMxLjIxNDY1IDYuNDM3NDkgMS4yOTE1NiA2LjYxNDgzIDEuMzM2NzEgNi42OTM0QzEuNDcyMTcgNi45Mjg3OSAxLjQ2MDU1IDYuODU3NjMgMS40Njg1NSA2Ljg3MTE0QzEuNDc3NTkgNi44ODYxIDEuNTQ4NzUgNy4wNDU0NyAxLjU5NzQ1IDcuMTI3OTdDMS43MjA3MyA3LjMzNjQ3IDEuNzgyNzQgNy40MTQwNCAxLjkzNTM1IDcuNzAyMTlDMS44MjUwOSA3LjU1MTA2IDEuODQ4MTIgNy42NTYyIDEuNzUwNzggNy40NzM2OEMxLjc2MzQxIDcuNDg2MDkgMS43NzYxOCA3LjQ5ODM4IDEuNzg4ODYgNy41MTA3OUMxLjYzMTA2IDcuMjY4NjIgMS40NzEzOSA2Ljk0ODQxIDEuMzExMzIgNi42NTQzNEMxLjI2OTA3IDYuNTc2NzMgMS4yOTQwNCA2LjY3OTg2IDEuMjQ0OTIgNi41NzMyOUMxLjIwNTUgNi40ODc1IDEuMTc5MyA2LjM4NDg2IDEuMjA3ODEgNi40MjY4Wk0zLjY5OTAyIDcuMjg0MjJDMy43MjA0NSA3LjI5NDY5IDMuODg2MzcgNy41MTE0OSAzLjg3NzczIDcuNTMzMjVDMy44NjU2NSA3LjU2NDQxIDMuNzI1MjkgNy4zMjc3NiAzLjY5OTAyIDcuMjg0MjJaTTcuOTMwNDYgNy40MDYyOUM3LjU3ODYgNi45MTI0MiA3LjU3Nzk0IDYuODIwNTMgNy44NzQ4IDcuMjg2MThDNy44Nzg2IDcuMjkyMjcgNy45NTY2OCA3LjQzNTQ3IDcuOTMwNDYgNy40MDYyOVpNMTMuMzY4IDcuMzQxODRDMTMuMzYgNy4zNDY4NCAxMy4zNTIxIDcuMzQ3ODcgMTMuMzQzNSA3LjM0MjgyQzEzLjM2NSA3LjMzMDExIDEzLjM3MDkgNy4zMzE3OCAxMy4zNjggNy4zNDE4NFpNNi44NjAxNSA1Ljg3MjExQzYuODkwNjUgNS45MDc1MyA2Ljg3Mzk1IDUuODYyMSA2LjkwNzAzIDUuOTAyMzlDNy4wMTY4NCA2LjAzNjcyIDcuMTAxMzkgNi4xNjIxNiA3LjE5OTk5IDYuMjg5MTFDNy4yMDg4NSA2LjMwMDQ2IDcuMTQ5NTQgNi4yMDU3NiA3LjIyNDQxIDYuMzAyNzhDNy4yMzQ2MyA2LjMxNjA2IDcuMjk1ODcgNi40MjE3MSA3LjM4NDU2IDYuNTM2MThDNy42MjA5OCA2Ljc3MTYyIDcuNzIxMzkgNi45OTI2NyA3Ljk2OTUzIDcuMzI5MTRDNy45NjA4NiA3LjMwNjgzIDcuODAyMTUgNy4wNTI5NyA3Ljc4OTg0IDcuMDM1MkM3LjU5Nzc3IDYuNzQyMTEgNy4yMjUzMiA2LjI0Mjg2IDYuOTk0OTIgNS45NkM2LjkzNjA1IDUuODg2OTcgNi45NTYxNCA1LjkyODQ4IDYuOTMwNDYgNS44OTc1QzYuOTEwMTEgNS44NzMwMiA2Ljk0ODY0IDUuODg4NjMgNi44NzY3NSA1LjgxMjU0QzYuODQyNDQgNS43NzYyOCA2LjkyMjQ1IDUuOTA2OCA2Ljg5ODI0IDUuODgzODNDNi44ODIzOCA1Ljg2ODMxIDYuODE3MjUgNS43NzY2NSA2Ljc4ODg2IDUuNzUyOTdDNi43ODI3NyA1Ljc0OTU2IDYuODM5MTcgNS44NDc2OSA2Ljg2MDE1IDUuODcyMTFaTTMuMjU3NjEgNi43MjU2M0MzLjA4NzAxIDYuNDE2ODQgNC4wMjUwNyA3Ljg1MDE2IDMuNDM5MjUgNy4wNDc4OUMzLjQ3MjQ5IDcuMDgxNTkgMy41MDYyNyA3LjExNTcxIDMuNTM5ODQgNy4xNDk0NkMzLjQ3NjQzIDcuMDQxOTYgMy4zODkyNyA2LjkxNTI1IDMuMzczODIgNi45MTgwMUMzLjM3NDE2IDYuOTE0NDUgMy4zNzIzNiA2LjkwODA1IDMuMzY4OTQgNi44OTg0OEMzLjM2NTEgNi44ODgzMSAzLjI4NTI0IDYuNzc3ODggMy4yNTc2MSA2LjcyNTYzWk04LjE1MjE0IDcuMjQwMjhDOC4xNTA1OSA3LjI0NDQgOC4xNDk3OSA3LjI0ODgyIDguMTQ4MjQgNy4yNTI5N0w4LjE1OCA3LjI1MTAyQzguMTU5NiA3LjI0NjkgOC4xNjIyOSA3LjI0MzI4IDguMTYzODYgNy4yMzkzTDguMTUyMTQgNy4yNDAyOFpNOS4yNTQ2OCA3LjEzNjc2QzkuMjU2OTUgNy4xNDA3MyA5LjI1OTMyIDcuMTQ0NTggOS4yNjE1MiA3LjE0ODQ4TDkuMjczMjQgNy4xNDc1QzkuMjcwODEgNy4xNDMzNCA5LjI2Nzg2IDcuMTM4OTggOS4yNjU0MiA3LjEzNDgxTDkuMjU0NjggNy4xMzY3NlpNNy4yODY5MSA2LjQyNzc4QzcuMjczNTcgNi40Mjk0MiA3LjQwMDgxIDYuNTg2MDMgNy40MjI2NSA2LjU5NjcyQzcuMzk2MjggNi41NjA1NyA3LjI5Mjk4IDYuNDI5NzIgNy4yODY5MSA2LjQyNzc4Wk05Ljc3MzI0IDYuMzgzODNDOS43ODA3MiA2LjM0NjEyIDkuNjk4MTMgNi41MTg2IDkuNjc5NDkgNi41NzIzMUM5LjY4MjE4IDYuNTkyNjkgOS43NzI5OCA2LjM4NjU5IDkuNzczMjQgNi4zODM4M1pNOS43NDEwMSA2LjUzMjI3QzkuNzQxOTMgNi41NDY0NiA5LjgzNDUxIDYuMzU1OTcgOS44Mjk4OCA2LjMzODkxQzkuODA5MzggNi4zODMzOCA5Ljc0MTgxIDYuNTE3MTQgOS43NDEwMSA2LjUzMjI3Wk03LjE0OTIxIDYuMjU5ODFDNy4yNDE4OCA2LjQxMTk3IDcuMTM4MzYgNi4yNDYyNiA3LjEyNDggNi4yNjI3NEM3LjE5NzIzIDYuMzU1NjUgNy4zODA5OSA2LjYwMjAyIDcuMjcxMjggNi40MjI4OUM3LjI0OTExIDYuMzg2OTkgNy4xODI4NSA2LjMwNTEgNy4xNDkyMSA2LjI1OTgxWk0xMy45OTM5IDYuMjQzMjFDMTQuMDc4MyA2LjEzODY4IDE0LjA4MzEgNi4yNjQ1NSAxNC4wMDA4IDYuMzQyODJDMTMuOTkwMyA2LjM1MTc1IDEzLjg4IDYuMzg0MDYgMTMuOTkzOSA2LjI0MzIxWk0xLjE3NzUzIDYuMTMyODZDMS4xODI3OCA2LjE0NzE3IDEuMjY4MzYgNi4zMDUwOSAxLjI3NTE5IDYuMjk0OTZDMS4yNDkxNSA2LjIzMjY2IDEuMTQyMDIgNi4wMzkyNCAxLjE3NzUzIDYuMTMyODZaTTEwLjQ0MzIgNS4wMDY4OEMxMC40MDUzIDUuMDU4NjYgMTAuMzA5MiA1LjI1MjY2IDEwLjI5ODYgNS4yOTg4N0MxMC4yOTIzIDUuMzA1IDEwLjI3ODUgNS4zMjM5NiAxMC4yNTQ3IDUuMzU4NDRDMTAuMjA0NiA1LjQwMDMyIDkuNDM5NjMgNi45Mzg3MiA5Ljk3NDQxIDUuOTE0MTFDOS45OTA5MSA1Ljg4MzQ4IDkuOTU3ODYgNS45MjA4MSAxMC4wMjYyIDUuNzkzMDFDMTAuMDMwOCA1Ljc4NDQ3IDEwLjA0MjEgNS43ODQzIDEwLjA1NjQgNS43NTc4NkMxMC4wOSA1LjY5MzYgMTAuMjY4MiA1LjM3Njg1IDEwLjI5ODYgNS4zMDk2MUMxMC4zMDA1IDUuMzA5OTYgMTAuMzA0MiA1LjMwNjYgMTAuMzEwMyA1LjI5ODg3QzEwLjM2NTQgNS4yMjc4NSAxMC40NzMyIDQuOTY0MDggMTAuNDQzMiA1LjAwNjg4Wk04LjYyMTg3IDYuMTY2MDZDOC42MzAyIDYuMTc4NzggOC42Mzg4OCA2LjE5MTM0IDguNjQ3MjYgNi4yMDQxNEM4LjY1MzI2IDYuMTkxNjkgOC42NTk3OCA2LjE3OTQ4IDguNjY1ODEgNi4xNjcwNEM4LjY1NTY0IDYuMTYwMDQgOC42NDA4OCA2LjE0OTY0IDguNjMyNjEgNi4xNDI2MkM4LjYyOSA2LjE1MDQyIDguNjI1NDcgNi4xNTgyNSA4LjYyMTg3IDYuMTY2MDZaTTcuMDA3NjEgNi4xMTEzN0M3LjAzOTQzIDYuMTQ5NzcgNy4xMTE3NiA2LjIwMjgzIDcuMDUxNTYgNi4xMjMwOUM3LjAzNDQ1IDYuMTEyNTQgNi45MzcwMiA2LjAyNTYgNy4wMDc2MSA2LjExMTM3Wk04LjYxMTEzIDYuMTQ5NDZDOC42MTQyMSA2LjE0MzE3IDguNjE3ODEgNi4xMzcxNiA4LjYyMDg5IDYuMTMwOUM4LjU1MiA2LjA0MDM5IDguNTQ5MzYgNS45OTU0OSA4LjU0Mzc0IDUuOTg1MzlDOC41MjE5MiA1Ljk1MTg4IDguNDkwNTEgNS45MjM4MSA4LjQ2OTUzIDUuODkyNjJDOC40MzQ5MyA1Ljg0MTE3IDguNDIyNTYgNS44MDgwOCA4LjM3NzczIDUuNzQzMjFDOC4zNDY0MiA1LjY5ODA2IDguMzYyOTIgNS43NTE3IDguMzMyODEgNS43MDgwNUM4LjMyMTg3IDUuNjkxNjYgOC4yMjk0NyA1LjQ5NDIyIDguMTg1MzUgNS41MDM5NUM4LjE5MzkxIDUuNTE1MDIgOC4zOTA1IDUuODEyNjEgOC42MTExMyA2LjE0OTQ2Wk02LjU3MzA0IDUuNTY4NEM2LjYxMjk3IDUuNjAzNDkgNy4wNzc5NSA2LjE5NDA2IDYuOTkyOTYgNi4wNTc2NkM2Ljk4MTcgNi4wMzM2MSA2LjU2OTgzIDUuNTE5NTYgNi41NzMwNCA1LjU2ODRaTTE0LjI2NDQgNS44NDk2NUMxNC4yNzUxIDUuODc0MDggMTQuMTkzOCA1Ljk4ODYzIDE0LjE1OSA2LjAzNjE4QzE0LjE0NDggNi4wMjMyNyAxNC4yMzc1IDUuOTAwMTYgMTQuMjY0NCA1Ljg0OTY1Wk04LjIyNzM0IDUuNjE0M0M4LjIzOTIxIDUuNjMyOTQgOC4zODQ4MyA1LjgzNzYxIDguMzk1MzEgNS44MzVDOC4zNTcxMiA1Ljc3MjYgOC4xNjE1NiA1LjUwNDA2IDguMjI3MzQgNS42MTQzWk02LjY4MzM5IDUuNzM1MzlDNi43MDkxMyA1Ljc3ODU0IDYuNzk3OTYgNS44NTg5NCA2Ljc2MTUyIDUuNzk1OTRDNi43MjIzIDUuNzQ1OTQgNi42Nzc4NSA1LjcyNTkxIDYuNjgzMzkgNS43MzUzOVpNNi40MTc3NyA1LjI1Nzg2QzYuNDA2MDMgNS4yNDA1NyA2LjIwNzk5IDUuMDQ2MDUgNi4yNzQyMSA1LjEzOTY5QzYuMzIwMSA1LjIwNDQ1IDYuMzQzNjkgNS4yMDExNSA2LjM1NjI0IDUuMjE0ODlDNi4zNzIxNiA1LjIzMTM0IDYuNjQ0NzggNS41NzU3NiA2LjQxNzc3IDUuMjU3ODZaTTEwLjUwMTggNS4wNDIwNEMxMC40OTg2IDUuMDY0MDEgMTAuMzQwNSA1LjMxOTgxIDEwLjMyNzkgNS4zMjkxNEMxMC4zODM5IDUuMjI4NDUgMTAuNDQ0MSA1LjEyOTkgMTAuNTAxOCA1LjA0MjA0Wk0xNC43MTk1IDUuMDU0NzNDMTQuNzE3NSA1LjA2MDU5IDE0LjY2MzMgNS4xNTU3MSAxNC42NTkgNS4xNjExOEMxNC41ODYyIDUuMjM2NjEgMTQuNzUzNCA0LjkzOTg0IDE0LjcxOTUgNS4wNTQ3M1pNNS45MjY1NiA0Ljg4Nzc0QzUuOTA1MDUgNC44ODE0MiA2LjA1MDk4IDUuMDI2MTkgNi4wNzg5IDUuMDM2MThDNi4wNDE1NyA0Ljk5MzcyIDUuOTQ1MjYgNC44OTQxNSA1LjkyNjU2IDQuODg3NzRaTTEwLjU1NzQgNC44MzExQzEwLjU0OTYgNC44NDE1OSAxMC40NDg5IDQuOTk4NzQgMTAuNDcyNSA0Ljk4MjQ2QzEwLjUwNjYgNC45NTgwMSAxMC41OTE0IDQuNzg3NjkgMTAuNTU3NCA0LjgzMTFaTTAuNDg3MTAzIDQuNTU5NjFDMC40NzQyMSA0LjU2ODExIDAuNTUyNjAzIDQuNzc1MjEgMC41NTI1MzMgNC43NDYxNEMwLjU1MTM1NyA0LjczNTQzIDAuNDk2MzE4IDQuNTUyNjIgMC40ODcxMDMgNC41NTk2MVpNMTAuNzc5MSA0LjU0MTA2QzEwLjc5MDQgNC41Mjc4OSAxMC44NjcgNC41MTI4NSAxMC43NTE4IDQuNjUyMzlDMTAuNzMxMyA0LjY3NzU0IDEwLjc4OCA0LjU2NDA0IDEwLjY2NTggNC43NDUxNkMxMC43NTM1IDQuNjA4MTggMTAuNzEyNSA0LjYyMTMxIDEwLjc3OTEgNC41NDEwNlpNNS40NzM0MyA0LjQxMDJDNS41MDg0MSA0LjQ0NjU4IDUuODMyNzQgNC43NTcwNCA1LjczMTI0IDQuNjM0ODFDNS43MTUxOSA0LjYxMzM4IDUuMzYyNTIgNC4yODMzMSA1LjQ3MzQzIDQuNDEwMlpNOS45NDgwNCAzLjkxMDJDOS45ODQzNCAzLjg4NDExIDkuODAyMSA0LjEzNzM5IDkuNzk1NyA0LjE0NjUzQzkuNzM2MDkgNC4yMTg1OSA5Ljg4ODY5IDMuOTc0OTQgOS45NDgwNCAzLjkxMDJaTTE1LjI5NDcgMy45MTAyQzE1LjMxMjIgMy45MTU1MSAxNS4yMzkzIDQuMDg5NzUgMTUuMjMxMiA0LjEwMDYzQzE1LjE4OTYgNC4xNTM3MiAxNS4yNDgyIDMuOTY2MDcgMTUuMjk0NyAzLjkxMDJaTTYuNzQyOTYgMy42ODc1NEM2Ljc1OTU0IDMuNjg2ODQgNi44ODgwNiAzLjgzODI5IDYuOTM3MyAzLjg4OTY5QzYuOTIwODUgMy44ODkxIDYuNzkzNzggMy43Mzc0OCA2Ljc0Mjk2IDMuNjg3NTRaTTAuMTU3MDI1IDMuNTQyMDRDMC4xNTkxMzEgMy40MDIwNCAwLjI0NTg0MSA0LjA4NDY4IDAuMTgwNDYzIDMuNzcwNTVDMC4xNzU5NDIgMy43NTQ2IDAuMTU1Nzg5IDMuNTU0NjggMC4xNTcwMjUgMy41NDIwNFpNNC40OTAwMyAzLjY1MDQzQzQuNDYxNDcgMy41OTgwOCA0LjYxMDE3IDMuNjk1NzQgNC42OTgwNCAzLjc3NTQzQzQuNzE4MDkgMy43OTMzNSA0Ljc4MDcxIDMuODc0MDMgNC42ODczIDMuODEwNTlDNC43MDkwMyAzLjc4NjU3IDQuNTc3MTcgMy42NzM5OSA0LjQ5MDAzIDMuNjUwNDNaTTE1LjQzMzQgMy40ODA1MUMxNS40MDcxIDMuNTcyNjQgMTUuMzc4MSAzLjY2ODIyIDE1LjM0NTUgMy43NjU2N0MxNS4zMzczIDMuNjk3NiAxNS40MTM3IDMuNTYzODggMTUuNDMzNCAzLjQ4MDUxWk0xNS42MzE2IDMuNTE1NjdDMTUuNTkxNyAzLjUzMjI5IDE1LjU2NTkgMy42NzkzNSAxNS41MjUyIDMuNzYwNzlDMTUuNTczNyAzLjczNTM2IDE1LjYwMjUgMy41OTQ5NSAxNS42MzE2IDMuNTE1NjdaTTExLjQ0NTEgMy43MTE5NkMxMS41NDAxIDMuNTU1MDMgMTEuNTkyIDMuNTU3NzIgMTEuNTgyOCAzLjU3MDM2QzExLjQ3NCAzLjcyODg1IDExLjUyNyAzLjYyMDM3IDExLjUyNTIgMy42MTgyMUMxMS41MTQ2IDMuNjI3MTggMTEuNDM2OCAzLjc0NTkyIDExLjQ0NTEgMy43MTE5NlpNMTUuNTc1IDMuNTIwNTVDMTUuNTcxOSAzLjUyMzc2IDE1LjUwOTEgMy43MDE5NiAxNS41MjIzIDMuNzEwOThDMTUuNTU1MiAzLjYzMTg2IDE1LjYxODEgMy40ODUxMyAxNS41NzUgMy41MjA1NVpNMTUuNzEyNyAzLjQ0MTQ1QzE1LjY4MTkgMy40NTQ4NCAxNS42MzM4IDMuNjE0MzEgMTUuNjExMSAzLjY4MjY2QzE1LjY1MjcgMy42NjQ1NSAxNS42ODA3IDMuNTE1MzYgMTUuNzEyNyAzLjQ0MTQ1Wk00LjQxNTgxIDMuNTI1NDNDNC40NTY5MiAzLjUzNDU3IDQuNTU3OTkgMy42MDkzNSA0LjYyNDggMy42NTkyMkM0LjYwMzM5IDMuNjU2OTUgNC40NjU3NCAzLjU1NjggNC40MTU4MSAzLjUyNTQzWk0wLjEwNjI0NCAzLjE0OTQ2QzAuMTIxMzUzIDMuMDY2MDQgMC4xMTM4MyAzLjE5MDk2IDAuMTE3OTYzIDMuMzM4OTFDMC4xMjAyODMgMy40Njk5MiAwLjEzNTAzIDMuNjI0ODkgMC4xNDA0MjQgMy42NDM2QzAuMTEzOTMxIDMuNjgyMDMgMC4wODkxMDEgMy4yMDk0IDAuMTA2MjQ0IDMuMTQ5NDZaTTEuNzA2ODMgMy4zNTc0N0MxLjcxNzYgMy4zODM4MiAxLjc1ODIyIDMuNTkyNTQgMS43NTQ2OCAzLjYyN0MxLjcyOTc2IDMuNTUxMzUgMS43MTU5OSAzLjQzNDM1IDEuNzA2ODMgMy4zNTc0N1pNNC4xNTcwMyAzLjQwODI1QzMuODI5ODEgMy4yNDAwNCAzLjk1MTU3IDMuMTk0NTggNC4zNTAzOCAzLjQ4MDUxQzQuMzM1NTUgMy40NzU0IDQuMzIwMjcgMy40NzA4MiA0LjMwNTQ2IDMuNDY1ODZDNC43Njc4OCAzLjc5MTU5IDQuMzM1MTUgMy40ODc1IDQuMjE0NjQgMy40MjE5MkM0LjE2OTQ1IDMuMzk2MjggNC4xOTg4MyAzLjQzMDU5IDQuMTU4IDMuNDA4MjVINC4xNTcwM1pNMTUuMzk0MyAzLjM1NjQ5QzE1LjM5MDEgMy4zODE3NiAxNS4zNDcgMy40Nzk2OSAxNS4zMzE4IDMuNTI1NDNDMTUuMzE2MyAzLjQ1OTI3IDE1LjQxMDUgMy4yNjUyMyAxNS4zOTQzIDMuMzU2NDlaTTE1LjQzNDQgMy40Nzc1OEwxNS40MzM0IDMuNDgwNTFDMTUuNDMzOSAzLjQ3ODYyIDE1LjQzMzggMy40NzY1NCAxNS40MzQ0IDMuNDc0NjVWMy40Nzc1OFpNMS42Nzg1MSAzLjE3Mzg3QzEuNjg3MzggMy4xODM5NSAxLjY5NjE5IDMuMzMyMTcgMS42ODkyNSAzLjM1MzU2QzEuNjc2NzEgMy4zMDg4MSAxLjY3ODQxIDMuMjI1NTEgMS42Nzg1MSAzLjE3Mzg3Wk0xNS43MzAzIDMuMTE4MjFDMTUuNjk1NiAzLjE1NDg5IDE1LjY2MjkgMy4zNjk5NiAxNS42ODI0IDMuMzM4OTFDMTUuNjkxMSAzLjMyNTI4IDE1Ljc1MTEgMy4wOTY1NSAxNS43MzAzIDMuMTE4MjFaTTExLjc0MyAzLjIzOTNDMTEuNzYyMSAzLjIyMzg3IDExLjcxODYgMy4yODcyNyAxMS42OTEyIDMuMzE2NDVDMTEuNjQyNCAzLjM2ODMyIDExLjY4MTEgMy4yODk3IDExLjc0MyAzLjIzOTNaTTMuNzQ3ODUgMy4xNjMxM0MzLjc2NzQzIDMuMTcwMTMgMy44OTU5OSAzLjI0OTU2IDMuOTQ2MDkgMy4yNzU0M0MzLjg2NzgyIDMuMjU0MDkgMy42MjMwMyAzLjExNiAzLjc0Nzg1IDMuMTYzMTNaTTEwLjc5NjcgMi45NDczMUMxMC43ODUgMi45NTgwNCAxMC41ODc5IDMuMTg1NjcgMTAuNTkwNiAzLjE5NjMzQzEwLjYxOTUgMy4xNjIyNCAxMC45MDkxIDIuODI4OTggMTAuNzk2NyAyLjk0NzMxWk0xMC44ODQ2IDIuOTgyNDdDMTAuODM5MiAzLjAzNjIxIDEwLjcwNzkgMy4xNzkzOCAxMC43MDg4IDMuMTk0MzhDMTAuNzUyMiAzLjEzODY1IDEwLjg4MzUgMi45OTc3NiAxMC44ODQ2IDIuOTgyNDdaTTEwLjg4MDcgMi44MTE1N0MxMC44NzgyIDIuODE1NSAxMC45MzMxIDIuNzc1MTQgMTAuODM4NyAyLjg3ODk1QzEwLjgzMDkgMi44ODc4OSAxMC44MDIyIDIuODkzIDEwLjY5MTIgMy4wMzMyNUMxMC42Njg2IDMuMDYxODcgMTAuNjQxMyAzLjExMjc1IDEwLjY0NDMgMy4xMTAzOUMxMC43ODA5IDIuOTgyMTYgMTEuMTIyNSAyLjUzMTc2IDEwLjg4MDcgMi44MTE1N1pNMy40MTQ4NCAzLjAxODZDMy41MDk5OSAzLjA1NjczIDMuMzk1ODIgMy4wNDA2MyAzLjM0OTQxIDMuMDEyNzRDMy4zMzIxNSAzLjAwMjIxIDMuMzkwNTYgMy4wMDkwNyAzLjQxNDg0IDMuMDE4NlpNMTIuMTk4IDIuODg4NzJDMTIuMjkyNiAyLjgxMjg4IDExLjk5MTcgMy4xMDg4OSAxMi4wODA5IDMuMDAzOTVDMTIuMDg1NCAyLjk5ODAzIDEyLjE5MyAyLjg5MjI1IDEyLjE5OCAyLjg4ODcyWk0yLjkxNTgxIDIuODYzMzJDMi42MTM1MSAyLjczNTI1IDMuMjA5NSAyLjg5ODMxIDMuMzg2NTIgMi45NzM2OEMzLjIwOTEyIDIuOTM0MjggMi45OTI5MyAyLjg2NTkzIDMuMjgxMDUgMi45ODYzN0MyLjg0ODc1IDIuODU1NDQgMy4wMzI2OCAyLjg5MzggMy4wMTczOCAyLjg4MzgzQzIuOTk3NDkgMi44NzYwNSAyLjkyODQ3IDIuODY4NzEgMi45MTU4MSAyLjg2MzMyWk01Ljc2MTUyIDIuNzAzMTdDNS44MjU1OSAyLjczMjg2IDUuOTY4MzEgMi44NjU0MyA2LjA2MDM1IDIuOTQ4MjlDNi4wMDg5OSAyLjkyMTg2IDUuODQzNTUgMi43NzA0OSA1Ljc2MTUyIDIuNzAzMTdaTTMuMTk5OTkgMi44NzMwOUMzLjI0MTAxIDIuODgwNzIgMy4zMjY5NSAyLjkyNjg2IDMuMjkyNzcgMi45MjQ4NUMzLjI0ODI1IDIuOTIxNzEgMy4xOTA0MyAyLjg3MTg1IDMuMTk5OTkgMi44NzMwOVpNMTIuNzIxNSAyLjQ0MDQ3QzEyLjcxNyAyLjQ0MzMxIDEyLjcxMzIgMi40NDYgMTIuNzEwNyAyLjQ0NzMxQzEyLjY3NzcgMi40Nzk5MyAxMi4yNzk3IDIuODE1MjUgMTIuMjU4NiAyLjgzNzkzQzEyLjEzMjUgMi45Mjk2MSAxMi42NjMxIDIuNDU5OTYgMTIuNjg4MyAyLjQ1NTEyQzEyLjY5NzUgMi40NDk1NSAxMi43MDQgMi40NDU5NyAxMi43MDc4IDIuNDQ0MzhDMTIuNzI1MiAyLjQyNDA3IDEyLjgyOTEgMi4zNDM3NiAxMi44NDk0IDIuMzQzNzlDMTIuODE3MSAyLjM2NjMzIDEyLjczMzggMi40MzIwNyAxMi43MjE1IDIuNDQwNDdaTTIuNTg2NzEgMi43Njk1N0MyLjQ4Njc0IDIuNzM0MzQgMi45MDQ1NSAyLjc2MDk4IDIuOTkxOTkgMi44MDU3MUMyLjk3ODE2IDIuODExMTEgMi41OTk2OSAyLjc2NjYxIDIuNTg2NzEgMi43Njk1N1pNNS42ODYzMiAyLjc3NzM5QzUuNzA2NDYgMi43NjgzNCA1LjQzNjYyIDIuNTY3NzMgNS41MzEwNSAyLjY2MjE1QzUuNTU1MDQgMi42ODU0NyA1LjY4MDI0IDIuNzgwMDMgNS42ODYzMiAyLjc3NzM5Wk0xMi4zNjIxIDIuNjE2MjVDMTIuMzM1MyAyLjY1ODIyIDEyLjMxMjQgMi42Nzk0OSAxMi4yMTE3IDIuNzY5NTdDMTIuMzU1NyAyLjYzMDM5IDEyLjIxMTQgMi43NDcwOCAxMi4zNjIxIDIuNjE2MjVaTTExLjg1NjIgMS45MzI2NkMxMS44MTM2IDEuOTQ5NyAxMS4xODU0IDIuNTQ2NzUgMTEuMTE1IDIuNjQ0NTdDMTEuMTkyOCAyLjU1NjYyIDExLjgxODggMS45NzEwNSAxMS44NTQzIDEuOTUxMjJDMTEuODYxOCAxLjk0MzE4IDExLjg2MDUgMS45MzAwMiAxMS44NTYyIDEuOTMyNjZaTTE2LjAxOTMgMi4zNjAzOUMxNi4wMDY2IDIuMzM2MyAxNS45Nzc4IDIuNDMxNTIgMTYuMDAxOCAyLjQ0ODI5QzE2LjAxODIgMi40NTU5OCAxNi4wMjg2IDIuMzc1MjQgMTYuMDE5MyAyLjM2MDM5Wk0xMS42MzA3IDIuMzE0NUMxMS41NjY3IDIuMzUzOTggMTEuNTMxNSAyLjQzNzI1IDExLjYxOCAyLjM1NjQ5QzExLjY0MzggMi4zMzI0NyAxMS42Mzc1IDIuMzEwNDQgMTEuNjMwNyAyLjMxNDVaTTExLjU2MzMgMi4wNzAzNkMxMS41MTE4IDIuMTMxODcgMTEuMzQ3MyAyLjI4MDI4IDExLjI1ODYgMi4zNzIxMUMxMS4yMzY1IDIuMzY5NyAxMS40OTQ5IDIuMTMyNjggMTEuNTYzMyAyLjA3MDM2Wk0xNy45NDEyIDEuNTk3N0MxNy44NjE3IDEuMzI1MzcgMTcuNDM1IDAuMzc4ODY4IDE3Ljk1IDEuMzM4OTFIMTcuOTQ5QzE4LjA0MzcgMS41OTgzMyAxNy45NTc4IDEuNDQ3NDEgMTcuOTYyNyAxLjQ2QzE4LjA5MTggMS45OTE4NiAxOC4wODAxIDEuODMzMjggMTguMTEwMSAxLjkxNTA4QzE4LjE0ODYgMi4wNzk4MiAxOC4wODU4IDIuMDgyMDEgMTguMTI0OCAyLjMzMTFDMTguMDU3NSAxLjg5ODY2IDE4LjEwMTcgMi4zMDA3MyAxOC4wNzYgMi4zMDc2NkMxNy45OTEyIDIuMzgwMjggMTguMDc4OSAxLjcwNjU3IDE3LjkzNjMgMS40NTEyMkMxNy45MjQgMS40MTg5IDE3Ljk3NzkgMS42ODEzMiAxNy45NDEyIDEuNTk3N1pNMTguMTM4NSAxLjkyNDg1QzE4LjE2ODcgMS44NDc2MyAxOC4yMDk3IDIuMjYwNjEgMTguMTk3MSAyLjI5NTk0QzE4LjE5NjkgMi4zMTggMTguMTEwMSAyLjAyMzUzIDE4LjEzODUgMS45MjQ4NVpNNS4wMzQ5NiAyLjE0NDU3QzUuMDQ2ODcgMi4xNTEyNiA1LjE4OTgxIDIuMjUwNjEgNS4xOTUxMSAyLjI1NTlDNS4zMDYzOSAyLjM1MjkzIDQuODkwMzQgMi4wNjQ2MyA1LjAzNDk2IDIuMTQ0NTdaTTEzLjI4MyAyLjAzNjE4QzEzLjI4OTggMi4wMzQ3MiAxMy4xMjU3IDIuMTYyMjcgMTMuMDQ2NyAyLjIxMDk4QzEyLjg5NTcgMi4yOTk0MiAxMy4yNjc1IDIuMDM4MDMgMTMuMjgzIDIuMDM2MThaTTEyLjI2NDQgMS44MzVDMTIuMjA1NiAxLjg3NTQyIDEyLjAzNjUgMi4wMDQwMiAxMi4wMTQ0IDIuMDM1MkMxMi4wNzM2IDEuOTgzIDEyLjI0NTcgMS44NjAwNSAxMi4yNjQ0IDEuODM1Wk0xMi45MzQ0IDEuMjY3NjJDMTIuNzk2MiAxLjM0NDA2IDEyLjY2MjEgMS40MjY3NCAxMi41MzEgMS41MTM3MkMxMi42NzgyIDEuNDU4OTEgMTIuNDA1MyAxLjYyMjcgMTIuMzAxNiAxLjY2NTA4QzEyLjI2OTUgMS42OTY3NSAxMi4yMzc5IDEuNzI5NjUgMTIuMjA2OCAxLjc2MTc2QzEyLjEyMjIgMS43NzE2IDEyLjE0MTEgMS44NDE4NyAxMi4wMDY2IDEuOTAzMzZDMTEuODg4MSAyLjA2MDgyIDEyLjQyNDggMS41Nzk1NCAxMi41MjkxIDEuNTc1MjRDMTEuODg0MiAyLjAxMzUxIDEyLjk4MDkgMS4zMjM0NiAxMi40OTIgMS41NzMyOUMxMi44ODM3IDEuMzQ4NTkgMTIuNjEzNCAxLjQ4NTc5IDEyLjY2NjggMS40NDE0NUMxMi43MjUgMS4zOTMwNSAxMi45NTI3IDEuMjc0MjkgMTIuOTM0NCAxLjI2NzYyWk00LjE2OTcyIDEuNjkzNEM0LjE1NjU3IDEuNjU5MjQgNC40NDM0OCAxLjgyMDEgNC41Mzk4NCAxLjg3MzA5QzQuNTUxNTQgMS45MDQ4OSA0LjI3NDc5IDEuNzM2NDYgNC4xNjk3MiAxLjY5MzRaTTEyLjgyMyAxLjI1NDkzQzEyLjcyMjggMS4zMzQ3MiAxMi42MjYzIDEuMzc0MDkgMTIuNDg0MiAxLjQ2NzgyQzEyLjQ0NjUgMS40OTI5OCAxMi40NjA5IDEuNDkzNDQgMTIuNDU2OCAxLjQ5NjE0QzEyLjM5MTkgMS41Mzk5NyAxMi40MzQ4IDEuNDk5MjggMTIuMzk0MyAxLjUyNjQxQzEyLjM1OTYgMS41NDEyNiAxMS44NjU4IDEuOTMyNjQgMTEuOTI4NSAxLjg2ODIxQzExLjk2MzEgMS44MDg1MyAxMi42ODkzIDEuMzEwNjEgMTIuODIzIDEuMjU0OTNaTTMuOTczNDMgMS43MjY2MUM0LjAzOTQxIDEuNzY5NDUgNC4xNTE4OCAxLjc4NzA2IDQuMDkzNTUgMS43NDcxMUM0LjAyODg5IDEuNzE1NTEgMy45NjY0OSAxLjcyMjExIDMuOTczNDMgMS43MjY2MVpNMTMuNzU3NiAxLjcwNjFDMTMuNzQ4OCAxLjY5MDI2IDE0LjA1ODUgMS41Nzc3IDE0LjEzNTUgMS41NTM3NUMxNC4wNTY2IDEuNTg5NjMgMTMuODczMiAxLjY1Njk3IDEzLjc1NzYgMS43MDYxWk0xNi4zNjQxIDEuNDI1ODJDMTYuNDA2MiAxLjQ4MjI5IDE2LjQ0NjkgMS41NDU5MSAxNi40NzU0IDEuNjA4NDRDMTYuNTUxNCAxLjYwNTc1IDE2LjQ2NiAxLjU0NjI0IDE2LjQ0NTEgMS41MTY2NEMxNi40MjY3IDEuNDg4ODggMTYuNDMwNCAxLjQ0OTI5IDE2LjM2NDEgMS40MjU4MlpNMy41OTI1NyAxLjQ1NzA3QzMuNjE0OTkgMS40NTE5MSAzLjgyNjg1IDEuNTMxMTkgMy44OTgyNCAxLjU1ODY0QzMuODQ1OTggMS41NTM2OSAzLjY5NzAyIDEuNDkyMzUgMy41OTI1NyAxLjQ1NzA3Wk0zLjQ5MTAxIDEuNTQ4ODdDMy4zMjkwMiAxLjQ3NjU1IDMuMzI3ODUgMS41MjAxIDMuNDUwOTcgMS41NTU3MUMzLjQ5MjkxIDEuNTY4MzMgMy40OTU1NCAxLjU1MTk4IDMuNDkxMDEgMS41NDg4N1pNMTIuOTY2NiAxLjMwOTYxQzEyLjk1MSAxLjMxNDMzIDEyLjY2MzUgMS40ODg5NyAxMi42ODQ0IDEuNDg2MzdDMTIuNzIyMiAxLjQ2MTkyIDEzLjE0MTIgMS4yMjUgMTIuOTY2NiAxLjMwOTYxWk0yLjI2ODM1IDEuMzUyNThDMi4xNDA3OCAxLjM1MjEgMS45NTgzNyAxLjM2NDk5IDEuOTIyNjUgMS4zNzk5M0MyLjAwMjAyIDEuMzY4NCAyLjE2Nzk3IDEuMzY1MzggMi4yNjgzNSAxLjM2NDNDMi4zMTY4NiAxLjM2MzI5IDIuMzQ3MDEgMS4zNjEwOSAyLjMzNjcxIDEuMzUyNThDMi4zMTg2NCAxLjM1MjgzIDIuMjk0OTQgMS4zNTI0IDIuMjY4MzUgMS4zNTI1OFpNMTcuNTA2NiAxLjAxNTY3QzE3LjM5ODkgMC44MzYzMzcgMTcuNjkxNSAxLjIyMzA3IDE3LjcyNzMgMS4zNTg0NEMxNy43MTc2IDEuMzU1MDYgMTcuNTIzOCAxLjAyNjA5IDE3LjUwNjYgMS4wMTU2N1pNMi4yNjY0IDEuMjE4NzlDMi44NDkzMiAxLjIyMjU1IDMuMDY4OTQgMS4zMDk1NCAzLjA0NTcgMS4zMDQ3M0MzLjAxOTE4IDEuMzEwMDkgMi43NDcgMS4yNDQ1OSAyLjI2NjQgMS4yMzczNUMyLjE2MDkzIDEuMjM2NzYgMi4wNDkzMiAxLjI0MDAyIDEuOTMyNDIgMS4yNTAwNEMxLjkyODc0IDEuMjM0NjggMS45MjQ2NSAxLjIzODY0IDIuMDI4MTIgMS4yMjk1NEMyLjExMTM0IDEuMjIyNzMgMi4xOTEwNSAxLjIxOTU4IDIuMjY2NCAxLjIxODc5Wk0xNS4xODM0IDEuMjg1MkMxNS4yMTg4IDEuMjkyMjYgMTUuMDY3IDEuMzAxOTEgMTUuMDEyNSAxLjMwMThDMTQuODkwMiAxLjI5OTA1IDE1LjE3MDQgMS4yODA0NyAxNS4xODM0IDEuMjg1MlpNMTMuMjczMiAxLjA5NjcyQzEzLjI0MzEgMS4xMDYwNCAxMi45OTE1IDEuMjI5MTIgMTIuOTc2NCAxLjI1MTAyQzEzLjA5ODEgMS4xOTg3NyAxMy4zMzg0IDEuMDcxODYgMTMuMjczMiAxLjA5NjcyWk0xNC4yNzMyIDAuODMzMDUxQzE0LjA2MDggMC44Njc4NSAxMy43MjIzIDAuOTU5NjI4IDEzLjUyNDIgMS4wMzYxOEMxMy40Njc0IDEuMDU3MjggMTMuNDE1NSAxLjA4NjY0IDEzLjM2OCAxLjEwNjQ5QzEzLjI5MjQgMS4xMzgyOCAxMy4zNTQ0IDEuMDk4ODcgMTMuMzQ5NCAxLjEwMDYzTDEzLjI3NTIgMS4xMzQ4MUMxMy4yMTAxIDEuMTY5MzkgMTMuMTg1MyAxLjE5NzA2IDEzLjM0MjYgMS4xMjdDMTMuMjcwMiAxLjE2MzMxIDEzLjE5ODggMS4yMDA3OSAxMy4xMjg3IDEuMjQwMjhDMTMuNDAzNyAxLjEyMTEzIDEzLjM3MzIgMS4xMDQ4OSAxMy40NTI5IDEuMDcxMzNDMTMuNTY2IDEuMDI3MTggMTMuNTY3OSAxLjA1NzUgMTMuNTQ4NiAxLjA3NDI2QzEzLjYzMjMgMS4wMTg2IDE0LjAzMyAwLjg4MTQ2MiAxNC4yNzMyIDAuODMzMDUxWk0xNS44OTE0IDEuMDU1NzFDMTYuMDExMiAxLjA2MTUgMTYuMjEwOSAxLjE0OTI5IDE2LjMxNTIgMS4xOTI0M0MxNi4zMjU2IDEuMTk3MTUgMTYuMzA5IDEuMDg4NjYgMTYuNDE2OCAxLjIxMzkxQzE2LjQ4NjUgMS4yODI0NiAxNS45ODggMS4wOTM0MiAxNS44OTE0IDEuMDU1NzFaTTEzLjg0MTYgMS4wMDJDMTMuNDgwOSAxLjEzNTUyIDEzLjYxMDUgMS4wNzAxNCAxMy41NDI4IDEuMDg1OThDMTMuNDAxNiAxLjEyNTI3IDEzLjQ3MDIgMS4xNTc5NiAxMy40ODgxIDEuMTUzMzZDMTMuNTU5NCAxLjEzMTEzIDEzLjc5MjIgMS4wMjE3NiAxMy44NDE2IDEuMDAyWk0xOC4wMTg0IDAuODMwMTIxQzE4LjAzMTEgMC44NDI0NSAxOC4xNjEyIDEuMDc5MSAxOC4xNjA5IDEuMDg4OTFDMTguMjUyMSAxLjMxMzI5IDE3Ljg1NDQgMC42MDIzMjQgMTguMDE4NCAwLjgzMDEyMVpNMTQuNDkgMC43MjY2MDZDMTQuMjU5IDAuNzQ2OTY1IDE0LjAwODQgMC44NDI1NzUgMTMuOTc5MyAwLjg1MTYwNkMxMy45NDQzIDAuODYwMzY0IDEzLjk5NTMgMC44MzExNzIgMTMuOTg3MSAwLjgzMzA1MUMxMy45NjU5IDAuODMzODQ1IDEzLjU5NjUgMC45NTUyNjUgMTMuNTc5OSAwLjk2Njg0QzEzLjU2NzYgMC45NzIzNjcgMTMuNjQxMiAwLjk2ODMzNCAxMy41NjkxIDEuMDAyOTdDMTMuNzA1NSAwLjkyMDc2MyAxNC4zOTk4IDAuNzUyMTIzIDE0LjQzODMgMC43NTY4NzlDMTQuNDY2NSAwLjc1MTE1OCAxNC4yNDg3IDAuNzYwODU5IDE0LjU4NjcgMC43MjI2OTlMMTQuNDkgMC43MjY2MDZaTTEzLjg2OTkgMC44MjIzMDlDMTMuNjk0NiAwLjg2NDc2OCAxMy4zMzU4IDEuMDI3NDMgMTMuNDc2NCAwLjk0MzQwMkMxMy41NDc3IDAuOTAxMTYgMTMuNjA0MyAwLjg5NzkyOSAxMy42MTQxIDAuODk0NTc0QzEzLjcwOTUgMC44NjA2NyAxMy45MTA0IDAuNzk2NzI5IDEzLjg2OTkgMC44MjIzMDlaTTEzLjg4OTQgMC44NzMwOUMxMy45ODUxIDAuODUzMzQ1IDEzLjcyNiAwLjkzMzczMyAxMy42NjI5IDAuOTU1MTIxQzEzLjUyMjkgMC45OTY0ODkgMTMuODcxMSAwLjg3NDEyMiAxMy44ODk0IDAuODczMDlaTTE0LjExOTkgMC43MjE3MjNDMTQuMjg0NSAwLjY4ODYyNSAxMy41NTY4IDAuODg5NzYxIDEzLjUxNzQgMC45MTgwMTJDMTMuNTU5OCAwLjg4NDgwNCAxNC4wOTUyIDAuNzE3MDgxIDE0LjExOTkgMC43MjE3MjNaTTEzLjYxOCAwLjg0OTY1MkMxMy42NDYgMC44NDQzOTUgMTMuNjAwNCAwLjg3MjM2NyAxMy41MjIzIDAuOTAyMzg3QzEzLjQ5MTUgMC45MDcxMjMgMTMuNTUyMiAwLjg2MjQxMyAxMy42MTggMC44NDk2NTJaTTE0LjM3NzcgMC43OTIwMzVDMTQuMjU1MyAwLjgxMzQ4NiAxNC4wNjggMC44NTMzMTUgMTQuMDA2NiAwLjg4MzgzMkMxNC4xMjUgMC44NTAxNzUgMTQuMzEzMyAwLjgxNTUyNCAxNC4zNzc3IDAuNzkyMDM1Wk0xNC4xMjY4IDAuNzA3MDc0QzE0LjEwMTggMC43MDU4MzQgMTMuNTY5MSAwLjg3Njg0IDEzLjY2NTggMC44MzEwOThDMTMuNzI5NSAwLjc4ODExIDE0LjI2NDYgMC42NjE0NDEgMTQuMTI2OCAwLjcwNzA3NFpNMTYuMTQ0MyAwLjc0MzIwN0MxNi4wNDIxIDAuNjk1MDkxIDE2LjI4MTMgMC43NTQ5MTEgMTYuMzQ4NCAwLjc5NjkxOEMxNi4zNDI4IDAuODA5ODAxIDE2LjE2MjcgMC43NDkwOTIgMTYuMTQ0MyAwLjc0MzIwN1pNMTUuNjU3IDAuNjE1Mjc3QzE1Ljc4NzkgMC42NTYwNDggMTUuNDQ5MyAwLjY0MTg4MSAxNS40MDkgMC42MDY0ODhDMTUuNDA2NiAwLjU5ODEwMiAxNS42MzIgMC42MDU3NzUgMTUuNjU3IDAuNjE1Mjc3Wk0xNS42NDE0IDAuNTM3MTUyQzE1Ljc0NTYgMC41NjU5ODEgMTUuNTA5OSAwLjU1MDE0OSAxNS40MzUzIDAuNTM4MTI5QzE1LjQzMTcgMC41MjA5MDYgMTUuNjI1IDAuNTMxNjYxIDE1LjY0MTQgMC41MzcxNTJaTTE1LjMzMjggMC4yNTE5OTZDMTUuNjg2NSAwLjMxOTU3NiAxNS4zODM1IDAuMjk0MjM4IDE2LjE1MTIgMC4zNzc5NzNDMTUuODE4NSAwLjM1MDYxNCAxNi4xMjQzIDAuNDA3NjA5IDE2LjA1ODQgMC40MTMxMjlDMTYuMDA1OSAwLjQxNTg3MiAxNS44MTY4IDAuMzY3ODk2IDE1LjkyMTcgMC40MjA5NDJDMTUuNzg3OSAwLjM0Njc5NSAxNS4yMzIgMC4zMjA5MTkgMTUuMTk0MSAwLjMyMjMwOUgxNS4xOTUxQzE1LjE3OTEgMC4zMTgzODEgMTUuMjIxMiAwLjIzNjg0OSAxNS4zMzI4IDAuMjUxOTk2Wk0xNS42MTAyIDAuMjU3ODU2QzE1LjYxNzcgMC4yNDYwODYgMTUuNzQxMSAwLjI1NTQ2NSAxNS44NzE5IDAuMjc5MzRDMTYuMDI2OCAwLjMwNTk5MSAxNi4xODIgMC4zNTMxMDkgMTYuMjI4MyAwLjM2NzIzMUMxNi4xOTg2IDAuMzcwMDA3IDE2LjAzNDggMC4zMzI4MjUgMTUuODcxOSAwLjMwODYzN0MxNS43MzM0IDAuMjg3MTEyIDE1LjYwNDIgMC4yNzE2MTQgMTUuNjEwMiAwLjI1Nzg1NlonO1xuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBBbmNob3IgZnJvbSAnQC9jb21wb25lbnRzL2FuY2hvci9BbmNob3InO1xuaW1wb3J0IHsgbmF2LCBuYXZfbWVudSwgbmF2X2l0ZW0gfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuY29uc3QgY2hpbGRyZW4gPSBbJ2Fib3V0IG1lJywgJ3BvcnRmb2xpbycsICdwcmljZScsICdmYXEnLCAnY29udGFjdHMnXS5tYXAoXG4gIChjb250ZW50KSA9PiB7XG4gICAgcmV0dXJuIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2xpJyxcbiAgICAgIGNsYXNzZXM6IFtuYXZfaXRlbV0sXG4gICAgICBjaGlsZHJlbjogW25ldyBBbmNob3IoY29udGVudCwgYCMke2NvbnRlbnQuc3BsaXQoJyAnKVswXX1gKV0sXG4gICAgfSk7XG4gIH1cbik7XG5cbmNvbnN0IHVsID0gbmV3IENvbXBvbmVudCh7XG4gIGVsZW1lbnQ6ICd1bCcsXG4gIGNsYXNzZXM6IFtuYXZfbWVudV0sXG4gIGNoaWxkcmVuLFxufSk7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE5hdiBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIHByb3BzID0ge1xuICAgICAgZWxlbWVudDogJ25hdicsXG4gICAgICBjbGFzc2VzOiBbbmF2XSxcbiAgICAgIGNoaWxkcmVuOiBbdWxdLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IEhlcm8gZnJvbSAnLi9zZWN0aW9ucy9oZXJvL0hlcm8nO1xuaW1wb3J0IEFib3V0IGZyb20gJy4vc2VjdGlvbnMvYWJvdXQvQWJvdXQnO1xuaW1wb3J0IFBvcnRmb2xpbyBmcm9tICcuL3NlY3Rpb25zL3BvcnRmb2xpby9Qb3J0Zm9saW8nO1xuaW1wb3J0IFByaWNlIGZyb20gJy4vc2VjdGlvbnMvcHJpY2UvUHJpY2UnO1xuaW1wb3J0IEZhcSBmcm9tICcuL3NlY3Rpb25zL2ZhcS9GYXEnO1xuaW1wb3J0IHsgbWFpbiB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBNYWluIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnbWFpbicsXG4gICAgICBjbGFzc2VzOiBbbWFpbl0sXG4gICAgICBjaGlsZHJlbjogW1xuICAgICAgICBuZXcgSGVybygpLFxuICAgICAgICBuZXcgQWJvdXQoKSxcbiAgICAgICAgbmV3IFBvcnRmb2xpbygpLFxuICAgICAgICBuZXcgUHJpY2UoKSxcbiAgICAgICAgbmV3IEZhcSgpLFxuICAgICAgXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCB7IGFib3V0LCBhYm91dF9jb250YWluZXIgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcbmltcG9ydCB7IGNhcmRzIGFzIGNoaWxkcmVuIH0gZnJvbSAnLi9jYXJkcy9jYXJkcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEFib3V0IGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBpZDogJ2Fib3V0JyxcbiAgICAgIGVsZW1lbnQ6ICdzZWN0aW9uJyxcbiAgICAgIGNsYXNzZXM6IFthYm91dF0sXG4gICAgICBjaGlsZHJlbjogW1xuICAgICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgICBjbGFzc2VzOiBbYWJvdXRfY29udGFpbmVyXSxcbiAgICAgICAgICBjaGlsZHJlbixcbiAgICAgICAgfSksXG4gICAgICBdLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IFRpdGxlIGZyb20gJ0AvY29tcG9uZW50cy90aXRsZS9UaXRsZSc7XG5pbXBvcnQgeyBhYm91dF9jYXJkLCBhYm91dF9waG90bywgYWJvdXRfdGV4dCB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgY29uc3QgY2FyZHMgPSBbXG4gIG5ldyBDb21wb25lbnQoe1xuICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgIGNsYXNzZXM6IFthYm91dF9jYXJkXSxcbiAgICBjaGlsZHJlbjogW1xuICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICBjbGFzc2VzOiBbYWJvdXRfcGhvdG9dLFxuICAgICAgICB0aXRsZTogJ3Bob3RvZ3JhcGhlcicsXG4gICAgICB9KSxcbiAgICAgIG5ldyBUaXRsZSgnaDInLCAnYWJvdXQgbWUnLCAnZGFyaycpLFxuICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgIGVsZW1lbnQ6ICdwJyxcbiAgICAgICAgY29udGVudDpcbiAgICAgICAgICAnSGkhIEnigJltIFZlcmEsIGEgcGhvdG9ncmFwaGVyIHdpdGggNSB5ZWFycyBvZiBleHBlcmllbmNlLiBGb3IgbWUsIHBob3RvZ3JhcGh5IGlzIG1vcmUgdGhhbiBqdXN0IGFuIGltYWdlLiBJdOKAmXMgYSB3YXkgdG8gZmVlbCB0aGUgbW9tZW50LCBjYXB0dXJlIHRoZSBhdG1vc3BoZXJlLCBhbmQgZnJlZXplIHRpbWUuIEkgd29yayB3aXRoIHBlb3BsZSwgc3RvcmllcywgYW5kIGVtb3Rpb25zLicsXG4gICAgICAgIGNsYXNzZXM6IFthYm91dF90ZXh0XSxcbiAgICAgIH0pLFxuICAgIF0sXG4gIH0pLFxuICBuZXcgQ29tcG9uZW50KHtcbiAgICBlbGVtZW50OiAnZGl2JyxcbiAgICBjbGFzc2VzOiBbYWJvdXRfY2FyZF0sXG4gICAgY2hpbGRyZW46IFtcbiAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAncCcsXG4gICAgICAgIGNvbnRlbnQ6XG4gICAgICAgICAgJ0kgc2hvb3QgYWxsIGFjcm9zcyBFdXJvcGUuIEkgbG92ZSBuYXR1cmFsIGxpZ2h0LCBnZW51aW5lIGVtb3Rpb25zLCBhbmQgYmVhdXRpZnVsIGRldGFpbHMuIEVhY2ggc2hvdCBpcyBhIHNtYWxsIHBpZWNlIG9mIGFydC4gTXkgZ29hbCBpcyB0byBjcmVhdGUgdGltZWxlc3MgaW1hZ2VzIHRoYXQgdGVsbCB5b3VyIHVuaXF1ZSBzdG9yeS4nLFxuICAgICAgICBjbGFzc2VzOiBbYWJvdXRfdGV4dF0sXG4gICAgICB9KSxcbiAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgY2xhc3NlczogW2Fib3V0X3Bob3RvXSxcbiAgICAgICAgdGl0bGU6ICdwaG90b2dyYXBoZXInLFxuICAgICAgfSksXG4gICAgXSxcbiAgfSksXG4gIG5ldyBDb21wb25lbnQoe1xuICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgIGNsYXNzZXM6IFthYm91dF9jYXJkXSxcbiAgICBjaGlsZHJlbjogW1xuICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICBjbGFzc2VzOiBbYWJvdXRfcGhvdG9dLFxuICAgICAgICB0aXRsZTogJ3Bob3RvZ3JhcGhlcicsXG4gICAgICB9KSxcbiAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAncCcsXG4gICAgICAgIGNvbnRlbnQ6ICdTZWVpbmcgd2l0aCBoZWFydC4gU2hvb3Rpbmcgd2l0aCBzb3VsLicsXG4gICAgICAgIGNsYXNzZXM6IFthYm91dF90ZXh0XSxcbiAgICAgIH0pLFxuICAgIF0sXG4gIH0pLFxuXTtcbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnQC9jb21wb25lbnRzL3RpdGxlL1RpdGxlJztcbmltcG9ydCB7XG4gIGZhcSxcbiAgZmFxX2NvbnRhaW5lcixcbiAgZmFxX2hlYWRlcixcbiAgZmFxX2hlYWRlcl90ZXh0LFxuICBmYXFfbGlzdCxcbiAgZmFxX2l0ZW0sXG4gIGZhcV9pdGVtX3RpdGxlLFxuICBmYXFfaXRlbV90ZXh0LFxufSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcbmltcG9ydCB7IGxpc3QgYXMgbGlzdE9mUXVlc3Rpb25zIH0gZnJvbSAnLi9saXN0JztcblxuZnVuY3Rpb24gY3JlYXRlRmFxSXRlbXMoZmFxTGlzdCkge1xuICBjb25zdCBvcGVuZWQgPSBsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnb3BlbkFjY29yZGlvbkVsZW1lbnQnKSA/PyAwO1xuXG4gIHJldHVybiBmYXFMaXN0Lm1hcCgoeyBxdWVzdGlvbiwgYW5zd2VyIH0sIGluZGV4KSA9PiB7XG4gICAgcmV0dXJuIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RldGFpbHMnLFxuICAgICAgbmFtZTogJ2ZhcScsXG4gICAgICBjbGFzc2VzOiBbZmFxX2l0ZW1dLFxuICAgICAgYXR0cmlidXRlczogaW5kZXggPT09ICtvcGVuZWQgPyB7IG9wZW46ICcnIH0gOiBudWxsLFxuICAgICAgZXZlbnQ6IHtcbiAgICAgICAgY2xpY2s6ICgpID0+IHtcbiAgICAgICAgICBjb25zdCBsb2NhbFN0b3JhZ2VWYWx1ZSA9ICtsb2NhbFN0b3JhZ2UuZ2V0SXRlbShcbiAgICAgICAgICAgICdvcGVuQWNjb3JkaW9uRWxlbWVudCdcbiAgICAgICAgICApO1xuICAgICAgICAgIGlmIChpbmRleCA9PT0gbG9jYWxTdG9yYWdlVmFsdWUpIHtcbiAgICAgICAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKCdvcGVuQWNjb3JkaW9uRWxlbWVudCcsIG51bGwpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSgnb3BlbkFjY29yZGlvbkVsZW1lbnQnLCBpbmRleCk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICAgIGVsZW1lbnQ6ICdzdW1tYXJ5JyxcbiAgICAgICAgICBjbGFzc2VzOiBbZmFxX2l0ZW1fdGl0bGVdLFxuICAgICAgICAgIGNvbnRlbnQ6IHF1ZXN0aW9uLFxuICAgICAgICB9KSxcbiAgICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgICAgZWxlbWVudDogJ3AnLFxuICAgICAgICAgIGNsYXNzZXM6IFtmYXFfaXRlbV90ZXh0XSxcbiAgICAgICAgICBjb250ZW50OiBhbnN3ZXIsXG4gICAgICAgIH0pLFxuICAgICAgXSxcbiAgICB9KTtcbiAgfSk7XG59XG5cbmNvbnN0IGZhcUxpc3QgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2RpdicsXG4gIGNsYXNzZXM6IFtmYXFfbGlzdF0sXG4gIGNoaWxkcmVuOiBjcmVhdGVGYXFJdGVtcyhsaXN0T2ZRdWVzdGlvbnMpLFxufSk7XG5cbmNvbnN0IGZhcUhlYWRlciA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnaGVhZGVyJyxcbiAgY2xhc3NlczogW2ZhcV9oZWFkZXJdLFxuICBjaGlsZHJlbjogW1xuICAgIG5ldyBUaXRsZSgnaDInLCAnRnJlcXVlbnRseSBBc2tlZCBRdWVzdGlvbnMnKSxcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdwJyxcbiAgICAgIGNsYXNzZXM6IFtmYXFfaGVhZGVyX3RleHRdLFxuICAgICAgY29udGVudDogJ0V2ZXJ5dGhpbmcgWW91IFdhbnRlZCB0byBBc2sgKGFuZCBhIEJpdCBNb3JlKScsXG4gICAgfSksXG4gIF0sXG59KTtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRmFxIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBpZDogJ2ZhcScsXG4gICAgICBlbGVtZW50OiAnc2VjdGlvbicsXG4gICAgICBjbGFzc2VzOiBbZmFxXSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICAgIGNsYXNzZXM6IFtmYXFfY29udGFpbmVyXSxcbiAgICAgICAgICBjaGlsZHJlbjogW2ZhcUhlYWRlciwgZmFxTGlzdF0sXG4gICAgICAgIH0pLFxuICAgICAgXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiZXhwb3J0IGNvbnN0IGxpc3QgPSBbXG4gIHtcbiAgICBxdWVzdGlvbjogJ0hvdyBkbyBJIGJvb2sgYSBzaG9vdD8nLFxuICAgIGFuc3dlcjpcbiAgICAgICdTdXBlciBzaW1wbGUg4oCTIGp1c3QgbWVzc2FnZSBtZSB0aHJvdWdoIGFueSBjb252ZW5pZW50IHBsYXRmb3JtIChJbnN0YWdyYW0sIFRlbGVncmFtLCBXaGF0c0FwcCwgb3IgdGhlIGNvbnRhY3QgZm9ybSBvbiB0aGlzIHNpdGUpLiBXZeKAmWxsIGRpc2N1c3MgeW91ciBwcmVmZXJyZWQgZGF0ZSwgY2l0eSwgYW5kIHNlc3Npb24gdHlwZS4gT25jZSBjb25maXJtZWQsIEnigJlsbCByZXNlcnZlIHRoZSBkYXRlIGZvciB5b3UgYW5kIHNlbmQgb3ZlciBwcmVwYXJhdGlvbiB0aXBzLicsXG4gIH0sXG4gIHtcbiAgICBxdWVzdGlvbjogJyBDYW4gSSBjaG9vc2UgdGhlIGxvY2F0aW9uIG15c2VsZj8nLFxuICAgIGFuc3dlcjpcbiAgICAgICcgQWJzb2x1dGVseSEgSWYgdGhlcmXigJlzIGEgc3BlY2lhbCBwbGFjZSB5b3UgbG92ZSBvciBoYXZlIGluIG1pbmQg4oCUIEnigJltIGhhcHB5IHRvIHNob290IHRoZXJlLiBJZiB5b3XigJlyZSB1bnN1cmUsIEkgY2FuIHN1Z2dlc3QgYmVhdXRpZnVsIHNwb3RzIHdpdGggZ3JlYXQgbGlnaHRpbmcgYW5kIGF0bW9zcGhlcmUsIHRhaWxvcmVkIHRvIHlvdXIgdmlzaW9uIGFuZCBtb29kLicsXG4gIH0sXG4gIHtcbiAgICBxdWVzdGlvbjogJyBIb3cgbG9uZyBkb2VzIHRoZSBzaG9vdCB0YWtlPycsXG4gICAgYW5zd2VyOlxuICAgICAgJyBUaGF0IGRlcGVuZHMgb24gdGhlIHBhY2thZ2UgeW91IGNob29zZS4gT24gYXZlcmFnZSwgc2Vzc2lvbnMgbGFzdCBmcm9tIDEgdG8gNCBob3Vycy4gV2XigJlsbCBwbGFuIHRoZSBwYWNlIGFuZCB0eXBlIG9mIHNob290IHRvZ2V0aGVyIOKAlCBmcm9tIHJlbGF4ZWQgY2l0eSBzdHJvbGxzIGFuZCBsb3ZlIHN0b3JpZXMgdG8gbW9yZSBkeW5hbWljIG9yIGVkaXRvcmlhbCBzZXNzaW9ucy4nLFxuICB9LFxuICB7XG4gICAgcXVlc3Rpb246ICcgV2hlbiB3aWxsIEkgcmVjZWl2ZSB0aGUgcGhvdG9zPycsXG4gICAgYW5zd2VyOlxuICAgICAgJyBZb3XigJlsbCByZWNlaXZlIHlvdXIgZWRpdGVkIHBob3RvcyB3aXRoaW4gN+KAkzE0IGRheXMuIEZvciBldmVudCBhbmQgd2VkZGluZyBzZXNzaW9ucyDigJQgdXAgdG8gMzAgZGF5cy4gSSBkZWxpdmVyIHRoZW0gaW4gYSBzdHlsaXNoIG9ubGluZSBnYWxsZXJ5LCB3aGVyZSB5b3UgY2FuIGRvd25sb2FkIHRoZW0gaW4gZnVsbCBxdWFsaXR5IG9yIGVhc2lseSBzaGFyZSB3aXRoIGZyaWVuZHMgYW5kIGZhbWlseS4nLFxuICB9LFxuICB7XG4gICAgcXVlc3Rpb246ICcgV2lsbCB5b3UgaGVscCBtZSBwb3NlPycsXG4gICAgYW5zd2VyOlxuICAgICAgJyBEZWZpbml0ZWx5ISBJ4oCZbGwgZ3VpZGUgeW91IGdlbnRseSB0aHJvdWdob3V0IHRoZSBzZXNzaW9uIOKAlCB3aGVyZSB0byBsb29rLCBob3cgdG8gbW92ZSwgaG93IHRvIHJlbGF4LiBUaGUgZ29hbCBpcyB0byBtYWtlIHlvdSBmZWVsIGNvbWZvcnRhYmxlIGFuZCBuYXR1cmFsLiBNeSBhcHByb2FjaCBpcyByZWxheGVkLCBhbmQgSeKAmWxsIG5ldmVyIGZvcmNlIGF3a3dhcmQgcG9zZXMuIFRoZSByZXN1bHQ/IFJlYWwsIGV4cHJlc3NpdmUsIGFuZCBiZWF1dGlmdWwgcGhvdG9zLicsXG4gIH0sXG4gIHtcbiAgICBxdWVzdGlvbjogJyBXaGF0IHNob3VsZCBJIHdlYXI/JyxcbiAgICBhbnN3ZXI6XG4gICAgICAnIEFmdGVyIGJvb2tpbmcsIEnigJlsbCBzZW5kIHlvdSBhIHN0eWxlIGd1aWRlIHdpdGggc3VnZ2VzdGlvbnMgZm9yIGNvbG9ycywgdGV4dHVyZXMsIGFuZCBjb21iaW5hdGlvbnMuIFRoZSBtb3N0IGltcG9ydGFudCB0aGluZyBpcyB0aGF0IHlvdSBmZWVsIGNvbmZpZGVudCBpbiB5b3VyIG91dGZpdC4gSeKAmW0gYWxzbyBoYXBweSB0byBoZWxwIHlvdSBjb29yZGluYXRlIGxvb2tzIG9yIHBsYW4gc29tZXRoaW5nIGNvaGVzaXZlIGZvciBjb3VwbGVzIG9yIGdyb3Vwcy4nLFxuICB9LFxuICB7XG4gICAgcXVlc3Rpb246ICcgRG8geW91IHJldG91Y2ggdGhlIHBob3Rvcz8nLFxuICAgIGFuc3dlcjpcbiAgICAgICcgWWVzLCBhbGwgcGhvdG9zIGFyZSBjb2xvci1jb3JyZWN0ZWQgYW5kIGxpZ2h0bHkgcmV0b3VjaGVkLiBNeSBlZGl0aW5nIHN0eWxlIGlzIGNsZWFuIGFuZCBuYXR1cmFsIOKAlCBubyBvdmVyZG9uZSBmaWx0ZXJzIG9yIGZha2Ugc2tpbi4gSnVzdCB5b3UsIGF0IHlvdXIgYmVzdC4gRXh0cmEgcmV0b3VjaGluZyBpcyBhdmFpbGFibGUgdXBvbiByZXF1ZXN0LicsXG4gIH0sXG4gIHtcbiAgICBxdWVzdGlvbjogJyBDYW4gSSBnZXQgdGhlIHJhdyBmaWxlcz8nLFxuICAgIGFuc3dlcjpcbiAgICAgICcgSSBkb27igJl0IGRlbGl2ZXIgUkFXIGZpbGVzLiBNeSB3b3JrIGluY2x1ZGVzIG5vdCBvbmx5IHNob290aW5nLCBidXQgYWxzbyBjYXJlZnVsIHNlbGVjdGlvbiBhbmQgZWRpdGluZyB0byBjcmVhdGUgYSBjb21wbGV0ZSBhbmQgcG9saXNoZWQgcmVzdWx0LiBZb3XigJlsbCByZWNlaXZlIG9ubHkgdGhlIGJlc3QgaW1hZ2VzLCByZWFkeSBmb3IgcHJpbnRpbmcsIHNoYXJpbmcsIG9yIHB1Ymxpc2hpbmcuJyxcbiAgfSxcbl07XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHsgaGVyb0JhciB9IGZyb20gJy4vYmxvY2tzL2hlcm8tYmFyJztcbmltcG9ydCB7IGhlcm9NYWluIH0gZnJvbSAnLi9ibG9ja3MvaGVyby1tYWluJztcbmltcG9ydCB7IGhlcm9QaG90byB9IGZyb20gJy4vYmxvY2tzL2hlcm8tcGhvdG8nO1xuaW1wb3J0IHsgaGVyb1ZlcmEgfSBmcm9tICcuL2Jsb2Nrcy9oZXJvLXZlcmEnO1xuXG5pbXBvcnQgeyBoZXJvLCBoZXJvX2NvbnRhaW5lciwgaGVyb19jb250ZW50IH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEhlcm8gZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGlkOiAnaGVybycsXG4gICAgICBlbGVtZW50OiAnc2VjdGlvbicsXG4gICAgICBjbGFzc2VzOiBbaGVyb10sXG4gICAgICBjaGlsZHJlbjogW1xuICAgICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgICBjbGFzc2VzOiBbaGVyb19jb250YWluZXJdLFxuICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICBoZXJvQmFyLFxuICAgICAgICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICAgICAgICBjbGFzc2VzOiBbaGVyb19jb250ZW50XSxcbiAgICAgICAgICAgICAgY2hpbGRyZW46IFtoZXJvTWFpbiwgaGVyb1Bob3RvLCBoZXJvVmVyYV0sXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICBdLFxuICAgICAgICB9KSxcbiAgICAgIF0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQge1xuICBoZXJvX2JhcixcbiAgaGVyb19iYXJfcHJvbW8sXG4gIGhlcm9fYmFyX2xpbmUsXG4gIGhlcm9fYmFyX3llYXIsXG59IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgY29uc3QgaGVyb0JhciA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnZGl2JyxcbiAgY2xhc3NlczogW2hlcm9fYmFyXSxcbiAgY2hpbGRyZW46IFtcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdwJyxcbiAgICAgIGNsYXNzZXM6IFtoZXJvX2Jhcl9wcm9tb10sXG4gICAgICBjb250ZW50OiAnQmVzdCBQaG90b2dyYXBoZXIgYnkgTUFYJyxcbiAgICB9KSxcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdzcGFuJyxcbiAgICAgIGNsYXNzZXM6IFtoZXJvX2Jhcl9saW5lXSxcbiAgICB9KSxcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdwJyxcbiAgICAgIGNsYXNzZXM6IFtoZXJvX2Jhcl95ZWFyXSxcbiAgICAgIGNvbnRlbnQ6ICcyMDI1JyxcbiAgICB9KSxcbiAgXSxcbn0pO1xuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBDb3VudGVyIGZyb20gJ0AvY29tcG9uZW50cy9jb3VudGVyL0NvdW50ZXInO1xuaW1wb3J0IFNjcm9sbCBmcm9tICdAL2NvbXBvbmVudHMvc2Nyb2xsL1Njcm9sbCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnQC9jb21wb25lbnRzL3RpdGxlL1RpdGxlJztcbmltcG9ydCB7XG4gIGhlcm9fbWFpbixcbiAgaGVyb19tYWluX2NvbnRlbnQsXG4gIGhlcm9fbWFpbl9jb3VudGVycyxcbn0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBjb25zdCBoZXJvTWFpbiA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnZGl2JyxcbiAgY2xhc3NlczogW2hlcm9fbWFpbl0sXG4gIGNoaWxkcmVuOiBbXG4gICAgbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtoZXJvX21haW5fY29udGVudF0sXG4gICAgICBjaGlsZHJlbjogW1xuICAgICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgICBjbGFzc2VzOiBbaGVyb19tYWluX2NvdW50ZXJzXSxcbiAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgbmV3IENvdW50ZXIoJysnLCAnNDg3JywgJ1Bob3RvIHNlc3Npb25zJyksXG4gICAgICAgICAgICBuZXcgQ291bnRlcignKycsICczNTYnLCAnU2F0aXNmaWVkIGNsaWVudHMnKSxcbiAgICAgICAgICBdLFxuICAgICAgICB9KSxcbiAgICAgICAgbmV3IFRpdGxlKCdoMScsICdQcm9mZXNzaW9uYWwgcGhvdG9ncmFwaGVyJyksXG4gICAgICAgIG5ldyBUaXRsZSgnaDMnLCAnQ2FwdHVyZSB0aGUgTW9tZW50LiBUZWxsIFlvdXIgU3RvcnkuJyksXG4gICAgICBdLFxuICAgIH0pLFxuICAgIG5ldyBTY3JvbGwoKSxcbiAgXSxcbn0pO1xuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50Jztcbi8vIGltcG9ydCBwaG90byBmcm9tICcuL3Bob3RvLndlYnAnO1xuaW1wb3J0IHsgaGVyb19waG90bywgaGVyb19waG90b19pbWcgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGNvbnN0IGhlcm9QaG90byA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnZGl2JyxcbiAgY2xhc3NlczogW2hlcm9fcGhvdG9dLFxuICBjaGlsZHJlbjogW1xuICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICB0aXRsZTogJ1RoZSBnaXJsIGluIHRoZSBtb3VudGFpbnMnLFxuICAgICAgY2xhc3NlczogW2hlcm9fcGhvdG9faW1nXSxcbiAgICB9KSxcbiAgXSxcbn0pO1xuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCB2ZXJhIGZyb20gJy4vdmVyYS53ZWJwJztcbmltcG9ydCB7IGhlcm9fdmVyYSwgaGVyb192ZXJhX2ltZywgaGVyb192ZXJhX3RleHQgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGNvbnN0IGhlcm9WZXJhID0gbmV3IENvbXBvbmVudCh7XG4gIGVsZW1lbnQ6ICdkaXYnLFxuICBjbGFzc2VzOiBbaGVyb192ZXJhXSxcbiAgY2hpbGRyZW46IFtcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdpbWcnLFxuICAgICAgc3JjOiB2ZXJhLFxuICAgICAgYWx0OiAndmVyYScsXG4gICAgICBjbGFzc2VzOiBbaGVyb192ZXJhX2ltZ10sXG4gICAgfSksXG4gICAgbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAncCcsXG4gICAgICBjb250ZW50OlxuICAgICAgICAnSGkhIEnigJltIFZlcmEsIGEgcGhvdG9ncmFwaGVyLiBGb3IgbWUsIHBob3RvZ3JhcGh5IGlzIG1vcmUgdGhhbiBqdXN0IGFuIGltYWdlLicsXG4gICAgICBjbGFzc2VzOiBbaGVyb192ZXJhX3RleHRdLFxuICAgIH0pLFxuICBdLFxufSk7XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IFRpdGxlIGZyb20gJ0AvY29tcG9uZW50cy90aXRsZS9UaXRsZSc7XG5pbXBvcnQge1xuICBwb3J0Zm9saW8sXG4gIHBvcnRmb2xpb19jb250YWluZXIsXG4gIHBvcnRmb2xpb19oZWFkZXIsXG4gIHBvcnRmb2xpb190ZXh0LFxuICBwb3J0Zm9saW9fc2xpZGVyLFxuICBwb3J0Zm9saW9fY2xpcCxcbiAgcG9ydGZvbGlvX3Bob3RvLFxuICBwb3J0Zm9saW9fc2xpZGVyX2xlZnQsXG4gIHBvcnRmb2xpb19zbGlkZXJfcmlnaHQsXG4gIG1vdmVfbGVmdCxcbiAgbW92ZV9yaWdodCxcbiAgbW92ZV9zdG9wLFxufSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuY29uc3QgcGhvdG9zID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogMTIgfSkubWFwKCgpID0+IHtcbiAgcmV0dXJuIG5ldyBDb21wb25lbnQoe1xuICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgIGNsYXNzZXM6IFtwb3J0Zm9saW9fcGhvdG9dLFxuICAgIHRpdGxlOiAnUG9ydGZvbGlvIHBob3RvJyxcbiAgfSk7XG59KTtcblxuY29uc3QgaGVhZGVyID0gbmV3IENvbXBvbmVudCh7XG4gIGVsZW1lbnQ6ICdoZWFkZXInLFxuICBjbGFzc2VzOiBbcG9ydGZvbGlvX2hlYWRlcl0sXG4gIGNoaWxkcmVuOiBbXG4gICAgbmV3IFRpdGxlKCdoMicsICdteSBwb3J0Zm9saW8nKSxcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdwJyxcbiAgICAgIGNvbnRlbnQ6XG4gICAgICAgICdFdmVyeSBzaG9vdCBpcyBhIHN0b3J5LiBIZXJlIHlvdeKAmWxsIGZpbmQgcG9ydHJhaXRzLCBsb3ZlIHN0b3JpZXMsIGZhbWlseSBzZXNzaW9ucywgYW5kIG1vcmUuJyxcbiAgICAgIGNsYXNzZXM6IFtwb3J0Zm9saW9fdGV4dF0sXG4gICAgfSksXG4gIF0sXG59KTtcblxuZnVuY3Rpb24gaXNNb2JpbGVEZXZpY2UoKSB7XG4gIGNvbnN0IGRldmljZSA9XG4gICAgL21vYmlsZXxpcGhvbmV8aXBhZHxpcG9kfGFuZHJvaWR8YmxhY2tiZXJyeXxtaW5pfHdpbmRvd3NcXHNjZXxwYWxtL2kudGVzdChcbiAgICAgIG5hdmlnYXRvci51c2VyQWdlbnRcbiAgICApO1xuICBjb25zdCBjbGlwID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihgLiR7cG9ydGZvbGlvX2NsaXB9YCk7XG4gIGlmIChkZXZpY2UpIHtcbiAgICAvLyBjb25zb2xlLmxvZygnbW9iaWxlJyk7XG4gICAgY2xpcC5zdHlsZS56SW5kZXggPSAyMDtcbiAgfSBlbHNlIHtcbiAgICAvLyBjb25zb2xlLmxvZygnZGVza3RvcCcpO1xuICAgIGNsaXAuc3R5bGUuekluZGV4ID0gMTtcbiAgfVxufVxuXG5zZXRJbnRlcnZhbCgoKSA9PiB7XG4gIGlzTW9iaWxlRGV2aWNlKCk7XG59LCAxMDAwKTtcblxuZnVuY3Rpb24gbW91c2VFbnRlclNsaWRlcih7IHRhcmdldCB9KSB7XG4gIGlmICh0YXJnZXQuY2xhc3NMaXN0LmNvbnRhaW5zKHBvcnRmb2xpb19zbGlkZXJfbGVmdCkpIHtcbiAgICB0YXJnZXQubmV4dEVsZW1lbnRTaWJsaW5nLmNsYXNzTmFtZSA9IHBvcnRmb2xpb19jbGlwICsgJyAnICsgbW92ZV9sZWZ0O1xuICB9IGVsc2UgaWYgKHRhcmdldC5jbGFzc0xpc3QuY29udGFpbnMocG9ydGZvbGlvX3NsaWRlcl9yaWdodCkpIHtcbiAgICB0YXJnZXQucHJldmlvdXNFbGVtZW50U2libGluZy5jbGFzc05hbWUgPSBwb3J0Zm9saW9fY2xpcCArICcgJyArIG1vdmVfcmlnaHQ7XG4gIH0gZWxzZSB7XG4gICAgdGFyZ2V0LmNsYXNzTmFtZSA9IHBvcnRmb2xpb19jbGlwICsgJyAnICsgbW92ZV9zdG9wO1xuICB9XG59XG5cbmxldCB4MSA9IG51bGw7XG5cbmNvbnN0IHNsaWRlciA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnZGl2JyxcbiAgY2xhc3NlczogW3BvcnRmb2xpb19zbGlkZXJdLFxuICBjaGlsZHJlbjogW1xuICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbcG9ydGZvbGlvX3NsaWRlcl9sZWZ0XSxcbiAgICAgIGV2ZW50OiB7IG1vdXNlZW50ZXI6IChldmVudCkgPT4gbW91c2VFbnRlclNsaWRlcihldmVudCkgfSxcbiAgICB9KSxcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3BvcnRmb2xpb19jbGlwXSxcbiAgICAgIGNoaWxkcmVuOiBwaG90b3MsXG4gICAgICBldmVudDoge1xuICAgICAgICBtb3VzZWVudGVyOiAoZXZlbnQpID0+IG1vdXNlRW50ZXJTbGlkZXIoZXZlbnQpLFxuICAgICAgICB0b3VjaHN0YXJ0OiAoZXZlbnQpID0+IHtcbiAgICAgICAgICB4MSA9IGV2ZW50LnRvdWNoZXNbMF0uY2xpZW50WDtcbiAgICAgICAgfSxcbiAgICAgICAgdG91Y2htb3ZlOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICAvLyBjb25zdCBlbGVtZW50ID0gZXZlbnQuY3VycmVudFRhcmdldDtcbiAgICAgICAgICAvLyBjb25zdCBjdXJyZW50TGVmdCA9IHBhcnNlSW50KHdpbmRvdy5nZXRDb21wdXRlZFN0eWxlKGVsZW1lbnQpLmxlZnQpO1xuICAgICAgICAgIC8vIGxldCB4MiA9IGV2ZW50LnRvdWNoZXNbMF0uY2xpZW50WDtcbiAgICAgICAgICAvLyBsZXQgeERpZmYgPSB4MiAtIHgxO1xuICAgICAgICAgIC8vIGVsZW1lbnQuc3R5bGUubGVmdCA9IGN1cnJlbnRMZWZ0ICsgeERpZmYgKyAncHgnO1xuXG4gICAgICAgICAgY29uc3QgZWxlbWVudCA9IGV2ZW50LmN1cnJlbnRUYXJnZXQ7XG4gICAgICAgICAgbGV0IHgyID0gZXZlbnQudG91Y2hlc1swXS5jbGllbnRYO1xuICAgICAgICAgIGxldCB4RGlmZiA9IHgyIC0geDE7XG4gICAgICAgICAgaWYgKHhEaWZmID4gMCkge1xuICAgICAgICAgICAgZWxlbWVudC5jbGFzc05hbWUgPSBwb3J0Zm9saW9fY2xpcCArICcgJyArIG1vdmVfbGVmdDtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgZWxlbWVudC5jbGFzc05hbWUgPSBwb3J0Zm9saW9fY2xpcCArICcgJyArIG1vdmVfcmlnaHQ7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICB0b3VjaGVuZDogKGV2ZW50KSA9PiB7XG4gICAgICAgICAgY29uc3QgZWxlbWVudCA9IGV2ZW50LmN1cnJlbnRUYXJnZXQ7XG4gICAgICAgICAgZWxlbWVudC5jbGFzc05hbWUgPSBwb3J0Zm9saW9fY2xpcCArICcgJyArIG1vdmVfc3RvcDtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSksXG4gICAgbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtwb3J0Zm9saW9fc2xpZGVyX3JpZ2h0XSxcbiAgICAgIGV2ZW50OiB7IG1vdXNlZW50ZXI6IChldmVudCkgPT4gbW91c2VFbnRlclNsaWRlcihldmVudCkgfSxcbiAgICB9KSxcbiAgXSxcbn0pO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBQb3J0Zm9saW8gZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGlkOiAncG9ydGZvbGlvJyxcbiAgICAgIGVsZW1lbnQ6ICdzZWN0aW9uJyxcbiAgICAgIGNsYXNzZXM6IFtwb3J0Zm9saW9dLFxuICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgICAgY2xhc3NlczogW3BvcnRmb2xpb19jb250YWluZXJdLFxuICAgICAgICAgIGNoaWxkcmVuOiBbaGVhZGVyLCBzbGlkZXJdLFxuICAgICAgICB9KSxcbiAgICAgIF0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnQC9jb21wb25lbnRzL3RpdGxlL1RpdGxlJztcbmltcG9ydCB7XG4gIHByaWNlLFxuICBwcmljZV9jb250YWluZXIsXG4gIHByaWNlX2hlYWRlcixcbiAgcHJpY2VfdGV4dCxcbiAgcHJpY2VfY2FyZHMsXG59IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5pbXBvcnQgQ2FyZCBmcm9tICdAL2NvbXBvbmVudHMvY2FyZC9DYXJkJztcbmltcG9ydCB7IGNhcmRzIH0gZnJvbSAnLi9jYXJkcyc7XG5cbmNvbnN0IGhlYWRlciA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnaGVhZGVyJyxcbiAgY2xhc3NlczogW3ByaWNlX2hlYWRlcl0sXG4gIGNoaWxkcmVuOiBbXG4gICAgbmV3IFRpdGxlKCdoMicsICdQYWNrYWdlcyAmIFByaWNpbmcnLCAnZGFyaycpLFxuICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ3AnLFxuICAgICAgY2xhc3NlczogW3ByaWNlX3RleHRdLFxuICAgICAgY29udGVudDpcbiAgICAgICAgJ0Nob29zZSB0aGUgcGFja2FnZSB0aGF0IHN1aXRzIHlvdXIgc3RvcnkuIEFsbCBvcHRpb25zIGFyZSBjdXN0b21pemFibGUgdG8geW91ciBuZWVkcy4nLFxuICAgIH0pLFxuICBdLFxufSk7XG5cbmNvbnN0IHByaWNlQ2FyZHMgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2RpdicsXG4gIGNsYXNzZXM6IFtwcmljZV9jYXJkc10sXG4gIGNoaWxkcmVuOiBjYXJkcy5tYXAoKGNhcmQpID0+IHtcbiAgICByZXR1cm4gbmV3IENhcmQoY2FyZCk7XG4gIH0pLFxufSk7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFByaWNlIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBpZDogJ3ByaWNlJyxcbiAgICAgIGVsZW1lbnQ6ICdzZWN0aW9uJyxcbiAgICAgIGNsYXNzZXM6IFtwcmljZV0sXG4gICAgICBjaGlsZHJlbjogW1xuICAgICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgICBjbGFzc2VzOiBbcHJpY2VfY29udGFpbmVyXSxcbiAgICAgICAgICBjaGlsZHJlbjogW2hlYWRlciwgcHJpY2VDYXJkc10sXG4gICAgICAgIH0pLFxuICAgICAgXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiZXhwb3J0IGNvbnN0IGNhcmRzID0gW1xuICB7XG4gICAgdGl0bGU6ICdNaW5pJyxcbiAgICBpdGVtczogW1xuICAgICAgJ1VwIHRvIDEgaG91ciBvZiBzaG9vdGluZycsXG4gICAgICAnMSBvdXRmaXQgLyAxIGxvY2F0aW9uJyxcbiAgICAgICcyMCBlZGl0ZWQgcGhvdG9zJyxcbiAgICAgICdPbmxpbmUgZ2FsbGVyeScsXG4gICAgICAnRGVsaXZlcnkgd2l0aGluIDcgZGF5cycsXG4gICAgXSxcbiAgICBjb3N0OiAn4oKsMTUwJyxcbiAgICB0ZXh0OiAnRm9yIHNob3J0IHNlc3Npb25zIGFuZCBxdWljayByZXN1bHRzJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnQ2xhc3NpYycsXG4gICAgaXRlbXM6IFtcbiAgICAgICdVcCB0byAyIGhvdXJzIG9mIHNob290aW5nJyxcbiAgICAgICcyIG91dGZpdHMgLyAyIGxvY2F0aW9ucycsXG4gICAgICAnNDArIGVkaXRlZCBwaG90b3MnLFxuICAgICAgJ09ubGluZSBnYWxsZXJ5JyxcbiAgICAgICdQcmUtc2hvb3QgY29uc3VsdGF0aW9uJyxcbiAgICAgICdQb3NpbmcgZ3VpZGFuY2UnLFxuICAgICAgJ0RlbGl2ZXJ5IHdpdGhpbiAxMCBkYXlzJyxcbiAgICBdLFxuICAgIGNvc3Q6ICfigqwyODAnLFxuICAgIHRleHQ6ICdQZXJmZWN0IGZvciBjb3VwbGVzLCBwb3J0cmFpdHMsIG9yIGxpZmVzdHlsZScsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1N0b3J5JyxcbiAgICBpdGVtczogW1xuICAgICAgJ1VwIHRvIDQgaG91cnMgb2Ygc2hvb3RpbmcnLFxuICAgICAgJzPigJM0IG91dGZpdHMgYW5kIGxvY2F0aW9ucycsXG4gICAgICAnODArIGVkaXRlZCBwaG90b3MnLFxuICAgICAgJ09ubGluZSBnYWxsZXJ5ICsgYmFja3VwIGxpbmsnLFxuICAgICAgJ0N1c3RvbSByb3V0ZSBwbGFubmluZycsXG4gICAgICAnTW9vZGJvYXJkIGFuZCBzdHlsaW5nIGhlbHAnLFxuICAgICAgJ0luY2x1ZGVzIGJyZWFrcyBhbmQgdHJhdmVsIHRpbWUnLFxuICAgICAgJ0RlbGl2ZXJ5IHdpdGhpbiAxNCBkYXlzJyxcbiAgICBdLFxuICAgIGNvc3Q6ICfigqw0NTAnLFxuICAgIHRleHQ6ICdGb3Igd2hlbiB5b3Ugd2FudCB0byBjYXB0dXJlIGV2ZXJ5dGhpbmcnLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdXZWRkaW5nJyxcbiAgICBpdGVtczogW1xuICAgICAgJ1VwIHRvIDggaG91cnMgb2Ygc2hvb3RpbmcnLFxuICAgICAgJ0FsbCBrZXkgbW9tZW50cyBjb3ZlcmVkJyxcbiAgICAgICcyNTArIGFydGlzdGljYWxseSBlZGl0ZWQgcGhvdG9zJyxcbiAgICAgICdDdXN0b20gdGltZWxpbmUgcGxhbm5pbmcnLFxuICAgICAgJ09ubGluZSBnYWxsZXJ5ICsgVVNCIGRyaXZlJyxcbiAgICAgICdEZWxpdmVyeSB3aXRoaW4gMjEgZGF5cycsXG4gICAgICAnRXh0cmFzOiBwaG90byBhbGJ1bSwgcHJpbnRzJyxcbiAgICAgICdPcHRpb25hbCBzZWNvbmQtZGF5IHNob290JyxcbiAgICBdLFxuICAgIGNvc3Q6ICfigqw5MDAnLFxuICAgIHRleHQ6ICdGdWxsLWRheSBvciBwYXJ0aWFsIHdlZGRpbmcgY292ZXJhZ2UnLFxuICB9LFxuXTtcbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxudmFyIF8xID0gXCJzcmMtYXBwLWFib3V0XCI7XG52YXIgXzIgPSBcInNyYy1hcHAtYWJvdXRfY2FyZFwiO1xudmFyIF8zID0gXCJzcmMtYXBwLWFib3V0X2NvbnRhaW5lclwiO1xudmFyIF80ID0gXCJzcmMtYXBwLWFib3V0X3Bob3RvXCI7XG52YXIgXzUgPSBcInNyYy1hcHAtYWJvdXRfdGV4dFwiO1xudmFyIF82ID0gXCJzcmMtYXBwLWFuY2hvclwiO1xudmFyIF83ID0gXCJzcmMtYXBwLWFwcFwiO1xudmFyIF84ID0gXCJzcmMtYXBwLWJ1cmdlclwiO1xudmFyIF85ID0gXCJzcmMtYXBwLWJ1cmdlcl9hY3RpdmVcIjtcbnZhciBfYSA9IFwic3JjLWFwcC1idXJnZXJfYnRtX2xpbmVcIjtcbnZhciBfYiA9IFwic3JjLWFwcC1idXJnZXJfdG9wX2xpbmVcIjtcbnZhciBfYyA9IFwic3JjLWFwcC1idXR0b25cIjtcbnZhciBfZCA9IFwic3JjLWFwcC1jb3VudGVyXCI7XG52YXIgX2UgPSBcInNyYy1hcHAtY291bnRlcl9jaGFyXCI7XG52YXIgX2YgPSBcInNyYy1hcHAtY291bnRlcl9pbm5lclwiO1xudmFyIF8xMCA9IFwic3JjLWFwcC1jb3VudGVyX2lubmVyX251bWJlclwiO1xudmFyIF8xMSA9IFwic3JjLWFwcC1jb3VudGVyX2lubmVyX3RleHRcIjtcbnZhciBfMTIgPSBcInNyYy1hcHAtZmFxXCI7XG52YXIgXzEzID0gXCJzcmMtYXBwLWZhcV9jb250YWluZXJcIjtcbnZhciBfMTQgPSBcInNyYy1hcHAtZmFxX2hlYWRlclwiO1xudmFyIF8xNSA9IFwic3JjLWFwcC1mYXFfaGVhZGVyX3RleHRcIjtcbnZhciBfMTYgPSBcInNyYy1hcHAtZmFxX2l0ZW1cIjtcbnZhciBfMTcgPSBcInNyYy1hcHAtZmFxX2l0ZW1fdGV4dFwiO1xudmFyIF8xOCA9IFwic3JjLWFwcC1mYXFfaXRlbV90aXRsZVwiO1xudmFyIF8xOSA9IFwic3JjLWFwcC1mYXFfbGlzdFwiO1xudmFyIF8xYSA9IFwic3JjLWFwcC1mb290ZXJcIjtcbnZhciBfMWIgPSBcInNyYy1hcHAtZm9ybVwiO1xudmFyIF8xYyA9IFwic3JjLWFwcC1mb3JtX2NvbnRhaW5lclwiO1xudmFyIF8xZCA9IFwic3JjLWFwcC1oZWFkZXJcIjtcbnZhciBfMWUgPSBcInNyYy1hcHAtaGVhZGVyX2NvbnRhaW5lclwiO1xudmFyIF8xZiA9IFwic3JjLWFwcC1oZXJvXCI7XG52YXIgXzIwID0gXCJzcmMtYXBwLWhlcm9fYmFyXCI7XG52YXIgXzIxID0gXCJzcmMtYXBwLWhlcm9fYmFyX2xpbmVcIjtcbnZhciBfMjIgPSBcInNyYy1hcHAtaGVyb19iYXJfcHJvbW9cIjtcbnZhciBfMjMgPSBcInNyYy1hcHAtaGVyb19iYXJfeWVhclwiO1xudmFyIF8yNCA9IFwic3JjLWFwcC1oZXJvX2NvbnRhaW5lclwiO1xudmFyIF8yNSA9IFwic3JjLWFwcC1oZXJvX2NvbnRlbnRcIjtcbnZhciBfMjYgPSBcInNyYy1hcHAtaGVyb19tYWluXCI7XG52YXIgXzI3ID0gXCJzcmMtYXBwLWhlcm9fbWFpbl9jb250ZW50XCI7XG52YXIgXzI4ID0gXCJzcmMtYXBwLWhlcm9fbWFpbl9jb3VudGVyc1wiO1xudmFyIF8yOSA9IFwic3JjLWFwcC1oZXJvX3Bob3RvXCI7XG52YXIgXzJhID0gXCJzcmMtYXBwLWhlcm9fcGhvdG9faW1nXCI7XG52YXIgXzJiID0gXCJzcmMtYXBwLWhlcm9fdmVyYVwiO1xudmFyIF8yYyA9IFwic3JjLWFwcC1oZXJvX3ZlcmFfaW1nXCI7XG52YXIgXzJkID0gXCJzcmMtYXBwLWhlcm9fdmVyYV90ZXh0XCI7XG52YXIgXzJlID0gXCJzcmMtYXBwLWlucHV0XCI7XG52YXIgXzJmID0gXCJzcmMtYXBwLWxheWVyXCI7XG52YXIgXzMwID0gXCJzcmMtYXBwLWxpbmtzX2NvbnRhaW5lclwiO1xudmFyIF8zMSA9IFwic3JjLWFwcC1sb2dvXCI7XG52YXIgXzMyID0gXCJzcmMtYXBwLWxvZ29fcGF0aFwiO1xudmFyIF8zMyA9IFwic3JjLWFwcC1sb2dvX3N2Z1wiO1xudmFyIF8zNCA9IFwic3JjLWFwcC1tYWluXCI7XG52YXIgXzM1ID0gXCJzcmMtYXBwLW1haW5fcGFnZVwiO1xudmFyIF8zNiA9IFwic3JjLWFwcC1tb2RhbF9jcm9zc1wiO1xudmFyIF8zNyA9IFwic3JjLWFwcC1tb2RhbF9jcm9zc19saW5lXzFcIjtcbnZhciBfMzggPSBcInNyYy1hcHAtbW9kYWxfY3Jvc3NfbGluZV8yXCI7XG52YXIgXzM5ID0gXCJzcmMtYXBwLW1vZGFsX3dpbmRvd1wiO1xudmFyIF8zYSA9IFwic3JjLWFwcC1tb3ZlX2xlZnRcIjtcbnZhciBfM2IgPSBcInNyYy1hcHAtbW92ZV9yaWdodFwiO1xudmFyIF8zYyA9IFwic3JjLWFwcC1tb3ZlX3N0b3BcIjtcbnZhciBfM2QgPSBcInNyYy1hcHAtbmF2XCI7XG52YXIgXzNlID0gXCJzcmMtYXBwLW5hdl9pdGVtXCI7XG52YXIgXzNmID0gXCJzcmMtYXBwLW5hdl9tZW51XCI7XG52YXIgXzQwID0gXCJzcmMtYXBwLW5hdl9vcGVuXCI7XG52YXIgXzQxID0gXCJzcmMtYXBwLW9wYWNpdHlfMVwiO1xudmFyIF80MiA9IFwic3JjLWFwcC1wb3J0Zm9saW9cIjtcbnZhciBfNDMgPSBcInNyYy1hcHAtcG9ydGZvbGlvX2NsaXBcIjtcbnZhciBfNDQgPSBcInNyYy1hcHAtcG9ydGZvbGlvX2NvbnRhaW5lclwiO1xudmFyIF80NSA9IFwic3JjLWFwcC1wb3J0Zm9saW9faGVhZGVyXCI7XG52YXIgXzQ2ID0gXCJzcmMtYXBwLXBvcnRmb2xpb19waG90b1wiO1xudmFyIF80NyA9IFwic3JjLWFwcC1wb3J0Zm9saW9fc2xpZGVyXCI7XG52YXIgXzQ4ID0gXCJzcmMtYXBwLXBvcnRmb2xpb19zbGlkZXJfbGVmdFwiO1xudmFyIF80OSA9IFwic3JjLWFwcC1wb3J0Zm9saW9fc2xpZGVyX3JpZ2h0XCI7XG52YXIgXzRhID0gXCJzcmMtYXBwLXBvcnRmb2xpb190ZXh0XCI7XG52YXIgXzRiID0gXCJzcmMtYXBwLXByaWNlXCI7XG52YXIgXzRjID0gXCJzcmMtYXBwLXByaWNlX2NhcmRcIjtcbnZhciBfNGQgPSBcInNyYy1hcHAtcHJpY2VfY2FyZF9ib3R0b21cIjtcbnZhciBfNGUgPSBcInNyYy1hcHAtcHJpY2VfY2FyZF9saXN0XCI7XG52YXIgXzRmID0gXCJzcmMtYXBwLXByaWNlX2NhcmRfbGlzdF9pdGVtXCI7XG52YXIgXzUwID0gXCJzcmMtYXBwLXByaWNlX2NhcmRfdGV4dFwiO1xudmFyIF81MSA9IFwic3JjLWFwcC1wcmljZV9jYXJkX3RvcFwiO1xudmFyIF81MiA9IFwic3JjLWFwcC1wcmljZV9jYXJkc1wiO1xudmFyIF81MyA9IFwic3JjLWFwcC1wcmljZV9jb250YWluZXJcIjtcbnZhciBfNTQgPSBcInNyYy1hcHAtcHJpY2VfaGVhZGVyXCI7XG52YXIgXzU1ID0gXCJzcmMtYXBwLXByaWNlX3RleHRcIjtcbnZhciBfNTYgPSBcInNyYy1hcHAtc2Nyb2xsXCI7XG52YXIgXzU3ID0gXCJzcmMtYXBwLXNjcm9sbF9hcnJvd1wiO1xudmFyIF81OCA9IFwic3JjLWFwcC1zY3JvbGxfdGV4dFwiO1xudmFyIF81OSA9IFwic3JjLWFwcC10aXRsZVwiO1xudmFyIF81YSA9IFwic3JjLWFwcC10aXRsZV9oMVwiO1xudmFyIF81YiA9IFwic3JjLWFwcC10aXRsZV9oMlwiO1xudmFyIF81YyA9IFwic3JjLWFwcC10aXRsZV9oMl9kYXJrXCI7XG52YXIgXzVkID0gXCJzcmMtYXBwLXRpdGxlX2gzXCI7XG52YXIgXzVlID0gXCJzcmMtYXBwLXRpdGxlX2gzX2RhcmtcIjtcbnZhciBfNWYgPSBcInNyYy1hcHAtdGl0bGVfaDRcIjtcbnZhciBfNjAgPSBcInNyYy1hcHAtdGl0bGVfaDRfZGFya1wiO1xuZXhwb3J0IHsgXzEgYXMgXCJhYm91dFwiLCBfMiBhcyBcImFib3V0X2NhcmRcIiwgXzMgYXMgXCJhYm91dF9jb250YWluZXJcIiwgXzQgYXMgXCJhYm91dF9waG90b1wiLCBfNSBhcyBcImFib3V0X3RleHRcIiwgXzYgYXMgXCJhbmNob3JcIiwgXzcgYXMgXCJhcHBcIiwgXzggYXMgXCJidXJnZXJcIiwgXzkgYXMgXCJidXJnZXJfYWN0aXZlXCIsIF9hIGFzIFwiYnVyZ2VyX2J0bV9saW5lXCIsIF9iIGFzIFwiYnVyZ2VyX3RvcF9saW5lXCIsIF9jIGFzIFwiYnV0dG9uXCIsIF9kIGFzIFwiY291bnRlclwiLCBfZSBhcyBcImNvdW50ZXJfY2hhclwiLCBfZiBhcyBcImNvdW50ZXJfaW5uZXJcIiwgXzEwIGFzIFwiY291bnRlcl9pbm5lcl9udW1iZXJcIiwgXzExIGFzIFwiY291bnRlcl9pbm5lcl90ZXh0XCIsIF8xMiBhcyBcImZhcVwiLCBfMTMgYXMgXCJmYXFfY29udGFpbmVyXCIsIF8xNCBhcyBcImZhcV9oZWFkZXJcIiwgXzE1IGFzIFwiZmFxX2hlYWRlcl90ZXh0XCIsIF8xNiBhcyBcImZhcV9pdGVtXCIsIF8xNyBhcyBcImZhcV9pdGVtX3RleHRcIiwgXzE4IGFzIFwiZmFxX2l0ZW1fdGl0bGVcIiwgXzE5IGFzIFwiZmFxX2xpc3RcIiwgXzFhIGFzIFwiZm9vdGVyXCIsIF8xYiBhcyBcImZvcm1cIiwgXzFjIGFzIFwiZm9ybV9jb250YWluZXJcIiwgXzFkIGFzIFwiaGVhZGVyXCIsIF8xZSBhcyBcImhlYWRlcl9jb250YWluZXJcIiwgXzFmIGFzIFwiaGVyb1wiLCBfMjAgYXMgXCJoZXJvX2JhclwiLCBfMjEgYXMgXCJoZXJvX2Jhcl9saW5lXCIsIF8yMiBhcyBcImhlcm9fYmFyX3Byb21vXCIsIF8yMyBhcyBcImhlcm9fYmFyX3llYXJcIiwgXzI0IGFzIFwiaGVyb19jb250YWluZXJcIiwgXzI1IGFzIFwiaGVyb19jb250ZW50XCIsIF8yNiBhcyBcImhlcm9fbWFpblwiLCBfMjcgYXMgXCJoZXJvX21haW5fY29udGVudFwiLCBfMjggYXMgXCJoZXJvX21haW5fY291bnRlcnNcIiwgXzI5IGFzIFwiaGVyb19waG90b1wiLCBfMmEgYXMgXCJoZXJvX3Bob3RvX2ltZ1wiLCBfMmIgYXMgXCJoZXJvX3ZlcmFcIiwgXzJjIGFzIFwiaGVyb192ZXJhX2ltZ1wiLCBfMmQgYXMgXCJoZXJvX3ZlcmFfdGV4dFwiLCBfMmUgYXMgXCJpbnB1dFwiLCBfMmYgYXMgXCJsYXllclwiLCBfMzAgYXMgXCJsaW5rc19jb250YWluZXJcIiwgXzMxIGFzIFwibG9nb1wiLCBfMzIgYXMgXCJsb2dvX3BhdGhcIiwgXzMzIGFzIFwibG9nb19zdmdcIiwgXzM0IGFzIFwibWFpblwiLCBfMzUgYXMgXCJtYWluX3BhZ2VcIiwgXzM2IGFzIFwibW9kYWxfY3Jvc3NcIiwgXzM3IGFzIFwibW9kYWxfY3Jvc3NfbGluZV8xXCIsIF8zOCBhcyBcIm1vZGFsX2Nyb3NzX2xpbmVfMlwiLCBfMzkgYXMgXCJtb2RhbF93aW5kb3dcIiwgXzNhIGFzIFwibW92ZV9sZWZ0XCIsIF8zYiBhcyBcIm1vdmVfcmlnaHRcIiwgXzNjIGFzIFwibW92ZV9zdG9wXCIsIF8zZCBhcyBcIm5hdlwiLCBfM2UgYXMgXCJuYXZfaXRlbVwiLCBfM2YgYXMgXCJuYXZfbWVudVwiLCBfNDAgYXMgXCJuYXZfb3BlblwiLCBfNDEgYXMgXCJvcGFjaXR5XzFcIiwgXzQyIGFzIFwicG9ydGZvbGlvXCIsIF80MyBhcyBcInBvcnRmb2xpb19jbGlwXCIsIF80NCBhcyBcInBvcnRmb2xpb19jb250YWluZXJcIiwgXzQ1IGFzIFwicG9ydGZvbGlvX2hlYWRlclwiLCBfNDYgYXMgXCJwb3J0Zm9saW9fcGhvdG9cIiwgXzQ3IGFzIFwicG9ydGZvbGlvX3NsaWRlclwiLCBfNDggYXMgXCJwb3J0Zm9saW9fc2xpZGVyX2xlZnRcIiwgXzQ5IGFzIFwicG9ydGZvbGlvX3NsaWRlcl9yaWdodFwiLCBfNGEgYXMgXCJwb3J0Zm9saW9fdGV4dFwiLCBfNGIgYXMgXCJwcmljZVwiLCBfNGMgYXMgXCJwcmljZV9jYXJkXCIsIF80ZCBhcyBcInByaWNlX2NhcmRfYm90dG9tXCIsIF80ZSBhcyBcInByaWNlX2NhcmRfbGlzdFwiLCBfNGYgYXMgXCJwcmljZV9jYXJkX2xpc3RfaXRlbVwiLCBfNTAgYXMgXCJwcmljZV9jYXJkX3RleHRcIiwgXzUxIGFzIFwicHJpY2VfY2FyZF90b3BcIiwgXzUyIGFzIFwicHJpY2VfY2FyZHNcIiwgXzUzIGFzIFwicHJpY2VfY29udGFpbmVyXCIsIF81NCBhcyBcInByaWNlX2hlYWRlclwiLCBfNTUgYXMgXCJwcmljZV90ZXh0XCIsIF81NiBhcyBcInNjcm9sbFwiLCBfNTcgYXMgXCJzY3JvbGxfYXJyb3dcIiwgXzU4IGFzIFwic2Nyb2xsX3RleHRcIiwgXzU5IGFzIFwidGl0bGVcIiwgXzVhIGFzIFwidGl0bGVfaDFcIiwgXzViIGFzIFwidGl0bGVfaDJcIiwgXzVjIGFzIFwidGl0bGVfaDJfZGFya1wiLCBfNWQgYXMgXCJ0aXRsZV9oM1wiLCBfNWUgYXMgXCJ0aXRsZV9oM19kYXJrXCIsIF81ZiBhcyBcInRpdGxlX2g0XCIsIF82MCBhcyBcInRpdGxlX2g0X2RhcmtcIiB9XG4iLCJleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiAoKSB7XG4gIGxldCBkaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgZGl2LnN0eWxlLm92ZXJmbG93WSA9ICdzY3JvbGwnO1xuICBkaXYuc3R5bGUud2lkdGggPSAnNTBweCc7XG4gIGRpdi5zdHlsZS5oZWlnaHQgPSAnNTBweCc7XG4gIGRvY3VtZW50LmJvZHkuYXBwZW5kKGRpdik7XG4gIGxldCBzY3JvbGxXaWR0aCA9IGRpdi5vZmZzZXRXaWR0aCAtIGRpdi5jbGllbnRXaWR0aDtcbiAgZGl2LnJlbW92ZSgpO1xuICByZXR1cm4gc2Nyb2xsV2lkdGg7XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHRvZ2dsZUJvZHlTY3JvbGwgZnJvbSAnLi90b2dnbGVCb2R5U2Nyb2xsJztcbmltcG9ydCBGb3JtIGZyb20gJy4uL3BhZ2VzL21haW4tcGFnZS9mb290ZXIvZm9ybS9Gb3JtJztcbmltcG9ydCB7XG4gIGxheWVyLFxuICBtb2RhbF93aW5kb3csXG4gIG1vZGFsX2Nyb3NzLFxuICBtb2RhbF9jcm9zc19saW5lXzEsXG4gIG1vZGFsX2Nyb3NzX2xpbmVfMixcbn0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIG9wZW5Nb2RhbFdpbmRvdygpIHtcbiAgaWYgKGRvY3VtZW50LmJvZHkuZmlyc3RDaGlsZC5jbGFzc05hbWUgPT09IGxheWVyKSByZXR1cm47XG5cbiAgdG9nZ2xlQm9keVNjcm9sbCgpO1xuICBjb25zdCBmb3JtID0gbmV3IEZvcm0oKTtcbiAgZm9ybS5zZXRDbGFzc2VzKFttb2RhbF93aW5kb3ddKTtcbiAgZm9ybS5hcHBlbmRDaGlsZChcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW21vZGFsX2Nyb3NzXSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICAgIGNsYXNzZXM6IFttb2RhbF9jcm9zc19saW5lXzFdLFxuICAgICAgICB9KSxcbiAgICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgICAgY2xhc3NlczogW21vZGFsX2Nyb3NzX2xpbmVfMl0sXG4gICAgICAgIH0pLFxuICAgICAgXSxcbiAgICB9KVxuICApO1xuXG4gIGNvbnN0IG92ZXJsYXkgPSBuZXcgQ29tcG9uZW50KHtcbiAgICBlbGVtZW50OiAnZGl2JyxcbiAgICBjbGFzc2VzOiBbbGF5ZXJdLFxuICAgIGNoaWxkcmVuOiBbZm9ybV0sXG4gICAgZXZlbnQ6IHtcbiAgICAgIGNsaWNrOiAoZXZlbnQpID0+IHtcbiAgICAgICAgY29uc3QgbmFtZSA9IGV2ZW50LnRhcmdldC5jbGFzc05hbWU7XG4gICAgICAgIGlmIChcbiAgICAgICAgICBuYW1lID09PSBsYXllciB8fFxuICAgICAgICAgIG5hbWUgPT09IG1vZGFsX2Nyb3NzIHx8XG4gICAgICAgICAgbmFtZSA9PT0gbW9kYWxfY3Jvc3NfbGluZV8xIHx8XG4gICAgICAgICAgbmFtZSA9PT0gbW9kYWxfY3Jvc3NfbGluZV8yXG4gICAgICAgICkge1xuICAgICAgICAgIChvdmVybGF5LmVsZW1lbnQucmVtb3ZlKCksIHRvZ2dsZUJvZHlTY3JvbGwoKSk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgfSxcbiAgfSk7XG5cbiAgZG9jdW1lbnQuYm9keS5wcmVwZW5kKG92ZXJsYXkuZWxlbWVudCk7XG59XG4iLCJpbXBvcnQgZ2V0U2Nyb2xsV2lkdGggZnJvbSAnQC91dGlscy9nZXRTY3JvbGxXaWR0aCc7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uICgpIHtcbiAgaWYgKGRvY3VtZW50LmJvZHkuc3R5bGUub3ZlcmZsb3cgPT09ICdoaWRkZW4nKSB7XG4gICAgZG9jdW1lbnQuYm9keS5zdHlsZS5vdmVyZmxvdyA9ICcnO1xuICAgIGRvY3VtZW50LmJvZHkuc3R5bGUubWFyZ2luUmlnaHQgPSBgMHB4YDtcbiAgfSBlbHNlIHtcbiAgICBkb2N1bWVudC5ib2R5LnN0eWxlLm92ZXJmbG93ID0gJ2hpZGRlbic7XG4gICAgZG9jdW1lbnQuYm9keS5zdHlsZS5tYXJnaW5SaWdodCA9IGAke2dldFNjcm9sbFdpZHRoKCl9cHhgO1xuICB9XG4gIHJldHVybiBkb2N1bWVudC5ib2R5O1xufVxuIiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18uZyA9IChmdW5jdGlvbigpIHtcblx0aWYgKHR5cGVvZiBnbG9iYWxUaGlzID09PSAnb2JqZWN0JykgcmV0dXJuIGdsb2JhbFRoaXM7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIHRoaXMgfHwgbmV3IEZ1bmN0aW9uKCdyZXR1cm4gdGhpcycpKCk7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHRpZiAodHlwZW9mIHdpbmRvdyA9PT0gJ29iamVjdCcpIHJldHVybiB3aW5kb3c7XG5cdH1cbn0pKCk7IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsInZhciBzY3JpcHRVcmw7XG5pZiAoX193ZWJwYWNrX3JlcXVpcmVfXy5nLmltcG9ydFNjcmlwdHMpIHNjcmlwdFVybCA9IF9fd2VicGFja19yZXF1aXJlX18uZy5sb2NhdGlvbiArIFwiXCI7XG52YXIgZG9jdW1lbnQgPSBfX3dlYnBhY2tfcmVxdWlyZV9fLmcuZG9jdW1lbnQ7XG5pZiAoIXNjcmlwdFVybCAmJiBkb2N1bWVudCkge1xuXHRpZiAoZG9jdW1lbnQuY3VycmVudFNjcmlwdCAmJiBkb2N1bWVudC5jdXJyZW50U2NyaXB0LnRhZ05hbWUudG9VcHBlckNhc2UoKSA9PT0gJ1NDUklQVCcpXG5cdFx0c2NyaXB0VXJsID0gZG9jdW1lbnQuY3VycmVudFNjcmlwdC5zcmM7XG5cdGlmICghc2NyaXB0VXJsKSB7XG5cdFx0dmFyIHNjcmlwdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZShcInNjcmlwdFwiKTtcblx0XHRpZihzY3JpcHRzLmxlbmd0aCkge1xuXHRcdFx0dmFyIGkgPSBzY3JpcHRzLmxlbmd0aCAtIDE7XG5cdFx0XHR3aGlsZSAoaSA+IC0xICYmICghc2NyaXB0VXJsIHx8ICEvXmh0dHAocz8pOi8udGVzdChzY3JpcHRVcmwpKSkgc2NyaXB0VXJsID0gc2NyaXB0c1tpLS1dLnNyYztcblx0XHR9XG5cdH1cbn1cbi8vIFdoZW4gc3VwcG9ydGluZyBicm93c2VycyB3aGVyZSBhbiBhdXRvbWF0aWMgcHVibGljUGF0aCBpcyBub3Qgc3VwcG9ydGVkIHlvdSBtdXN0IHNwZWNpZnkgYW4gb3V0cHV0LnB1YmxpY1BhdGggbWFudWFsbHkgdmlhIGNvbmZpZ3VyYXRpb25cbi8vIG9yIHBhc3MgYW4gZW1wdHkgc3RyaW5nIChcIlwiKSBhbmQgc2V0IHRoZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB2YXJpYWJsZSBmcm9tIHlvdXIgY29kZSB0byB1c2UgeW91ciBvd24gbG9naWMuXG5pZiAoIXNjcmlwdFVybCkgdGhyb3cgbmV3IEVycm9yKFwiQXV0b21hdGljIHB1YmxpY1BhdGggaXMgbm90IHN1cHBvcnRlZCBpbiB0aGlzIGJyb3dzZXJcIik7XG5zY3JpcHRVcmwgPSBzY3JpcHRVcmwucmVwbGFjZSgvXmJsb2I6LywgXCJcIikucmVwbGFjZSgvIy4qJC8sIFwiXCIpLnJlcGxhY2UoL1xcPy4qJC8sIFwiXCIpLnJlcGxhY2UoL1xcL1teXFwvXSskLywgXCIvXCIpO1xuX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gc2NyaXB0VXJsOyIsImltcG9ydCBBcHAgZnJvbSAnLi9hcHAvQXBwJztcbmltcG9ydCB7IG9wYWNpdHlfMSB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5jb25zdCBhcHAgPSBuZXcgQXBwKCk7XG5kb2N1bWVudC5ib2R5LmFwcGVuZChhcHAuZWxlbWVudCk7XG5zZXRUaW1lb3V0KCgpID0+IHtcbiAgYXBwLmVsZW1lbnQuY2xhc3NMaXN0LmFkZChvcGFjaXR5XzEpO1xufSwgNjAwKTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==