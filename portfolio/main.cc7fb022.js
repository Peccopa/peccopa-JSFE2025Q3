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
  const opened = +localStorage.getItem('openAccordionElement') || 0;

  return faqList.map(({ question, answer }, index) => {
    return new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'details',
      name: 'faq',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.faq_item],
      attributes: index === opened ? { open: '' } : null,
      event: {
        click: () => localStorage.setItem('openAccordionElement', index),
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUFDQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7O0FDcERPO0FBQ1A7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDekRBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQzRrRTs7Ozs7Ozs7Ozs7Ozs7O0FDakc1a0UsNkJBQWUsc0NBQVk7QUFDM0I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDVCtDO0FBQ0c7QUFDSztBQU83Qjs7QUFFWDtBQUNmLDZDQUE2QyxrREFBSzs7QUFFbEQsRUFBRSw2REFBZ0I7QUFDbEIsbUJBQW1CLHlFQUFJO0FBQ3ZCLG1CQUFtQix5REFBWTtBQUMvQjtBQUNBLFFBQVEsNkRBQVM7QUFDakI7QUFDQSxnQkFBZ0Isd0RBQVc7QUFDM0I7QUFDQSxZQUFZLDZEQUFTO0FBQ3JCO0FBQ0Esb0JBQW9CLCtEQUFrQjtBQUN0QyxTQUFTO0FBQ1QsWUFBWSw2REFBUztBQUNyQjtBQUNBLG9CQUFvQiwrREFBa0I7QUFDdEMsU0FBUztBQUNUO0FBQ0EsS0FBSztBQUNMOztBQUVBLHNCQUFzQiw2REFBUztBQUMvQjtBQUNBLGNBQWMsa0RBQUs7QUFDbkI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG1CQUFtQixrREFBSztBQUN4QixtQkFBbUIsd0RBQVc7QUFDOUIsbUJBQW1CLCtEQUFrQjtBQUNyQyxtQkFBbUIsK0RBQWtCO0FBQ3JDO0FBQ0EscUNBQXFDLDZEQUFnQjtBQUNyRDtBQUNBLE9BQU87QUFDUCxLQUFLO0FBQ0wsR0FBRzs7QUFFSDtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7O0FDdERvRDs7QUFFcEQsNkJBQWUsc0NBQVk7QUFDM0I7QUFDQTtBQUNBO0FBQ0EsSUFBSTtBQUNKO0FBQ0EseUNBQXlDLGlFQUFjLEdBQUc7QUFDMUQ7QUFDQTtBQUNBOzs7Ozs7O1VDWEE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7Ozs7V0N0QkE7V0FDQTtXQUNBO1dBQ0E7V0FDQSx5Q0FBeUMsd0NBQXdDO1dBQ2pGO1dBQ0E7V0FDQSxFOzs7OztXQ1BBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EsR0FBRztXQUNIO1dBQ0E7V0FDQSxDQUFDLEk7Ozs7O1dDUEQsd0Y7Ozs7O1dDQUE7V0FDQTtXQUNBO1dBQ0EsdURBQXVELGlCQUFpQjtXQUN4RTtXQUNBLGdEQUFnRCxhQUFhO1dBQzdELEU7Ozs7O1dDTkE7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0Esa0M7Ozs7Ozs7Ozs7Ozs7QUNsQjRCO0FBQ2lCOztBQUU3QyxnQkFBZ0IsZ0RBQUc7QUFDbkI7QUFDQTtBQUNBLDRCQUE0QixzREFBUztBQUNyQyxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9BcHAuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9jb21wb25lbnRzL0NvbXBvbmVudC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL2NvbXBvbmVudHMvYW5jaG9yL0FuY2hvci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL2NvbXBvbmVudHMvYnVyZ2VyL0J1cmdlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL2NvbXBvbmVudHMvYnV0dG9uL0J1dHRvbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL2NvbXBvbmVudHMvY2FyZC9DYXJkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvY29tcG9uZW50cy9jb3VudGVyL0NvdW50ZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9jb21wb25lbnRzL2lucHV0L0lucHV0LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvY29tcG9uZW50cy9zY3JvbGwvU2Nyb2xsLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvY29tcG9uZW50cy90aXRsZS9UaXRsZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL01haW5QYWdlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL2Zvb3Rlci9Gb290ZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvZm9vdGVyL2Zvcm0vRm9ybS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9mb290ZXIvbGlua3MvTGlua3MuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvaGVhZGVyL0hlYWRlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9oZWFkZXIvbG9nby9Mb2dvLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL2hlYWRlci9sb2dvL3N2Zy1wYXRoLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL2hlYWRlci9uYXYvTmF2LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vTWFpbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9tYWluL3NlY3Rpb25zL2Fib3V0L0Fib3V0LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vc2VjdGlvbnMvYWJvdXQvY2FyZHMvY2FyZHMuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9mYXEvRmFxLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vc2VjdGlvbnMvZmFxL2xpc3QuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9oZXJvL0hlcm8uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9oZXJvL2Jsb2Nrcy9oZXJvLWJhci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9tYWluL3NlY3Rpb25zL2hlcm8vYmxvY2tzL2hlcm8tbWFpbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9tYWluL3NlY3Rpb25zL2hlcm8vYmxvY2tzL2hlcm8tcGhvdG8uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9oZXJvL2Jsb2Nrcy9oZXJvLXZlcmEuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9wb3J0Zm9saW8vUG9ydGZvbGlvLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vc2VjdGlvbnMvcHJpY2UvUHJpY2UuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9tYWluLXBhZ2UvbWFpbi9zZWN0aW9ucy9wcmljZS9jYXJkcy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3N0eWxlcy5tb2R1bGVzLnNjc3M/NzEzMiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3V0aWxzL2dldFNjcm9sbFdpZHRoLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvdXRpbHMvb3Blbk1vZGFsV2luZG93LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvdXRpbHMvdG9nZ2xlQm9keVNjcm9sbC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2dsb2JhbCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL3B1YmxpY1BhdGgiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgTWFpblBhZ2UgZnJvbSAnQC9wYWdlcy9NYWluUGFnZSc7XG5pbXBvcnQgeyBhcHAgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXBwIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFthcHBdLFxuICAgICAgY2hpbGRyZW46IFtuZXcgTWFpblBhZ2UoKV0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbXBvbmVudCB7XG4gICNlbGVtZW50ID0gbnVsbDtcbiAgI2NoaWxkcmVuID0gW107XG5cbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBjb25zdCB7XG4gICAgICBlbGVtZW50LFxuICAgICAgY2xhc3NlcyxcbiAgICAgIGNvbnRlbnQsXG4gICAgICBjaGlsZHJlbixcbiAgICAgIGF0dHJpYnV0ZXMsXG4gICAgICBzcmMsXG4gICAgICBhbHQsXG4gICAgICBuYW1lc3BhY2UsXG4gICAgICBocmVmLFxuICAgICAgdHlwZSxcbiAgICAgIHBsYWNlaG9sZGVyLFxuICAgICAgbmFtZSxcbiAgICAgIGV2ZW50LFxuICAgICAgdGl0bGUsXG4gICAgICBpZCxcbiAgICB9ID0gcHJvcHM7XG4gICAgaWYgKGVsZW1lbnQpIHRoaXMuY3JlYXRlRWxlbWVudChlbGVtZW50KTtcbiAgICBpZiAobmFtZXNwYWNlICYmIGVsZW1lbnQpIHRoaXMuY3JlYXRlRWxlbWVudE5TKG5hbWVzcGFjZSwgZWxlbWVudCk7XG4gICAgaWYgKGV2ZW50KSB0aGlzLmFkZExpc3RlbmVyKGV2ZW50KTtcbiAgICBpZiAoY2xhc3NlcykgdGhpcy5zZXRDbGFzc2VzKGNsYXNzZXMpO1xuICAgIGlmIChjaGlsZHJlbikgdGhpcy5hcHBlbmRDaGlsZHJlbihjaGlsZHJlbik7XG4gICAgaWYgKGF0dHJpYnV0ZXMpIHRoaXMuc2V0QXR0cmlidXRlcyhhdHRyaWJ1dGVzKTtcbiAgICBpZiAoY29udGVudCkgdGhpcy5zZXRUZXh0Q29udGVudChjb250ZW50KTtcbiAgICBpZiAocGxhY2Vob2xkZXIpIHRoaXMuc2V0UGxhY2Vob2xkZXIocGxhY2Vob2xkZXIpO1xuICAgIGlmICh0eXBlKSB0aGlzLnNldFR5cGUodHlwZSk7XG4gICAgaWYgKG5hbWUpIHRoaXMuc2V0TmFtZShuYW1lKTtcbiAgICBpZiAoaHJlZikgdGhpcy5zZXRIcmVmKGhyZWYpO1xuICAgIGlmIChzcmMpIHRoaXMuc2V0U3JjKHNyYyk7XG4gICAgaWYgKGFsdCkgdGhpcy5zZXRBbHQoYWx0KTtcbiAgICBpZiAodGl0bGUpIHRoaXMuc2V0VGl0bGUodGl0bGUpO1xuICAgIGlmIChpZCkgdGhpcy5zZXRJZChpZCk7XG4gIH1cblxuICBnZXQgZWxlbWVudCgpIHtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIGdldCBjaGlsZHJlbigpIHtcbiAgICByZXR1cm4gdGhpcy4jY2hpbGRyZW47XG4gIH1cblxuICBjcmVhdGVFbGVtZW50KGVsZW1lbnQpIHtcbiAgICB0aGlzLiNlbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChlbGVtZW50KTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIGNyZWF0ZUVsZW1lbnROUyhuYW1lc3BhY2UsIGVsZW1lbnQpIHtcbiAgICB0aGlzLiNlbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudE5TKG5hbWVzcGFjZSwgZWxlbWVudCk7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBzZXRDbGFzc2VzKGNsYXNzZXMpIHtcbiAgICBpZiAodHlwZW9mIGNsYXNzZXMgPT09ICdzdHJpbmcnKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LmNsYXNzTGlzdC5hZGQoY2xhc3Nlcyk7XG4gICAgfSBlbHNlIGlmIChBcnJheS5pc0FycmF5KGNsYXNzZXMpKSB7XG4gICAgICBjbGFzc2VzLmZvckVhY2goKGMpID0+IHRoaXMuI2VsZW1lbnQuY2xhc3NMaXN0LmFkZChjKSk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgc2V0QXR0cmlidXRlcyhhdHRyaWJ1dGVzKSB7XG4gICAgT2JqZWN0LmVudHJpZXMoYXR0cmlidXRlcykuZm9yRWFjaCgoW2tleSwgdmFsdWVdKSA9PlxuICAgICAgdGhpcy4jZWxlbWVudC5zZXRBdHRyaWJ1dGUoa2V5LCB2YWx1ZSlcbiAgICApO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgYXBwZW5kQ2hpbGRyZW4oY2hpbGRyZW4pIHtcbiAgICBjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4gdGhpcy5hcHBlbmRDaGlsZChjaGlsZCkpO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgYXBwZW5kQ2hpbGQoY2hpbGQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmFwcGVuZChjaGlsZC5lbGVtZW50KTtcbiAgICB0aGlzLiNjaGlsZHJlbi5wdXNoKGNoaWxkKTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldFRleHRDb250ZW50KGNvbnRlbnQpIHtcbiAgICB0aGlzLiNlbGVtZW50LnRleHRDb250ZW50ID0gY29udGVudDtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldEhyZWYoaHJlZikge1xuICAgIHRoaXMuI2VsZW1lbnQuaHJlZiA9IGhyZWY7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBzZXRUeXBlKHR5cGUpIHtcbiAgICB0aGlzLiNlbGVtZW50LnR5cGUgPSB0eXBlO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgc2V0UGxhY2Vob2xkZXIocGxhY2Vob2xkZXIpIHtcbiAgICB0aGlzLiNlbGVtZW50LnBsYWNlaG9sZGVyID0gcGxhY2Vob2xkZXI7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBzZXROYW1lKG5hbWUpIHtcbiAgICB0aGlzLiNlbGVtZW50Lm5hbWUgPSBuYW1lO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgYWRkTGlzdGVuZXIoZXZlbnQpIHtcbiAgICBjb25zdCBldmVudHMgPSBPYmplY3QuZW50cmllcyhldmVudCk7XG4gICAgZXZlbnRzLmZvckVhY2goKGUpID0+IHtcbiAgICAgIHRoaXMuI2VsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihlWzBdLCBlWzFdKTtcbiAgICB9KTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldFNyYyhzcmMpIHtcbiAgICB0aGlzLiNlbGVtZW50LnNyYyA9IHNyYztcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldEFsdChhbHQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmFsdCA9IGFsdDtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldFRpdGxlKHRpdGxlKSB7XG4gICAgdGhpcy4jZWxlbWVudC50aXRsZSA9IHRpdGxlO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgc2V0SWQoaWQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmlkID0gaWQ7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgeyBhbmNob3IgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQW5jaG9yIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgY29udGVudCA9ICdsaW5rJyxcbiAgICBocmVmID0gJyMnLFxuICAgIG1vZGlmaWVyID0gJycsXG4gICAgY2xhc3NlcyA9IGAke2FuY2hvcn0ke21vZGlmaWVyICYmICdfJyArIG1vZGlmaWVyfWBcbiAgKSB7XG4gICAgc3VwZXIoeyBlbGVtZW50OiAnYScsIGNvbnRlbnQsIGNsYXNzZXMsIGhyZWYgfSk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgeyBidXJnZXIsIGJ1cmdlcl90b3BfbGluZSwgYnVyZ2VyX2J0bV9saW5lIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmNvbnN0IHRvcExpbmUgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2RpdicsXG4gIGNsYXNzZXM6IFtidXJnZXJfdG9wX2xpbmVdLFxufSk7XG5cbmNvbnN0IGJ0bUxpbmUgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2RpdicsXG4gIGNsYXNzZXM6IFtidXJnZXJfYnRtX2xpbmVdLFxufSk7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEJ1cmdlciBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIGV2ZW50LFxuICAgIHByb3BzID0ge1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbYnVyZ2VyXSxcbiAgICAgIGNoaWxkcmVuOiBbdG9wTGluZSwgYnRtTGluZV0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcih7IGV2ZW50LCAuLi5wcm9wcyB9KTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBvcGVuTW9kYWxXaW5kb3cgZnJvbSAnQC91dGlscy9vcGVuTW9kYWxXaW5kb3cnO1xuaW1wb3J0IHsgYnV0dG9uIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEJ1dHRvbiBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIGNvbnRlbnQgPSAnYm9vayBub3cnLFxuICAgIHR5cGUgPSAnYnV0dG9uJyxcbiAgICBldmVudCA9IHsgY2xpY2s6ICgpID0+IG9wZW5Nb2RhbFdpbmRvdygpIH0sXG4gICAgbW9kaWZpZXIgPSAnJyxcbiAgICBjbGFzc2VzID0gYCR7YnV0dG9ufSR7bW9kaWZpZXIgJiYgJ18nICsgbW9kaWZpZXJ9YFxuICApIHtcbiAgICBzdXBlcih7IGVsZW1lbnQ6ICdidXR0b24nLCB0eXBlLCBldmVudCwgY29udGVudCwgY2xhc3NlcyB9KTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBUaXRsZSBmcm9tICdAL2NvbXBvbmVudHMvdGl0bGUvVGl0bGUnO1xuaW1wb3J0IEJ1dHRvbiBmcm9tICdAL2NvbXBvbmVudHMvYnV0dG9uL0J1dHRvbic7XG5pbXBvcnQge1xuICBwcmljZV9jYXJkLFxuICBwcmljZV9jYXJkX3RleHQsXG4gIHByaWNlX2NhcmRfbGlzdCxcbiAgcHJpY2VfY2FyZF90b3AsXG4gIHByaWNlX2NhcmRfYm90dG9tLFxuICBwcmljZV9jYXJkX2xpc3RfaXRlbSxcbn0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENhcmQgZXh0ZW5kcyBDb21wb25lbnQge1xuICAjZWxlbWVudCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgY2FyZCxcbiAgICBwcm9wcyA9IHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3ByaWNlX2NhcmRdLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICAgIHRoaXMuI2VsZW1lbnQgPSB0aGlzO1xuICAgIHRoaXMuY3JlYXRlUHJpY2VDYXJkKGNhcmQpO1xuICB9XG5cbiAgY3JlYXRlUHJpY2VDYXJkKGNhcmQpIHtcbiAgICBjb25zdCB0aXRsZSA9IG5ldyBUaXRsZSgnaDMnLCBjYXJkLnRpdGxlLCAnZGFyaycpO1xuICAgIGNvbnN0IGNvc3QgPSBuZXcgVGl0bGUoJ2g0JywgY2FyZC5jb3N0LCAnZGFyaycpO1xuICAgIGNvbnN0IGJ1dHRvbiA9IG5ldyBCdXR0b24oKTtcbiAgICBjb25zdCB0ZXh0ID0gbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAncCcsXG4gICAgICBjbGFzc2VzOiBbcHJpY2VfY2FyZF90ZXh0XSxcbiAgICAgIGNvbnRlbnQ6IGNhcmQudGV4dCxcbiAgICB9KTtcblxuICAgIGNvbnN0IGxpc3QgPSBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICd1bCcsXG4gICAgICBjbGFzc2VzOiBbcHJpY2VfY2FyZF9saXN0XSxcbiAgICAgIGNoaWxkcmVuOiBjYXJkLml0ZW1zLm1hcCgoZSkgPT4ge1xuICAgICAgICByZXR1cm4gbmV3IENvbXBvbmVudCh7XG4gICAgICAgICAgZWxlbWVudDogJ2xpJyxcbiAgICAgICAgICBjbGFzc2VzOiBbcHJpY2VfY2FyZF9saXN0X2l0ZW1dLFxuICAgICAgICAgIGNvbnRlbnQ6IGUsXG4gICAgICAgIH0pO1xuICAgICAgfSksXG4gICAgfSk7XG5cbiAgICBjb25zdCBjYXJkVG9wID0gbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtwcmljZV9jYXJkX3RvcF0sXG4gICAgICBjaGlsZHJlbjogW3RpdGxlLCBsaXN0LCBjb3N0XSxcbiAgICB9KTtcblxuICAgIGNvbnN0IGNhcmRCb3R0b20gPSBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3ByaWNlX2NhcmRfYm90dG9tXSxcbiAgICAgIGNoaWxkcmVuOiBbdGV4dCwgYnV0dG9uXSxcbiAgICB9KTtcblxuICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kQ2hpbGRyZW4oW2NhcmRUb3AsIGNhcmRCb3R0b21dKTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCB7XG4gIGNvdW50ZXIsXG4gIGNvdW50ZXJfY2hhcixcbiAgY291bnRlcl9pbm5lcixcbiAgY291bnRlcl9pbm5lcl9udW1iZXIsXG4gIGNvdW50ZXJfaW5uZXJfdGV4dCxcbn0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvdW50ZXIgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBjaGFyLFxuICAgIG51bSxcbiAgICB0ZXh0LFxuICAgIHByb3BzID0ge1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbY291bnRlcl0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG5cbiAgICB0aGlzLmFwcGVuZENoaWxkcmVuKFtcbiAgICAgIHRoaXMuc2V0Q2hhcihjaGFyKSxcbiAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgY2xhc3NlczogW2NvdW50ZXJfaW5uZXJdLFxuICAgICAgICBjaGlsZHJlbjogW3RoaXMuc2V0TnVtYmVyKG51bSksIHRoaXMuc2V0VGV4dCh0ZXh0KV0sXG4gICAgICB9KSxcbiAgICBdKTtcbiAgfVxuXG4gIHNldENoYXIoY29udGVudCkge1xuICAgIHJldHVybiBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdzcGFuJyxcbiAgICAgIGNsYXNzZXM6IFtjb3VudGVyX2NoYXJdLFxuICAgICAgY29udGVudCxcbiAgICB9KTtcbiAgfVxuXG4gIHNldE51bWJlcihjb250ZW50KSB7XG4gICAgcmV0dXJuIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ3NwYW4nLFxuICAgICAgY2xhc3NlczogW2NvdW50ZXJfaW5uZXJfbnVtYmVyXSxcbiAgICAgIGNvbnRlbnQsXG4gICAgfSk7XG4gIH1cblxuICBzZXRUZXh0KGNvbnRlbnQpIHtcbiAgICByZXR1cm4gbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnc3BhbicsXG4gICAgICBjbGFzc2VzOiBbY291bnRlcl9pbm5lcl90ZXh0XSxcbiAgICAgIGNvbnRlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgeyBpbnB1dCB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBJbnB1dCBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHR5cGUgPSAndGV4dCcsIHBsYWNlaG9sZGVyID0gJycsIGNsYXNzZXMgPSBpbnB1dCkge1xuICAgIHN1cGVyKHsgZWxlbWVudDogJ2lucHV0JywgcGxhY2Vob2xkZXIsIGNsYXNzZXMsIHR5cGUgfSk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgeyBzY3JvbGwsIHNjcm9sbF90ZXh0LCBzY3JvbGxfYXJyb3cgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuY29uc3QgdGV4dCA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnc3BhbicsXG4gIGNvbnRlbnQ6ICdTY3JvbGwgZG93bicsXG4gIGNsYXNzZXM6IFtzY3JvbGxfdGV4dF0sXG59KTtcblxuY29uc3QgYXJyb3cgPSBuZXcgQ29tcG9uZW50KHtcbiAgbmFtZXNwYWNlOiAnaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnLFxuICBjbGFzc2VzOiBbc2Nyb2xsX2Fycm93XSxcbiAgZWxlbWVudDogJ3N2ZycsXG4gIGF0dHJpYnV0ZXM6IHsgd2lkdGg6ICcyNCcsIGhlaWdodDogJzI0Jywgdmlld0JveDogJzAgMCAyNCAyNCcsIGZpbGw6ICdub25lJyB9LFxuICBjaGlsZHJlbjogW1xuICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgbmFtZXNwYWNlOiAnaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnLFxuICAgICAgZWxlbWVudDogJ3BhdGgnLFxuICAgICAgYXR0cmlidXRlczoge1xuICAgICAgICBkOiAnTTEyIDVWMTknLFxuICAgICAgICBzdHJva2U6ICd3aGl0ZScsXG4gICAgICAgICdzdHJva2Utd2lkdGgnOiAnMS41JyxcbiAgICAgICAgJ3N0cm9rZS1saW5lY2FwJzogJ3JvdW5kJyxcbiAgICAgICAgJ3N0cm9rZS1saW5lam9pbic6ICdyb3VuZCcsXG4gICAgICB9LFxuICAgIH0pLFxuICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgbmFtZXNwYWNlOiAnaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnLFxuICAgICAgZWxlbWVudDogJ3BhdGgnLFxuICAgICAgYXR0cmlidXRlczoge1xuICAgICAgICBkOiAnTTE5IDEyTDEyIDE5TDUgMTInLFxuICAgICAgICBzdHJva2U6ICd3aGl0ZScsXG4gICAgICAgICdzdHJva2Utd2lkdGgnOiAnMS41JyxcbiAgICAgICAgJ3N0cm9rZS1saW5lY2FwJzogJ3JvdW5kJyxcbiAgICAgICAgJ3N0cm9rZS1saW5lam9pbic6ICdyb3VuZCcsXG4gICAgICB9LFxuICAgIH0pLFxuICBdLFxufSk7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNjcm9sbCBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIHByb3BzID0ge1xuICAgICAgZWxlbWVudDogJ2EnLFxuICAgICAgaHJlZjogJyNhYm91dCcsXG4gICAgICBjbGFzc2VzOiBbc2Nyb2xsXSxcbiAgICAgIGNoaWxkcmVuOiBbdGV4dCwgYXJyb3ddLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHsgdGl0bGUgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGl0bGUgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBlbGVtZW50ID0gJ2gxJyxcbiAgICBjb250ZW50ID0gJ0hlYWRlci0xJyxcbiAgICBtb2RpZmllciA9ICcnLFxuICAgIGNsYXNzZXMgPSBbXG4gICAgICB0aXRsZSxcbiAgICAgIGAke3RpdGxlfV8ke2VsZW1lbnR9YCxcbiAgICAgIGAke3RpdGxlfV8ke2VsZW1lbnR9JHttb2RpZmllciAmJiAnXycgKyBtb2RpZmllcn1gLFxuICAgIF1cbiAgKSB7XG4gICAgc3VwZXIoeyBlbGVtZW50LCBjb250ZW50LCBjbGFzc2VzIH0pO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IEhlYWRlciBmcm9tICdAL3BhZ2VzL21haW4tcGFnZS9oZWFkZXIvSGVhZGVyJztcbmltcG9ydCBNYWluIGZyb20gJ0AvcGFnZXMvbWFpbi1wYWdlL21haW4vTWFpbic7XG5pbXBvcnQgRm9vdGVyIGZyb20gJ0AvcGFnZXMvbWFpbi1wYWdlL2Zvb3Rlci9Gb290ZXInO1xuaW1wb3J0IHsgbWFpbl9wYWdlIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE1haW5QYWdlIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFttYWluX3BhZ2VdLFxuICAgICAgY2hpbGRyZW46IFtuZXcgSGVhZGVyKCksIG5ldyBNYWluKCksIG5ldyBGb290ZXIoKV0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgeyBmb290ZXIgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcbmltcG9ydCBMaW5rcyBmcm9tICcuL2xpbmtzL0xpbmtzJztcbmltcG9ydCBGb3JtIGZyb20gJy4vZm9ybS9Gb3JtJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRm9vdGVyIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBpZDogJ2NvbnRhY3RzJyxcbiAgICAgIGVsZW1lbnQ6ICdmb290ZXInLFxuICAgICAgY2xhc3NlczogW2Zvb3Rlcl0sXG4gICAgICBjaGlsZHJlbjogW25ldyBGb3JtKCksIG5ldyBMaW5rcygpXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBUaXRsZSBmcm9tICdAL2NvbXBvbmVudHMvdGl0bGUvVGl0bGUnO1xuaW1wb3J0IElucHV0IGZyb20gJ0AvY29tcG9uZW50cy9pbnB1dC9JbnB1dCc7XG5pbXBvcnQgQnV0dG9uIGZyb20gJ0AvY29tcG9uZW50cy9idXR0b24vQnV0dG9uJztcbmltcG9ydCB7IGZvcm0sIGZvcm1fY29udGFpbmVyIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEZvcm0gZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW2Zvcm1fY29udGFpbmVyXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgICB0aGlzLmFwcGVuZENoaWxkcmVuKFt0aGlzLmNyZWF0ZVRpdGxlKCksIHRoaXMuY3JlYXRlRm9ybUJsYW5rKCldKTtcbiAgfVxuXG4gIGNyZWF0ZUlucHV0TmFtZSgpIHtcbiAgICBjb25zdCBpbnB1dE5hbWUgPSBuZXcgSW5wdXQoJ3RleHQnLCAneW91ciBuYW1lJyk7XG4gICAgaW5wdXROYW1lLmVsZW1lbnQubmFtZSA9ICduYW1lJztcbiAgICBpbnB1dE5hbWUuZWxlbWVudC5hdXRvY29tcGxldGUgPSAnb24nO1xuICAgIHJldHVybiBpbnB1dE5hbWU7XG4gIH1cblxuICBjcmVhdGVJbnB1dFBob25lKCkge1xuICAgIGNvbnN0IGlucHV0UGhvbmUgPSBuZXcgSW5wdXQoJ3RlbCcsICcrMScpO1xuICAgIGlucHV0UGhvbmUuZWxlbWVudC5uYW1lID0gJ3Bob25lJztcbiAgICBpbnB1dFBob25lLmVsZW1lbnQuYXV0b2NvbXBsZXRlID0gJ29uJztcbiAgICBpbnB1dFBob25lLmVsZW1lbnQuaW5wdXRtb2RlID0gJ3RlbCc7XG4gICAgcmV0dXJuIGlucHV0UGhvbmU7XG4gIH1cblxuICBjcmVhdEJ1dHRvbigpIHtcbiAgICByZXR1cm4gbmV3IEJ1dHRvbigpO1xuICB9XG5cbiAgY3JlYXRlRm9ybUJsYW5rKCkge1xuICAgIGNvbnN0IGZvcm1CbGFuayA9IG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2Zvcm0nLFxuICAgICAgY2xhc3NlczogW2Zvcm1dLFxuICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgdGhpcy5jcmVhdGVJbnB1dE5hbWUoKSxcbiAgICAgICAgdGhpcy5jcmVhdGVJbnB1dFBob25lKCksXG4gICAgICAgIHRoaXMuY3JlYXRCdXR0b24oKSxcbiAgICAgIF0sXG4gICAgfSk7XG4gICAgcmV0dXJuIGZvcm1CbGFuaztcbiAgfVxuXG4gIGNyZWF0ZVRpdGxlKCkge1xuICAgIGNvbnN0IHRpdGxlID0gbmV3IFRpdGxlKFxuICAgICAgJ2gzJyxcbiAgICAgICdMaWtlIG15IHBvcnRmb2xpbz8gU2lnbiB1cCBmb3IgYSBzaG9vdCEnLFxuICAgICAgJ2RhcmsnXG4gICAgKTtcbiAgICByZXR1cm4gdGl0bGU7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgQW5jaG9yIGZyb20gJ0AvY29tcG9uZW50cy9hbmNob3IvQW5jaG9yJztcbmltcG9ydCB7IGxpbmtzX2NvbnRhaW5lciB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5jb25zdCBjaGlsZHJlbiA9IFtcbiAgbmV3IEFuY2hvcignaW5zdGFncmFtJywgJ2h0dHBzOi8vd3d3Lmluc3RhZ3JhbS5jb20vJyksXG4gIG5ldyBBbmNob3IoJ3RlbGVncmFtJywgJ2h0dHBzOi8vdC5tZS90ZWxlZ3JhbScpLFxuICBuZXcgQW5jaG9yKCd3aGF0c2FwcCcsICd3aGF0c2FwcDovL3NlbmQ/cGhvbmU9KzEyMzQ5ODQzNTcyJyksXG4gIG5ldyBBbmNob3IoJ0V1cm9wZScsICcjJyksXG4gIG5ldyBBbmNob3IoJysxIDIzNCA5ODQzNTcyJywgJ3RlbDorMTIzNDk4NDM1NzInKSxcbl07XG5jaGlsZHJlbi5mb3JFYWNoKChhKSA9PlxuICBhLnNldEF0dHJpYnV0ZXMoe1xuICAgIHJlbDogJ25vb3BlbicsXG4gICAgdGFyZ2V0OiAnX2JsYW5rJyxcbiAgfSlcbik7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIExpbmtzIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtsaW5rc19jb250YWluZXJdLFxuICAgICAgY2hpbGRyZW4sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgQnVyZ2VyIGZyb20gJ0AvY29tcG9uZW50cy9idXJnZXIvQnVyZ2VyJztcbmltcG9ydCBMb2dvIGZyb20gJy4vbG9nby9Mb2dvJztcbmltcG9ydCBOYXYgZnJvbSAnLi9uYXYvTmF2JztcbmltcG9ydCB7XG4gIGhlYWRlcixcbiAgaGVhZGVyX2NvbnRhaW5lcixcbiAgYnVyZ2VyLFxuICBidXJnZXJfYWN0aXZlLFxuICBuYXZfb3Blbixcbn0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5pbXBvcnQgdG9nZ2xlQm9keVNjcm9sbCBmcm9tICdAL3V0aWxzL3RvZ2dsZUJvZHlTY3JvbGwnO1xuXG5leHBvcnQgY29uc3QgdG9nZ2xlTmF2TWVudSA9IGZ1bmN0aW9uICh7IHRhcmdldCB9KSB7XG4gIGxldCBidXJnZXJNZW51ID0gdGFyZ2V0LmNsYXNzTGlzdC5jb250YWlucyhidXJnZXIpXG4gICAgPyB0YXJnZXRcbiAgICA6IHRhcmdldC5wYXJlbnRFbGVtZW50LmNsYXNzTGlzdC5jb250YWlucyhidXJnZXIpXG4gICAgICA/IHRhcmdldC5wYXJlbnRFbGVtZW50XG4gICAgICA6IG51bGw7XG5cbiAgaWYgKGJ1cmdlck1lbnUpIHtcbiAgICB0b2dnbGVNZW51KGJ1cmdlck1lbnUpO1xuICB9IGVsc2UgaWYgKG5hdi5lbGVtZW50LmNsYXNzTGlzdC5jb250YWlucyhuYXZfb3BlbikpIHtcbiAgICBidXJnZXJNZW51ID0gZXZlbnQuY3VycmVudFRhcmdldC5sYXN0Q2hpbGQ7XG4gICAgdG9nZ2xlTWVudShidXJnZXJNZW51KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHRvZ2dsZU1lbnUoYnVyZ2VyTWVudSkge1xuICAgIGJ1cmdlck1lbnUuY2xhc3NMaXN0LnRvZ2dsZShgJHtidXJnZXJfYWN0aXZlfWApO1xuICAgIG5hdi5lbGVtZW50LmNsYXNzTGlzdC50b2dnbGUoYCR7bmF2X29wZW59YCk7XG4gICAgdG9nZ2xlQm9keVNjcm9sbCgpO1xuICB9XG59O1xuXG5jb25zdCBsb2dvID0gbmV3IExvZ28oKTtcbmNvbnN0IG5hdiA9IG5ldyBOYXYoKTtcbmNvbnN0IGJ1cmdlck1lbnUgPSBuZXcgQnVyZ2VyKCk7XG5cbmNvbnN0IGNvbnRhaW5lciA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnZGl2JyxcbiAgY2xhc3NlczogW2hlYWRlcl9jb250YWluZXJdLFxuICBjaGlsZHJlbjogW2xvZ28sIG5hdl0sXG59KTtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgSGVhZGVyIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBpZDogJ2hlYWRlcicsXG4gICAgICBlbGVtZW50OiAnaGVhZGVyJyxcbiAgICAgIGNsYXNzZXM6IFtoZWFkZXJdLFxuICAgICAgY2hpbGRyZW46IFtjb250YWluZXIsIGJ1cmdlck1lbnVdLFxuICAgICAgZXZlbnQ6IHsgY2xpY2s6IChldmVudCkgPT4gdG9nZ2xlTmF2TWVudShldmVudCkgfSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCB7IHN2Z1BhdGggfSBmcm9tICcuL3N2Zy1wYXRoJztcbmltcG9ydCB7IGxvZ28sIGxvZ29fc3ZnLCBsb2dvX3BhdGggfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzLnNjc3MnO1xuXG5jb25zdCBwYXRoID0gbmV3IENvbXBvbmVudCh7XG4gIG5hbWVzcGFjZTogJ2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyxcbiAgZWxlbWVudDogJ3BhdGgnLFxuICBjbGFzc2VzOiBbbG9nb19wYXRoXSxcbiAgYXR0cmlidXRlczogeyBmaWxsOiAnI0ZGM0MzQycsIGQ6IHN2Z1BhdGggfSxcbn0pO1xuXG5jb25zdCBzdmcgPSBuZXcgQ29tcG9uZW50KHtcbiAgbmFtZXNwYWNlOiAnaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnLFxuICBlbGVtZW50OiAnc3ZnJyxcbiAgY2xhc3NlczogW2xvZ29fc3ZnXSxcbiAgYXR0cmlidXRlczoge1xuICAgIHdpZHRoOiAxOSxcbiAgICBoZWlnaHQ6IDE3LFxuICAgIHZpZXdCb3g6ICcwIDAgMTkgMTcnLFxuICAgIGZpbGw6ICdub25lJyxcbiAgfSxcbiAgY2hpbGRyZW46IFtwYXRoXSxcbn0pO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBMb2dvIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnYScsXG4gICAgICBocmVmOiAnIycsXG4gICAgICBjbGFzc2VzOiBbbG9nb10sXG4gICAgICBjaGlsZHJlbjogW3N2Z10sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImV4cG9ydCBjb25zdCBzdmdQYXRoID1cbiAgJ00xNi4yMzQyIDAuNDU5MDI3QzE2LjU3NiAwLjU1NDY2IDE2Ljk5NDkgMC43NjY1MTUgMTcuMjc3MSAxLjEzMDlDMTcuMTUwNyAwLjkxODY0MyAxNi45NjE4IDAuNzI0ODI1IDE2Ljc3NzEgMC41ODU5ODFDMTcuMjA0NiAwLjgyMTgwMSAxNy41MDUyIDEuMjU1NTkgMTcuNjczNiAxLjY5NTM2QzE3LjUwNzIgMS4xMzExOSAxNy41MjAxIDEuMjA4OTEgMTcuNjUwMiAxLjQzNjU3QzE3Ljc3MjkgMS42NzgxNyAxNy44MjYxIDIuMDI3MzUgMTcuODMwOSAyLjAzOTExQzE3Ljg0NDYgMi4wMzMzNSAxNy44MjMyIDEuNjA2MDggMTcuNzg5OCAxLjUxMTc2QzE4LjAzMDUgMS45MzcyNyAxNy45NjUxIDMuMDE5MzIgMTguMDcyMSAyLjM4MTg4QzE4LjA1NzggMi40OTYzMiAxOC4wODM2IDIuNzcwMTkgMTguMDg2NyAyLjc3OTM0QzE4LjE0MTcgMi43NDg1NSAxOC4xMTU4IDIuMTE4ODcgMTguMTQ2MyAyLjIxODc5QzE4LjE5NCAyLjMzNzg1IDE4LjE0MTkgMi41MDgyNiAxOC4xMzI2IDIuNjg4NTJDMTguMDQ2NyAzLjU0MjEyIDE4LjI3MTYgMy4zNTY5NCAxOC4wMDc2IDQuMTExMzdDMTguMDE5NCA0LjA5ODU1IDE4LjAzMSA0LjA4NTIgMTguMDQyOCA0LjA3MjMxQzE3Ljc2MDMgNC44NTM2NSAxNy40MDUgNS41MTkzIDE3LjAyNzEgNi4xNjcwNEMxNi45MzgxIDYuNDQ4NTMgMTYuNTY4NyA3LjEyMDg2IDE2LjM1NTMgNy40MzE2OEMxNi4zMTQ2IDcuNDkyOTcgMTYuMDg3IDcuNzgxMTIgMTYuMDY2MiA3LjgwMThDMTYuMDI5NCA3LjgzODg4IDE2LjE4MjUgNy42MDMzNCAxNi4wOTY1IDcuNjk4MjlDMTYuMDc5NSA3LjcxOTMgMTUuNzIxNSA4LjIyMjU4IDE1Ljc3MDMgOC4yMDUxMkMxNS44MTI0IDguMTUxMTIgMTUuOTIwOSA3Ljk2NDczIDE1Ljk0OCA3LjkzNzU0QzE2LjEzNzEgNy43NzAyOCAxNS4wMTAxIDkuMjkzMzkgMTQuOTYzNyA5LjM3NDA3QzE0Ljk5NjkgOS4zNDYzNCAxNS4wMzAxIDkuMzE3ODkgMTUuMDYzMyA5LjI5MDA4QzE0Ljk4ODEgOS4zODMzMSAxNC45MTMxIDkuNDc2MjggMTQuODM3NyA5LjU2ODRDMTQuODU5NCA5LjUyNDg0IDE0Ljg4MTUgOS40ODExOCAxNC45MDMxIDkuNDM3NTRDMTQuODE2OSA5LjU0MzcxIDE0LjcxMSA5LjY5NDI1IDE0LjYyNzcgOS43OTAwOEMxNC42MTQ2IDkuODA0NDggMTQuNjI1OCA5Ljc0ODE2IDE0LjU5NTUgOS43ODYxOEMxNC41NjU1IDkuODI0MTggMTQuNTk4MyA5LjgzNzA3IDE0LjU1ODQgOS44OTU1NUMxNC41MTM2IDkuOTYxMzcgMTQuMjcwNSAxMC4yMzgyIDE0LjE5MzIgMTAuMzM3OUMxMy45MDU2IDEwLjcxMDggMTMuNjIyNyAxMS4wOTU4IDEzLjMxMzMgMTEuNDUzMkMxMy42MDM1IDExLjA1NjIgMTMuMjcxMyAxMS40MjU5IDEzLjE5MzIgMTEuNTM4MUMxMy4xNzY0IDExLjU2MjcgMTMuMjI2OCAxMS42MDAzIDEyLjkwNiAxMS45NjI5QzEyLjY5NzggMTIuMTk3NSAxMi44MTI2IDExLjkyMzcgMTIuNTE2NCAxMi4zNDU3QzEyLjgxNjkgMTIuMDgzMyAxMi41Njc4IDEyLjM3NDQgMTIuMzY1IDEyLjYxNjNDMTIuMzI4IDEyLjY2MDkgMTIuMDQ0MyAxMi45Nzg4IDExLjkxODcgMTMuMTI4QzExLjg3NTYgMTMuMTc5NSAxMS44MzM1IDEzLjI3NjggMTEuNzc3MSAxMy4zNDI4QzExLjczODQgMTMuMzg4MiAxMS42OTYgMTMuNDExNSAxMS42Mzk0IDEzLjQ3NzZDMTEuMzY4OSAxMy43OTM3IDExLjA5ODUgMTQuMTAwOSAxMC44MjAxIDE0LjQwMjRDMTAuOTE1NyAxNC4xNzY5IDEwLjY3MzYgMTQuNTE0OSAxMC42NTAyIDE0LjUzNTJDMTAuNTY4MyAxNC41OTQyIDEwLjg2MTggMTQuMjU3MSAxMC43MzUyIDE0LjM3OEMxMC41NjI2IDE0LjU3NDQgMTAuNDIwOCAxNC43MzUxIDEwLjI0IDE0LjkzNzVDMTAuMzgwOSAxNC43OTc4IDEwLjEyMjUgMTUuMTYzNCAxMC4wMzAxIDE1LjIyNTZDMTAuMDcyMSAxNS4yMzg5IDkuNzk5OTcgMTUuNDk2NiA5LjUzNTkzIDE1LjczOTNMOC42OTQxMyAxNi42MjAyTDcuOTIyNjUgMTUuNzI2NkM3Ljc1NzMgMTUuNTA3MyA3LjYxNjEgMTUuMzEyNyA3LjU2MTMyIDE1LjI2MjdDNy41MzU1MSAxNS4yMzkyIDcuNjYwNTYgMTUuNDQwNiA3LjMxNTIzIDE1LjAwMzlDNy4yNzc0NyAxNC45NTYgNy4zMDczMSAxNC45NjA0IDcuMjg0OTYgMTQuOTM2NkM3LjI3MTQgMTQuOTIyNyA3LjE0MjU3IDE0Ljg2ODUgNy4wOTc0NiAxNC43NTc5QzcuMDc3NjEgMTQuNzEzMSA3LjI5NzA2IDE0LjkxMzkgNi44Nzc3MyAxNC40MzE3QzYuOTg2MTEgMTQuNjY4MSA2LjMwNDU2IDEzLjc4NDIgNi4xODMzOSAxMy42MDQ1QzYuMjAxNDEgMTMuNjQwOCA2LjIyMDY0IDEzLjY3ODcgNi4yNDEwMSAxMy43MTc4QzYuMTI5ODggMTMuNTQyMSA2LjA5MzQ5IDEzLjUzMTQgNi4wNjUyMyAxMy40OTQyQzUuOTU0OTIgMTMuMzQ4MiA1LjgwNzI4IDEzLjEyNjggNS43MDI5MiAxMi45OTcxQzUuNTc2ODMgMTIuODQwMyA1LjU0NTkyIDEyLjg2NDMgNS40MDk5NiAxMi42NjUxQzUuNDM4MjEgMTIuNzE1NCA1LjQ2NjgyIDEyLjc2NjQgNS40OTQ5MiAxMi44MTY0QzUuMzkyNzMgMTIuNjgyMiA1LjI5OTI5IDEyLjU1NjcgNS4yMDA5NyAxMi40MjU4QzUuNDY5MjIgMTIuNjg5IDUuMTU2MTUgMTIuMzY0MiA1LjEzMzU5IDEyLjMzN0M1LjEwMjU0IDEyLjI5OTYgNS4xNjE2OSAxMi4zNDExIDUuMTEwMTUgMTIuMjc4NEM1LjEwNDY1IDEyLjI3MTkgNS4wOTU4NCAxMi4yOTQxIDUuMDE3MzggMTIuMTk1NEM0Ljg1NTk0IDExLjk5MTUgNC45MDE3NCAxMi4wMTAyIDQuODM1NzQgMTEuOTIzOUM0LjgyOTU3IDExLjkxNTkgNC44MzY2MyAxMS45NTQ2IDQuNzE5NTMgMTEuODA2N0M0LjM0NjA5IDExLjMzMjUgNC43MzIzNCAxMS44MDI1IDQuNzQ3ODUgMTEuODE4NEM0Ljc2Nzc4IDExLjgzODQgNC43MDUgMTEuNjM0OCA0Ljk4OTA2IDEyLjA1MDhDNC44OTM2OCAxMS45MTIxIDQuOTA3OTQgMTEuODc3MSA0Ljg5NzI2IDExLjg2MTRDNC44ODc3OCAxMS44NDggNC43MDc0OCAxMS42MTc2IDQuNjk0MTMgMTEuNjAxNkM0LjU5NjkxIDExLjQ5MSA0LjY1NjkxIDExLjYwNzQgNC42MzY1MiAxMS41ODdDNC42MTcyNSAxMS41NjY3IDQuNDI5NzYgMTEuMjY5IDQuMzI2OTUgMTEuMjQxM0M0LjI3NDEyIDExLjA2NzMgNC40MzExMiAxMS4yODc5IDQuNjA4MiAxMS41MDc5QzQuNjQyNjcgMTEuNTMzIDQuNDY4MzQgMTEuMjgxIDQuNDU1ODUgMTEuMjYzN0M0LjIxNDAyIDEwLjkzODYgNC4zMDc0NCAxMS4xNDgyIDQuMjI5MjkgMTEuMDk2N0M0LjE4ODEzIDExLjA2OTMgNC4xMTYzNSAxMC45MTQyIDQuMTcxNjcgMTEuMDY1NUMzLjk0OTI2IDEwLjc3MDMgNC4xMDI4NSAxMC45MzQ5IDQuMDkxNiAxMC45MTMxQzQuMDc0NjggMTAuODgwOSAzLjk5MDUxIDEwLjc4NjggMy45ODEyNCAxMC43NzE1QzMuOTY5MzcgMTAuNzUwOSA0LjAyOTQgMTAuODA3NyAzLjk3OTI5IDEwLjcyOTVDMy45NzA4IDEwLjcxNjYgMy44NjA4NSAxMC42MTA4IDMuOTY0NjQgMTAuNzc1NEMzLjgxNTQgMTAuNTYzNSAzLjgwOTc1IDEwLjU5MjkgMy43OTQ3MiAxMC40OTQyQzMuNjIxNzUgMTAuNDAwMiAzLjc1OTAzIDEwLjM1ODYgMy43MjI0NiAxMC4yOTg5QzMuNjI1MTEgMTAuMTQxMyAzLjYwMjE4IDEwLjIyMDggMy41OTM1NSAxMC4yMTY4QzMuNTM2NzMgMTAuMTc0MiAzLjI1NjM2IDkuNzM1OTEgMy4xNzU1OCA5LjYzNDgxQzMuMjQzMzQgOS42NDkwNSAzLjQxMTI2IDkuOTcyODEgMy40NjU2MiAxMC4wMzMyQzMuNjQ1NjYgMTAuMjM0NCAzLjI2NzUzIDkuNzA5NDEgMy40Mjg1MSA5LjgzMzA1QzMuMzY4MTQgOS43NzU5OCAzLjMwODAzIDkuNzE4ODggMy4yNDc4NSA5LjY2MTE4QzMuMTkzNzcgOS41MTQ5NCAzLjMyODMgOS42ODAxOSAzLjA4NzY5IDkuMzU1NTFDMy4wMjI5NyA5LjMyMDI4IDMuMjUzNTkgOS41ODc5MiAzLjE5MjE4IDkuNTQ0OTZDMy4xNTU3NyA5LjUxOTUxIDMuMDIxNyA5LjMzMDA5IDMuMDExNTIgOS4zMjkxNEMzLjAwMDg5IDkuMzMwOTggMy4xMjg4MyA5LjQ5NzUgMy4wOTk0MSA5LjQ4MDUxQzMuMDMwNDcgOS40Mzk1IDIuNjIyODYgOC43ODE1NiAyLjk2NjYgOS4yNTg4M0MyLjg3NDE2IDkuMTIzNTggMi44NzkwNCA5LjAxNTkyIDIuNzgzIDguOTA4MjVDMi43MjI0MSA4LjgzOTk2IDIuOTM1NjEgOS4zMjE2NiAyLjUxOTMzIDguNjYyMTVDMi41MzU0MyA4LjYzMzE5IDIuNjk3OSA4LjkxODAzIDIuNzA0ODggOC45MjM4N0MyLjcxNDQgOC45MzA1MyAyLjczNzA4IDguODQzNDEgMi43MzQxNyA4LjgzMzA1QzIuNzIxNjEgOC43OTc3NiAyLjI1NjE4IDguMTQ5MzcgMi4xOTcwNiA3Ljk4NzM1QzIuMjAwMzYgOC4wNjc1NyAxLjg3MjEzIDcuNDc0OTYgMS44MjY5NSA3LjQxODAxQzEuODE0MjQgNy40MDI5OSAxLjgzMDkzIDcuNDc3NTMgMS44MTgxNiA3LjQ2MDk4QzEuNzM5NjMgNy4zNTg4OSAxLjU5NDY5IDcuMDI4NzEgMS41MTU0MiA2Ljg4NDgxQzEuNDI2OTggNi43MjUxNCAxLjQyMTg3IDYuNzU0OTggMS40MTY3OSA2Ljc0NjE0QzEuMzc5MDEgNi42NzU0NSAxLjQyMTg2IDYuNzI0NDggMS4zOTgyNCA2LjY4MTY4QzEuMzYxOTYgNi42MTk3MSAxLjEyMDA0IDYuMTU2MTUgMS4xMDcyMiA2LjEzMjg2QzEuMTAzMDYgNi4xMjY1MyAxLjEyMDI1IDYuMjExNTEgMS4wNjYyIDYuMTE0M0MxLjA1NzAxIDYuMDk2MjEgMS4wODU0IDYuMTAwNjcgMC45MjQ2MDMgNS43OTM5OUMwLjczNjY0NSA1LjQyODIzIDEuMDE4NzYgNi4wNjY5NSAwLjkyMDY5NyA1LjkyNDg1QzAuODQwMjExIDUuNjY3MDUgMC44MTEzNDYgNS42OTMwMSAwLjc4Mzk3OCA1LjYyN0MwLjc3NTE4OCA1LjYwNDgxIDAuNzI4NDIyIDUuNDIzMDggMC42NDYyODMgNS4yMzA1MUMwLjcwNzk4NCA1LjM2NTMzIDAuNzczOTY4IDUuNTAyMjUgMC44MzY3MTMgNS42MjYwMkMwLjc4NTYxOSA1LjUwMjkyIDAuNjYzMzk1IDUuMjM4MDMgMC42MjY3NTIgNS4xMjdDMC42MDgzOTggNS4wNzI0OCAwLjY0OTc5IDUuMTA1NzYgMC42MDQyOTEgNC45OTEyNUMwLjU5NTUxNyA0Ljk2NzM4IDAuNDkzNjU1IDQuODkyNzcgMC42NDMzNTMgNS4xODY1N0MwLjYzMTYgNS4yMTk4OSAwLjU4NTg5MiA1LjA2ODA4IDAuNTU0NDg2IDUuMDAzOTVDMC41NDg1OTQgNC45OTI4NSAwLjQ5OTE2NiA0Ljk3MjM5IDAuNDg3MTAzIDQuODcwMTZDMC40OTA3NyA0Ljg0OTc0IDAuNjY0NDQxIDUuMDQwMjYgMC4zODc0OTQgNC40NTcwN0MwLjM3ODk0OSA0LjQzODE2IDAuMzg2NDI0IDQuNTEwNTggMC4zNzc3MjggNC40OTIyM0MwLjM3MDk0OCA0LjQ3ODE0IDAuMzMwNzAzIDQuMzIwMjggMC4zMjMwNDEgNC4yOTc4OUMwLjMxNTYwMSA0LjI3OTUgMC4zMjM2NDUgNC4zNjcxNCAwLjMxNDI1MiA0LjM0NDc3QzAuMjY1NTc3IDQuMjI4NzggMC4yODUzODcgNC4wNTg0IDAuMzQ1NTAyIDQuMzAzNzVDMC4zMzAwMTkgNC4yMTk3NSAwLjMxNjUyNSA0LjEzNjA3IDAuMzA1NDYzIDQuMDUzNzVDMC4yODA2NDIgNC4xNTAxIDAuMjYzMDg3IDMuOTMzMDIgMC4yNDI5NjMgMy44MTY0NUMwLjEzNjYxNyAzLjAxNzg2IDAuMTcyNTc4IDMuNTU0NTQgMC4xNDE0IDMuNDE4OTlDMC4xMTEwMjQgMy4xODg3NiAwLjE3OTM2NiAzLjM2NDU3IDAuMTc3NTMzIDIuOTkxMjVDMC4xNzc3MTcgMi45NzQxMSAwLjE2MTEwNSAzLjA3MjAxIDAuMTU1MDcyIDMuMDc2MjJDMC4xNTg5MDIgMy4wNjY3NCAwLjEzMDY2MSAzLjAyNDIzIDAuMTg0MzY5IDIuNzg5MTFMMC4yMDc4MDcgMi43MDQxNEMwLjE5MTM5OSAyLjc3OTY2IDAuMTgwNTA0IDIuODUyNjIgMC4xNzM2MjcgMi45MTQxMUMwLjIwOTgwNSAyLjg1OTggMC4yOTA0MzkgMi4zODY0NyAwLjMyMDExMSAyLjM1MzU2QzAuNDA4MjQzIDIuMTU0MTggMC40NDQxODIgMi4xMjEwOCAwLjQ3ODMxNCAyLjA2NzQzQzAuNTE3NTUxIDIuMDE5MDYgMC41NjEzNjQgMS45MTUxMyAwLjgwODM5MiAxLjY5MjQzQzAuODUzNyAxLjY1MjcyIDAuOTY1MTM1IDEuNTg0MjEgMS4wNzQwMiAxLjUxOTU3QzEuMjg5OTQgMS40MDIzIDEuMTQ3NDEgMS40NTEzNCAwLjkzMjQxNiAxLjU4NUMwLjcyMTQ1MSAxLjcxMDc4IDAuNTA3MDU2IDEuOTY3NzQgMC40OTEwMSAxLjk4MTQ5QzAuNDgwNDE2IDEuOTg2NTYgMC42OTA5OTYgMS42OTY3MyAwLjk4NjEyNyAxLjUyNzM5QzEuMjc3MTYgMS4zNTIyMiAxLjU0MjI5IDEuMzAyMjEgMS41NjcxOCAxLjI5NTk0QzEuNzI2ODggMS4yNjA3MiAxLjA3OTAzIDEuNDYzMTkgMS4yMTI2OSAxLjQ0NzMxQzEuMjI4NjEgMS40NDM0NCAxLjM3NDY3IDEuMzc0NDQgMS41OTI1NyAxLjMyMjMxQzEuODA2NTQgMS4yNzEyNSAyLjAyNDI4IDEuMjQ4MDIgMi4yNjczOCAxLjI0NjE0QzIuNTM4NiAxLjI0MzkyIDIuNzgxMzMgMS4yNzY4NCAyLjg3NDggMS4yOTQ5N0MzLjE1NTE1IDEuMzUwNTUgMy4yNTcyIDEuNDQyMjcgMy4yNzUxOSAxLjM4MDlDMy4zMzYxOCAxLjQ2MDA0IDMuNDEyNTcgMS40MzgxNCAzLjQ0NjA5IDEuNDQ4MjlDMy44NDYxIDEuNTgyNTIgMy44NDMzNCAxLjU4ODM0IDQuMTY2NzkgMS43MjY2MUM0LjIzNjczIDEuNzU4MTEgNC4yODY3NyAxLjgwNDAxIDQuMzEyMyAxLjgxMzUyQzQuMzI3MTggMS44MTkwMyA0LjMwOTk3IDEuNzg3MzEgNC4zODE2MyAxLjgxNzQzQzQuNDg3NiAxLjg1Mzg3IDUuMDE2OTIgMi4xOTk4OCA1LjA0NDcyIDIuMjM5M0M1LjA3NzI0IDIuMjcyNyA0LjgyMTEgMi4wOTg4NCA0Ljg1ODIgMi4xNDQ1N0M1LjA0NzI2IDIuMjY2NTMgNS4yMjM1NSAyLjM4NTA0IDUuNDAwMTkgMi41MjA1NUM1LjQ3MjU5IDIuNTc2NTQgNS40Mjg1MSAyLjU1Nzg1IDUuNDU5NzYgMi41ODIwN0M1LjQ3NzYzIDIuNTk0MjQgNS43MjcxNiAyLjc4IDUuNzE4NTUgMi43Njg2QzUuNzA3NDUgMi43Mjk2NSA0LjkxMDcgMi4xNTY3MiA1LjEzMTYzIDIuMjkyMDRDNS4xNzYwMSAyLjMxNzIgNS4zMDI3NSAyLjQ0MzkzIDUuMjk5NiAyLjM5OTQ2QzYuMDA5MzUgMi45Mjg2NSA2LjYxMzY1IDMuNTM2MDggNy4xNjU4MSA0LjE3Mjg5QzYuODI4NTcgMy44MjYwNiA2LjQ2Mzc1IDMuNDE1NzYgNi4wNzY5NSAzLjA3MDM2QzYuMDI0ODMgMy4wMjI2MiA1Ljg0NTI0IDIuODYxOTkgNS44NTYyNCAyLjg5NDU3QzYuMTkwNjIgMy4xODQ0MyA2LjU4NDA5IDMuNTU4MDggNi44NTgyIDMuODcwMTZDNi44NjcgMy44ODAxMyA2LjgyMzA2IDMuODU1NTcgNi44NTUyNyAzLjg5MzZDNi45MTYzMyAzLjk2NDIzIDcuMTM0ODggNC4xNzI0OCA3LjE2Mjg4IDQuMjE0ODlDNy4xNTUzNSA0LjIxMDc3IDcuMDQxMDYgNC4xMDkzIDcuMDY1MjMgNC4xNTQzNEM3LjEzMDY3IDQuMjc1ODggNy4yMDQwMSA0LjI1MzQgNy4yNzkxIDQuMzQxODRDNy4zNDA0MiA0LjQxMDU5IDcuNjg5OTQgNC44ODc2NiA3Ljc5NjY3IDQuOTk0MThDNy45MTE3OCA1LjEwMzE2IDcuNTM0NjEgNC42NDI3MSA3LjU3NDk5IDQuNjY2MDZDNy44NDQ2NCA0Ljk2NzM1IDguMDc1NzkgNS4zMDQwNCA4LjI5ODYzIDUuNjEwMzlDOC4zMDIxNCA1LjYxNDggOC4yNzk3NyA1LjU2MDE4IDguMzMwODUgNS42Mjc5N0M4LjQyMDU0IDUuNzQ3NzEgOC40MjMzMSA1Ljc4NjQ2IDguNDYzNjcgNS44NDk2NUM4LjQ5NDM4IDUuODk3MjQgOC41Nzk2IDYuMDI1ODQgOC42MzI2MSA2LjEwNzQ2QzguNzM1NzMgNS44OTk1OCA4LjgzNTY0IDUuNzExMTMgOC45MTk3MiA1LjU4MDEyQzguODE2NjMgNS43NTk5NiA4LjcyNjYgNS45MzkyOCA4LjY0MTQgNi4xMjIxMUM4LjY1MjA1IDYuMTM4NzQgOC42NjE5NyA2LjE1MTkzIDguNjY3NzcgNi4xNjIxNUM5LjAxMTg3IDUuNDUzMDggOS40MDM1NiA0Ljc2OTQ1IDkuODQ1NSA0LjExNTI4QzkuOTYyMDIgMy45NTEyMSA5LjkyMTkgNC4wNTQ2IDEwLjEwNjIgMy43ODEyOUMxMC4wNDkgMy44NDYxOSA5Ljk5Mjg0IDMuOTEwMTMgOS45MzYzMiAzLjk3NjYxQzEwLjAzMjQgMy44Mzc5NCAxMC40OTc5IDMuMjQwNDMgMTAuNTc2IDMuMTQ2NTNDMTAuNTg1NiAzLjEzMzk2IDEwLjU4MDIgMy4xMDA5IDEwLjcwMTkgMi45NTUxMkMxMC44MTA3IDIuODI2MjYgMTAuODQzMSAyLjgxNzkxIDEwLjkwNiAyLjc1Mjk3QzEwLjk1OTEgMi42OTg0NSAxMS4wMTM4IDIuNjMzMDEgMTEuMDMwMSAyLjYxNzIzQzExLjA0MjQgMi42MDUzOSAxMS4wNTUxIDIuNjA3NTYgMTEuMDg0OCAyLjU3OTE0QzExLjE3OTkgMi40ODgzMyAxMS4wODQ3IDIuNTQ0MTQgMTEuMjAxIDIuNDc0NjVDMTEuMTc5OCAyLjQ5ODA5IDExLjE1ODQgMi41MjEzNSAxMS4xMzc1IDIuNTQ0OTdDMTEuMjUwOSAyLjQzNDE0IDExLjQxNjQgMi4yOTQzMiAxMS4yNTY2IDIuNDYzOTFDMTEuMjI5NCAyLjQ5MzMxIDExLjI0NjQgMi40NjIxNSAxMS4yMjU0IDIuNDgzNDRDMTAuNDM1MyAzLjM0MTUxIDExLjA2OTEgMi42NjA1OCAxMS4zNTMzIDIuMzY0M0MxMS40MzUxIDIuMjk3NSAxMS44NzMxIDEuODk3MzMgMTEuODk0MyAxLjg5MDY3QzExLjkxNzMgMS44Nzc1NCAxMS44NDc0IDEuOTQ5NzcgMTEuOTU2OCAxLjg3NDA3QzExLjk3MjYgMS44NDk5MiAxMi42MTk1IDEuMzgzMDkgMTIuMzk2MyAxLjU2MzUyQzEyLjM0NzkgMS41OTgxNiAxMi4wMzg3IDEuODIxNjcgMTEuOTY5NSAxLjg4MTg4QzEyLjE1MjcgMS43NjczOSAxMi41NDMzIDEuNDQ0MzIgMTIuNTk3NSAxLjQxNzA0QzEyLjc5NTcgMS4yOTc1MyAxMi4yMzc4IDEuNjc4MDQgMTIuNjc5NSAxLjQwMjM5QzEzLjAyNTcgMS4yMDE3MyAxMi42OTExIDEuMzc0MDIgMTIuODIwMSAxLjI4OTExQzEyLjg5MTMgMS4yMzY5NCAxMy4zMDk1IDEuMDU2MyAxMy4yODk4IDEuMDM4MTNDMTMuNDMyNCAwLjk3MjY1MSAxMy4zNTYxIDEuMDIyNTggMTMuMzcyOCAxLjAxNjY0QzEzLjM4OTcgMS4wMDgyMSAxMy42NzY3IDAuODg3MDU3IDEzLjc3NjIgMC44NjQzMDFDMTMuNzg3NSAwLjg2MTUzNyAxMy43NTYgMC44ODY1OTYgMTMuNzY4NCAwLjg4MzgzMkMxMy43OTIzIDAuODc1NTg3IDE0LjA3NDcgMC43OTIxMTcgMTQuMDkwNiAwLjc4OTEwNkMxNC4wOTc5IDAuNzg2MzEyIDE0LjAyNTggMC43OTE2MDUgMTQuMDUzNSAwLjc4MTI5M0MxNC4wODU2IDAuNzY2ODg4IDE0LjM2ODQgMC43MDk1MjkgMTQuMzg1NSAwLjcwNTEyMUMxNC40MDY1IDAuNjkyNjMzIDE0LjA1NTcgMC43NzA4IDE0LjExMTEgMC43NDUxNkMxNC4yNzMxIDAuNzA3NzM1IDE0LjUzNzQgMC42NTQ4NDkgMTQuNjQ2MyAwLjYzMjg1NkMxNC42MTk1IDAuNjM4NDQ5IDE0LjQ1OSAwLjY2MDkzMSAxNC40MDQxIDAuNjY5OTY1QzE0LjQyMjYgMC42NDQ5MDkgMTQuNjk3MyAwLjYwODY3MiAxNC42Nzg1IDAuNjIyMTEzQzE0LjcxNzYgMC42MTEwNTMgMTQuNjg0MiAwLjYxMjQ3OCAxNC43MjA1IDAuNjAxNjA2QzE0LjczMzggMC41OTgwMTMgMTQuODM3MSAwLjU4OTQ4NyAxNC44NTgyIDAuNTg1MDA0QzE0Ljg1MTEgMC41ODQwMDkgMTQuNzUxNiAwLjU4MzY4OCAxNC43NzIzIDAuNTc4MTY4QzE0LjgxMjEgMC41NjQyNTMgMTUuMTM4OCAwLjU1NDQ0MiAxNS4xNjY4IDAuNTU5NjEzQzE1LjI0MjQgMC41NjQ3OTQgMTQuOTc2NiAwLjU3MjQ1IDE0Ljk1MjkgMC41ODQwMjdDMTQuOTYxMyAwLjU4NDgyIDE1LjE3NTYgMC41OTc3NTMgMTUuMTgwNSAwLjYwMDYyOUMxNS4xOTMzIDAuNjE1MTM5IDE0Ljk0MjcgMC42MDc0NTUgMTQuOTcxNSAwLjYyMjExM0MxNS4wMzMzIDAuNjIyNzUxIDE1LjA5NTcgMC42MjQ3NDcgMTUuMTU4IDAuNjI3OTczQzE0LjkxODUgMC42MzU2MDQgMTQuNDgxMiAwLjY4MDQxNyAxNC4zNzQ4IDAuNzIxNzIzQzE0LjcxODMgMC42NTEyMjEgMTUuMDg3OSAwLjY0NzY3OCAxNS4wODc3IDAuNjg1NTlDMTUuMDg3NSAwLjcwMDc1MSAxNC45Mzg5IDAuNzE1NDUyIDE0Ljk0NTEgMC43MTk3N0MxNC45Njg3IDAuNzMxMzg2IDE1LjE3MTcgMC43MTIxNzYgMTUuMTgyNCAwLjcxMzkxQzE1LjE4ODggMC43MTQ4MjQgMTUuMTkyMiAwLjcxNjAxMyAxNS4xOTIyIDAuNzE2ODRDMTUuMTg2NyAwLjcyMjkwOSAxNC44OTYzIDAuNzM1OTU5IDE0Ljg4MjYgMC43NDMyMDdDMTQuODU4OCAwLjc1MTM0MyAxNC45OSAwLjc3MjY2MyAxNC45OSAwLjc3OTM0QzE0Ljk4NDMgMC43Nzk2NzYgMTQuNzgxMSAwLjc5OTU4MSAxNC44NTA0IDAuODA1NzA3QzE0LjkxOTUgMC44MTAyMjUgMTUuMDk1MSAwLjgwNTEyNCAxNS4xMDcyIDAuODA2Njg0QzE1LjE0MTEgMC44MTA0NTEgMTQuODI4IDAuODMwNDIyIDE0LjgyMDEgMC44Mzc5MzRDMTQuODI2NSAwLjgzOTQ5MSAxNC45ODMxIDAuODQwODU4IDE0Ljk4ODEgMC44NDQ3N0MxNC45ODIyIDAuODQ4NDc0IDE0Ljg2NDMgMC44NjI3OTEgMTQuODE4MiAwLjg3Nzk3M0MxNC43ODI0IDAuODg5MTQ4IDE0Ljg4ODIgMC44ODU4ODYgMTQuODcwOSAwLjg4ODcxNUMxNC44NTg1IDAuODg3ODk5IDE0LjU2NTYgMC45MjE2OSAxNC41NTI1IDAuOTI3Nzc3QzE0LjUzMjMgMC45MzMwMiAxNC42MDA1IDAuOTMyNjYyIDE0LjU5MTYgMC45MzY1NjdDMTQuNTc4MSAwLjk0MTgwNCAxNC40ODUyIDAuOTUzMzU3IDE0LjQ5NzggMC45NTUxMjFDMTQuNTEyNCAwLjk1MjQyMiAxNC44NzI0IDAuOTQyMjQ1IDE0Ljg2ODkgMC45NTUxMjFDMTQuODYwMyAwLjk2ODA3NCAxNC40ODc1IDAuOTc1MTQ3IDE0Ljg0MjYgMC45OTgwOUMxNC44NDQ5IDAuOTk4MDYzIDE0LjkyNDIgMC45ODc1ODMgMTQuOTMxNCAwLjk4NzM0OEMxNC45ODQ0IDAuOTk1NDU2IDE0LjcxNDUgMS4wMjg1MSAxNS4wNDY3IDEuMDA2ODhDMTQuNDMxOCAxLjA3MTA1IDE0Ljk3MTMgMS4wMzI1OCAxNC44ODE2IDEuMDY1NDdDMTQuODQ3MyAxLjA3NjE5IDE0LjYxNCAxLjEwODk2IDE0LjYxMjEgMS4xMTIzNUMxNC42MzY2IDEuMTIxMzEgMTQuNzEwNyAxLjEwMTIyIDE0LjczNzEgMS4xMDQ1NEMxNC43NDYxIDEuMTA2MDQgMTQuNTQ0NyAxLjE0OTQzIDE0LjU5MjYgMS4xNTE0MUMxNC42MTgyIDEuMTUwMTkgMTQuODM4OSAxLjEyMTQ2IDE0Ljg0NzUgMS4xMjMwOUMxNC45MzQzIDEuMTIzNjUgMTQuODMwMiAxLjE0MTI1IDE0Ljg0ODQgMS4xNDU1NUMxNC44NjEyIDEuMTQ3NjkgMTQuOTk0MiAxLjEzODY1IDE0Ljk5NzggMS4xMzk2OUMxNC45OTYyIDEuMTQxMDEgMTQuODI2MSAxLjE2ODkgMTQuNzg4OSAxLjE3OTczQzE0Ljc2MSAxLjE4Njk2IDE0Ljg2NzIgMS4xODI1NyAxNC44NDc1IDEuMTg2NTdDMTQuNzI5IDEuMjA3NTkgMTQuNDc1NiAxLjIxOTY4IDE0LjcyMjUgMS4yMjM2OEMxNC43MzcyIDEuMjIzODYgMTQuODI2MyAxLjIxMjg2IDE0LjgzMTggMS4yMTI5M0MxNC44ODk0IDEuMjE4MTcgMTQuNzIwNiAxLjIzNjU2IDE0LjY5MjIgMS4yNTEwMkMxNC42NDM2IDEuMjczNDYgMTQuODgxNSAxLjIzMzAxIDE0LjY4NDQgMS4yNzA1NUMxNC44MzU2IDEuMjYwNDEgMTQuOTE2NCAxLjI1MTQxIDE1LjA5MjYgMS4yNDEyNUMxNC42MDc3IDEuMjc5ODYgMTQuNDQ5MyAxLjM1Njc4IDE0Ljk3NzMgMS4yOTU5NEMxNC44MDkyIDEuMzA4MjUgMTQuODMwMSAxLjMzMjA5IDE0Ljc4MDEgMS4zMzc5M0MxNC43NDg1IDEuMzQwMDIgMTQuNTA0NSAxLjM1NzUzIDE0LjYyMjggMS4zOTA2N0MxNC42MzkzIDEuMzkzNDkgMTQuNzggMS4zNjQ2NiAxNC43MzgxIDEuMzgzODNDMTQuMzkwMiAxLjQzNjMyIDE0LjczMTQgMS4zOTIzIDE0LjczMjIgMS4zOTU1NUMxNC43MjggMS40MDQ3MiAxMy44OTMzIDEuNTkwNDQgMTMuNzYzNSAxLjY3Nzc4QzEzLjYwNjQgMS43NDkwMSAxMy40ODIxIDEuODQzNjcgMTMuNDQ5IDEuODYxMzdDMTMuMzQwNCAxLjkxOTc5IDEzLjQyMzcgMS44NTkzMSAxMy4zOTczIDEuODY4MjFDMTMuMzY2NyAxLjg3NjEgMTMuMDgxMSAyLjA3NjQ1IDEzLjA2NTIgMi4wODg5MUMxMy4wMTAyIDIuMTE5MDQgMTMuMDQ2NSAyLjA3OTA4IDEzLjA0ODYgMi4wNzQyNkMxMi45NjkxIDIuMTA4NDYgMTIuNTg5OCAyLjQwMzQ0IDEyLjQ4NzEgMi40OTIyM0MxMi40OTc5IDIuNDk1MDcgMTIuNzA2MSAyLjMyNzk4IDEyLjU4NTcgMi40NDYzM0MxMi40NDk2IDIuNTgyODggMTIuNDExNyAyLjU2MTExIDEyLjQwNTEgMi41NjE1N0MxMS43MjE3IDMuMTU4MzEgMTEuMTQ1NiAzLjg5NTk4IDEwLjY0NzMgNC42ODE2OEMxMC42NzM2IDQuNjgyMyAxMC45OTM5IDQuMTY3MzcgMTEuMDA3NiA0LjE2MDJDMTEuMDYxMSA0LjEwNDMzIDEwLjQ5OTYgNC45NTY5NSAxMC40MzYzIDUuMDY2NDVDMTAuNDg5MiA0Ljk4ODA1IDEwLjU0MzEgNC45MDkxIDEwLjU5ODQgNC44MzAxMkMxMC41MzY1IDQuOTg2MTggMTAuMzIxNSA1LjI3NTY2IDEwLjIxOTUgNS40OTIyM0MxMC4xODcxIDUuNTYwODMgMTAuMjY2NiA1LjQzOTU3IDEwLjI2NzQgNS40NDA0N0MxMC4yMzU1IDUuNTIyNjMgMTAuMTYyNyA1LjYzODcyIDEwLjE5NzEgNS41NDEwNkMxMC4xMTI4IDUuNzMwNDUgMTAuMTA5OSA1LjY5OTI4IDEwLjAzNSA1Ljg0MDg2QzEwLjAzMjkgNS44NDU4IDEwLjA3MjggNS43OTUyNSAxMC4wMjEzIDUuOTA3MjdDOS45OTUwNiA1Ljk2MjI4IDkuODU2MzIgNi4yNDQwMSA5Ljg0NjQ4IDYuMjkyMDRDOS44NDI5OSA2LjMxMDAyIDkuOTU4MTkgNi4xODQ3NiA5LjkyODUxIDYuMTQ5NDZDMTAuMTAwNCA1Ljg0ODUzIDkuOTYxMzQgNi4wNDAxNSAxMC4wMjIzIDUuOTIwOTRDMTAuMDMyNSA1LjkwMjY2IDEwLjAyNzUgNS45NTY5NSAxMC4xNzY2IDUuNjUwNDNDMTAuMTgxMSA1LjcyODEyIDkuOTc3NzggNi4wNTc2NSA5Ljk1MjkyIDYuMTIyMTFDOS45MDA5MyA2LjI0OTc2IDEwLjE3MjEgNS43NTQ5IDEwLjE5NjEgNS42NDY1M0MxMC4yMDI1IDUuNzAzNTEgMTAuMjE4MSA1LjYxMzYxIDEwLjI4MDEgNS41MDI5N0MxMC4zNDg1IDUuMzgxMzcgMTAuMzI4MiA1LjQzODQ5IDEwLjM2NDEgNS4zNzQwN0MxMC40NjM4IDUuMTk3NjEgMTAuNDAzIDUuMjU5MTcgMTAuNTA1NyA1LjEyMzA5QzEwLjM2ODEgNS4yMzE4IDEwLjY0NDUgNC44Njk0NCAxMC43MjkzIDQuNzY4NkMxMC42MTg1IDQuOTUxNjcgMTAuNTEyIDUuMTM3MSAxMC40MDkgNS4zMjYyMUMxMC40MTc3IDUuMzE3NDIgMTAuNDI2NiA1LjMwODY2IDEwLjQzNTMgNS4yOTk4NUMxMC40MDcyIDUuMzQ4NTkgMTAuMzgwMSA1LjM5NjAxIDEwLjM1MjMgNS40NDUzNkMxMC4zNTM5IDUuNDM1OTEgMTAuMzU1OCA1LjQyNjEzIDEwLjM1NzIgNS40MTcwNEMxMC4yMzMxIDUuNjg1NTYgMTAuMTgzNCA1LjczNDMyIDEwLjE3MDcgNS43NTY4OEMxMC4wMjc1IDYuMDI0MDQgOS44NzE0OSA2LjM0Njc4IDkuNzQ0OTIgNi42Mjg5NUM5LjcyNzA4IDYuNjcwMTIgOS43NTU4IDYuNjUxODQgOS42MDgyIDYuOTUzMTdDOS41NjA0OCA3LjA1MjI5IDkuNTgzNzcgNi45NTI0IDkuNTM5ODQgNy4wNjQ1QzkuNTI0MjkgNy4yMjM5MSA5LjQ5MTQ3IDcuMjA4MyA5LjQ3NTM4IDcuMjQ4MDlDOS40MjU4NSA3LjM3MjMzIDkuNDExNzEgNy40NDM2NSA5LjQwNjA1IDcuNDU5MDNDOS4zODM4OCA3LjUyMDAzIDkuMzUwMjIgNy42MDk2OSA5LjMyODkgNy42NzI4OUw4Ljg5NTMxIDguOTQ4MjlMOC4xOTEyMSA3Ljc3OTM0QzguMTQyODUgNy43MDA5MSA4LjA3MDU3IDcuNTg4NjEgOC4wMTkzMyA3LjUxMjc0QzguMDE4NjYgNy41MTI4OCA4LjA1MzY3IDcuNTkyNyA3Ljk5NTg5IDcuNDk3MTFDNy45NzQ3MSA3LjQ2MTY2IDcuODI2ODQgNy4xMjQ5OSA3LjYyMjg1IDYuODc3QzcuNjY2MTMgNi45NDQ3IDcuNzEyNSA3LjAxODYzIDcuNzU1NjYgNy4wODc5M0M3LjcwNTM5IDYuOTk5NTggNy4yOTAxOSA2LjQ2MTI0IDcuMzczODIgNi42MDQ1NEM3LjQyODczIDYuNjk0NzkgNy42MDc2MyA2Ljg3MTM1IDcuNTkxNiA2LjkxNzA0QzcuNDc2OTQgNi43MTc2MyA2LjY4NzQxIDUuNzQ1ODIgNi42MjM4MiA1LjY3Mjg5QzYuNjE3NzggNS42NjMyNiA2LjY4MDMgNS43MTYyNSA2LjY2OTcyIDUuNzAxMjFDNi42NjA2MSA1LjY4NzYyIDYuNDczNTMgNS40NzU4IDYuNDUwOTcgNS40NDM0QzYuNDM5NDUgNS40MjU1MiA2LjUyODQxIDUuNTE0NzggNi41MjUxOSA1LjUwMzk1QzYuNTE5NjkgNS40OTExIDYuMjkzNTIgNS4yMjg4NyA2LjI2MzQ3IDUuMjIxNzJDNi4zMjg5MSA1LjI4MjYzIDYuNDg0OTggNS40NjgwNCA2LjM4OTQ1IDUuMzgxODhDNi4zNzcxNiA1LjM3MDYxIDYuMzI4NTggNS4yOTk2OSA2LjMxMzI4IDUuMjg2MThDNi4xNzMwMSA1LjE2MTA0IDYuNTQ4NzkgNS41NzE4MyA2LjYwMzMxIDUuNjM5NjlDNi4zNTk0IDUuMzg1MzggNi4wMTM0NCA0Ljk3MDUyIDUuNzE1NjIgNC43MDEyMUM1LjYxMDMyIDQuNTc3NzIgNS45MDE3OCA0Ljg1NDc4IDUuNzgwMDcgNC43MTc4MkM1LjUzNjAxIDQuNDQ2NzcgNS42ODAzOCA0LjY0MjY5IDUuNjg0MzcgNC42NTMzNkM1LjYwNzQ2IDQuNTk3MjggNS40MjU5NyA0LjMyMzE2IDUuMzg0NTYgNC4zNjcyM0M1LjI4ODk2IDQuMjY5NTQgNS4zMjY5NiA0LjI5MjYgNS4xNzY1NiA0LjE3Mjg5QzUuMTkyOTEgNC4xOTIzNSA1LjIwOTE1IDQuMjExOTEgNS4yMjUzOCA0LjIzMTQ5QzUuMDQ0MzcgNC4xMTU3NSA0Ljc1MTQ1IDMuNzc3MjYgNC43NzcxNCAzLjc4OTExQzQuODYwODIgMy44Mjg2NyA1LjAyNjEgMy45OTcwMiA1LjA0MTc5IDQuMDA5ODFDNS4wNjUxIDQuMDI4MzYgNS4xNzA0NSA0LjAzMjExIDUuMzc4NzEgNC4yOTAwOEM1LjUwNzkzIDQuMzQ3ODggNS4wMDU2MSAzLjkyOTM3IDUuMjQ4ODIgNC4xMDI1OEM1LjA5ODc0IDMuOTY1NDMgNC40NjE2NiAzLjQ1MTU0IDQuMzUwMzggMy40MTUwOEM0LjMzODAyIDMuNDExMDggNC4zNjgzOSAzLjQ3NjY0IDQuMjEzNjcgMy4zNTU1MUM0LjEzOTQ0IDMuMjk3OTIgNC4zMzE3OSAzLjQxNjA4IDQuMzAwNTggMy4zODU3OUM0LjI1MzA4IDMuMzM4OTYgMy44NDI5NCAzLjA3MTE2IDMuMzg5NDUgMi45MDUzMkMyLjkzNjgyIDIuNzI4NCAyLjQ2MjA3IDIuNzAxNSAyLjMxNzE4IDIuNzEwOThDMi4yOTg1MSAyLjcxMTM5IDIuMzA0MzQgMi42OTgyMyAyLjI4NjkxIDIuNjk4MjlIMi4yODU5M0MyLjIxMzY1IDIuNjk4MyAyLjAyNjI5IDIuNzM4ODQgMS45NTQ4OCAyLjc1NDkzQzIuMTIzNTcgMi43MzkxMyAxLjgwMjcxIDIuODIxMzYgMS43OTc2NSAyLjg0NjcyQzEuNzQ4MSAyLjg3ODQ5IDEuNzQyMjcgMi44NTcwMSAxLjcyMjQ1IDIuODcxMTRDMS42NDg0MiAyLjg5Mjg4IDEuNjY0NjggMy4yMjk4MyAxLjY1NTA3IDMuNDM4NTJDMS43MDMwOSAzLjQxODYzIDEuNjk3MjEgMy44MDA5OCAxLjc2NjQgMy45OTQxOEMxLjgxMDA1IDQuMTMwMDYgMS45MjcgNC4zMjg4MSAxLjg3NTc4IDQuMTI3OTdDMS45NjU4NCA0LjM4MjUgMi4wODQ2NyA0LjYyMzMxIDIuMjAxOTUgNC44NTg0NEMyLjIxOTkzIDQuODk0MzkgMi4xODAxNSA0Ljg1MTYxIDIuMjExNzEgNC45MTMxM0MyLjIxNDgxIDQuOTE4NzkgMi4yMzM4MSA0LjkxOTk3IDIuMjYyNDkgNC45NzM2OEMyLjUwOTIyIDUuNDI1MjYgMi4zNjYyIDUuMjIwNzggMi40MDExNyA1LjMxMTU3QzIuNDIxNjIgNS4zNjIzOSAyLjQzNzg5IDUuMzk2NzkgMi40NTA5NyA1LjQyMjg5QzIuMzAxMTIgNS4xNTYxOSAyLjE0Njg2IDQuODU1MjEgMi4xMDcyMiA0Ljc2OTU3QzIuMTAyMjMgNC44NTQ0MSAyLjQxMTQ0IDUuMzY2NzUgMi40ODYxMyA1LjUxNDY5QzIuNDg4NjkgNS41MjAwOSAyLjQ2MDg3IDUuNTEyMjUgMi40NjM2NyA1LjUxNzYyQzIuNDkxNDEgNS41NzQxOCAyLjcwNzkzIDUuOTM3MTggMi42ODYzMiA1Ljg0OTY1QzIuNjc5NTQgNS44MjQ5OCAyLjU4MDU0IDUuNjU1MDkgMi40NzI0NiA1LjQ2MTk2QzIuNTA0OTMgNS41MTE2MSAyLjUwMzggNS40NjMxMiAyLjUwOTU2IDUuNDcwNzVDMi41Nzk0NCA1LjU3NjAxIDIuNzI1OTEgNS44NzY0MiAyLjc3OTEgNS45NzA3NUMyLjc5MTU2IDUuOTkzMDggMi44MDMwOSA1Ljk4NSAyLjgwNTQ2IDUuOTg4MzJDMi44NTU0NSA2LjA3ODY5IDIuNzk3NDEgNi4wNjMzOCAyLjg5MDQyIDYuMTMyODZDMi45NDE3NSA2LjMyMTI1IDIuNzAyNSA1LjgzNTA2IDIuNjk0MTMgNS44ODU3OUMyLjY3ODc5IDUuOTI2MzYgMy4zMjc0OSA2Ljk0MTcgMy4zNzE4NyA2LjkyMDk0QzMuMzcwNTMgNi45MjcxMyAzLjM3NTgzIDYuOTQ0MzQgMy4zODk0NSA2Ljk3NjYxQzMuNDE4NDcgNy4wNDc1NCAzLjYwOTc0IDcuMzI2NCAzLjY1MDE5IDcuMzcxMTRDMy42NTc0NCA3LjM3Nzg4IDMuNjg5ODcgNy4zNTI0NSAzLjY5NzA2IDcuMzYyMzVDMy43MTcwMSA3LjM5MTM1IDMuOTIzOTMgNy43NDkxNSA0LjAzMzk4IDcuODYxMzdDMy45OTA0NyA3Ljc4OTM1IDMuOTQ2ODMgNy43MTcyOSAzLjkwNDEgNy42NDU1NUM0LjE5NDAzIDguMDU5NDcgNC4xNjE5MyA3Ljk4ODE1IDQuMDc0MDIgNy44NDI4MkM0LjA2OTI5IDcuODM1ODggNC4wNjU4IDcuODI3OTggNC4wNjEzMiA3LjgyMTMzQzMuOTkzNDcgNy43MDkxIDMuOTA1NjcgNy41Njc0IDMuOTA3MDMgNy41NjM1MkMzLjkxNTE1IDcuNTU2OTkgNC40MTMyMyA4LjI0NjI2IDQuMjg1OTMgOC4xMzM4M0M0LjI2NTEzIDguMTE0MTIgNC4wNTE2OCA3Ljc4NDUyIDQuMTQyMzggNy45NkM0LjE1ODIzIDcuOTkxMTUgNC4zMTQ5MyA4LjE5NTkgNC4zMjAxMSA4LjIwODA1QzQuMzU0MjggOC4yOTE4NCA0LjAwNjk4IDcuODUyOTMgNC4wMjMyNCA3LjkyNDg1QzQuMTI0MTUgOC4wMjAxOCA0LjIxNDg0IDguMTcxNjMgNC4zMTEzMiA4LjI5MzAxQzQuMzU1MDkgOC4zNDc5OCA0LjM4MjkgOC4zNDk3MiA0LjM4ODQ3IDguMzU2NDlDNC40Njk4MSA4LjQ1ODk3IDQuNDA4MjQgOC40MTMzMSA0LjQzNDM3IDguNDQ4MjlDNC40NDk4NCA4LjQ2ODUxIDQuNjM5MzMgOC42NDczNyA0LjU1NzQyIDguNjQ2NTNDNS4xMDQxIDkuMzAwNiA0LjczNDQ2IDguODA3NzkgNC40MjQ2IDguMzg4NzFDNC41NDA1NCA4LjUwNzkgNC43MjM4IDguNzc1MTYgNC44MTUyMyA4Ljg4Nzc0QzQuODQ3ODcgOC45Mjc4OSA0Ljg0NzA1IDguODkwOCA0LjkwMzEyIDguOTU4MDVDNS4wMTc0OSA5LjA5NzggNS41MjM4MiA5Ljc5ODUyIDUuNjU5OTYgOS45Nzk1NEM1LjU2NzcgOS44NzQ3NCA1LjU3Mjg5IDkuOTIxMzYgNS42NDA0MiAxMC4wMDQ5QzUuNzA3NyAxMC4wODc5IDUuNjc5MDEgOS45OTg3NyA1LjY5NDEzIDEwLjAxMThDNS43MTE1MSAxMC4wMjg2IDYuMDA3NzIgMTAuNDI3OSA2LjA2NTIzIDEwLjQ5MjJDNS44MjA1NCAxMC4yMDQ3IDUuODUyOCAxMC4yODU2IDYuMDUxNTYgMTAuNTM5MUM2LjAxNjc5IDEwLjUwNzEgNS45ODExMyAxMC40NzM3IDUuOTQ3MDYgMTAuNDQyNEM2LjA3MzIzIDEwLjU4NTMgNi4yOTE4NiAxMC45MTY2IDYuMzY3OTYgMTAuOTkyMkM2LjM3OTkzIDExLjAwNDEgNi4zNTg2MSAxMC45NDUzIDYuMzY1MDMgMTAuOTUxMkM2LjQzMDY5IDExLjAxODIgNi42MjMxMSAxMS4yODgxIDYuNjM3NDkgMTEuMjk0QzYuNjUwMjYgMTEuMyA2LjU3NjU2IDExLjE4MTUgNi42MTYwMSAxMS4yMTU5QzYuNjI0MjggMTEuMjIzIDYuNjg2MzMgMTEuMzQ1IDYuNzc0MjEgMTEuNDQwNUM2LjgwNjc0IDExLjQ3NTggNi44MDQ2OCAxMS40NDA3IDYuODEzMjggMTEuNDQ5M0M2Ljg4NDUgMTEuNTIwMyA2LjgyIDExLjQ5NjEgNi45NDUxMSAxMS42Mzg3QzcuMDM2OSAxMS43NDMxIDcuMTI5NDIgMTEuODAxMSA3LjI0MDAzIDExLjk1MDJDNi44Nzg3NCAxMS40NTE0IDcuMTk0NDYgMTEuODU4NCA3LjM3MzgyIDEyLjA1MDhDNy40MDI0IDEyLjA4MTIgNy40MDk3OCAxMi4wMzI0IDcuNTU2NDQgMTIuMjMzNEM3LjE2MDczIDExLjg2OTYgNy42MjU0OCAxMi4zNzIxIDcuNzEzNjcgMTIuNDc1NkM3LjcxODU5IDEyLjQ4MTggNy43MDE2NCAxMi41MDAxIDcuNzQ2ODcgMTIuNTUzOEM3Ljc1MDcxIDEyLjU1ODEgNy43NTg3OSAxMi41NDA5IDcuODAxNTYgMTIuNTg4OUM4LjIwMDUxIDEzLjAzNSA3LjkzNTkzIDEyLjc1NzIgNy45OTY4NyAxMi44NTM2QzguMDIxNSAxMi44OTMxIDguMjM5NTYgMTMuMTA4OSA4LjI4Nzg4IDEzLjE2MzFDOC4yOTk0MiAxMy4xNzYzIDguMjgxNTEgMTMuMTgxNSA4LjMyNTk3IDEzLjIzMTVDOC40MDczNyAxMy4zMjMgOC41MDEzMyAxMy40MDI4IDguNTU0NDkgMTMuNDYxQzguNTYwMjkgMTMuNDY3NSA4LjU0MTgxIDEzLjQ4ODIgOC42NDUzMSAxMy41OTE4QzguNjc2NzcgMTMuNjIzNyA4LjcxOTUyIDEzLjY1OCA4LjY4MTQ0IDEzLjYwMjZDOC41NzMwMiAxMy40NDA0IDguMjc1NDUgMTMuMTY4NCA4LjE0NDMzIDEyLjk3NjZDOC4wMjYyMyAxMi44MDQ0IDguNDU1MiAxMy4yOTQ0IDguNDg4MDggMTMuMzMxMUM4LjQ5NTI1IDEzLjMzOTUgOC4zOTc1OSAxMy4yNDkzIDguNDg1MTUgMTMuMzUzNkM4LjU0MTg5IDEzLjQyMSA4LjY0NzExIDEzLjUwMDQgOC43NDI5NiAxMy41OTQ4QzguODI3NTggMTMuNTM4NCA4LjkyMjIyIDEzLjQ3NTIgOC45NjI2OSAxMy40MjM5QzkuMDI3NzUgMTMuMzQyMSA4Ljk3MzA5IDEzLjMzNjYgOC45NzczNCAxMy4zMjgyQzguOTg0ODMgMTMuMzE1MSA5LjA3Mzc4IDEzLjIxNyA5LjA5OTQxIDEzLjE3NjhDOS4xMjg5MiAxMy4xMzAyIDkuMDk3ODYgMTMuMTM5MSA5LjE0OTIxIDEzLjA2NzRDOS4yNjE3NiAxMi45MDY2IDkuMjk1OTUgMTIuOTM4IDkuMzExMzIgMTIuOTI0OEM5LjQ5NjIzIDEyLjc1OTIgOS4zNzY2NCAxMi43OTY4IDkuNDA4IDEyLjc1MUM5LjQ0NTI3IDEyLjcwMDEgOS45MTQ5MyAxMi4xNzQ3IDkuOTkzOTQgMTIuMDQ5OEM5Ljk2Mjk1IDEyLjEwMjggOS45MzM0MiAxMi4xNTI5IDkuOTAxMTcgMTIuMjA3MUM5Ljk5MjU0IDEyLjE0MjUgMTAuMDI2OSAxMi4wMjQ1IDEwLjA2OTEgMTIuMDU2N0MxMC4wMTcyIDExLjk4NTEgMTAuMjAyNCAxMS44NDc3IDEwLjI0NDkgMTEuNzkyQzEwLjI2MTQgMTEuNzcwMyAxMC4yNDkzIDExLjc2MjQgMTAuMjcwMyAxMS43MzU0QzEwLjM1MzcgMTEuNjI4NyAxMC41Mzk5IDExLjQxNDcgMTAuNTc5OSAxMS4zNTI2QzEwLjc0NDEgMTEuMDk1NSAxMC4yMjIgMTEuNjYzIDEwLjE3NTYgMTEuNzEzOUMxMC4yNTgzIDExLjYxNDcgMTAuNjcxNCAxMS4wNjU0IDEwLjQ0MTIgMTEuMjg3MkMxMC40MDU0IDExLjMyMTggMTAuMzgxIDExLjQxNTIgMTAuMzY1IDExLjQzNzVDMTAuMjU2OSAxMS41ODgyIDEwLjMyMSAxMS40NTI3IDEwLjMwOTQgMTEuNDYyQzEwLjI4OTMgMTEuNDc5IDEwLjI0MDYgMTEuNTkxNyAxMC4yMTU2IDExLjYxNjNDMTAuMjA3OSAxMS42MjM2IDEwLjIyODQgMTEuNTQ5NiAxMC4xMTMxIDExLjY5MTRDMTAuMTUxNiAxMS41OTYzIDEwLjQ3NTggMTEuMjI5NiAxMC41MTQ0IDExLjE2OUMxMC41MjU0IDExLjE1MDEgMTAuMzg3NSAxMS4yMjEgMTAuNzAxOSAxMC45MjQ4QzEwLjY5NDUgMTAuOTI0OSAxMC42ODcgMTAuOTI0OCAxMC42Nzk1IDEwLjkyNDhDMTAuODIyOCAxMC43Mzg2IDEwLjk3MTQgMTAuNTQyOSAxMS4xMTUgMTAuMzUyNkMxMS4xMTA0IDEwLjM4MTggMTEuMDUxOSAxMC41MDQ4IDExLjE0OTIgMTAuMzY5MkMxMS4yMDUzIDEwLjI5MDcgMTEuMTM2OSAxMC4zMjY4IDExLjE0MTQgMTAuMzE5NEMxMS4xODkzIDEwLjI0OTUgMTIuMTMwNyA5LjAxNzQyIDEyLjI5NjcgOC43NzI1QzEyLjM1NTYgOC42ODk0OCAxMi40OTk4IDguNDQzNTIgMTIuNTExNSA4LjQyNTgyQzEyLjU4NDYgOC4zMTk1MyAxMi44NTkgNy45NTY5NyAxMi45MDcgNy44Nzk5M0MxMi45MzczIDcuODMxODcgMTIuODg1IDcuODYwMzMgMTIuOTE0OCA3LjgxOTM4QzEyLjk0MjQgNy43ODE4MSAxMi45MzYzIDcuODM3MDYgMTIuOTQ1MSA3LjgyNjIxQzEzLjAyMTQgNy43MzY3MSAxMy40Nzk3IDYuOTkwNDMgMTMuNjEwMiA2LjgzMDEyQzEzLjUzNzQgNi45MzE5NCAxMy4yMzA3IDcuNDkxMTcgMTMuMjUyNyA3LjQ5MDI4QzEzLjI2MTIgNy40ODM5MSAxMy4zNTg5IDcuMzczMDIgMTMuMzY4IDcuMzQxODRDMTMuNDE2MiA3LjMxMTg4IDEzLjQ1ODMgNy4xMTk4MiAxMy41MjMyIDcuMDQ1OTRDMTMuNTMwNiA3LjAzNzU4IDEzLjUzOTkgNy4wOTYzIDEzLjY0MTQgNi45NTQxNEMxMy42NzY1IDYuOTA0ODEgMTMuNzM1NCA2Ljc1NzcgMTMuODQ5NCA2LjY0MzZDMTMuOTY3MSA2LjQzOTY5IDE0LjYxOTYgNS40NDU1NiAxNC42MTMxIDUuMzUxNjFDMTQuNjA5MiA1LjM1MzE2IDE0LjUxNzkgNS40ODY2MiAxNC41NTc0IDUuMzc5OTNDMTQuNjEwMiA1LjIzNTc1IDE0LjYxNDEgNS4zOTQxNCAxNC43MDQ5IDUuMjQ0MThDMTQuNzIyNCA1LjIxNzUgMTQuOTMyNiA0LjgwNDggMTQuOTM3MyA0Ljc4MTI5QzE0Ljk2MjUgNC42MzIyOCAxNC43NTg4IDQuOTg2NjUgMTQuNzUzNyA0Ljk4MjQ2QzE0Ljc0OTEgNC45NjQ0OSAxNC44OTczIDQuNjU5MjUgMTQuOTA4IDQuNjQyNjJDMTQuOTE3MiA0LjYzMTk1IDE0Ljg0NDMgNC45MTMzNyAxNC45NzY0IDQuNTk4NjhDMTQuOTUyOCA0LjYyOTg3IDE0LjkyODEgNC42NjA5MyAxNC45MDQxIDQuNjkyNDNDMTQuOTYzMiA0LjU0MzEyIDE1LjAwNiA0LjU0OTc1IDE1LjAyNTIgNC41MTY2NEMxNS4wODQ4IDQuNDEyNiAxNS4wNzc0IDQuMjgwNDEgMTUuMjI4MyA0LjEzNzc0QzE1LjI2NzggNC4xMDExMSAxNS4yNTUyIDQuMTg1OTYgMTUuMjYwNSA0LjE4MTY4QzE1LjMxMTEgNC4xMzgzNiAxNS4yNzI0IDQuMDM3MzIgMTUuMzU4MiAzLjk4MDUxQzE1LjM2MzggMy45NzcwOSAxNS4zMTkxIDQuMTc1IDE1LjQ1MjkgMy44NTE2MUMxNS40MzkgMy44NzE0MyAxNS40MjUxIDMuODkyMTIgMTUuNDEwOSAzLjkxMjE1QzE1LjQxODcgMy44NjY0NiAxNS41NDE3IDMuNTIyNzUgMTUuNTU1NSAzLjQ4NDQyQzE1LjYwNTcgMy4zNjI1NyAxNS42MDc1IDMuNDgzNjYgMTUuNjQzNCAzLjM1ODQ0QzE1LjU2NzkgMy40MjM3MSAxNS42NzYxIDMuMDM0MiAxNS43MTA3IDMuMDczMjlDMTUuNjY5MiAzLjAwOTYzIDE1Ljc3NyAyLjcwOTcxIDE1Ljc4MSAyLjYwNTUxQzE1Ljc5MDEgMi41MjI4NyAxNS43NTk5IDIuNDA3OTYgMTUuNzU5NiAyLjM5NjUzQzE1Ljc2MTMgMi4zNzk5NyAxNS44MDIyIDIuMzc4ODUgMTUuODA2NCAyLjM0NzdDMTUuODA4NCAyLjMzMzE1IDE1Ljc1OTcgMi4yNzQ5MSAxNS43OTU3IDIuMjY4NkMxNS44MDMzIDIuMjY2OCAxNS44NTk5IDIuMjI5NDYgMTUuODc3NyAyLjIyMTcyQzE1LjkwOSAyLjIwODI5IDE1Ljg3OTUgMi4yODI3MSAxNS45MTc4IDIuMjc1NDNDMTUuOTU5MSAyLjI1NjI5IDE1LjkwODEgMi4xOTc4OSAxNS45MDggMi4xOTgyOUMxNS45MDczIDIuMTYzNDcgMTUuOTUwNSAyLjEzODA1IDE1Ljk2MzcgMi4xMzA5QzE1Ljk4ODcgMi4xMDU5IDE1Ljk0NTMgMi4wNzQwNyAxNS45NDEyIDIuMDY5MzhDMTUuOTM5NSAyLjA1MTc0IDE1Ljk5MjQgMi4wNTI4OCAxNi4wMDY2IDIuMDM4MTNDMTYuMDI4NyAyLjAxODM4IDE1Ljk4ODcgMS45MzQ2NCAxNi4wMDc2IDEuOTM1NTlDMTYuMDQzNiAxLjkzOTk0IDE2LjA3MTQgMi4wMTIwMyAxNi4wNzQgMi4wMTY2NEMxNi4xMjk3IDIuMDM1NyAxNi4xMjkzIDEuOTQwOTUgMTYuMTE5OSAxLjg5NTU1QzE2LjExOTYgMS44ODI4OSAxNi4xNTcgMS44OTI0MiAxNi4xNTMxIDEuODg1NzlDMTYuMDg2IDEuNzgyMTcgMTYuMDgyMSAxLjk0MjUgMTYuMDI2MiAxLjg5NjUzQzE1Ljk3MTYgMS44NTgwNiAxNi4wNjA2IDEuODYyOSAxNi4wNjgyIDEuODYxMzdDMTYuMDY5MSAxLjg1NzM3IDE1Ljk4ODcgMS44MTEyNSAxNS45NzU0IDEuNzkxMDZDMTUuOTgzOSAxLjc3Njc2IDE2LjIyNzggMS44MzI1NCAxNi4yNDMgMS44MTA1OUMxNi4xNzQ2IDEuNzYwNyAxNi4xMDcxIDEuNzI4NzQgMTYuMDA4NiAxLjY5NTM2QzE2LjAyMzYgMS42NDc2IDE2LjEzMzQgMS43NDA2MyAxNi4xNDE0IDEuNzQzMjFDMTYuMTY4OCAxLjc0ODMyIDE2LjExOTggMS42OTA4OSAxNi4xMjc3IDEuNjc4NzVDMTYuMTMzOSAxLjY3MDM3IDE2LjIzMjYgMS42ODk5MiAxNi4xNjU4IDEuNjMzODNDMTYuMTQyOSAxLjYxNTU0IDE2LjA2MzEgMS42MDc3OSAxNS45NjQ2IDEuNTM5MTFDMTYuMzcyIDEuNjY1MyAxNi4xMjEzIDEuNTI3NzQgMTYuMTEwMSAxLjUwMkMxNi4xMDMzIDEuNDgwMTEgMTYuMzMwOSAxLjUzOTc0IDE2LjA3MTEgMS40MzE2OEMxNi4wOTM1IDEuMzQxMTUgMTYuMDg4NiAxLjQwNDQ4IDE2LjE3MDcgMS40MjM4N0MxNi4yNjM3IDEuNDUyNCAxNi4wOTUgMS4zMTA3MSAxNi4zNzU4IDEuNTEyNzRDMTYuMzk2OSAxLjQ2MjcxIDE2LjEyNjggMS4zMjE3NyAxNi4xMDYyIDEuMzE5MzhDMTYuMDk1IDEuMzExMTkgMTYuMTY2OCAxLjMxNjggMTYuMTQ2MyAxLjMwMDgyQzE1LjkwNzcgMS4xMjYxNiAxNi4wNzc3IDEuMjI4MTIgMTYuMDEzNSAxLjE1MDQzQzE2LjAxMjMgMS4xNDEwNyAxNS43MTY2IDEuMDUyOTEgMTUuOTQ2MSAxLjA5NzdDMTYuMzQxMSAxLjE4Njc3IDE2LjQ1MTcgMS4zNzMyNCAxNi41ODM4IDEuMzA1NzFDMTYuMzYwMyAxLjA0NjY2IDE1LjkzNTkgMS4wMzE0OSAxNS44NDE2IDEuMDE3NjJDMTUuNjg3OSAwLjk5MTMxNyAxNS44NTA3IDAuOTkzOTk0IDE1LjgzNDggMC45ODM0NDJDMTUuODI2OSAwLjk3ODYwNyAxNS42OTc5IDAuOTU5MjQ4IDE1LjcgMC45NTgwNTFDMTUuNjYxNCAwLjkwMjY2NCAxNS44MDQ2IDAuOTE1NDQ0IDE1Ljk4ODEgMC45NzI2OTlDMTYuMTU5NyAxLjAyNDIxIDE2LjM1OTQgMS4xMzUwMyAxNi40NTM5IDEuMTg1NTlDMTYuNDEyOSAxLjE0MzM3IDE2LjM2NjkgMS4xMDI3MyAxNi4zMTcyIDEuMDYzNTJDMTYuMzkzNSAxLjA5NzY5IDE2LjQ2NSAxLjEzNjY1IDE2LjUzMSAxLjE3OTczQzE2LjIxMzUgMC45NjIyNTUgMTYuNTI5NSAxLjE1MjI4IDE2LjY1MjEgMS4xNTE0MUMxNi42OCAxLjE0OTU4IDE2LjQ0NzEgMS4wMTcwMyAxNi43MjQ0IDEuMTYwMkMxNi41NDYyIDEuMDExNDkgMTYuNjE2OCAxLjAzOTcyIDE2LjQxOTcgMC45NTkwMjdDMTYuNDQzMiAwLjkyMDU3NiAxNi44Nzk4IDEuMTQ2NDEgMTcuMDEwNSAxLjMyMzI5QzE2Ljc4OTIgMS4wMzIxNiAxNi42ODU0IDEuMDI3NDUgMTYuNjMyNiAxLjAwNDkzQzE2LjU3MDggMC45ODk3MzYgMTYuNTI5IDAuOTU5MzgxIDE2LjI3MDMgMC44MjIzMDlDMTYuMTYyMiAwLjgyMzg2OCAxNi40MTAyIDAuOTEzMDAyIDE2LjM5MDQgMC45MTUwODJDMTYuMjk2OCAwLjg5ODMzNSAxNi4xNjAyIDAuODAwOTM4IDE1LjkyNzUgMC44MzU5ODFDMTUuODkxNyAwLjg0MzEyMyAxNi4wMjUyIDAuOTEzMjQ5IDE1LjgxMzMgMC44NjkxODRDMTUuNzgyNSAwLjg2Mjc0MyAxNS42NzUgMC44MTA0NjEgMTUuNjczNiAwLjgwNzY2QzE1LjY5MzcgMC43ODA3MyAxNS44MTIzIDAuODA5ODc0IDE1LjgyNiAwLjgwMDgyNEMxNS44Mjc2IDAuNzg4ODgzIDE1LjY4OTkgMC43NzM5MjYgMTUuNjkwMiAwLjc3MTUyN0MxNS42OTE5IDAuNzM1NjkgMTUuODAyNiAwLjc3NDM3OCAxNS43ODk4IDAuNzYxNzYyQzE1Ljc2NzcgMC43MzMwNjIgMTUuMjQwMSAwLjU3NzY2MSAxNS45MzYzIDAuNzA5MDI3QzE1LjM0OTggMC42NTY5NzEgMTUuODQwNyAwLjcxNDI4NiAxNi4wODY3IDAuNzcwNTUxQzE2LjE0NTIgMC43ODM0MTUgMTYuMTY2NyAwLjc2NzIxNCAxNi4yNDg4IDAuNzg4MTI5QzE2LjM0NyAwLjgxMTM1NyAxNi40OTAzIDAuODg5OTgyIDE2LjU0MTggMC45MTYwNTlDMTYuNiAwLjk0OTcwMyAxNi4yOTg5IDAuNjk4NDE4IDE2Ljc2MTUgMS4wMTI3NEMxNi42Njc3IDAuOTA4MDYgMTYuNDgwOSAwLjgwMTM0IDE2LjI5OTYgMC43MzgzMjRDMTYuMTMyMyAwLjY3NzkwOCAxNS45NDkyIDAuNjQwNDkgMTUuODE0MyAwLjYwMDYyOUMxNS41ODQ4IDAuNTMxMDQzIDE1LjY2ODYgMC41MjAyMzIgMTUuODI0IDAuNTMwMzE3QzE2LjAxMDYgMC41NDQwODIgMTYuMjU1OCAwLjYxMzA5NyAxNi4zMDA2IDAuNjI3OTczQzE2LjMyNTMgMC42MzQ2NjEgMTYuMjU0NCAwLjU3OTQ3IDE2LjI3MDMgMC41ODMwNTFDMTYuMjg0NiAwLjU2NTA5MSAxNi44MjczIDAuODQ3MDQ5IDE2Ljg2OTkgMC44ODE4NzlDMTYuOTMyNCAwLjg5NjE2OSAxNi42OTIyIDAuNzU2MDg4IDE2LjY4NTMgMC43Mjk1MzVDMTYuNjg4OCAwLjY3NDY4MSAxNy4zMDc2IDEuMTY5OTEgMTYuOTkgMC44NzQwNjdDMTYuNzc0MyAwLjY1OTE3OCAxNi4yNzIxIDAuNTM2NzY5IDE2LjIzNDIgMC40NTkwMjdaTTkuMzAxNTYgMTQuNDY3OEw5LjMyODkgMTQuNDY4OEM5LjMyNTg5IDE0LjQ1OTkgOS4zMzM2MSAxNC40NjAxIDkuMzQwNjIgMTQuNDU5TDkuMjk3NjUgMTQuNDU4MUM5LjI5OTE2IDE0LjQ2MSA5LjI5OTU3IDE0LjQ2NDYgOS4zMDE1NiAxNC40Njc4Wk04LjE0OTIxIDE0LjQ2SDguMTgyNDJDOC4xODQ5MSAxNC40NTcyIDguMTg3NiAxNC40NTM0IDguMTkxMjEgMTQuNDQ5M0g4LjE1OTk2QzguMTUxNDkgMTQuNDU3NSA4LjE0OTI3IDE0LjQ2MTIgOC4xNDkyMSAxNC40NlpNOS4yNzgxMiAxNC40MTEyQzkuMjgyODYgMTQuNDIxIDkuMjg1MSAxNC40Mjk5IDkuMjkwODEgMTQuNDQ1NEw5LjM1NDI5IDE0LjQ0NjNDOS4zNTIzMyAxNC40NTAxIDkuMzMzNyAxNC40MzQ4IDkuMzI2OTUgMTQuNDI2OEM5LjMyMjUyIDE0LjQyMTIgOS4zMTk1OSAxNC40MTU3IDkuMzE3MTggMTQuNDExMkg5LjI3ODEyWk04LjE4ODI4IDE0LjQyMTlDOC4xODIyIDE0LjQyODMgOC4xNzYxNCAxNC40MzMgOC4xNzE2NyAxNC40Mzc1SDguMjAxOTVDOC4yMTA1MiAxNC40Mjc3IDguMjIwNzYgMTQuNDE1NyA4LjIzMjIyIDE0LjQwMjRIOC4yMDU4NUM4LjE5ODU2IDE0LjQxMDEgOC4xOTMyOSAxNC40MTY5IDguMTg4MjggMTQuNDIxOVpNOC4xMjQ4IDE0LjQzNzVIOC4xNDMzNUM4LjE0Nzg4IDE0LjQyNzUgOC4xNTQzNSAxNC40MTMyIDguMTYwOTMgMTQuNDAxNEg4LjE0ODI0QzguMTM1NDMgMTQuNDE4IDguMTE4NTMgMTQuNDM5NiA4LjEyNDggMTQuNDM3NVpNMTEuMDgzOCAxNC4wODRDMTEuMDc0NyAxNC4wNzIgMTAuODk4MyAxNC4yNTQ2IDEwLjkwMjEgMTQuMjg4MUMxMC45MzI2IDE0LjI1MjYgMTEuMDg2IDE0LjA5NSAxMS4wODM4IDE0LjA4NFpNOC4xMTc5NiAxMy4wODAxQzguMDg5MzYgMTMuMDc3IDguMjQxOTMgMTMuMjQzMyA4LjI0Mzk0IDEzLjI0ODFDOC4yNDc4NiAxMy4yNTcxIDguMjI4NjggMTMuMzE3NSA4LjI0MDAzIDEzLjMzNEM4LjI1NjY5IDEzLjM1NzMgOC40NDI4MyAxMy41NzU4IDguNTc4OSAxMy43MzgzQzguNTg1OTMgMTMuNzMwNiA4LjU5MjI4IDEzLjcyNDQgOC41OTY0OCAxMy43MTk4QzguNjEwMTcgMTMuNzE4IDguNjAzOTggMTMuNzI5OSA4LjU4ODY3IDEzLjc1QzguNTk4MzMgMTMuNzYxNiA4LjYwNzAzIDEzLjc3MzQgOC42MTYwMSAxMy43ODQyQzguNjIzMjIgMTMuNzcyIDguNjI4NDggMTMuNzYwNiA4LjYzMTYzIDEzLjc0OTFDOC42MDg2OCAxMy43MTczIDguNTkzOTYgMTMuNzA2OCA4LjU4MTgzIDEzLjcwMzJDOC41NTg3OCAxMy43MjMgOC41NTc4NCAxMy43MTY1IDguNTY3MTggMTMuNjk3M0M4LjU2MzU1IDEzLjY5NjggOC41NjA2NCAxMy42OTc5IDguNTU4MzkgMTMuNjk1NEM4LjUyNjc2IDEzLjY1NzkgOC40NzQ0OCAxMy41NjQzIDguNDA5OTYgMTMuNDk2MUM4LjQ3MyAxMy41NTY4IDguNTI1NjcgMTMuNjA1MSA4LjU4NzY5IDEzLjY2NDFDOC41ODk2OCAxMy42NjE0IDguNTkyMzggMTMuNjU5MSA4LjU5NDUzIDEzLjY1NjNDOC40Njc1NCAxMy40OTYyIDguMTM4MzYgMTMuMDg3MiA4LjExNzk2IDEzLjA4MDFaTTguNjA2MjQgMTMuNjgxN0M4LjYxNDM1IDEzLjY4OTQgOC42MjMxMyAxMy42OTY5IDguNjMxNjMgMTMuNzA1MUM4LjYyODI3IDEzLjY5NzkgOC42MjMxMiAxMy42OTA3IDguNjE2MDEgMTMuNjg0NlYxMy42ODM2QzguNjE0MjMgMTMuNjgxNCA4LjYxMjA4IDEzLjY3OTIgOC42MTAxNSAxMy42NzY4QzguNjA4NzggMTMuNjc4MyA4LjYwNzcyIDEzLjY4MDEgOC42MDYyNCAxMy42ODE3Wk05LjA4NzY5IDEzLjAwMUM5LjA5NjA0IDEyLjk5NDIgOS4yMzY0MSAxMi43ODU3IDkuMjA5NzYgMTIuODkyNkw5LjE4NTM1IDEyLjkzMTdDOS4xNDY2NiAxMi45ODMxIDkuMDczNTYgMTMuMDYxNyA5LjA0NTcgMTMuMDg3OUM5LjA0MDA2IDEzLjA5MyA5LjAzMzM0IDEzLjA0NTIgOC45NzkyOSAxMy4xMTMzQzguOTM3NDcgMTMuMTY2NiA5LjAzMDI4IDEzLjExMzggOC45NDAyMyAxMy4yMTFDOC44NTA2NyAxMy4zMDc0IDguOTQ0OTEgMTMuMTU1OSA4LjkzNjMyIDEzLjE2MzFDOC45MjMxNyAxMy4xNzUgOC44MDYwNiAxMy4zMzgyIDguNzk0NzIgMTMuMzE4NEM4Ljc4NjA1IDEzLjMwNDYgOC45MzEzNiAxMy4xNDk1IDguOTY2NiAxMy4xMDI2QzkuMDA5ODcgMTMuMDQ0NiA4LjkzMzUxIDEzLjA5NDQgOS4wMTY0IDEzLjAwNDlDOS4wNjkyOSAxMi45NDc3IDkuMDc1NjQgMTMuMDExNCA5LjA4NzY5IDEzLjAwMVpNOS41NTc0MiAxMi43NTNDOS41MjQ4MiAxMi43ODAzIDkuMzU0ODEgMTMuMDA3NSA5LjQyNTU4IDEyLjk0NTRDOS40ODY4MiAxMi44OTE5IDkuNjA4MjkgMTIuNzExNSA5LjU1NzQyIDEyLjc1M1pNOS41NzIwNiAxMi42NTQzQzkuNTU1MTkgMTIuNjcyNCA5LjI5MjYyIDEyLjk2NjMgOS4zNjUwMyAxMi45MjA5QzkuMzkyNjIgMTIuOTAyNyA5Ljg0NDgzIDEyLjM2OSA5LjU3MjA2IDEyLjY1NDNaTTguMDIzMjQgMTIuODA2N0M3Ljk3MDQ5IDEyLjcxMDEgOC4yMDQ2MyAxMi45ODgyIDguMTA3MjIgMTIuOTA2M0M4LjEwMjc2IDEyLjkwMjMgOC4wMjg1NCAxMi44MTQyIDguMDIzMjQgMTIuODA2N1pNNy43NjI0OSAxMi42NDI2QzcuNzg1NiAxMi43MDE2IDcuODkyMDQgMTIuODIzNSA3Ljg3Njc1IDEyLjc3MzVDNy44NzU0NCAxMi43NjkgNy43OTAzNiAxMi42NTE3IDcuNzYyNDkgMTIuNjQyNlpNOS42OTkwMiAxMi43NUM5LjY5OTUxIDEyLjc3MDcgOS43NDA4NiAxMi43MTA5IDkuNzc4MTIgMTIuNjc1OFYxMi42NzY4QzkuODIwMiAxMi42MzczIDkuOTI3ODIgMTIuNTIzNiA5Ljk4MDI3IDEyLjQyMTlDOS44ODM5IDEyLjUzNDggOS43OTAwOSAxMi42NDQ0IDkuNjk5MDIgMTIuNzVaTTkuNzYyNDkgMTIuMjEyOUM5Ljc0MjE2IDEyLjI3ODggOS42MDc0MyAxMi40MTM1IDkuNTQyNzcgMTIuNDg1NEM5LjU2NDQ3IDEyLjQyNiA5LjY5ODY1IDEyLjI3NzggOS43NjI0OSAxMi4yMTI5Wk03LjU1OTM3IDEyLjM2NTNDNy41MzkyMSAxMi4zMjMxIDcuNDM3MTQgMTIuMjQwNyA3LjQ3MjQ2IDEyLjMxMDZDNy40OTg3OCAxMi4zNDYgNy41NTgwNyAxMi4zNjg1IDcuNTU5MzcgMTIuMzY1M1pNMTAuMDk5NCAxMi4yNDYxQzEwLjI0MjYgMTIuMTU1NiAxMC4xNDE5IDEyLjE3MjMgMTAuMDM4OSAxMi4yNzA2QzEwLjAyOTggMTIuMzE4OCAxMC4wNzYgMTIuMjYxIDEwLjA5OTQgMTIuMjQ2MVpNNy4yNDM5NCAxMi4wODMxQzcuMjUyODcgMTIuMDk2MiA3LjQxMDk4IDEyLjI5NTEgNy40MTk3MiAxMi4yODQyQzcuMzg1MzkgMTIuMjI3NyA3LjE2Mzc0IDExLjk1OTUgNy4yNDM5NCAxMi4wODMxWk05Ljk5Nzg1IDEyLjEyN0M5Ljk3NTIgMTIuMTQ0OCA5Ljg4NDk0IDEyLjI2NjQgOS44OTUzMSAxMi4yNzQ1QzkuOTIwODMgMTIuMjc4MSAxMC4wMzQzIDEyLjA5OSA5Ljk5Nzg1IDEyLjEyN1pNOS44NzE4NyAxMS45Nzg2QzkuODQyNDQgMTIuMDI5MSA5Ljg2NzI2IDEyLjA1MjQgOS44MjEwOSAxMi4xMDI2QzkuNjczMTEgMTIuMjY0MSA5Ljc2ODQ0IDEyLjEyMjMgOS44NzE4NyAxMS45Nzg2Wk0xMC4yMTA3IDEyLjE2NTFDMTAuMzQ0OSAxMi4wNjU1IDEwLjMxMTUgMTEuOTg3OSAxMC4yMzMyIDEyLjA4MzFDMTAuMjAyNyAxMi4xMjAxIDEwLjE5MTcgMTIuMTc5IDEwLjIxMDcgMTIuMTY1MVpNNy4xMjk2OCAxMS44NjUzQzcuMTYwMDcgMTEuOTMzMSA3LjMwODM4IDEyLjA3MTMgNy4yODEwNSAxMi4wMjY0QzcuMjU5MjQgMTEuOTkyMiA3LjA5OTk2IDExLjc5ODUgNy4xMjk2OCAxMS44NjUzWk0xMC4wODA5IDExLjcwOUMxMC4xNDIzIDExLjY3MjUgMTAuMDA3OSAxMS44MjI1IDEwLjAwNjYgMTEuODI2MkMxMC4wMDYyIDExLjgzNDMgMTAuMTQ3MyAxMS43OTQyIDkuOTE1ODEgMTEuOTg5M0M5Ljg4MjA3IDEyLjAxNzcgOS45NjE5NiAxMS44ODQ5IDkuOTUxOTUgMTEuODkxNkM5LjkyNjY4IDExLjkxMzIgOS45MDc3OSAxMS45MzE2IDkuODk0MzMgMTEuOTQ3M0M5Ljk3NjU4IDExLjgzNDkgMTAuMDY3NyAxMS43MTY5IDEwLjA4MDkgMTEuNzA5Wk0xMC4zODk0IDExLjgyMDRDMTAuNDA2NSAxMS43NzA5IDEwLjI0MzMgMTEuOTU2MiAxMC4yMzYxIDExLjk2ODhDMTAuMTkxNyAxMi4wNDY1IDEwLjM1NTEgMTEuOTE3OCAxMC4zODk0IDExLjgyMDRaTTcuMDMxMDUgMTEuNzcwNkM2LjkxOTE4IDExLjY3NzEgNy4xMTIyMyAxMS44OTkzIDcuMTc3NTMgMTEuOTc1NkM3LjE5MzQxIDExLjk3MDkgNy4wMzkyMiAxMS43Nzc3IDcuMDMxMDUgMTEuNzcwNlpNMTAuMTUwMiAxMS43NDQyQzEwLjE2NyAxMS43NDg2IDEwLjAyMDMgMTEuOTUyOCA5Ljk4MDI3IDExLjk0MDVDMTAuMDE1NiAxMS45MDE2IDEwLjEzODQgMTEuNzQzMSAxMC4xNTAyIDExLjc0NDJaTTEwLjcyMTUgMTEuNDk5MUMxMC42OTcyIDExLjUxMzMgMTAuNTQ3NyAxMS43Mzk1IDEwLjUzODkgMTEuNzQ3MUMxMC41MjUgMTEuNzU5NiAxMC41NTM4IDExLjY3NDQgMTAuNDY5NSAxMS43ODgxQzEwLjQ4MzMgMTEuNzg3OCAxMC40NTMgMTEuODcxNyAxMC40NjQ2IDExLjg2MzNDMTAuNTAzNCAxMS44MzE2IDEwLjc4NzQgMTEuNDYyOSAxMC43MjE1IDExLjQ5OTFaTTEwLjQ5ODggMTEuNjgxN0MxMC41MDQxIDExLjY3MTYgMTAuNDIxMiAxMS43MDYzIDEwLjQwMjEgMTEuNzU2OUMxMC4zODgxIDExLjc5NTMgMTAuNDc0NyAxMS43MjIyIDEwLjQ5ODggMTEuNjgxN1pNNi41MTU0MiAxMS4wMzgxQzYuNTg5MzUgMTEuMDg4MSA2Ljg5NDYyIDExLjQ4ODEgNi44MzE4MyAxMS40NDczQzYuNzgxOTYgMTEuNDE1NSA2LjU1NjE1IDExLjExNjggNi41MTU0MiAxMS4wMzgxWk0xMC44MjUgMTAuODA5NkMxMC44MDI3IDEwLjgwMzMgMTAuNjMxNyAxMS4wNTI5IDEwLjU3NzkgMTEuMTA1NUMxMC41NzQxIDExLjE3MjMgMTAuNzEwMiAxMC45NDUyIDEwLjc0NjkgMTAuOTEzMUwxMC43MzcxIDEwLjk4NTRDMTAuNzM5IDExLjAwNDkgMTAuNzU5NyAxMC45ODY3IDEwLjg0MDYgMTAuODMyMUMxMC43MjExIDEwLjk2OCAxMC44MjkzIDEwLjgxNjIgMTAuODI1IDEwLjgwOTZaTTEwLjg2ODkgMTAuNzYyN0MxMC45NjA3IDEwLjY0MSAxMC44NDY5IDEwLjY5MTEgMTAuODA3NCAxMC43ODAzQzEwLjgwNTUgMTAuNzg1NyAxMC44NjIzIDEwLjc3MDcgMTAuODY4OSAxMC43NjI3Wk02LjEzNTU0IDEwLjUxODZDNi4xNjk1MyAxMC41NjY2IDYuMjgxMTEgMTAuNjkwOCA2LjI2MjQ5IDEwLjY5MjRDNi4yMDI2MyAxMC42MjM3IDYuMTM3NDUgMTAuNTU2NSA2LjEzNTU0IDEwLjUxODZaTTYuMDA5NTYgMTAuNTgwMUM1Ljk3NzAyIDEwLjUyOTUgNS45ODE5OCAxMC41MDMzIDUuOTYwNzQgMTAuNDg0NEM1Ljk1MzM2IDEwLjQ3ODYgNS45MzcxOSAxMC40ODgyIDUuOTEzODYgMTAuNDY2OEM1Ljk0NSAxMC41MDM2IDUuOTc3NzIgMTAuNTQyNiA2LjAwOTU2IDEwLjU4MDFaTTE0LjU5MzUgOS44ODg3MUMxNC41NzE0IDkuOTY3MDcgMTQuMzM1MSAxMC4yMTMyIDE0LjM2MjEgMTAuMTU4MkMxNC4zNzAzIDEwLjE0MzkgMTQuNTk3MyA5Ljg1NzM3IDE0LjU5MzUgOS44ODg3MVpNNS41MTY0IDkuODU1NTFDNS40NTUwOSA5Ljc1OTY1IDUuMzE1MzYgOS42MDE3OCA1LjM2MzA4IDkuNjg5NUM1LjM3MzUyIDkuNzA4NyA1LjUwMzUgOS44NTU1MiA1LjUxNjQgOS44NTU1MVpNMTEuNjYxOSA5LjY4NzU0QzExLjU5NzUgOS43NDI0OSAxMS41MjQ3IDkuODc0NjcgMTEuNTY4MiA5LjgzNzkzQzExLjU3OTEgOS44Mjc5NCAxMS42NzU5IDkuNjkyMzMgMTEuNjYxOSA5LjY4NzU0Wk0zLjEyMjg1IDkuMzk0NTdDMy4yMDgyNyA5LjUxMjY1IDMuMzU2NTYgOS41OTUyNCAzLjI0Mzk0IDkuNDUzMTdDMy4yMzE1IDkuNDM3OTkgMy4xMjI2IDkuMzc1NyAzLjEyMjg1IDkuMzk0NTdaTTUuMjQwMDMgOS41MTM3MUM1LjIwNjc1IDkuNDYwMDEgNS4wNzUwOCA5LjI5Njc2IDUuMTIwODkgOS4zNzc5N0M1LjE0MDY5IDkuNDEzMDYgNS4yMjEwNyA5LjUxMDQ2IDUuMjQwMDMgOS41MTM3MVpNMTIuNjAwNCA4LjM4MzgzQzEyLjU2MzUgOC40NTIzNiAxMi4yOTQ1IDguNzk2NDYgMTIuMzAyNSA4LjgwOTYxQzEyLjMxMzMgOC44MjMxNSAxMi41OTkyIDguNDIzOCAxMi42MDA0IDguMzgzODNaTTIuMzI1OTcgOC4yMzI0NkMyLjMzMjkyIDguMjQ3OTYgMi4yOTMyOSA4LjI2NjIgMi4yOTg2MyA4LjI4MzI1QzIuMzAxMjIgOC4yOTE4IDIuNDYzODcgOC41MTQwNyAyLjQ4MDI3IDguNTQ1OTRDMi40ODQ4NiA4LjU1NTE0IDIuNDg3NzcgOC41NjMwMSAyLjQ5MDAzIDguNTY4NEMyLjQ3ODgzIDguNTI2MzYgMi42MTMyNiA4LjczMjk1IDIuNTk2NDggOC43MzUzOUMyLjU4ODIyIDguNzMzNjEgMi41MDIzIDguNTk2NDkgMi40OTY4NyA4LjU4NTk4QzIuNDk1ODUgOC41ODM2NCAyLjQ5NDcxIDguNTgxMSAyLjQ5Mzk0IDguNTc5MTRDMi40OTc0OCA4LjYxNjUyIDIuMTg1OSA4LjEzMDExIDIuMjMzMiA4LjI0OTA3QzIuMTMxOTggOC4xMTQ1MyAyLjI3NjA5IDguMjQ4NDQgMi4xOTgwNCA4LjE0OTQ2QzIuMTcxNTMgOC4xMTU2NiAyLjEwNTg0IDguMTA4NDkgMi4wMDk1NiA3LjkwNDM0VjcuOTAzMzZDMS45ODIwNCA3Ljg0NDcgMi4wMjk2OCA3Ljg5OTc4IDIuMDI4MTIgNy44ODg3MUMyLjAyNzgzIDcuODg0OTggMS45MzkzOCA3LjY5MjA4IDIuMDMzOTggNy44Mzc5M0MyLjE3NTY1IDguMDU0NjkgMi4wMTUyOCA3Ljg3OTYyIDIuMDg3NjkgNy45OTcxMUMyLjA5ODY1IDguMDE0NDIgMi4yNTY5NSA4LjIxNjEzIDIuMjU1NjYgOC4yMDIxOUMyLjI1NTM3IDguMjAwNDcgMi4yMDg3NSA4LjEzNjQ4IDIuMjAzOSA4LjEyNDA3QzIuMTg1NjMgOC4wNzc1OSAyLjIxMDQ5IDguMDg5MDYgMi4yMDc4MSA4LjA4MzA1QzIuMTk2OTcgOC4wNjM1IDEuOTU2MDYgNy43MjYzNyAxLjk0MzE2IDcuNjU5MjJDMS45MzkzNCA3LjY0MTc0IDIuMzEwOTMgOC4yMDQ5MiAyLjMyNTk3IDguMjMyNDZaTTIuNDUzOSA4LjMzODkxQzIuNDk2OTQgOC40NTgzMiAyLjYwOTIgOC42MjU4MiAyLjYxMzA4IDguNTYzNTJDMi40ODcxMiA4LjM3NTM4IDIuNjAxNzQgOC42MDcxMiAyLjQ1MzkgOC4zMzg5MVpNNC4zMTQyNSA4LjE3Mjg5QzQuMjU2MjIgOC4wNTYxNyA0LjUxMjI1IDguNDE5OCA0LjQxMjg4IDguMzEzNTJDNC40MDc5NCA4LjMwODI1IDQuMzE4MDYgOC4xODAwMiA0LjMxNDI1IDguMTcyODlaTTIuMDkxNiA3LjY4MDcxQzIuMDExNDEgNy41ODMyMSAyLjE0NzIgNy44NDI3NCAyLjE4NTM1IDcuODc3OTdDMi4yMDMxOCA3Ljg5MzYxIDIuMTI2ODkgNy43MjQwNyAyLjA5MTYgNy42ODA3MVpNOC4yMzgwOCA3LjcwMTIxQzguMTkyMjkgNy42MjA1IDguMTg0IDcuNjQyNTEgOC4xODczIDcuNjQ5NDZDOC4yMTc5NCA3LjcwODU3IDguMjg5MTggNy43OTI5NSA4LjIzODA4IDcuNzAxMjFaTTEuMjA3ODEgNi40MjY4QzEuMjE0NjUgNi40Mzc0OSAxLjI5MTU2IDYuNjE0ODMgMS4zMzY3MSA2LjY5MzRDMS40NzIxNyA2LjkyODc5IDEuNDYwNTUgNi44NTc2MyAxLjQ2ODU1IDYuODcxMTRDMS40Nzc1OSA2Ljg4NjEgMS41NDg3NSA3LjA0NTQ3IDEuNTk3NDUgNy4xMjc5N0MxLjcyMDczIDcuMzM2NDcgMS43ODI3NCA3LjQxNDA0IDEuOTM1MzUgNy43MDIxOUMxLjgyNTA5IDcuNTUxMDYgMS44NDgxMiA3LjY1NjIgMS43NTA3OCA3LjQ3MzY4QzEuNzYzNDEgNy40ODYwOSAxLjc3NjE4IDcuNDk4MzggMS43ODg4NiA3LjUxMDc5QzEuNjMxMDYgNy4yNjg2MiAxLjQ3MTM5IDYuOTQ4NDEgMS4zMTEzMiA2LjY1NDM0QzEuMjY5MDcgNi41NzY3MyAxLjI5NDA0IDYuNjc5ODYgMS4yNDQ5MiA2LjU3MzI5QzEuMjA1NSA2LjQ4NzUgMS4xNzkzIDYuMzg0ODYgMS4yMDc4MSA2LjQyNjhaTTMuNjk5MDIgNy4yODQyMkMzLjcyMDQ1IDcuMjk0NjkgMy44ODYzNyA3LjUxMTQ5IDMuODc3NzMgNy41MzMyNUMzLjg2NTY1IDcuNTY0NDEgMy43MjUyOSA3LjMyNzc2IDMuNjk5MDIgNy4yODQyMlpNNy45MzA0NiA3LjQwNjI5QzcuNTc4NiA2LjkxMjQyIDcuNTc3OTQgNi44MjA1MyA3Ljg3NDggNy4yODYxOEM3Ljg3ODYgNy4yOTIyNyA3Ljk1NjY4IDcuNDM1NDcgNy45MzA0NiA3LjQwNjI5Wk0xMy4zNjggNy4zNDE4NEMxMy4zNiA3LjM0Njg0IDEzLjM1MjEgNy4zNDc4NyAxMy4zNDM1IDcuMzQyODJDMTMuMzY1IDcuMzMwMTEgMTMuMzcwOSA3LjMzMTc4IDEzLjM2OCA3LjM0MTg0Wk02Ljg2MDE1IDUuODcyMTFDNi44OTA2NSA1LjkwNzUzIDYuODczOTUgNS44NjIxIDYuOTA3MDMgNS45MDIzOUM3LjAxNjg0IDYuMDM2NzIgNy4xMDEzOSA2LjE2MjE2IDcuMTk5OTkgNi4yODkxMUM3LjIwODg1IDYuMzAwNDYgNy4xNDk1NCA2LjIwNTc2IDcuMjI0NDEgNi4zMDI3OEM3LjIzNDYzIDYuMzE2MDYgNy4yOTU4NyA2LjQyMTcxIDcuMzg0NTYgNi41MzYxOEM3LjYyMDk4IDYuNzcxNjIgNy43MjEzOSA2Ljk5MjY3IDcuOTY5NTMgNy4zMjkxNEM3Ljk2MDg2IDcuMzA2ODMgNy44MDIxNSA3LjA1Mjk3IDcuNzg5ODQgNy4wMzUyQzcuNTk3NzcgNi43NDIxMSA3LjIyNTMyIDYuMjQyODYgNi45OTQ5MiA1Ljk2QzYuOTM2MDUgNS44ODY5NyA2Ljk1NjE0IDUuOTI4NDggNi45MzA0NiA1Ljg5NzVDNi45MTAxMSA1Ljg3MzAyIDYuOTQ4NjQgNS44ODg2MyA2Ljg3Njc1IDUuODEyNTRDNi44NDI0NCA1Ljc3NjI4IDYuOTIyNDUgNS45MDY4IDYuODk4MjQgNS44ODM4M0M2Ljg4MjM4IDUuODY4MzEgNi44MTcyNSA1Ljc3NjY1IDYuNzg4ODYgNS43NTI5N0M2Ljc4Mjc3IDUuNzQ5NTYgNi44MzkxNyA1Ljg0NzY5IDYuODYwMTUgNS44NzIxMVpNMy4yNTc2MSA2LjcyNTYzQzMuMDg3MDEgNi40MTY4NCA0LjAyNTA3IDcuODUwMTYgMy40MzkyNSA3LjA0Nzg5QzMuNDcyNDkgNy4wODE1OSAzLjUwNjI3IDcuMTE1NzEgMy41Mzk4NCA3LjE0OTQ2QzMuNDc2NDMgNy4wNDE5NiAzLjM4OTI3IDYuOTE1MjUgMy4zNzM4MiA2LjkxODAxQzMuMzc0MTYgNi45MTQ0NSAzLjM3MjM2IDYuOTA4MDUgMy4zNjg5NCA2Ljg5ODQ4QzMuMzY1MSA2Ljg4ODMxIDMuMjg1MjQgNi43Nzc4OCAzLjI1NzYxIDYuNzI1NjNaTTguMTUyMTQgNy4yNDAyOEM4LjE1MDU5IDcuMjQ0NCA4LjE0OTc5IDcuMjQ4ODIgOC4xNDgyNCA3LjI1Mjk3TDguMTU4IDcuMjUxMDJDOC4xNTk2IDcuMjQ2OSA4LjE2MjI5IDcuMjQzMjggOC4xNjM4NiA3LjIzOTNMOC4xNTIxNCA3LjI0MDI4Wk05LjI1NDY4IDcuMTM2NzZDOS4yNTY5NSA3LjE0MDczIDkuMjU5MzIgNy4xNDQ1OCA5LjI2MTUyIDcuMTQ4NDhMOS4yNzMyNCA3LjE0NzVDOS4yNzA4MSA3LjE0MzM0IDkuMjY3ODYgNy4xMzg5OCA5LjI2NTQyIDcuMTM0ODFMOS4yNTQ2OCA3LjEzNjc2Wk03LjI4NjkxIDYuNDI3NzhDNy4yNzM1NyA2LjQyOTQyIDcuNDAwODEgNi41ODYwMyA3LjQyMjY1IDYuNTk2NzJDNy4zOTYyOCA2LjU2MDU3IDcuMjkyOTggNi40Mjk3MiA3LjI4NjkxIDYuNDI3NzhaTTkuNzczMjQgNi4zODM4M0M5Ljc4MDcyIDYuMzQ2MTIgOS42OTgxMyA2LjUxODYgOS42Nzk0OSA2LjU3MjMxQzkuNjgyMTggNi41OTI2OSA5Ljc3Mjk4IDYuMzg2NTkgOS43NzMyNCA2LjM4MzgzWk05Ljc0MTAxIDYuNTMyMjdDOS43NDE5MyA2LjU0NjQ2IDkuODM0NTEgNi4zNTU5NyA5LjgyOTg4IDYuMzM4OTFDOS44MDkzOCA2LjM4MzM4IDkuNzQxODEgNi41MTcxNCA5Ljc0MTAxIDYuNTMyMjdaTTcuMTQ5MjEgNi4yNTk4MUM3LjI0MTg4IDYuNDExOTcgNy4xMzgzNiA2LjI0NjI2IDcuMTI0OCA2LjI2Mjc0QzcuMTk3MjMgNi4zNTU2NSA3LjM4MDk5IDYuNjAyMDIgNy4yNzEyOCA2LjQyMjg5QzcuMjQ5MTEgNi4zODY5OSA3LjE4Mjg1IDYuMzA1MSA3LjE0OTIxIDYuMjU5ODFaTTEzLjk5MzkgNi4yNDMyMUMxNC4wNzgzIDYuMTM4NjggMTQuMDgzMSA2LjI2NDU1IDE0LjAwMDggNi4zNDI4MkMxMy45OTAzIDYuMzUxNzUgMTMuODggNi4zODQwNiAxMy45OTM5IDYuMjQzMjFaTTEuMTc3NTMgNi4xMzI4NkMxLjE4Mjc4IDYuMTQ3MTcgMS4yNjgzNiA2LjMwNTA5IDEuMjc1MTkgNi4yOTQ5NkMxLjI0OTE1IDYuMjMyNjYgMS4xNDIwMiA2LjAzOTI0IDEuMTc3NTMgNi4xMzI4NlpNMTAuNDQzMiA1LjAwNjg4QzEwLjQwNTMgNS4wNTg2NiAxMC4zMDkyIDUuMjUyNjYgMTAuMjk4NiA1LjI5ODg3QzEwLjI5MjMgNS4zMDUgMTAuMjc4NSA1LjMyMzk2IDEwLjI1NDcgNS4zNTg0NEMxMC4yMDQ2IDUuNDAwMzIgOS40Mzk2MyA2LjkzODcyIDkuOTc0NDEgNS45MTQxMUM5Ljk5MDkxIDUuODgzNDggOS45NTc4NiA1LjkyMDgxIDEwLjAyNjIgNS43OTMwMUMxMC4wMzA4IDUuNzg0NDcgMTAuMDQyMSA1Ljc4NDMgMTAuMDU2NCA1Ljc1Nzg2QzEwLjA5IDUuNjkzNiAxMC4yNjgyIDUuMzc2ODUgMTAuMjk4NiA1LjMwOTYxQzEwLjMwMDUgNS4zMDk5NiAxMC4zMDQyIDUuMzA2NiAxMC4zMTAzIDUuMjk4ODdDMTAuMzY1NCA1LjIyNzg1IDEwLjQ3MzIgNC45NjQwOCAxMC40NDMyIDUuMDA2ODhaTTguNjIxODcgNi4xNjYwNkM4LjYzMDIgNi4xNzg3OCA4LjYzODg4IDYuMTkxMzQgOC42NDcyNiA2LjIwNDE0QzguNjUzMjYgNi4xOTE2OSA4LjY1OTc4IDYuMTc5NDggOC42NjU4MSA2LjE2NzA0QzguNjU1NjQgNi4xNjAwNCA4LjY0MDg4IDYuMTQ5NjQgOC42MzI2MSA2LjE0MjYyQzguNjI5IDYuMTUwNDIgOC42MjU0NyA2LjE1ODI1IDguNjIxODcgNi4xNjYwNlpNNy4wMDc2MSA2LjExMTM3QzcuMDM5NDMgNi4xNDk3NyA3LjExMTc2IDYuMjAyODMgNy4wNTE1NiA2LjEyMzA5QzcuMDM0NDUgNi4xMTI1NCA2LjkzNzAyIDYuMDI1NiA3LjAwNzYxIDYuMTExMzdaTTguNjExMTMgNi4xNDk0NkM4LjYxNDIxIDYuMTQzMTcgOC42MTc4MSA2LjEzNzE2IDguNjIwODkgNi4xMzA5QzguNTUyIDYuMDQwMzkgOC41NDkzNiA1Ljk5NTQ5IDguNTQzNzQgNS45ODUzOUM4LjUyMTkyIDUuOTUxODggOC40OTA1MSA1LjkyMzgxIDguNDY5NTMgNS44OTI2MkM4LjQzNDkzIDUuODQxMTcgOC40MjI1NiA1LjgwODA4IDguMzc3NzMgNS43NDMyMUM4LjM0NjQyIDUuNjk4MDYgOC4zNjI5MiA1Ljc1MTcgOC4zMzI4MSA1LjcwODA1QzguMzIxODcgNS42OTE2NiA4LjIyOTQ3IDUuNDk0MjIgOC4xODUzNSA1LjUwMzk1QzguMTkzOTEgNS41MTUwMiA4LjM5MDUgNS44MTI2MSA4LjYxMTEzIDYuMTQ5NDZaTTYuNTczMDQgNS41Njg0QzYuNjEyOTcgNS42MDM0OSA3LjA3Nzk1IDYuMTk0MDYgNi45OTI5NiA2LjA1NzY2QzYuOTgxNyA2LjAzMzYxIDYuNTY5ODMgNS41MTk1NiA2LjU3MzA0IDUuNTY4NFpNMTQuMjY0NCA1Ljg0OTY1QzE0LjI3NTEgNS44NzQwOCAxNC4xOTM4IDUuOTg4NjMgMTQuMTU5IDYuMDM2MThDMTQuMTQ0OCA2LjAyMzI3IDE0LjIzNzUgNS45MDAxNiAxNC4yNjQ0IDUuODQ5NjVaTTguMjI3MzQgNS42MTQzQzguMjM5MjEgNS42MzI5NCA4LjM4NDgzIDUuODM3NjEgOC4zOTUzMSA1LjgzNUM4LjM1NzEyIDUuNzcyNiA4LjE2MTU2IDUuNTA0MDYgOC4yMjczNCA1LjYxNDNaTTYuNjgzMzkgNS43MzUzOUM2LjcwOTEzIDUuNzc4NTQgNi43OTc5NiA1Ljg1ODk0IDYuNzYxNTIgNS43OTU5NEM2LjcyMjMgNS43NDU5NCA2LjY3Nzg1IDUuNzI1OTEgNi42ODMzOSA1LjczNTM5Wk02LjQxNzc3IDUuMjU3ODZDNi40MDYwMyA1LjI0MDU3IDYuMjA3OTkgNS4wNDYwNSA2LjI3NDIxIDUuMTM5NjlDNi4zMjAxIDUuMjA0NDUgNi4zNDM2OSA1LjIwMTE1IDYuMzU2MjQgNS4yMTQ4OUM2LjM3MjE2IDUuMjMxMzQgNi42NDQ3OCA1LjU3NTc2IDYuNDE3NzcgNS4yNTc4NlpNMTAuNTAxOCA1LjA0MjA0QzEwLjQ5ODYgNS4wNjQwMSAxMC4zNDA1IDUuMzE5ODEgMTAuMzI3OSA1LjMyOTE0QzEwLjM4MzkgNS4yMjg0NSAxMC40NDQxIDUuMTI5OSAxMC41MDE4IDUuMDQyMDRaTTE0LjcxOTUgNS4wNTQ3M0MxNC43MTc1IDUuMDYwNTkgMTQuNjYzMyA1LjE1NTcxIDE0LjY1OSA1LjE2MTE4QzE0LjU4NjIgNS4yMzY2MSAxNC43NTM0IDQuOTM5ODQgMTQuNzE5NSA1LjA1NDczWk01LjkyNjU2IDQuODg3NzRDNS45MDUwNSA0Ljg4MTQyIDYuMDUwOTggNS4wMjYxOSA2LjA3ODkgNS4wMzYxOEM2LjA0MTU3IDQuOTkzNzIgNS45NDUyNiA0Ljg5NDE1IDUuOTI2NTYgNC44ODc3NFpNMTAuNTU3NCA0LjgzMTFDMTAuNTQ5NiA0Ljg0MTU5IDEwLjQ0ODkgNC45OTg3NCAxMC40NzI1IDQuOTgyNDZDMTAuNTA2NiA0Ljk1ODAxIDEwLjU5MTQgNC43ODc2OSAxMC41NTc0IDQuODMxMVpNMC40ODcxMDMgNC41NTk2MUMwLjQ3NDIxIDQuNTY4MTEgMC41NTI2MDMgNC43NzUyMSAwLjU1MjUzMyA0Ljc0NjE0QzAuNTUxMzU3IDQuNzM1NDMgMC40OTYzMTggNC41NTI2MiAwLjQ4NzEwMyA0LjU1OTYxWk0xMC43NzkxIDQuNTQxMDZDMTAuNzkwNCA0LjUyNzg5IDEwLjg2NyA0LjUxMjg1IDEwLjc1MTggNC42NTIzOUMxMC43MzEzIDQuNjc3NTQgMTAuNzg4IDQuNTY0MDQgMTAuNjY1OCA0Ljc0NTE2QzEwLjc1MzUgNC42MDgxOCAxMC43MTI1IDQuNjIxMzEgMTAuNzc5MSA0LjU0MTA2Wk01LjQ3MzQzIDQuNDEwMkM1LjUwODQxIDQuNDQ2NTggNS44MzI3NCA0Ljc1NzA0IDUuNzMxMjQgNC42MzQ4MUM1LjcxNTE5IDQuNjEzMzggNS4zNjI1MiA0LjI4MzMxIDUuNDczNDMgNC40MTAyWk05Ljk0ODA0IDMuOTEwMkM5Ljk4NDM0IDMuODg0MTEgOS44MDIxIDQuMTM3MzkgOS43OTU3IDQuMTQ2NTNDOS43MzYwOSA0LjIxODU5IDkuODg4NjkgMy45NzQ5NCA5Ljk0ODA0IDMuOTEwMlpNMTUuMjk0NyAzLjkxMDJDMTUuMzEyMiAzLjkxNTUxIDE1LjIzOTMgNC4wODk3NSAxNS4yMzEyIDQuMTAwNjNDMTUuMTg5NiA0LjE1MzcyIDE1LjI0ODIgMy45NjYwNyAxNS4yOTQ3IDMuOTEwMlpNNi43NDI5NiAzLjY4NzU0QzYuNzU5NTQgMy42ODY4NCA2Ljg4ODA2IDMuODM4MjkgNi45MzczIDMuODg5NjlDNi45MjA4NSAzLjg4OTEgNi43OTM3OCAzLjczNzQ4IDYuNzQyOTYgMy42ODc1NFpNMC4xNTcwMjUgMy41NDIwNEMwLjE1OTEzMSAzLjQwMjA0IDAuMjQ1ODQxIDQuMDg0NjggMC4xODA0NjMgMy43NzA1NUMwLjE3NTk0MiAzLjc1NDYgMC4xNTU3ODkgMy41NTQ2OCAwLjE1NzAyNSAzLjU0MjA0Wk00LjQ5MDAzIDMuNjUwNDNDNC40NjE0NyAzLjU5ODA4IDQuNjEwMTcgMy42OTU3NCA0LjY5ODA0IDMuNzc1NDNDNC43MTgwOSAzLjc5MzM1IDQuNzgwNzEgMy44NzQwMyA0LjY4NzMgMy44MTA1OUM0LjcwOTAzIDMuNzg2NTcgNC41NzcxNyAzLjY3Mzk5IDQuNDkwMDMgMy42NTA0M1pNMTUuNDMzNCAzLjQ4MDUxQzE1LjQwNzEgMy41NzI2NCAxNS4zNzgxIDMuNjY4MjIgMTUuMzQ1NSAzLjc2NTY3QzE1LjMzNzMgMy42OTc2IDE1LjQxMzcgMy41NjM4OCAxNS40MzM0IDMuNDgwNTFaTTE1LjYzMTYgMy41MTU2N0MxNS41OTE3IDMuNTMyMjkgMTUuNTY1OSAzLjY3OTM1IDE1LjUyNTIgMy43NjA3OUMxNS41NzM3IDMuNzM1MzYgMTUuNjAyNSAzLjU5NDk1IDE1LjYzMTYgMy41MTU2N1pNMTEuNDQ1MSAzLjcxMTk2QzExLjU0MDEgMy41NTUwMyAxMS41OTIgMy41NTc3MiAxMS41ODI4IDMuNTcwMzZDMTEuNDc0IDMuNzI4ODUgMTEuNTI3IDMuNjIwMzcgMTEuNTI1MiAzLjYxODIxQzExLjUxNDYgMy42MjcxOCAxMS40MzY4IDMuNzQ1OTIgMTEuNDQ1MSAzLjcxMTk2Wk0xNS41NzUgMy41MjA1NUMxNS41NzE5IDMuNTIzNzYgMTUuNTA5MSAzLjcwMTk2IDE1LjUyMjMgMy43MTA5OEMxNS41NTUyIDMuNjMxODYgMTUuNjE4MSAzLjQ4NTEzIDE1LjU3NSAzLjUyMDU1Wk0xNS43MTI3IDMuNDQxNDVDMTUuNjgxOSAzLjQ1NDg0IDE1LjYzMzggMy42MTQzMSAxNS42MTExIDMuNjgyNjZDMTUuNjUyNyAzLjY2NDU1IDE1LjY4MDcgMy41MTUzNiAxNS43MTI3IDMuNDQxNDVaTTQuNDE1ODEgMy41MjU0M0M0LjQ1NjkyIDMuNTM0NTcgNC41NTc5OSAzLjYwOTM1IDQuNjI0OCAzLjY1OTIyQzQuNjAzMzkgMy42NTY5NSA0LjQ2NTc0IDMuNTU2OCA0LjQxNTgxIDMuNTI1NDNaTTAuMTA2MjQ0IDMuMTQ5NDZDMC4xMjEzNTMgMy4wNjYwNCAwLjExMzgzIDMuMTkwOTYgMC4xMTc5NjMgMy4zMzg5MUMwLjEyMDI4MyAzLjQ2OTkyIDAuMTM1MDMgMy42MjQ4OSAwLjE0MDQyNCAzLjY0MzZDMC4xMTM5MzEgMy42ODIwMyAwLjA4OTEwMSAzLjIwOTQgMC4xMDYyNDQgMy4xNDk0NlpNMS43MDY4MyAzLjM1NzQ3QzEuNzE3NiAzLjM4MzgyIDEuNzU4MjIgMy41OTI1NCAxLjc1NDY4IDMuNjI3QzEuNzI5NzYgMy41NTEzNSAxLjcxNTk5IDMuNDM0MzUgMS43MDY4MyAzLjM1NzQ3Wk00LjE1NzAzIDMuNDA4MjVDMy44Mjk4MSAzLjI0MDA0IDMuOTUxNTcgMy4xOTQ1OCA0LjM1MDM4IDMuNDgwNTFDNC4zMzU1NSAzLjQ3NTQgNC4zMjAyNyAzLjQ3MDgyIDQuMzA1NDYgMy40NjU4NkM0Ljc2Nzg4IDMuNzkxNTkgNC4zMzUxNSAzLjQ4NzUgNC4yMTQ2NCAzLjQyMTkyQzQuMTY5NDUgMy4zOTYyOCA0LjE5ODgzIDMuNDMwNTkgNC4xNTggMy40MDgyNUg0LjE1NzAzWk0xNS4zOTQzIDMuMzU2NDlDMTUuMzkwMSAzLjM4MTc2IDE1LjM0NyAzLjQ3OTY5IDE1LjMzMTggMy41MjU0M0MxNS4zMTYzIDMuNDU5MjcgMTUuNDEwNSAzLjI2NTIzIDE1LjM5NDMgMy4zNTY0OVpNMTUuNDM0NCAzLjQ3NzU4TDE1LjQzMzQgMy40ODA1MUMxNS40MzM5IDMuNDc4NjIgMTUuNDMzOCAzLjQ3NjU0IDE1LjQzNDQgMy40NzQ2NVYzLjQ3NzU4Wk0xLjY3ODUxIDMuMTczODdDMS42ODczOCAzLjE4Mzk1IDEuNjk2MTkgMy4zMzIxNyAxLjY4OTI1IDMuMzUzNTZDMS42NzY3MSAzLjMwODgxIDEuNjc4NDEgMy4yMjU1MSAxLjY3ODUxIDMuMTczODdaTTE1LjczMDMgMy4xMTgyMUMxNS42OTU2IDMuMTU0ODkgMTUuNjYyOSAzLjM2OTk2IDE1LjY4MjQgMy4zMzg5MUMxNS42OTExIDMuMzI1MjggMTUuNzUxMSAzLjA5NjU1IDE1LjczMDMgMy4xMTgyMVpNMTEuNzQzIDMuMjM5M0MxMS43NjIxIDMuMjIzODcgMTEuNzE4NiAzLjI4NzI3IDExLjY5MTIgMy4zMTY0NUMxMS42NDI0IDMuMzY4MzIgMTEuNjgxMSAzLjI4OTcgMTEuNzQzIDMuMjM5M1pNMy43NDc4NSAzLjE2MzEzQzMuNzY3NDMgMy4xNzAxMyAzLjg5NTk5IDMuMjQ5NTYgMy45NDYwOSAzLjI3NTQzQzMuODY3ODIgMy4yNTQwOSAzLjYyMzAzIDMuMTE2IDMuNzQ3ODUgMy4xNjMxM1pNMTAuNzk2NyAyLjk0NzMxQzEwLjc4NSAyLjk1ODA0IDEwLjU4NzkgMy4xODU2NyAxMC41OTA2IDMuMTk2MzNDMTAuNjE5NSAzLjE2MjI0IDEwLjkwOTEgMi44Mjg5OCAxMC43OTY3IDIuOTQ3MzFaTTEwLjg4NDYgMi45ODI0N0MxMC44MzkyIDMuMDM2MjEgMTAuNzA3OSAzLjE3OTM4IDEwLjcwODggMy4xOTQzOEMxMC43NTIyIDMuMTM4NjUgMTAuODgzNSAyLjk5Nzc2IDEwLjg4NDYgMi45ODI0N1pNMTAuODgwNyAyLjgxMTU3QzEwLjg3ODIgMi44MTU1IDEwLjkzMzEgMi43NzUxNCAxMC44Mzg3IDIuODc4OTVDMTAuODMwOSAyLjg4Nzg5IDEwLjgwMjIgMi44OTMgMTAuNjkxMiAzLjAzMzI1QzEwLjY2ODYgMy4wNjE4NyAxMC42NDEzIDMuMTEyNzUgMTAuNjQ0MyAzLjExMDM5QzEwLjc4MDkgMi45ODIxNiAxMS4xMjI1IDIuNTMxNzYgMTAuODgwNyAyLjgxMTU3Wk0zLjQxNDg0IDMuMDE4NkMzLjUwOTk5IDMuMDU2NzMgMy4zOTU4MiAzLjA0MDYzIDMuMzQ5NDEgMy4wMTI3NEMzLjMzMjE1IDMuMDAyMjEgMy4zOTA1NiAzLjAwOTA3IDMuNDE0ODQgMy4wMTg2Wk0xMi4xOTggMi44ODg3MkMxMi4yOTI2IDIuODEyODggMTEuOTkxNyAzLjEwODg5IDEyLjA4MDkgMy4wMDM5NUMxMi4wODU0IDIuOTk4MDMgMTIuMTkzIDIuODkyMjUgMTIuMTk4IDIuODg4NzJaTTIuOTE1ODEgMi44NjMzMkMyLjYxMzUxIDIuNzM1MjUgMy4yMDk1IDIuODk4MzEgMy4zODY1MiAyLjk3MzY4QzMuMjA5MTIgMi45MzQyOCAyLjk5MjkzIDIuODY1OTMgMy4yODEwNSAyLjk4NjM3QzIuODQ4NzUgMi44NTU0NCAzLjAzMjY4IDIuODkzOCAzLjAxNzM4IDIuODgzODNDMi45OTc0OSAyLjg3NjA1IDIuOTI4NDcgMi44Njg3MSAyLjkxNTgxIDIuODYzMzJaTTUuNzYxNTIgMi43MDMxN0M1LjgyNTU5IDIuNzMyODYgNS45NjgzMSAyLjg2NTQzIDYuMDYwMzUgMi45NDgyOUM2LjAwODk5IDIuOTIxODYgNS44NDM1NSAyLjc3MDQ5IDUuNzYxNTIgMi43MDMxN1pNMy4xOTk5OSAyLjg3MzA5QzMuMjQxMDEgMi44ODA3MiAzLjMyNjk1IDIuOTI2ODYgMy4yOTI3NyAyLjkyNDg1QzMuMjQ4MjUgMi45MjE3MSAzLjE5MDQzIDIuODcxODUgMy4xOTk5OSAyLjg3MzA5Wk0xMi43MjE1IDIuNDQwNDdDMTIuNzE3IDIuNDQzMzEgMTIuNzEzMiAyLjQ0NiAxMi43MTA3IDIuNDQ3MzFDMTIuNjc3NyAyLjQ3OTkzIDEyLjI3OTcgMi44MTUyNSAxMi4yNTg2IDIuODM3OTNDMTIuMTMyNSAyLjkyOTYxIDEyLjY2MzEgMi40NTk5NiAxMi42ODgzIDIuNDU1MTJDMTIuNjk3NSAyLjQ0OTU1IDEyLjcwNCAyLjQ0NTk3IDEyLjcwNzggMi40NDQzOEMxMi43MjUyIDIuNDI0MDcgMTIuODI5MSAyLjM0Mzc2IDEyLjg0OTQgMi4zNDM3OUMxMi44MTcxIDIuMzY2MzMgMTIuNzMzOCAyLjQzMjA3IDEyLjcyMTUgMi40NDA0N1pNMi41ODY3MSAyLjc2OTU3QzIuNDg2NzQgMi43MzQzNCAyLjkwNDU1IDIuNzYwOTggMi45OTE5OSAyLjgwNTcxQzIuOTc4MTYgMi44MTExMSAyLjU5OTY5IDIuNzY2NjEgMi41ODY3MSAyLjc2OTU3Wk01LjY4NjMyIDIuNzc3MzlDNS43MDY0NiAyLjc2ODM0IDUuNDM2NjIgMi41Njc3MyA1LjUzMTA1IDIuNjYyMTVDNS41NTUwNCAyLjY4NTQ3IDUuNjgwMjQgMi43ODAwMyA1LjY4NjMyIDIuNzc3MzlaTTEyLjM2MjEgMi42MTYyNUMxMi4zMzUzIDIuNjU4MjIgMTIuMzEyNCAyLjY3OTQ5IDEyLjIxMTcgMi43Njk1N0MxMi4zNTU3IDIuNjMwMzkgMTIuMjExNCAyLjc0NzA4IDEyLjM2MjEgMi42MTYyNVpNMTEuODU2MiAxLjkzMjY2QzExLjgxMzYgMS45NDk3IDExLjE4NTQgMi41NDY3NSAxMS4xMTUgMi42NDQ1N0MxMS4xOTI4IDIuNTU2NjIgMTEuODE4OCAxLjk3MTA1IDExLjg1NDMgMS45NTEyMkMxMS44NjE4IDEuOTQzMTggMTEuODYwNSAxLjkzMDAyIDExLjg1NjIgMS45MzI2NlpNMTYuMDE5MyAyLjM2MDM5QzE2LjAwNjYgMi4zMzYzIDE1Ljk3NzggMi40MzE1MiAxNi4wMDE4IDIuNDQ4MjlDMTYuMDE4MiAyLjQ1NTk4IDE2LjAyODYgMi4zNzUyNCAxNi4wMTkzIDIuMzYwMzlaTTExLjYzMDcgMi4zMTQ1QzExLjU2NjcgMi4zNTM5OCAxMS41MzE1IDIuNDM3MjUgMTEuNjE4IDIuMzU2NDlDMTEuNjQzOCAyLjMzMjQ3IDExLjYzNzUgMi4zMTA0NCAxMS42MzA3IDIuMzE0NVpNMTEuNTYzMyAyLjA3MDM2QzExLjUxMTggMi4xMzE4NyAxMS4zNDczIDIuMjgwMjggMTEuMjU4NiAyLjM3MjExQzExLjIzNjUgMi4zNjk3IDExLjQ5NDkgMi4xMzI2OCAxMS41NjMzIDIuMDcwMzZaTTE3Ljk0MTIgMS41OTc3QzE3Ljg2MTcgMS4zMjUzNyAxNy40MzUgMC4zNzg4NjggMTcuOTUgMS4zMzg5MUgxNy45NDlDMTguMDQzNyAxLjU5ODMzIDE3Ljk1NzggMS40NDc0MSAxNy45NjI3IDEuNDZDMTguMDkxOCAxLjk5MTg2IDE4LjA4MDEgMS44MzMyOCAxOC4xMTAxIDEuOTE1MDhDMTguMTQ4NiAyLjA3OTgyIDE4LjA4NTggMi4wODIwMSAxOC4xMjQ4IDIuMzMxMUMxOC4wNTc1IDEuODk4NjYgMTguMTAxNyAyLjMwMDczIDE4LjA3NiAyLjMwNzY2QzE3Ljk5MTIgMi4zODAyOCAxOC4wNzg5IDEuNzA2NTcgMTcuOTM2MyAxLjQ1MTIyQzE3LjkyNCAxLjQxODkgMTcuOTc3OSAxLjY4MTMyIDE3Ljk0MTIgMS41OTc3Wk0xOC4xMzg1IDEuOTI0ODVDMTguMTY4NyAxLjg0NzYzIDE4LjIwOTcgMi4yNjA2MSAxOC4xOTcxIDIuMjk1OTRDMTguMTk2OSAyLjMxOCAxOC4xMTAxIDIuMDIzNTMgMTguMTM4NSAxLjkyNDg1Wk01LjAzNDk2IDIuMTQ0NTdDNS4wNDY4NyAyLjE1MTI2IDUuMTg5ODEgMi4yNTA2MSA1LjE5NTExIDIuMjU1OUM1LjMwNjM5IDIuMzUyOTMgNC44OTAzNCAyLjA2NDYzIDUuMDM0OTYgMi4xNDQ1N1pNMTMuMjgzIDIuMDM2MThDMTMuMjg5OCAyLjAzNDcyIDEzLjEyNTcgMi4xNjIyNyAxMy4wNDY3IDIuMjEwOThDMTIuODk1NyAyLjI5OTQyIDEzLjI2NzUgMi4wMzgwMyAxMy4yODMgMi4wMzYxOFpNMTIuMjY0NCAxLjgzNUMxMi4yMDU2IDEuODc1NDIgMTIuMDM2NSAyLjAwNDAyIDEyLjAxNDQgMi4wMzUyQzEyLjA3MzYgMS45ODMgMTIuMjQ1NyAxLjg2MDA1IDEyLjI2NDQgMS44MzVaTTEyLjkzNDQgMS4yNjc2MkMxMi43OTYyIDEuMzQ0MDYgMTIuNjYyMSAxLjQyNjc0IDEyLjUzMSAxLjUxMzcyQzEyLjY3ODIgMS40NTg5MSAxMi40MDUzIDEuNjIyNyAxMi4zMDE2IDEuNjY1MDhDMTIuMjY5NSAxLjY5Njc1IDEyLjIzNzkgMS43Mjk2NSAxMi4yMDY4IDEuNzYxNzZDMTIuMTIyMiAxLjc3MTYgMTIuMTQxMSAxLjg0MTg3IDEyLjAwNjYgMS45MDMzNkMxMS44ODgxIDIuMDYwODIgMTIuNDI0OCAxLjU3OTU0IDEyLjUyOTEgMS41NzUyNEMxMS44ODQyIDIuMDEzNTEgMTIuOTgwOSAxLjMyMzQ2IDEyLjQ5MiAxLjU3MzI5QzEyLjg4MzcgMS4zNDg1OSAxMi42MTM0IDEuNDg1NzkgMTIuNjY2OCAxLjQ0MTQ1QzEyLjcyNSAxLjM5MzA1IDEyLjk1MjcgMS4yNzQyOSAxMi45MzQ0IDEuMjY3NjJaTTQuMTY5NzIgMS42OTM0QzQuMTU2NTcgMS42NTkyNCA0LjQ0MzQ4IDEuODIwMSA0LjUzOTg0IDEuODczMDlDNC41NTE1NCAxLjkwNDg5IDQuMjc0NzkgMS43MzY0NiA0LjE2OTcyIDEuNjkzNFpNMTIuODIzIDEuMjU0OTNDMTIuNzIyOCAxLjMzNDcyIDEyLjYyNjMgMS4zNzQwOSAxMi40ODQyIDEuNDY3ODJDMTIuNDQ2NSAxLjQ5Mjk4IDEyLjQ2MDkgMS40OTM0NCAxMi40NTY4IDEuNDk2MTRDMTIuMzkxOSAxLjUzOTk3IDEyLjQzNDggMS40OTkyOCAxMi4zOTQzIDEuNTI2NDFDMTIuMzU5NiAxLjU0MTI2IDExLjg2NTggMS45MzI2NCAxMS45Mjg1IDEuODY4MjFDMTEuOTYzMSAxLjgwODUzIDEyLjY4OTMgMS4zMTA2MSAxMi44MjMgMS4yNTQ5M1pNMy45NzM0MyAxLjcyNjYxQzQuMDM5NDEgMS43Njk0NSA0LjE1MTg4IDEuNzg3MDYgNC4wOTM1NSAxLjc0NzExQzQuMDI4ODkgMS43MTU1MSAzLjk2NjQ5IDEuNzIyMTEgMy45NzM0MyAxLjcyNjYxWk0xMy43NTc2IDEuNzA2MUMxMy43NDg4IDEuNjkwMjYgMTQuMDU4NSAxLjU3NzcgMTQuMTM1NSAxLjU1Mzc1QzE0LjA1NjYgMS41ODk2MyAxMy44NzMyIDEuNjU2OTcgMTMuNzU3NiAxLjcwNjFaTTE2LjM2NDEgMS40MjU4MkMxNi40MDYyIDEuNDgyMjkgMTYuNDQ2OSAxLjU0NTkxIDE2LjQ3NTQgMS42MDg0NEMxNi41NTE0IDEuNjA1NzUgMTYuNDY2IDEuNTQ2MjQgMTYuNDQ1MSAxLjUxNjY0QzE2LjQyNjcgMS40ODg4OCAxNi40MzA0IDEuNDQ5MjkgMTYuMzY0MSAxLjQyNTgyWk0zLjU5MjU3IDEuNDU3MDdDMy42MTQ5OSAxLjQ1MTkxIDMuODI2ODUgMS41MzExOSAzLjg5ODI0IDEuNTU4NjRDMy44NDU5OCAxLjU1MzY5IDMuNjk3MDIgMS40OTIzNSAzLjU5MjU3IDEuNDU3MDdaTTMuNDkxMDEgMS41NDg4N0MzLjMyOTAyIDEuNDc2NTUgMy4zMjc4NSAxLjUyMDEgMy40NTA5NyAxLjU1NTcxQzMuNDkyOTEgMS41NjgzMyAzLjQ5NTU0IDEuNTUxOTggMy40OTEwMSAxLjU0ODg3Wk0xMi45NjY2IDEuMzA5NjFDMTIuOTUxIDEuMzE0MzMgMTIuNjYzNSAxLjQ4ODk3IDEyLjY4NDQgMS40ODYzN0MxMi43MjIyIDEuNDYxOTIgMTMuMTQxMiAxLjIyNSAxMi45NjY2IDEuMzA5NjFaTTIuMjY4MzUgMS4zNTI1OEMyLjE0MDc4IDEuMzUyMSAxLjk1ODM3IDEuMzY0OTkgMS45MjI2NSAxLjM3OTkzQzIuMDAyMDIgMS4zNjg0IDIuMTY3OTcgMS4zNjUzOCAyLjI2ODM1IDEuMzY0M0MyLjMxNjg2IDEuMzYzMjkgMi4zNDcwMSAxLjM2MTA5IDIuMzM2NzEgMS4zNTI1OEMyLjMxODY0IDEuMzUyODMgMi4yOTQ5NCAxLjM1MjQgMi4yNjgzNSAxLjM1MjU4Wk0xNy41MDY2IDEuMDE1NjdDMTcuMzk4OSAwLjgzNjMzNyAxNy42OTE1IDEuMjIzMDcgMTcuNzI3MyAxLjM1ODQ0QzE3LjcxNzYgMS4zNTUwNiAxNy41MjM4IDEuMDI2MDkgMTcuNTA2NiAxLjAxNTY3Wk0yLjI2NjQgMS4yMTg3OUMyLjg0OTMyIDEuMjIyNTUgMy4wNjg5NCAxLjMwOTU0IDMuMDQ1NyAxLjMwNDczQzMuMDE5MTggMS4zMTAwOSAyLjc0NyAxLjI0NDU5IDIuMjY2NCAxLjIzNzM1QzIuMTYwOTMgMS4yMzY3NiAyLjA0OTMyIDEuMjQwMDIgMS45MzI0MiAxLjI1MDA0QzEuOTI4NzQgMS4yMzQ2OCAxLjkyNDY1IDEuMjM4NjQgMi4wMjgxMiAxLjIyOTU0QzIuMTExMzQgMS4yMjI3MyAyLjE5MTA1IDEuMjE5NTggMi4yNjY0IDEuMjE4NzlaTTE1LjE4MzQgMS4yODUyQzE1LjIxODggMS4yOTIyNiAxNS4wNjcgMS4zMDE5MSAxNS4wMTI1IDEuMzAxOEMxNC44OTAyIDEuMjk5MDUgMTUuMTcwNCAxLjI4MDQ3IDE1LjE4MzQgMS4yODUyWk0xMy4yNzMyIDEuMDk2NzJDMTMuMjQzMSAxLjEwNjA0IDEyLjk5MTUgMS4yMjkxMiAxMi45NzY0IDEuMjUxMDJDMTMuMDk4MSAxLjE5ODc3IDEzLjMzODQgMS4wNzE4NiAxMy4yNzMyIDEuMDk2NzJaTTE0LjI3MzIgMC44MzMwNTFDMTQuMDYwOCAwLjg2Nzg1IDEzLjcyMjMgMC45NTk2MjggMTMuNTI0MiAxLjAzNjE4QzEzLjQ2NzQgMS4wNTcyOCAxMy40MTU1IDEuMDg2NjQgMTMuMzY4IDEuMTA2NDlDMTMuMjkyNCAxLjEzODI4IDEzLjM1NDQgMS4wOTg4NyAxMy4zNDk0IDEuMTAwNjNMMTMuMjc1MiAxLjEzNDgxQzEzLjIxMDEgMS4xNjkzOSAxMy4xODUzIDEuMTk3MDYgMTMuMzQyNiAxLjEyN0MxMy4yNzAyIDEuMTYzMzEgMTMuMTk4OCAxLjIwMDc5IDEzLjEyODcgMS4yNDAyOEMxMy40MDM3IDEuMTIxMTMgMTMuMzczMiAxLjEwNDg5IDEzLjQ1MjkgMS4wNzEzM0MxMy41NjYgMS4wMjcxOCAxMy41Njc5IDEuMDU3NSAxMy41NDg2IDEuMDc0MjZDMTMuNjMyMyAxLjAxODYgMTQuMDMzIDAuODgxNDYyIDE0LjI3MzIgMC44MzMwNTFaTTE1Ljg5MTQgMS4wNTU3MUMxNi4wMTEyIDEuMDYxNSAxNi4yMTA5IDEuMTQ5MjkgMTYuMzE1MiAxLjE5MjQzQzE2LjMyNTYgMS4xOTcxNSAxNi4zMDkgMS4wODg2NiAxNi40MTY4IDEuMjEzOTFDMTYuNDg2NSAxLjI4MjQ2IDE1Ljk4OCAxLjA5MzQyIDE1Ljg5MTQgMS4wNTU3MVpNMTMuODQxNiAxLjAwMkMxMy40ODA5IDEuMTM1NTIgMTMuNjEwNSAxLjA3MDE0IDEzLjU0MjggMS4wODU5OEMxMy40MDE2IDEuMTI1MjcgMTMuNDcwMiAxLjE1Nzk2IDEzLjQ4ODEgMS4xNTMzNkMxMy41NTk0IDEuMTMxMTMgMTMuNzkyMiAxLjAyMTc2IDEzLjg0MTYgMS4wMDJaTTE4LjAxODQgMC44MzAxMjFDMTguMDMxMSAwLjg0MjQ1IDE4LjE2MTIgMS4wNzkxIDE4LjE2MDkgMS4wODg5MUMxOC4yNTIxIDEuMzEzMjkgMTcuODU0NCAwLjYwMjMyNCAxOC4wMTg0IDAuODMwMTIxWk0xNC40OSAwLjcyNjYwNkMxNC4yNTkgMC43NDY5NjUgMTQuMDA4NCAwLjg0MjU3NSAxMy45NzkzIDAuODUxNjA2QzEzLjk0NDMgMC44NjAzNjQgMTMuOTk1MyAwLjgzMTE3MiAxMy45ODcxIDAuODMzMDUxQzEzLjk2NTkgMC44MzM4NDUgMTMuNTk2NSAwLjk1NTI2NSAxMy41Nzk5IDAuOTY2ODRDMTMuNTY3NiAwLjk3MjM2NyAxMy42NDEyIDAuOTY4MzM0IDEzLjU2OTEgMS4wMDI5N0MxMy43MDU1IDAuOTIwNzYzIDE0LjM5OTggMC43NTIxMjMgMTQuNDM4MyAwLjc1Njg3OUMxNC40NjY1IDAuNzUxMTU4IDE0LjI0ODcgMC43NjA4NTkgMTQuNTg2NyAwLjcyMjY5OUwxNC40OSAwLjcyNjYwNlpNMTMuODY5OSAwLjgyMjMwOUMxMy42OTQ2IDAuODY0NzY4IDEzLjMzNTggMS4wMjc0MyAxMy40NzY0IDAuOTQzNDAyQzEzLjU0NzcgMC45MDExNiAxMy42MDQzIDAuODk3OTI5IDEzLjYxNDEgMC44OTQ1NzRDMTMuNzA5NSAwLjg2MDY3IDEzLjkxMDQgMC43OTY3MjkgMTMuODY5OSAwLjgyMjMwOVpNMTMuODg5NCAwLjg3MzA5QzEzLjk4NTEgMC44NTMzNDUgMTMuNzI2IDAuOTMzNzMzIDEzLjY2MjkgMC45NTUxMjFDMTMuNTIyOSAwLjk5NjQ4OSAxMy44NzExIDAuODc0MTIyIDEzLjg4OTQgMC44NzMwOVpNMTQuMTE5OSAwLjcyMTcyM0MxNC4yODQ1IDAuNjg4NjI1IDEzLjU1NjggMC44ODk3NjEgMTMuNTE3NCAwLjkxODAxMkMxMy41NTk4IDAuODg0ODA0IDE0LjA5NTIgMC43MTcwODEgMTQuMTE5OSAwLjcyMTcyM1pNMTMuNjE4IDAuODQ5NjUyQzEzLjY0NiAwLjg0NDM5NSAxMy42MDA0IDAuODcyMzY3IDEzLjUyMjMgMC45MDIzODdDMTMuNDkxNSAwLjkwNzEyMyAxMy41NTIyIDAuODYyNDEzIDEzLjYxOCAwLjg0OTY1MlpNMTQuMzc3NyAwLjc5MjAzNUMxNC4yNTUzIDAuODEzNDg2IDE0LjA2OCAwLjg1MzMxNSAxNC4wMDY2IDAuODgzODMyQzE0LjEyNSAwLjg1MDE3NSAxNC4zMTMzIDAuODE1NTI0IDE0LjM3NzcgMC43OTIwMzVaTTE0LjEyNjggMC43MDcwNzRDMTQuMTAxOCAwLjcwNTgzNCAxMy41NjkxIDAuODc2ODQgMTMuNjY1OCAwLjgzMTA5OEMxMy43Mjk1IDAuNzg4MTEgMTQuMjY0NiAwLjY2MTQ0MSAxNC4xMjY4IDAuNzA3MDc0Wk0xNi4xNDQzIDAuNzQzMjA3QzE2LjA0MjEgMC42OTUwOTEgMTYuMjgxMyAwLjc1NDkxMSAxNi4zNDg0IDAuNzk2OTE4QzE2LjM0MjggMC44MDk4MDEgMTYuMTYyNyAwLjc0OTA5MiAxNi4xNDQzIDAuNzQzMjA3Wk0xNS42NTcgMC42MTUyNzdDMTUuNzg3OSAwLjY1NjA0OCAxNS40NDkzIDAuNjQxODgxIDE1LjQwOSAwLjYwNjQ4OEMxNS40MDY2IDAuNTk4MTAyIDE1LjYzMiAwLjYwNTc3NSAxNS42NTcgMC42MTUyNzdaTTE1LjY0MTQgMC41MzcxNTJDMTUuNzQ1NiAwLjU2NTk4MSAxNS41MDk5IDAuNTUwMTQ5IDE1LjQzNTMgMC41MzgxMjlDMTUuNDMxNyAwLjUyMDkwNiAxNS42MjUgMC41MzE2NjEgMTUuNjQxNCAwLjUzNzE1MlpNMTUuMzMyOCAwLjI1MTk5NkMxNS42ODY1IDAuMzE5NTc2IDE1LjM4MzUgMC4yOTQyMzggMTYuMTUxMiAwLjM3Nzk3M0MxNS44MTg1IDAuMzUwNjE0IDE2LjEyNDMgMC40MDc2MDkgMTYuMDU4NCAwLjQxMzEyOUMxNi4wMDU5IDAuNDE1ODcyIDE1LjgxNjggMC4zNjc4OTYgMTUuOTIxNyAwLjQyMDk0MkMxNS43ODc5IDAuMzQ2Nzk1IDE1LjIzMiAwLjMyMDkxOSAxNS4xOTQxIDAuMzIyMzA5SDE1LjE5NTFDMTUuMTc5MSAwLjMxODM4MSAxNS4yMjEyIDAuMjM2ODQ5IDE1LjMzMjggMC4yNTE5OTZaTTE1LjYxMDIgMC4yNTc4NTZDMTUuNjE3NyAwLjI0NjA4NiAxNS43NDExIDAuMjU1NDY1IDE1Ljg3MTkgMC4yNzkzNEMxNi4wMjY4IDAuMzA1OTkxIDE2LjE4MiAwLjM1MzEwOSAxNi4yMjgzIDAuMzY3MjMxQzE2LjE5ODYgMC4zNzAwMDcgMTYuMDM0OCAwLjMzMjgyNSAxNS44NzE5IDAuMzA4NjM3QzE1LjczMzQgMC4yODcxMTIgMTUuNjA0MiAwLjI3MTYxNCAxNS42MTAyIDAuMjU3ODU2Wic7XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IEFuY2hvciBmcm9tICdAL2NvbXBvbmVudHMvYW5jaG9yL0FuY2hvcic7XG5pbXBvcnQgeyBuYXYsIG5hdl9tZW51LCBuYXZfaXRlbSB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5jb25zdCBjaGlsZHJlbiA9IFsnYWJvdXQgbWUnLCAncG9ydGZvbGlvJywgJ3ByaWNlJywgJ2ZhcScsICdjb250YWN0cyddLm1hcChcbiAgKGNvbnRlbnQpID0+IHtcbiAgICByZXR1cm4gbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnbGknLFxuICAgICAgY2xhc3NlczogW25hdl9pdGVtXSxcbiAgICAgIGNoaWxkcmVuOiBbbmV3IEFuY2hvcihjb250ZW50LCBgIyR7Y29udGVudC5zcGxpdCgnICcpWzBdfWApXSxcbiAgICB9KTtcbiAgfVxuKTtcblxuY29uc3QgdWwgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ3VsJyxcbiAgY2xhc3NlczogW25hdl9tZW51XSxcbiAgY2hpbGRyZW4sXG59KTtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTmF2IGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnbmF2JyxcbiAgICAgIGNsYXNzZXM6IFtuYXZdLFxuICAgICAgY2hpbGRyZW46IFt1bF0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgSGVybyBmcm9tICcuL3NlY3Rpb25zL2hlcm8vSGVybyc7XG5pbXBvcnQgQWJvdXQgZnJvbSAnLi9zZWN0aW9ucy9hYm91dC9BYm91dCc7XG5pbXBvcnQgUG9ydGZvbGlvIGZyb20gJy4vc2VjdGlvbnMvcG9ydGZvbGlvL1BvcnRmb2xpbyc7XG5pbXBvcnQgUHJpY2UgZnJvbSAnLi9zZWN0aW9ucy9wcmljZS9QcmljZSc7XG5pbXBvcnQgRmFxIGZyb20gJy4vc2VjdGlvbnMvZmFxL0ZhcSc7XG5pbXBvcnQgeyBtYWluIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE1haW4gZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGVsZW1lbnQ6ICdtYWluJyxcbiAgICAgIGNsYXNzZXM6IFttYWluXSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBIZXJvKCksXG4gICAgICAgIG5ldyBBYm91dCgpLFxuICAgICAgICBuZXcgUG9ydGZvbGlvKCksXG4gICAgICAgIG5ldyBQcmljZSgpLFxuICAgICAgICBuZXcgRmFxKCksXG4gICAgICBdLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHsgYWJvdXQsIGFib3V0X2NvbnRhaW5lciB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuaW1wb3J0IHsgY2FyZHMgYXMgY2hpbGRyZW4gfSBmcm9tICcuL2NhcmRzL2NhcmRzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQWJvdXQgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGlkOiAnYWJvdXQnLFxuICAgICAgZWxlbWVudDogJ3NlY3Rpb24nLFxuICAgICAgY2xhc3NlczogW2Fib3V0XSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICAgIGNsYXNzZXM6IFthYm91dF9jb250YWluZXJdLFxuICAgICAgICAgIGNoaWxkcmVuLFxuICAgICAgICB9KSxcbiAgICAgIF0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnQC9jb21wb25lbnRzL3RpdGxlL1RpdGxlJztcbmltcG9ydCB7IGFib3V0X2NhcmQsIGFib3V0X3Bob3RvLCBhYm91dF90ZXh0IH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBjb25zdCBjYXJkcyA9IFtcbiAgbmV3IENvbXBvbmVudCh7XG4gICAgZWxlbWVudDogJ2RpdicsXG4gICAgY2xhc3NlczogW2Fib3V0X2NhcmRdLFxuICAgIGNoaWxkcmVuOiBbXG4gICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgIGNsYXNzZXM6IFthYm91dF9waG90b10sXG4gICAgICAgIHRpdGxlOiAncGhvdG9ncmFwaGVyJyxcbiAgICAgIH0pLFxuICAgICAgbmV3IFRpdGxlKCdoMicsICdhYm91dCBtZScsICdkYXJrJyksXG4gICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ3AnLFxuICAgICAgICBjb250ZW50OlxuICAgICAgICAgICdIaSEgSeKAmW0gVmVyYSwgYSBwaG90b2dyYXBoZXIgd2l0aCA1IHllYXJzIG9mIGV4cGVyaWVuY2UuIEZvciBtZSwgcGhvdG9ncmFwaHkgaXMgbW9yZSB0aGFuIGp1c3QgYW4gaW1hZ2UuIEl04oCZcyBhIHdheSB0byBmZWVsIHRoZSBtb21lbnQsIGNhcHR1cmUgdGhlIGF0bW9zcGhlcmUsIGFuZCBmcmVlemUgdGltZS4gSSB3b3JrIHdpdGggcGVvcGxlLCBzdG9yaWVzLCBhbmQgZW1vdGlvbnMuJyxcbiAgICAgICAgY2xhc3NlczogW2Fib3V0X3RleHRdLFxuICAgICAgfSksXG4gICAgXSxcbiAgfSksXG4gIG5ldyBDb21wb25lbnQoe1xuICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgIGNsYXNzZXM6IFthYm91dF9jYXJkXSxcbiAgICBjaGlsZHJlbjogW1xuICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgIGVsZW1lbnQ6ICdwJyxcbiAgICAgICAgY29udGVudDpcbiAgICAgICAgICAnSSBzaG9vdCBhbGwgYWNyb3NzIEV1cm9wZS4gSSBsb3ZlIG5hdHVyYWwgbGlnaHQsIGdlbnVpbmUgZW1vdGlvbnMsIGFuZCBiZWF1dGlmdWwgZGV0YWlscy4gRWFjaCBzaG90IGlzIGEgc21hbGwgcGllY2Ugb2YgYXJ0LiBNeSBnb2FsIGlzIHRvIGNyZWF0ZSB0aW1lbGVzcyBpbWFnZXMgdGhhdCB0ZWxsIHlvdXIgdW5pcXVlIHN0b3J5LicsXG4gICAgICAgIGNsYXNzZXM6IFthYm91dF90ZXh0XSxcbiAgICAgIH0pLFxuICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICBjbGFzc2VzOiBbYWJvdXRfcGhvdG9dLFxuICAgICAgICB0aXRsZTogJ3Bob3RvZ3JhcGhlcicsXG4gICAgICB9KSxcbiAgICBdLFxuICB9KSxcbiAgbmV3IENvbXBvbmVudCh7XG4gICAgZWxlbWVudDogJ2RpdicsXG4gICAgY2xhc3NlczogW2Fib3V0X2NhcmRdLFxuICAgIGNoaWxkcmVuOiBbXG4gICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgIGNsYXNzZXM6IFthYm91dF9waG90b10sXG4gICAgICAgIHRpdGxlOiAncGhvdG9ncmFwaGVyJyxcbiAgICAgIH0pLFxuICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgIGVsZW1lbnQ6ICdwJyxcbiAgICAgICAgY29udGVudDogJ1NlZWluZyB3aXRoIGhlYXJ0LiBTaG9vdGluZyB3aXRoIHNvdWwuJyxcbiAgICAgICAgY2xhc3NlczogW2Fib3V0X3RleHRdLFxuICAgICAgfSksXG4gICAgXSxcbiAgfSksXG5dO1xuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBUaXRsZSBmcm9tICdAL2NvbXBvbmVudHMvdGl0bGUvVGl0bGUnO1xuaW1wb3J0IHtcbiAgZmFxLFxuICBmYXFfY29udGFpbmVyLFxuICBmYXFfaGVhZGVyLFxuICBmYXFfaGVhZGVyX3RleHQsXG4gIGZhcV9saXN0LFxuICBmYXFfaXRlbSxcbiAgZmFxX2l0ZW1fdGl0bGUsXG4gIGZhcV9pdGVtX3RleHQsXG59IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuaW1wb3J0IHsgbGlzdCBhcyBsaXN0T2ZRdWVzdGlvbnMgfSBmcm9tICcuL2xpc3QnO1xuXG5mdW5jdGlvbiBjcmVhdGVGYXFJdGVtcyhmYXFMaXN0KSB7XG4gIGNvbnN0IG9wZW5lZCA9ICtsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnb3BlbkFjY29yZGlvbkVsZW1lbnQnKSB8fCAwO1xuXG4gIHJldHVybiBmYXFMaXN0Lm1hcCgoeyBxdWVzdGlvbiwgYW5zd2VyIH0sIGluZGV4KSA9PiB7XG4gICAgcmV0dXJuIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RldGFpbHMnLFxuICAgICAgbmFtZTogJ2ZhcScsXG4gICAgICBjbGFzc2VzOiBbZmFxX2l0ZW1dLFxuICAgICAgYXR0cmlidXRlczogaW5kZXggPT09IG9wZW5lZCA/IHsgb3BlbjogJycgfSA6IG51bGwsXG4gICAgICBldmVudDoge1xuICAgICAgICBjbGljazogKCkgPT4gbG9jYWxTdG9yYWdlLnNldEl0ZW0oJ29wZW5BY2NvcmRpb25FbGVtZW50JywgaW5kZXgpLFxuICAgICAgfSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICAgIGVsZW1lbnQ6ICdzdW1tYXJ5JyxcbiAgICAgICAgICBjbGFzc2VzOiBbZmFxX2l0ZW1fdGl0bGVdLFxuICAgICAgICAgIGNvbnRlbnQ6IHF1ZXN0aW9uLFxuICAgICAgICB9KSxcbiAgICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgICAgZWxlbWVudDogJ3AnLFxuICAgICAgICAgIGNsYXNzZXM6IFtmYXFfaXRlbV90ZXh0XSxcbiAgICAgICAgICBjb250ZW50OiBhbnN3ZXIsXG4gICAgICAgIH0pLFxuICAgICAgXSxcbiAgICB9KTtcbiAgfSk7XG59XG5cbmNvbnN0IGZhcUxpc3QgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2RpdicsXG4gIGNsYXNzZXM6IFtmYXFfbGlzdF0sXG4gIGNoaWxkcmVuOiBjcmVhdGVGYXFJdGVtcyhsaXN0T2ZRdWVzdGlvbnMpLFxufSk7XG5cbmNvbnN0IGZhcUhlYWRlciA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnaGVhZGVyJyxcbiAgY2xhc3NlczogW2ZhcV9oZWFkZXJdLFxuICBjaGlsZHJlbjogW1xuICAgIG5ldyBUaXRsZSgnaDInLCAnRnJlcXVlbnRseSBBc2tlZCBRdWVzdGlvbnMnKSxcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdwJyxcbiAgICAgIGNsYXNzZXM6IFtmYXFfaGVhZGVyX3RleHRdLFxuICAgICAgY29udGVudDogJ0V2ZXJ5dGhpbmcgWW91IFdhbnRlZCB0byBBc2sgKGFuZCBhIEJpdCBNb3JlKScsXG4gICAgfSksXG4gIF0sXG59KTtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRmFxIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBpZDogJ2ZhcScsXG4gICAgICBlbGVtZW50OiAnc2VjdGlvbicsXG4gICAgICBjbGFzc2VzOiBbZmFxXSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICAgIGNsYXNzZXM6IFtmYXFfY29udGFpbmVyXSxcbiAgICAgICAgICBjaGlsZHJlbjogW2ZhcUhlYWRlciwgZmFxTGlzdF0sXG4gICAgICAgIH0pLFxuICAgICAgXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiZXhwb3J0IGNvbnN0IGxpc3QgPSBbXG4gIHtcbiAgICBxdWVzdGlvbjogJ0hvdyBkbyBJIGJvb2sgYSBzaG9vdD8nLFxuICAgIGFuc3dlcjpcbiAgICAgICdTdXBlciBzaW1wbGUg4oCTIGp1c3QgbWVzc2FnZSBtZSB0aHJvdWdoIGFueSBjb252ZW5pZW50IHBsYXRmb3JtIChJbnN0YWdyYW0sIFRlbGVncmFtLCBXaGF0c0FwcCwgb3IgdGhlIGNvbnRhY3QgZm9ybSBvbiB0aGlzIHNpdGUpLiBXZeKAmWxsIGRpc2N1c3MgeW91ciBwcmVmZXJyZWQgZGF0ZSwgY2l0eSwgYW5kIHNlc3Npb24gdHlwZS4gT25jZSBjb25maXJtZWQsIEnigJlsbCByZXNlcnZlIHRoZSBkYXRlIGZvciB5b3UgYW5kIHNlbmQgb3ZlciBwcmVwYXJhdGlvbiB0aXBzLicsXG4gIH0sXG4gIHtcbiAgICBxdWVzdGlvbjogJyBDYW4gSSBjaG9vc2UgdGhlIGxvY2F0aW9uIG15c2VsZj8nLFxuICAgIGFuc3dlcjpcbiAgICAgICcgQWJzb2x1dGVseSEgSWYgdGhlcmXigJlzIGEgc3BlY2lhbCBwbGFjZSB5b3UgbG92ZSBvciBoYXZlIGluIG1pbmQg4oCUIEnigJltIGhhcHB5IHRvIHNob290IHRoZXJlLiBJZiB5b3XigJlyZSB1bnN1cmUsIEkgY2FuIHN1Z2dlc3QgYmVhdXRpZnVsIHNwb3RzIHdpdGggZ3JlYXQgbGlnaHRpbmcgYW5kIGF0bW9zcGhlcmUsIHRhaWxvcmVkIHRvIHlvdXIgdmlzaW9uIGFuZCBtb29kLicsXG4gIH0sXG4gIHtcbiAgICBxdWVzdGlvbjogJyBIb3cgbG9uZyBkb2VzIHRoZSBzaG9vdCB0YWtlPycsXG4gICAgYW5zd2VyOlxuICAgICAgJyBUaGF0IGRlcGVuZHMgb24gdGhlIHBhY2thZ2UgeW91IGNob29zZS4gT24gYXZlcmFnZSwgc2Vzc2lvbnMgbGFzdCBmcm9tIDEgdG8gNCBob3Vycy4gV2XigJlsbCBwbGFuIHRoZSBwYWNlIGFuZCB0eXBlIG9mIHNob290IHRvZ2V0aGVyIOKAlCBmcm9tIHJlbGF4ZWQgY2l0eSBzdHJvbGxzIGFuZCBsb3ZlIHN0b3JpZXMgdG8gbW9yZSBkeW5hbWljIG9yIGVkaXRvcmlhbCBzZXNzaW9ucy4nLFxuICB9LFxuICB7XG4gICAgcXVlc3Rpb246ICcgV2hlbiB3aWxsIEkgcmVjZWl2ZSB0aGUgcGhvdG9zPycsXG4gICAgYW5zd2VyOlxuICAgICAgJyBZb3XigJlsbCByZWNlaXZlIHlvdXIgZWRpdGVkIHBob3RvcyB3aXRoaW4gN+KAkzE0IGRheXMuIEZvciBldmVudCBhbmQgd2VkZGluZyBzZXNzaW9ucyDigJQgdXAgdG8gMzAgZGF5cy4gSSBkZWxpdmVyIHRoZW0gaW4gYSBzdHlsaXNoIG9ubGluZSBnYWxsZXJ5LCB3aGVyZSB5b3UgY2FuIGRvd25sb2FkIHRoZW0gaW4gZnVsbCBxdWFsaXR5IG9yIGVhc2lseSBzaGFyZSB3aXRoIGZyaWVuZHMgYW5kIGZhbWlseS4nLFxuICB9LFxuICB7XG4gICAgcXVlc3Rpb246ICcgV2lsbCB5b3UgaGVscCBtZSBwb3NlPycsXG4gICAgYW5zd2VyOlxuICAgICAgJyBEZWZpbml0ZWx5ISBJ4oCZbGwgZ3VpZGUgeW91IGdlbnRseSB0aHJvdWdob3V0IHRoZSBzZXNzaW9uIOKAlCB3aGVyZSB0byBsb29rLCBob3cgdG8gbW92ZSwgaG93IHRvIHJlbGF4LiBUaGUgZ29hbCBpcyB0byBtYWtlIHlvdSBmZWVsIGNvbWZvcnRhYmxlIGFuZCBuYXR1cmFsLiBNeSBhcHByb2FjaCBpcyByZWxheGVkLCBhbmQgSeKAmWxsIG5ldmVyIGZvcmNlIGF3a3dhcmQgcG9zZXMuIFRoZSByZXN1bHQ/IFJlYWwsIGV4cHJlc3NpdmUsIGFuZCBiZWF1dGlmdWwgcGhvdG9zLicsXG4gIH0sXG4gIHtcbiAgICBxdWVzdGlvbjogJyBXaGF0IHNob3VsZCBJIHdlYXI/JyxcbiAgICBhbnN3ZXI6XG4gICAgICAnIEFmdGVyIGJvb2tpbmcsIEnigJlsbCBzZW5kIHlvdSBhIHN0eWxlIGd1aWRlIHdpdGggc3VnZ2VzdGlvbnMgZm9yIGNvbG9ycywgdGV4dHVyZXMsIGFuZCBjb21iaW5hdGlvbnMuIFRoZSBtb3N0IGltcG9ydGFudCB0aGluZyBpcyB0aGF0IHlvdSBmZWVsIGNvbmZpZGVudCBpbiB5b3VyIG91dGZpdC4gSeKAmW0gYWxzbyBoYXBweSB0byBoZWxwIHlvdSBjb29yZGluYXRlIGxvb2tzIG9yIHBsYW4gc29tZXRoaW5nIGNvaGVzaXZlIGZvciBjb3VwbGVzIG9yIGdyb3Vwcy4nLFxuICB9LFxuICB7XG4gICAgcXVlc3Rpb246ICcgRG8geW91IHJldG91Y2ggdGhlIHBob3Rvcz8nLFxuICAgIGFuc3dlcjpcbiAgICAgICcgWWVzLCBhbGwgcGhvdG9zIGFyZSBjb2xvci1jb3JyZWN0ZWQgYW5kIGxpZ2h0bHkgcmV0b3VjaGVkLiBNeSBlZGl0aW5nIHN0eWxlIGlzIGNsZWFuIGFuZCBuYXR1cmFsIOKAlCBubyBvdmVyZG9uZSBmaWx0ZXJzIG9yIGZha2Ugc2tpbi4gSnVzdCB5b3UsIGF0IHlvdXIgYmVzdC4gRXh0cmEgcmV0b3VjaGluZyBpcyBhdmFpbGFibGUgdXBvbiByZXF1ZXN0LicsXG4gIH0sXG4gIHtcbiAgICBxdWVzdGlvbjogJyBDYW4gSSBnZXQgdGhlIHJhdyBmaWxlcz8nLFxuICAgIGFuc3dlcjpcbiAgICAgICcgSSBkb27igJl0IGRlbGl2ZXIgUkFXIGZpbGVzLiBNeSB3b3JrIGluY2x1ZGVzIG5vdCBvbmx5IHNob290aW5nLCBidXQgYWxzbyBjYXJlZnVsIHNlbGVjdGlvbiBhbmQgZWRpdGluZyB0byBjcmVhdGUgYSBjb21wbGV0ZSBhbmQgcG9saXNoZWQgcmVzdWx0LiBZb3XigJlsbCByZWNlaXZlIG9ubHkgdGhlIGJlc3QgaW1hZ2VzLCByZWFkeSBmb3IgcHJpbnRpbmcsIHNoYXJpbmcsIG9yIHB1Ymxpc2hpbmcuJyxcbiAgfSxcbl07XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHsgaGVyb0JhciB9IGZyb20gJy4vYmxvY2tzL2hlcm8tYmFyJztcbmltcG9ydCB7IGhlcm9NYWluIH0gZnJvbSAnLi9ibG9ja3MvaGVyby1tYWluJztcbmltcG9ydCB7IGhlcm9QaG90byB9IGZyb20gJy4vYmxvY2tzL2hlcm8tcGhvdG8nO1xuaW1wb3J0IHsgaGVyb1ZlcmEgfSBmcm9tICcuL2Jsb2Nrcy9oZXJvLXZlcmEnO1xuXG5pbXBvcnQgeyBoZXJvLCBoZXJvX2NvbnRhaW5lciwgaGVyb19jb250ZW50IH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEhlcm8gZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGlkOiAnaGVybycsXG4gICAgICBlbGVtZW50OiAnc2VjdGlvbicsXG4gICAgICBjbGFzc2VzOiBbaGVyb10sXG4gICAgICBjaGlsZHJlbjogW1xuICAgICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgICBjbGFzc2VzOiBbaGVyb19jb250YWluZXJdLFxuICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICBoZXJvQmFyLFxuICAgICAgICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICAgICAgICBjbGFzc2VzOiBbaGVyb19jb250ZW50XSxcbiAgICAgICAgICAgICAgY2hpbGRyZW46IFtoZXJvTWFpbiwgaGVyb1Bob3RvLCBoZXJvVmVyYV0sXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICBdLFxuICAgICAgICB9KSxcbiAgICAgIF0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQge1xuICBoZXJvX2JhcixcbiAgaGVyb19iYXJfcHJvbW8sXG4gIGhlcm9fYmFyX2xpbmUsXG4gIGhlcm9fYmFyX3llYXIsXG59IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgY29uc3QgaGVyb0JhciA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnZGl2JyxcbiAgY2xhc3NlczogW2hlcm9fYmFyXSxcbiAgY2hpbGRyZW46IFtcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdwJyxcbiAgICAgIGNsYXNzZXM6IFtoZXJvX2Jhcl9wcm9tb10sXG4gICAgICBjb250ZW50OiAnQmVzdCBQaG90b2dyYXBoZXIgYnkgTUFYJyxcbiAgICB9KSxcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdzcGFuJyxcbiAgICAgIGNsYXNzZXM6IFtoZXJvX2Jhcl9saW5lXSxcbiAgICB9KSxcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdwJyxcbiAgICAgIGNsYXNzZXM6IFtoZXJvX2Jhcl95ZWFyXSxcbiAgICAgIGNvbnRlbnQ6ICcyMDI1JyxcbiAgICB9KSxcbiAgXSxcbn0pO1xuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBDb3VudGVyIGZyb20gJ0AvY29tcG9uZW50cy9jb3VudGVyL0NvdW50ZXInO1xuaW1wb3J0IFNjcm9sbCBmcm9tICdAL2NvbXBvbmVudHMvc2Nyb2xsL1Njcm9sbCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnQC9jb21wb25lbnRzL3RpdGxlL1RpdGxlJztcbmltcG9ydCB7XG4gIGhlcm9fbWFpbixcbiAgaGVyb19tYWluX2NvbnRlbnQsXG4gIGhlcm9fbWFpbl9jb3VudGVycyxcbn0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBjb25zdCBoZXJvTWFpbiA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnZGl2JyxcbiAgY2xhc3NlczogW2hlcm9fbWFpbl0sXG4gIGNoaWxkcmVuOiBbXG4gICAgbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtoZXJvX21haW5fY29udGVudF0sXG4gICAgICBjaGlsZHJlbjogW1xuICAgICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgICBjbGFzc2VzOiBbaGVyb19tYWluX2NvdW50ZXJzXSxcbiAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgbmV3IENvdW50ZXIoJysnLCAnNDg3JywgJ1Bob3RvIHNlc3Npb25zJyksXG4gICAgICAgICAgICBuZXcgQ291bnRlcignKycsICczNTYnLCAnU2F0aXNmaWVkIGNsaWVudHMnKSxcbiAgICAgICAgICBdLFxuICAgICAgICB9KSxcbiAgICAgICAgbmV3IFRpdGxlKCdoMScsICdQcm9mZXNzaW9uYWwgcGhvdG9ncmFwaGVyJyksXG4gICAgICAgIG5ldyBUaXRsZSgnaDMnLCAnQ2FwdHVyZSB0aGUgTW9tZW50LiBUZWxsIFlvdXIgU3RvcnkuJyksXG4gICAgICBdLFxuICAgIH0pLFxuICAgIG5ldyBTY3JvbGwoKSxcbiAgXSxcbn0pO1xuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50Jztcbi8vIGltcG9ydCBwaG90byBmcm9tICcuL3Bob3RvLndlYnAnO1xuaW1wb3J0IHsgaGVyb19waG90bywgaGVyb19waG90b19pbWcgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGNvbnN0IGhlcm9QaG90byA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnZGl2JyxcbiAgY2xhc3NlczogW2hlcm9fcGhvdG9dLFxuICBjaGlsZHJlbjogW1xuICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICB0aXRsZTogJ1RoZSBnaXJsIGluIHRoZSBtb3VudGFpbnMnLFxuICAgICAgY2xhc3NlczogW2hlcm9fcGhvdG9faW1nXSxcbiAgICB9KSxcbiAgXSxcbn0pO1xuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCB2ZXJhIGZyb20gJy4vdmVyYS53ZWJwJztcbmltcG9ydCB7IGhlcm9fdmVyYSwgaGVyb192ZXJhX2ltZywgaGVyb192ZXJhX3RleHQgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGNvbnN0IGhlcm9WZXJhID0gbmV3IENvbXBvbmVudCh7XG4gIGVsZW1lbnQ6ICdkaXYnLFxuICBjbGFzc2VzOiBbaGVyb192ZXJhXSxcbiAgY2hpbGRyZW46IFtcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdpbWcnLFxuICAgICAgc3JjOiB2ZXJhLFxuICAgICAgYWx0OiAndmVyYScsXG4gICAgICBjbGFzc2VzOiBbaGVyb192ZXJhX2ltZ10sXG4gICAgfSksXG4gICAgbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAncCcsXG4gICAgICBjb250ZW50OlxuICAgICAgICAnSGkhIEnigJltIFZlcmEsIGEgcGhvdG9ncmFwaGVyLiBGb3IgbWUsIHBob3RvZ3JhcGh5IGlzIG1vcmUgdGhhbiBqdXN0IGFuIGltYWdlLicsXG4gICAgICBjbGFzc2VzOiBbaGVyb192ZXJhX3RleHRdLFxuICAgIH0pLFxuICBdLFxufSk7XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IFRpdGxlIGZyb20gJ0AvY29tcG9uZW50cy90aXRsZS9UaXRsZSc7XG5pbXBvcnQge1xuICBwb3J0Zm9saW8sXG4gIHBvcnRmb2xpb19jb250YWluZXIsXG4gIHBvcnRmb2xpb19oZWFkZXIsXG4gIHBvcnRmb2xpb190ZXh0LFxuICBwb3J0Zm9saW9fc2xpZGVyLFxuICBwb3J0Zm9saW9fY2xpcCxcbiAgcG9ydGZvbGlvX3Bob3RvLFxuICBwb3J0Zm9saW9fc2xpZGVyX2xlZnQsXG4gIHBvcnRmb2xpb19zbGlkZXJfcmlnaHQsXG4gIG1vdmVfbGVmdCxcbiAgbW92ZV9yaWdodCxcbiAgbW92ZV9zdG9wLFxufSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuY29uc3QgcGhvdG9zID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogMTIgfSkubWFwKCgpID0+IHtcbiAgcmV0dXJuIG5ldyBDb21wb25lbnQoe1xuICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgIGNsYXNzZXM6IFtwb3J0Zm9saW9fcGhvdG9dLFxuICAgIHRpdGxlOiAnUG9ydGZvbGlvIHBob3RvJyxcbiAgfSk7XG59KTtcblxuY29uc3QgaGVhZGVyID0gbmV3IENvbXBvbmVudCh7XG4gIGVsZW1lbnQ6ICdoZWFkZXInLFxuICBjbGFzc2VzOiBbcG9ydGZvbGlvX2hlYWRlcl0sXG4gIGNoaWxkcmVuOiBbXG4gICAgbmV3IFRpdGxlKCdoMicsICdteSBwb3J0Zm9saW8nKSxcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdwJyxcbiAgICAgIGNvbnRlbnQ6XG4gICAgICAgICdFdmVyeSBzaG9vdCBpcyBhIHN0b3J5LiBIZXJlIHlvdeKAmWxsIGZpbmQgcG9ydHJhaXRzLCBsb3ZlIHN0b3JpZXMsIGZhbWlseSBzZXNzaW9ucywgYW5kIG1vcmUuJyxcbiAgICAgIGNsYXNzZXM6IFtwb3J0Zm9saW9fdGV4dF0sXG4gICAgfSksXG4gIF0sXG59KTtcblxuZnVuY3Rpb24gaXNNb2JpbGVEZXZpY2UoKSB7XG4gIGNvbnN0IGRldmljZSA9XG4gICAgL21vYmlsZXxpcGhvbmV8aXBhZHxpcG9kfGFuZHJvaWR8YmxhY2tiZXJyeXxtaW5pfHdpbmRvd3NcXHNjZXxwYWxtL2kudGVzdChcbiAgICAgIG5hdmlnYXRvci51c2VyQWdlbnRcbiAgICApO1xuICBjb25zdCBjbGlwID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihgLiR7cG9ydGZvbGlvX2NsaXB9YCk7XG4gIGlmIChkZXZpY2UpIHtcbiAgICAvLyBjb25zb2xlLmxvZygnbW9iaWxlJyk7XG4gICAgY2xpcC5zdHlsZS56SW5kZXggPSAyMDtcbiAgfSBlbHNlIHtcbiAgICAvLyBjb25zb2xlLmxvZygnZGVza3RvcCcpO1xuICAgIGNsaXAuc3R5bGUuekluZGV4ID0gMTtcbiAgfVxufVxuXG5zZXRJbnRlcnZhbCgoKSA9PiB7XG4gIGlzTW9iaWxlRGV2aWNlKCk7XG59LCAxMDAwKTtcblxuZnVuY3Rpb24gbW91c2VFbnRlclNsaWRlcih7IHRhcmdldCB9KSB7XG4gIGlmICh0YXJnZXQuY2xhc3NMaXN0LmNvbnRhaW5zKHBvcnRmb2xpb19zbGlkZXJfbGVmdCkpIHtcbiAgICB0YXJnZXQubmV4dEVsZW1lbnRTaWJsaW5nLmNsYXNzTmFtZSA9IHBvcnRmb2xpb19jbGlwICsgJyAnICsgbW92ZV9sZWZ0O1xuICB9IGVsc2UgaWYgKHRhcmdldC5jbGFzc0xpc3QuY29udGFpbnMocG9ydGZvbGlvX3NsaWRlcl9yaWdodCkpIHtcbiAgICB0YXJnZXQucHJldmlvdXNFbGVtZW50U2libGluZy5jbGFzc05hbWUgPSBwb3J0Zm9saW9fY2xpcCArICcgJyArIG1vdmVfcmlnaHQ7XG4gIH0gZWxzZSB7XG4gICAgdGFyZ2V0LmNsYXNzTmFtZSA9IHBvcnRmb2xpb19jbGlwICsgJyAnICsgbW92ZV9zdG9wO1xuICB9XG59XG5cbmxldCB4MSA9IG51bGw7XG5cbmNvbnN0IHNsaWRlciA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnZGl2JyxcbiAgY2xhc3NlczogW3BvcnRmb2xpb19zbGlkZXJdLFxuICBjaGlsZHJlbjogW1xuICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbcG9ydGZvbGlvX3NsaWRlcl9sZWZ0XSxcbiAgICAgIGV2ZW50OiB7IG1vdXNlZW50ZXI6IChldmVudCkgPT4gbW91c2VFbnRlclNsaWRlcihldmVudCkgfSxcbiAgICB9KSxcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3BvcnRmb2xpb19jbGlwXSxcbiAgICAgIGNoaWxkcmVuOiBwaG90b3MsXG4gICAgICBldmVudDoge1xuICAgICAgICBtb3VzZWVudGVyOiAoZXZlbnQpID0+IG1vdXNlRW50ZXJTbGlkZXIoZXZlbnQpLFxuICAgICAgICB0b3VjaHN0YXJ0OiAoZXZlbnQpID0+IHtcbiAgICAgICAgICB4MSA9IGV2ZW50LnRvdWNoZXNbMF0uY2xpZW50WDtcbiAgICAgICAgfSxcbiAgICAgICAgdG91Y2htb3ZlOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICAvLyBjb25zdCBlbGVtZW50ID0gZXZlbnQuY3VycmVudFRhcmdldDtcbiAgICAgICAgICAvLyBjb25zdCBjdXJyZW50TGVmdCA9IHBhcnNlSW50KHdpbmRvdy5nZXRDb21wdXRlZFN0eWxlKGVsZW1lbnQpLmxlZnQpO1xuICAgICAgICAgIC8vIGxldCB4MiA9IGV2ZW50LnRvdWNoZXNbMF0uY2xpZW50WDtcbiAgICAgICAgICAvLyBsZXQgeERpZmYgPSB4MiAtIHgxO1xuICAgICAgICAgIC8vIGVsZW1lbnQuc3R5bGUubGVmdCA9IGN1cnJlbnRMZWZ0ICsgeERpZmYgKyAncHgnO1xuXG4gICAgICAgICAgY29uc3QgZWxlbWVudCA9IGV2ZW50LmN1cnJlbnRUYXJnZXQ7XG4gICAgICAgICAgbGV0IHgyID0gZXZlbnQudG91Y2hlc1swXS5jbGllbnRYO1xuICAgICAgICAgIGxldCB4RGlmZiA9IHgyIC0geDE7XG4gICAgICAgICAgaWYgKHhEaWZmID4gMCkge1xuICAgICAgICAgICAgZWxlbWVudC5jbGFzc05hbWUgPSBwb3J0Zm9saW9fY2xpcCArICcgJyArIG1vdmVfbGVmdDtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgZWxlbWVudC5jbGFzc05hbWUgPSBwb3J0Zm9saW9fY2xpcCArICcgJyArIG1vdmVfcmlnaHQ7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICB0b3VjaGVuZDogKGV2ZW50KSA9PiB7XG4gICAgICAgICAgY29uc3QgZWxlbWVudCA9IGV2ZW50LmN1cnJlbnRUYXJnZXQ7XG4gICAgICAgICAgZWxlbWVudC5jbGFzc05hbWUgPSBwb3J0Zm9saW9fY2xpcCArICcgJyArIG1vdmVfc3RvcDtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSksXG4gICAgbmV3IENvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtwb3J0Zm9saW9fc2xpZGVyX3JpZ2h0XSxcbiAgICAgIGV2ZW50OiB7IG1vdXNlZW50ZXI6IChldmVudCkgPT4gbW91c2VFbnRlclNsaWRlcihldmVudCkgfSxcbiAgICB9KSxcbiAgXSxcbn0pO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBQb3J0Zm9saW8gZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGlkOiAncG9ydGZvbGlvJyxcbiAgICAgIGVsZW1lbnQ6ICdzZWN0aW9uJyxcbiAgICAgIGNsYXNzZXM6IFtwb3J0Zm9saW9dLFxuICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgICAgY2xhc3NlczogW3BvcnRmb2xpb19jb250YWluZXJdLFxuICAgICAgICAgIGNoaWxkcmVuOiBbaGVhZGVyLCBzbGlkZXJdLFxuICAgICAgICB9KSxcbiAgICAgIF0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnQC9jb21wb25lbnRzL3RpdGxlL1RpdGxlJztcbmltcG9ydCB7XG4gIHByaWNlLFxuICBwcmljZV9jb250YWluZXIsXG4gIHByaWNlX2hlYWRlcixcbiAgcHJpY2VfdGV4dCxcbiAgcHJpY2VfY2FyZHMsXG59IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5pbXBvcnQgQ2FyZCBmcm9tICdAL2NvbXBvbmVudHMvY2FyZC9DYXJkJztcbmltcG9ydCB7IGNhcmRzIH0gZnJvbSAnLi9jYXJkcyc7XG5cbmNvbnN0IGhlYWRlciA9IG5ldyBDb21wb25lbnQoe1xuICBlbGVtZW50OiAnaGVhZGVyJyxcbiAgY2xhc3NlczogW3ByaWNlX2hlYWRlcl0sXG4gIGNoaWxkcmVuOiBbXG4gICAgbmV3IFRpdGxlKCdoMicsICdQYWNrYWdlcyAmIFByaWNpbmcnLCAnZGFyaycpLFxuICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ3AnLFxuICAgICAgY2xhc3NlczogW3ByaWNlX3RleHRdLFxuICAgICAgY29udGVudDpcbiAgICAgICAgJ0Nob29zZSB0aGUgcGFja2FnZSB0aGF0IHN1aXRzIHlvdXIgc3RvcnkuIEFsbCBvcHRpb25zIGFyZSBjdXN0b21pemFibGUgdG8geW91ciBuZWVkcy4nLFxuICAgIH0pLFxuICBdLFxufSk7XG5cbmNvbnN0IHByaWNlQ2FyZHMgPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2RpdicsXG4gIGNsYXNzZXM6IFtwcmljZV9jYXJkc10sXG4gIGNoaWxkcmVuOiBjYXJkcy5tYXAoKGNhcmQpID0+IHtcbiAgICByZXR1cm4gbmV3IENhcmQoY2FyZCk7XG4gIH0pLFxufSk7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFByaWNlIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBpZDogJ3ByaWNlJyxcbiAgICAgIGVsZW1lbnQ6ICdzZWN0aW9uJyxcbiAgICAgIGNsYXNzZXM6IFtwcmljZV0sXG4gICAgICBjaGlsZHJlbjogW1xuICAgICAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgICBjbGFzc2VzOiBbcHJpY2VfY29udGFpbmVyXSxcbiAgICAgICAgICBjaGlsZHJlbjogW2hlYWRlciwgcHJpY2VDYXJkc10sXG4gICAgICAgIH0pLFxuICAgICAgXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiZXhwb3J0IGNvbnN0IGNhcmRzID0gW1xuICB7XG4gICAgdGl0bGU6ICdNaW5pJyxcbiAgICBpdGVtczogW1xuICAgICAgJ1VwIHRvIDEgaG91ciBvZiBzaG9vdGluZycsXG4gICAgICAnMSBvdXRmaXQgLyAxIGxvY2F0aW9uJyxcbiAgICAgICcyMCBlZGl0ZWQgcGhvdG9zJyxcbiAgICAgICdPbmxpbmUgZ2FsbGVyeScsXG4gICAgICAnRGVsaXZlcnkgd2l0aGluIDcgZGF5cycsXG4gICAgXSxcbiAgICBjb3N0OiAn4oKsMTUwJyxcbiAgICB0ZXh0OiAnRm9yIHNob3J0IHNlc3Npb25zIGFuZCBxdWljayByZXN1bHRzJyxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnQ2xhc3NpYycsXG4gICAgaXRlbXM6IFtcbiAgICAgICdVcCB0byAyIGhvdXJzIG9mIHNob290aW5nJyxcbiAgICAgICcyIG91dGZpdHMgLyAyIGxvY2F0aW9ucycsXG4gICAgICAnNDArIGVkaXRlZCBwaG90b3MnLFxuICAgICAgJ09ubGluZSBnYWxsZXJ5JyxcbiAgICAgICdQcmUtc2hvb3QgY29uc3VsdGF0aW9uJyxcbiAgICAgICdQb3NpbmcgZ3VpZGFuY2UnLFxuICAgICAgJ0RlbGl2ZXJ5IHdpdGhpbiAxMCBkYXlzJyxcbiAgICBdLFxuICAgIGNvc3Q6ICfigqwyODAnLFxuICAgIHRleHQ6ICdQZXJmZWN0IGZvciBjb3VwbGVzLCBwb3J0cmFpdHMsIG9yIGxpZmVzdHlsZScsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1N0b3J5JyxcbiAgICBpdGVtczogW1xuICAgICAgJ1VwIHRvIDQgaG91cnMgb2Ygc2hvb3RpbmcnLFxuICAgICAgJzPigJM0IG91dGZpdHMgYW5kIGxvY2F0aW9ucycsXG4gICAgICAnODArIGVkaXRlZCBwaG90b3MnLFxuICAgICAgJ09ubGluZSBnYWxsZXJ5ICsgYmFja3VwIGxpbmsnLFxuICAgICAgJ0N1c3RvbSByb3V0ZSBwbGFubmluZycsXG4gICAgICAnTW9vZGJvYXJkIGFuZCBzdHlsaW5nIGhlbHAnLFxuICAgICAgJ0luY2x1ZGVzIGJyZWFrcyBhbmQgdHJhdmVsIHRpbWUnLFxuICAgICAgJ0RlbGl2ZXJ5IHdpdGhpbiAxNCBkYXlzJyxcbiAgICBdLFxuICAgIGNvc3Q6ICfigqw0NTAnLFxuICAgIHRleHQ6ICdGb3Igd2hlbiB5b3Ugd2FudCB0byBjYXB0dXJlIGV2ZXJ5dGhpbmcnLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdXZWRkaW5nJyxcbiAgICBpdGVtczogW1xuICAgICAgJ1VwIHRvIDggaG91cnMgb2Ygc2hvb3RpbmcnLFxuICAgICAgJ0FsbCBrZXkgbW9tZW50cyBjb3ZlcmVkJyxcbiAgICAgICcyNTArIGFydGlzdGljYWxseSBlZGl0ZWQgcGhvdG9zJyxcbiAgICAgICdDdXN0b20gdGltZWxpbmUgcGxhbm5pbmcnLFxuICAgICAgJ09ubGluZSBnYWxsZXJ5ICsgVVNCIGRyaXZlJyxcbiAgICAgICdEZWxpdmVyeSB3aXRoaW4gMjEgZGF5cycsXG4gICAgICAnRXh0cmFzOiBwaG90byBhbGJ1bSwgcHJpbnRzJyxcbiAgICAgICdPcHRpb25hbCBzZWNvbmQtZGF5IHNob290JyxcbiAgICBdLFxuICAgIGNvc3Q6ICfigqw5MDAnLFxuICAgIHRleHQ6ICdGdWxsLWRheSBvciBwYXJ0aWFsIHdlZGRpbmcgY292ZXJhZ2UnLFxuICB9LFxuXTtcbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxudmFyIF8xID0gXCJzcmMtYXBwLWFib3V0XCI7XG52YXIgXzIgPSBcInNyYy1hcHAtYWJvdXRfY2FyZFwiO1xudmFyIF8zID0gXCJzcmMtYXBwLWFib3V0X2NvbnRhaW5lclwiO1xudmFyIF80ID0gXCJzcmMtYXBwLWFib3V0X3Bob3RvXCI7XG52YXIgXzUgPSBcInNyYy1hcHAtYWJvdXRfdGV4dFwiO1xudmFyIF82ID0gXCJzcmMtYXBwLWFuY2hvclwiO1xudmFyIF83ID0gXCJzcmMtYXBwLWFwcFwiO1xudmFyIF84ID0gXCJzcmMtYXBwLWJ1cmdlclwiO1xudmFyIF85ID0gXCJzcmMtYXBwLWJ1cmdlcl9hY3RpdmVcIjtcbnZhciBfYSA9IFwic3JjLWFwcC1idXJnZXJfYnRtX2xpbmVcIjtcbnZhciBfYiA9IFwic3JjLWFwcC1idXJnZXJfdG9wX2xpbmVcIjtcbnZhciBfYyA9IFwic3JjLWFwcC1idXR0b25cIjtcbnZhciBfZCA9IFwic3JjLWFwcC1jb3VudGVyXCI7XG52YXIgX2UgPSBcInNyYy1hcHAtY291bnRlcl9jaGFyXCI7XG52YXIgX2YgPSBcInNyYy1hcHAtY291bnRlcl9pbm5lclwiO1xudmFyIF8xMCA9IFwic3JjLWFwcC1jb3VudGVyX2lubmVyX251bWJlclwiO1xudmFyIF8xMSA9IFwic3JjLWFwcC1jb3VudGVyX2lubmVyX3RleHRcIjtcbnZhciBfMTIgPSBcInNyYy1hcHAtZmFxXCI7XG52YXIgXzEzID0gXCJzcmMtYXBwLWZhcV9jb250YWluZXJcIjtcbnZhciBfMTQgPSBcInNyYy1hcHAtZmFxX2hlYWRlclwiO1xudmFyIF8xNSA9IFwic3JjLWFwcC1mYXFfaGVhZGVyX3RleHRcIjtcbnZhciBfMTYgPSBcInNyYy1hcHAtZmFxX2l0ZW1cIjtcbnZhciBfMTcgPSBcInNyYy1hcHAtZmFxX2l0ZW1fdGV4dFwiO1xudmFyIF8xOCA9IFwic3JjLWFwcC1mYXFfaXRlbV90aXRsZVwiO1xudmFyIF8xOSA9IFwic3JjLWFwcC1mYXFfbGlzdFwiO1xudmFyIF8xYSA9IFwic3JjLWFwcC1mb290ZXJcIjtcbnZhciBfMWIgPSBcInNyYy1hcHAtZm9ybVwiO1xudmFyIF8xYyA9IFwic3JjLWFwcC1mb3JtX2NvbnRhaW5lclwiO1xudmFyIF8xZCA9IFwic3JjLWFwcC1oZWFkZXJcIjtcbnZhciBfMWUgPSBcInNyYy1hcHAtaGVhZGVyX2NvbnRhaW5lclwiO1xudmFyIF8xZiA9IFwic3JjLWFwcC1oZXJvXCI7XG52YXIgXzIwID0gXCJzcmMtYXBwLWhlcm9fYmFyXCI7XG52YXIgXzIxID0gXCJzcmMtYXBwLWhlcm9fYmFyX2xpbmVcIjtcbnZhciBfMjIgPSBcInNyYy1hcHAtaGVyb19iYXJfcHJvbW9cIjtcbnZhciBfMjMgPSBcInNyYy1hcHAtaGVyb19iYXJfeWVhclwiO1xudmFyIF8yNCA9IFwic3JjLWFwcC1oZXJvX2NvbnRhaW5lclwiO1xudmFyIF8yNSA9IFwic3JjLWFwcC1oZXJvX2NvbnRlbnRcIjtcbnZhciBfMjYgPSBcInNyYy1hcHAtaGVyb19tYWluXCI7XG52YXIgXzI3ID0gXCJzcmMtYXBwLWhlcm9fbWFpbl9jb250ZW50XCI7XG52YXIgXzI4ID0gXCJzcmMtYXBwLWhlcm9fbWFpbl9jb3VudGVyc1wiO1xudmFyIF8yOSA9IFwic3JjLWFwcC1oZXJvX3Bob3RvXCI7XG52YXIgXzJhID0gXCJzcmMtYXBwLWhlcm9fcGhvdG9faW1nXCI7XG52YXIgXzJiID0gXCJzcmMtYXBwLWhlcm9fdmVyYVwiO1xudmFyIF8yYyA9IFwic3JjLWFwcC1oZXJvX3ZlcmFfaW1nXCI7XG52YXIgXzJkID0gXCJzcmMtYXBwLWhlcm9fdmVyYV90ZXh0XCI7XG52YXIgXzJlID0gXCJzcmMtYXBwLWlucHV0XCI7XG52YXIgXzJmID0gXCJzcmMtYXBwLWxheWVyXCI7XG52YXIgXzMwID0gXCJzcmMtYXBwLWxpbmtzX2NvbnRhaW5lclwiO1xudmFyIF8zMSA9IFwic3JjLWFwcC1sb2dvXCI7XG52YXIgXzMyID0gXCJzcmMtYXBwLWxvZ29fcGF0aFwiO1xudmFyIF8zMyA9IFwic3JjLWFwcC1sb2dvX3N2Z1wiO1xudmFyIF8zNCA9IFwic3JjLWFwcC1tYWluXCI7XG52YXIgXzM1ID0gXCJzcmMtYXBwLW1haW5fcGFnZVwiO1xudmFyIF8zNiA9IFwic3JjLWFwcC1tb2RhbF9jcm9zc1wiO1xudmFyIF8zNyA9IFwic3JjLWFwcC1tb2RhbF9jcm9zc19saW5lXzFcIjtcbnZhciBfMzggPSBcInNyYy1hcHAtbW9kYWxfY3Jvc3NfbGluZV8yXCI7XG52YXIgXzM5ID0gXCJzcmMtYXBwLW1vZGFsX3dpbmRvd1wiO1xudmFyIF8zYSA9IFwic3JjLWFwcC1tb3ZlX2xlZnRcIjtcbnZhciBfM2IgPSBcInNyYy1hcHAtbW92ZV9yaWdodFwiO1xudmFyIF8zYyA9IFwic3JjLWFwcC1tb3ZlX3N0b3BcIjtcbnZhciBfM2QgPSBcInNyYy1hcHAtbmF2XCI7XG52YXIgXzNlID0gXCJzcmMtYXBwLW5hdl9pdGVtXCI7XG52YXIgXzNmID0gXCJzcmMtYXBwLW5hdl9tZW51XCI7XG52YXIgXzQwID0gXCJzcmMtYXBwLW5hdl9vcGVuXCI7XG52YXIgXzQxID0gXCJzcmMtYXBwLW9wYWNpdHlfMVwiO1xudmFyIF80MiA9IFwic3JjLWFwcC1wb3J0Zm9saW9cIjtcbnZhciBfNDMgPSBcInNyYy1hcHAtcG9ydGZvbGlvX2NsaXBcIjtcbnZhciBfNDQgPSBcInNyYy1hcHAtcG9ydGZvbGlvX2NvbnRhaW5lclwiO1xudmFyIF80NSA9IFwic3JjLWFwcC1wb3J0Zm9saW9faGVhZGVyXCI7XG52YXIgXzQ2ID0gXCJzcmMtYXBwLXBvcnRmb2xpb19waG90b1wiO1xudmFyIF80NyA9IFwic3JjLWFwcC1wb3J0Zm9saW9fc2xpZGVyXCI7XG52YXIgXzQ4ID0gXCJzcmMtYXBwLXBvcnRmb2xpb19zbGlkZXJfbGVmdFwiO1xudmFyIF80OSA9IFwic3JjLWFwcC1wb3J0Zm9saW9fc2xpZGVyX3JpZ2h0XCI7XG52YXIgXzRhID0gXCJzcmMtYXBwLXBvcnRmb2xpb190ZXh0XCI7XG52YXIgXzRiID0gXCJzcmMtYXBwLXByaWNlXCI7XG52YXIgXzRjID0gXCJzcmMtYXBwLXByaWNlX2NhcmRcIjtcbnZhciBfNGQgPSBcInNyYy1hcHAtcHJpY2VfY2FyZF9ib3R0b21cIjtcbnZhciBfNGUgPSBcInNyYy1hcHAtcHJpY2VfY2FyZF9saXN0XCI7XG52YXIgXzRmID0gXCJzcmMtYXBwLXByaWNlX2NhcmRfbGlzdF9pdGVtXCI7XG52YXIgXzUwID0gXCJzcmMtYXBwLXByaWNlX2NhcmRfdGV4dFwiO1xudmFyIF81MSA9IFwic3JjLWFwcC1wcmljZV9jYXJkX3RvcFwiO1xudmFyIF81MiA9IFwic3JjLWFwcC1wcmljZV9jYXJkc1wiO1xudmFyIF81MyA9IFwic3JjLWFwcC1wcmljZV9jb250YWluZXJcIjtcbnZhciBfNTQgPSBcInNyYy1hcHAtcHJpY2VfaGVhZGVyXCI7XG52YXIgXzU1ID0gXCJzcmMtYXBwLXByaWNlX3RleHRcIjtcbnZhciBfNTYgPSBcInNyYy1hcHAtc2Nyb2xsXCI7XG52YXIgXzU3ID0gXCJzcmMtYXBwLXNjcm9sbF9hcnJvd1wiO1xudmFyIF81OCA9IFwic3JjLWFwcC1zY3JvbGxfdGV4dFwiO1xudmFyIF81OSA9IFwic3JjLWFwcC10aXRsZVwiO1xudmFyIF81YSA9IFwic3JjLWFwcC10aXRsZV9oMVwiO1xudmFyIF81YiA9IFwic3JjLWFwcC10aXRsZV9oMlwiO1xudmFyIF81YyA9IFwic3JjLWFwcC10aXRsZV9oMl9kYXJrXCI7XG52YXIgXzVkID0gXCJzcmMtYXBwLXRpdGxlX2gzXCI7XG52YXIgXzVlID0gXCJzcmMtYXBwLXRpdGxlX2gzX2RhcmtcIjtcbnZhciBfNWYgPSBcInNyYy1hcHAtdGl0bGVfaDRcIjtcbnZhciBfNjAgPSBcInNyYy1hcHAtdGl0bGVfaDRfZGFya1wiO1xuZXhwb3J0IHsgXzEgYXMgXCJhYm91dFwiLCBfMiBhcyBcImFib3V0X2NhcmRcIiwgXzMgYXMgXCJhYm91dF9jb250YWluZXJcIiwgXzQgYXMgXCJhYm91dF9waG90b1wiLCBfNSBhcyBcImFib3V0X3RleHRcIiwgXzYgYXMgXCJhbmNob3JcIiwgXzcgYXMgXCJhcHBcIiwgXzggYXMgXCJidXJnZXJcIiwgXzkgYXMgXCJidXJnZXJfYWN0aXZlXCIsIF9hIGFzIFwiYnVyZ2VyX2J0bV9saW5lXCIsIF9iIGFzIFwiYnVyZ2VyX3RvcF9saW5lXCIsIF9jIGFzIFwiYnV0dG9uXCIsIF9kIGFzIFwiY291bnRlclwiLCBfZSBhcyBcImNvdW50ZXJfY2hhclwiLCBfZiBhcyBcImNvdW50ZXJfaW5uZXJcIiwgXzEwIGFzIFwiY291bnRlcl9pbm5lcl9udW1iZXJcIiwgXzExIGFzIFwiY291bnRlcl9pbm5lcl90ZXh0XCIsIF8xMiBhcyBcImZhcVwiLCBfMTMgYXMgXCJmYXFfY29udGFpbmVyXCIsIF8xNCBhcyBcImZhcV9oZWFkZXJcIiwgXzE1IGFzIFwiZmFxX2hlYWRlcl90ZXh0XCIsIF8xNiBhcyBcImZhcV9pdGVtXCIsIF8xNyBhcyBcImZhcV9pdGVtX3RleHRcIiwgXzE4IGFzIFwiZmFxX2l0ZW1fdGl0bGVcIiwgXzE5IGFzIFwiZmFxX2xpc3RcIiwgXzFhIGFzIFwiZm9vdGVyXCIsIF8xYiBhcyBcImZvcm1cIiwgXzFjIGFzIFwiZm9ybV9jb250YWluZXJcIiwgXzFkIGFzIFwiaGVhZGVyXCIsIF8xZSBhcyBcImhlYWRlcl9jb250YWluZXJcIiwgXzFmIGFzIFwiaGVyb1wiLCBfMjAgYXMgXCJoZXJvX2JhclwiLCBfMjEgYXMgXCJoZXJvX2Jhcl9saW5lXCIsIF8yMiBhcyBcImhlcm9fYmFyX3Byb21vXCIsIF8yMyBhcyBcImhlcm9fYmFyX3llYXJcIiwgXzI0IGFzIFwiaGVyb19jb250YWluZXJcIiwgXzI1IGFzIFwiaGVyb19jb250ZW50XCIsIF8yNiBhcyBcImhlcm9fbWFpblwiLCBfMjcgYXMgXCJoZXJvX21haW5fY29udGVudFwiLCBfMjggYXMgXCJoZXJvX21haW5fY291bnRlcnNcIiwgXzI5IGFzIFwiaGVyb19waG90b1wiLCBfMmEgYXMgXCJoZXJvX3Bob3RvX2ltZ1wiLCBfMmIgYXMgXCJoZXJvX3ZlcmFcIiwgXzJjIGFzIFwiaGVyb192ZXJhX2ltZ1wiLCBfMmQgYXMgXCJoZXJvX3ZlcmFfdGV4dFwiLCBfMmUgYXMgXCJpbnB1dFwiLCBfMmYgYXMgXCJsYXllclwiLCBfMzAgYXMgXCJsaW5rc19jb250YWluZXJcIiwgXzMxIGFzIFwibG9nb1wiLCBfMzIgYXMgXCJsb2dvX3BhdGhcIiwgXzMzIGFzIFwibG9nb19zdmdcIiwgXzM0IGFzIFwibWFpblwiLCBfMzUgYXMgXCJtYWluX3BhZ2VcIiwgXzM2IGFzIFwibW9kYWxfY3Jvc3NcIiwgXzM3IGFzIFwibW9kYWxfY3Jvc3NfbGluZV8xXCIsIF8zOCBhcyBcIm1vZGFsX2Nyb3NzX2xpbmVfMlwiLCBfMzkgYXMgXCJtb2RhbF93aW5kb3dcIiwgXzNhIGFzIFwibW92ZV9sZWZ0XCIsIF8zYiBhcyBcIm1vdmVfcmlnaHRcIiwgXzNjIGFzIFwibW92ZV9zdG9wXCIsIF8zZCBhcyBcIm5hdlwiLCBfM2UgYXMgXCJuYXZfaXRlbVwiLCBfM2YgYXMgXCJuYXZfbWVudVwiLCBfNDAgYXMgXCJuYXZfb3BlblwiLCBfNDEgYXMgXCJvcGFjaXR5XzFcIiwgXzQyIGFzIFwicG9ydGZvbGlvXCIsIF80MyBhcyBcInBvcnRmb2xpb19jbGlwXCIsIF80NCBhcyBcInBvcnRmb2xpb19jb250YWluZXJcIiwgXzQ1IGFzIFwicG9ydGZvbGlvX2hlYWRlclwiLCBfNDYgYXMgXCJwb3J0Zm9saW9fcGhvdG9cIiwgXzQ3IGFzIFwicG9ydGZvbGlvX3NsaWRlclwiLCBfNDggYXMgXCJwb3J0Zm9saW9fc2xpZGVyX2xlZnRcIiwgXzQ5IGFzIFwicG9ydGZvbGlvX3NsaWRlcl9yaWdodFwiLCBfNGEgYXMgXCJwb3J0Zm9saW9fdGV4dFwiLCBfNGIgYXMgXCJwcmljZVwiLCBfNGMgYXMgXCJwcmljZV9jYXJkXCIsIF80ZCBhcyBcInByaWNlX2NhcmRfYm90dG9tXCIsIF80ZSBhcyBcInByaWNlX2NhcmRfbGlzdFwiLCBfNGYgYXMgXCJwcmljZV9jYXJkX2xpc3RfaXRlbVwiLCBfNTAgYXMgXCJwcmljZV9jYXJkX3RleHRcIiwgXzUxIGFzIFwicHJpY2VfY2FyZF90b3BcIiwgXzUyIGFzIFwicHJpY2VfY2FyZHNcIiwgXzUzIGFzIFwicHJpY2VfY29udGFpbmVyXCIsIF81NCBhcyBcInByaWNlX2hlYWRlclwiLCBfNTUgYXMgXCJwcmljZV90ZXh0XCIsIF81NiBhcyBcInNjcm9sbFwiLCBfNTcgYXMgXCJzY3JvbGxfYXJyb3dcIiwgXzU4IGFzIFwic2Nyb2xsX3RleHRcIiwgXzU5IGFzIFwidGl0bGVcIiwgXzVhIGFzIFwidGl0bGVfaDFcIiwgXzViIGFzIFwidGl0bGVfaDJcIiwgXzVjIGFzIFwidGl0bGVfaDJfZGFya1wiLCBfNWQgYXMgXCJ0aXRsZV9oM1wiLCBfNWUgYXMgXCJ0aXRsZV9oM19kYXJrXCIsIF81ZiBhcyBcInRpdGxlX2g0XCIsIF82MCBhcyBcInRpdGxlX2g0X2RhcmtcIiB9XG4iLCJleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiAoKSB7XG4gIGxldCBkaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgZGl2LnN0eWxlLm92ZXJmbG93WSA9ICdzY3JvbGwnO1xuICBkaXYuc3R5bGUud2lkdGggPSAnNTBweCc7XG4gIGRpdi5zdHlsZS5oZWlnaHQgPSAnNTBweCc7XG4gIGRvY3VtZW50LmJvZHkuYXBwZW5kKGRpdik7XG4gIGxldCBzY3JvbGxXaWR0aCA9IGRpdi5vZmZzZXRXaWR0aCAtIGRpdi5jbGllbnRXaWR0aDtcbiAgZGl2LnJlbW92ZSgpO1xuICByZXR1cm4gc2Nyb2xsV2lkdGg7XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHRvZ2dsZUJvZHlTY3JvbGwgZnJvbSAnLi90b2dnbGVCb2R5U2Nyb2xsJztcbmltcG9ydCBGb3JtIGZyb20gJy4uL3BhZ2VzL21haW4tcGFnZS9mb290ZXIvZm9ybS9Gb3JtJztcbmltcG9ydCB7XG4gIGxheWVyLFxuICBtb2RhbF93aW5kb3csXG4gIG1vZGFsX2Nyb3NzLFxuICBtb2RhbF9jcm9zc19saW5lXzEsXG4gIG1vZGFsX2Nyb3NzX2xpbmVfMixcbn0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIG9wZW5Nb2RhbFdpbmRvdygpIHtcbiAgaWYgKGRvY3VtZW50LmJvZHkuZmlyc3RDaGlsZC5jbGFzc05hbWUgPT09IGxheWVyKSByZXR1cm47XG5cbiAgdG9nZ2xlQm9keVNjcm9sbCgpO1xuICBjb25zdCBmb3JtID0gbmV3IEZvcm0oKTtcbiAgZm9ybS5zZXRDbGFzc2VzKFttb2RhbF93aW5kb3ddKTtcbiAgZm9ybS5hcHBlbmRDaGlsZChcbiAgICBuZXcgQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW21vZGFsX2Nyb3NzXSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBDb21wb25lbnQoe1xuICAgICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICAgIGNsYXNzZXM6IFttb2RhbF9jcm9zc19saW5lXzFdLFxuICAgICAgICB9KSxcbiAgICAgICAgbmV3IENvbXBvbmVudCh7XG4gICAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgICAgY2xhc3NlczogW21vZGFsX2Nyb3NzX2xpbmVfMl0sXG4gICAgICAgIH0pLFxuICAgICAgXSxcbiAgICB9KVxuICApO1xuXG4gIGNvbnN0IG92ZXJsYXkgPSBuZXcgQ29tcG9uZW50KHtcbiAgICBlbGVtZW50OiAnZGl2JyxcbiAgICBjbGFzc2VzOiBbbGF5ZXJdLFxuICAgIGNoaWxkcmVuOiBbZm9ybV0sXG4gICAgZXZlbnQ6IHtcbiAgICAgIGNsaWNrOiAoZXZlbnQpID0+IHtcbiAgICAgICAgY29uc3QgbmFtZSA9IGV2ZW50LnRhcmdldC5jbGFzc05hbWU7XG4gICAgICAgIGlmIChcbiAgICAgICAgICBuYW1lID09PSBsYXllciB8fFxuICAgICAgICAgIG5hbWUgPT09IG1vZGFsX2Nyb3NzIHx8XG4gICAgICAgICAgbmFtZSA9PT0gbW9kYWxfY3Jvc3NfbGluZV8xIHx8XG4gICAgICAgICAgbmFtZSA9PT0gbW9kYWxfY3Jvc3NfbGluZV8yXG4gICAgICAgICkge1xuICAgICAgICAgIChvdmVybGF5LmVsZW1lbnQucmVtb3ZlKCksIHRvZ2dsZUJvZHlTY3JvbGwoKSk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgfSxcbiAgfSk7XG5cbiAgZG9jdW1lbnQuYm9keS5wcmVwZW5kKG92ZXJsYXkuZWxlbWVudCk7XG59XG4iLCJpbXBvcnQgZ2V0U2Nyb2xsV2lkdGggZnJvbSAnQC91dGlscy9nZXRTY3JvbGxXaWR0aCc7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uICgpIHtcbiAgaWYgKGRvY3VtZW50LmJvZHkuc3R5bGUub3ZlcmZsb3cgPT09ICdoaWRkZW4nKSB7XG4gICAgZG9jdW1lbnQuYm9keS5zdHlsZS5vdmVyZmxvdyA9ICcnO1xuICAgIGRvY3VtZW50LmJvZHkuc3R5bGUubWFyZ2luUmlnaHQgPSBgMHB4YDtcbiAgfSBlbHNlIHtcbiAgICBkb2N1bWVudC5ib2R5LnN0eWxlLm92ZXJmbG93ID0gJ2hpZGRlbic7XG4gICAgZG9jdW1lbnQuYm9keS5zdHlsZS5tYXJnaW5SaWdodCA9IGAke2dldFNjcm9sbFdpZHRoKCl9cHhgO1xuICB9XG4gIHJldHVybiBkb2N1bWVudC5ib2R5O1xufVxuIiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18uZyA9IChmdW5jdGlvbigpIHtcblx0aWYgKHR5cGVvZiBnbG9iYWxUaGlzID09PSAnb2JqZWN0JykgcmV0dXJuIGdsb2JhbFRoaXM7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIHRoaXMgfHwgbmV3IEZ1bmN0aW9uKCdyZXR1cm4gdGhpcycpKCk7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHRpZiAodHlwZW9mIHdpbmRvdyA9PT0gJ29iamVjdCcpIHJldHVybiB3aW5kb3c7XG5cdH1cbn0pKCk7IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsInZhciBzY3JpcHRVcmw7XG5pZiAoX193ZWJwYWNrX3JlcXVpcmVfXy5nLmltcG9ydFNjcmlwdHMpIHNjcmlwdFVybCA9IF9fd2VicGFja19yZXF1aXJlX18uZy5sb2NhdGlvbiArIFwiXCI7XG52YXIgZG9jdW1lbnQgPSBfX3dlYnBhY2tfcmVxdWlyZV9fLmcuZG9jdW1lbnQ7XG5pZiAoIXNjcmlwdFVybCAmJiBkb2N1bWVudCkge1xuXHRpZiAoZG9jdW1lbnQuY3VycmVudFNjcmlwdCAmJiBkb2N1bWVudC5jdXJyZW50U2NyaXB0LnRhZ05hbWUudG9VcHBlckNhc2UoKSA9PT0gJ1NDUklQVCcpXG5cdFx0c2NyaXB0VXJsID0gZG9jdW1lbnQuY3VycmVudFNjcmlwdC5zcmM7XG5cdGlmICghc2NyaXB0VXJsKSB7XG5cdFx0dmFyIHNjcmlwdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZShcInNjcmlwdFwiKTtcblx0XHRpZihzY3JpcHRzLmxlbmd0aCkge1xuXHRcdFx0dmFyIGkgPSBzY3JpcHRzLmxlbmd0aCAtIDE7XG5cdFx0XHR3aGlsZSAoaSA+IC0xICYmICghc2NyaXB0VXJsIHx8ICEvXmh0dHAocz8pOi8udGVzdChzY3JpcHRVcmwpKSkgc2NyaXB0VXJsID0gc2NyaXB0c1tpLS1dLnNyYztcblx0XHR9XG5cdH1cbn1cbi8vIFdoZW4gc3VwcG9ydGluZyBicm93c2VycyB3aGVyZSBhbiBhdXRvbWF0aWMgcHVibGljUGF0aCBpcyBub3Qgc3VwcG9ydGVkIHlvdSBtdXN0IHNwZWNpZnkgYW4gb3V0cHV0LnB1YmxpY1BhdGggbWFudWFsbHkgdmlhIGNvbmZpZ3VyYXRpb25cbi8vIG9yIHBhc3MgYW4gZW1wdHkgc3RyaW5nIChcIlwiKSBhbmQgc2V0IHRoZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB2YXJpYWJsZSBmcm9tIHlvdXIgY29kZSB0byB1c2UgeW91ciBvd24gbG9naWMuXG5pZiAoIXNjcmlwdFVybCkgdGhyb3cgbmV3IEVycm9yKFwiQXV0b21hdGljIHB1YmxpY1BhdGggaXMgbm90IHN1cHBvcnRlZCBpbiB0aGlzIGJyb3dzZXJcIik7XG5zY3JpcHRVcmwgPSBzY3JpcHRVcmwucmVwbGFjZSgvXmJsb2I6LywgXCJcIikucmVwbGFjZSgvIy4qJC8sIFwiXCIpLnJlcGxhY2UoL1xcPy4qJC8sIFwiXCIpLnJlcGxhY2UoL1xcL1teXFwvXSskLywgXCIvXCIpO1xuX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gc2NyaXB0VXJsOyIsImltcG9ydCBBcHAgZnJvbSAnLi9hcHAvQXBwJztcbmltcG9ydCB7IG9wYWNpdHlfMSB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5jb25zdCBhcHAgPSBuZXcgQXBwKCk7XG5kb2N1bWVudC5ib2R5LmFwcGVuZChhcHAuZWxlbWVudCk7XG5zZXRUaW1lb3V0KCgpID0+IHtcbiAgYXBwLmVsZW1lbnQuY2xhc3NMaXN0LmFkZChvcGFjaXR5XzEpO1xufSwgNjAwKTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==