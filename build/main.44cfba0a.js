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
    if (!element)
      throw new Error('Element is not created. Provide a valid `element`');
    if (element) this.createElement(element, namespace);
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

  createElement(element, namespace) {
    if (namespace) {
      this.#element = document.createElementNS(namespace, element);
      return this.#element;
    } else {
      this.#element = document.createElement(element);
      return this.#element;
    }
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

/***/ "./src/app/components/logo/Logo.js":
/*!*****************************************!*\
  !*** ./src/app/components/logo/Logo.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Header)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");



class Header extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      element: 'a',
      href: '/',
      title: 'logo',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.logo],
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
/* harmony import */ var _links_Links__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./links/Links */ "./src/app/pages/main-page/footer/links/Links.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");




class Footer extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      element: 'footer',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_2__.footer],
      children: [new _links_Links__WEBPACK_IMPORTED_MODULE_1__["default"]()],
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
  new _components_anchor_Anchor__WEBPACK_IMPORTED_MODULE_1__["default"]('telegram', 'https://t.me/Bnz1905'),
  new _components_anchor_Anchor__WEBPACK_IMPORTED_MODULE_1__["default"]('github', 'https://github.com/Peccopa'),
  new _components_anchor_Anchor__WEBPACK_IMPORTED_MODULE_1__["default"](
    'rsschool',
    'https://app.rs.school/cv/0dc63a95-0fa2-42f4-8bb8-3bf801491f9b'
  ),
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
/* harmony export */   "default": () => (/* binding */ Header)
/* harmony export */ });
/* harmony import */ var _components_Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/Component */ "./src/app/components/Component.js");
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");
/* harmony import */ var _components_title_Title__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/title/Title */ "./src/app/components/title/Title.js");
/* harmony import */ var _components_logo_Logo__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components/logo/Logo */ "./src/app/components/logo/Logo.js");





const logo = new _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"]({
  element: 'a',
  href: '/',
  title: 'Title',
  children: [new _components_title_Title__WEBPACK_IMPORTED_MODULE_2__["default"]('h1', 'Virtual Music Kit')],
});

class Header extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      element: 'header',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.header],
      children: [logo, new _components_logo_Logo__WEBPACK_IMPORTED_MODULE_3__["default"]()],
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
/* harmony import */ var _styles_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles.modules */ "./src/app/styles.modules.scss");



class Main extends _components_Component__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(
    props = {
      element: 'main',
      classes: [_styles_modules__WEBPACK_IMPORTED_MODULE_1__.main],
      children: [],
    }
  ) {
    super(props);
  }
}


/***/ }),

/***/ "./src/app/styles.modules.scss":
/*!*************************************!*\
  !*** ./src/app/styles.modules.scss ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   anchor: () => (/* binding */ _1),
/* harmony export */   app: () => (/* binding */ _2),
/* harmony export */   footer: () => (/* binding */ _3),
/* harmony export */   header: () => (/* binding */ _4),
/* harmony export */   links_container: () => (/* binding */ _5),
/* harmony export */   logo: () => (/* binding */ _6),
/* harmony export */   main: () => (/* binding */ _7),
/* harmony export */   main_page: () => (/* binding */ _8),
/* harmony export */   opacity_1: () => (/* binding */ _9),
/* harmony export */   title: () => (/* binding */ _a),
/* harmony export */   title_h1: () => (/* binding */ _b)
/* harmony export */ });
// extracted by mini-css-extract-plugin
var _1 = "src-app-anchor";
var _2 = "src-app-app";
var _3 = "src-app-footer";
var _4 = "src-app-header";
var _5 = "src-app-links_container";
var _6 = "src-app-logo";
var _7 = "src-app-main";
var _8 = "src-app-main_page";
var _9 = "src-app-opacity_1";
var _a = "src-app-title";
var _b = "src-app-title_h1";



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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUFDQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQzdCK0M7QUFDTDtBQUNHO0FBQ0g7O0FBRTFDLGlCQUFpQiw2REFBUztBQUMxQjtBQUNBO0FBQ0E7QUFDQSxpQkFBaUIsK0RBQUs7QUFDdEIsQ0FBQzs7QUFFYyxxQkFBcUIsNkRBQVM7QUFDN0M7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLG1EQUFNO0FBQ3RCLDJCQUEyQiw2REFBSTtBQUMvQjtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7OztBQ3RCK0M7QUFDUDs7QUFFekIsbUJBQW1CLDZEQUFTO0FBQzNDO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixpREFBSTtBQUNwQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNiQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDa007Ozs7Ozs7VUNabE07VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7Ozs7V0N0QkE7V0FDQTtXQUNBO1dBQ0E7V0FDQSx5Q0FBeUMsd0NBQXdDO1dBQ2pGO1dBQ0E7V0FDQSxFOzs7OztXQ1BBLHdGOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RCxFOzs7Ozs7Ozs7Ozs7O0FDTjRCO0FBQ2lCOztBQUU3QyxnQkFBZ0IsZ0RBQUc7QUFDbkI7O0FBRUE7QUFDQSw0QkFBNEIsc0RBQVM7QUFDckMsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvQXBwLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvY29tcG9uZW50cy9Db21wb25lbnQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9jb21wb25lbnRzL2FuY2hvci9BbmNob3IuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9jb21wb25lbnRzL2xvZ28vTG9nby5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL2NvbXBvbmVudHMvdGl0bGUvVGl0bGUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2FwcC9wYWdlcy9NYWluUGFnZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9mb290ZXIvRm9vdGVyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL2Zvb3Rlci9saW5rcy9MaW5rcy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3BhZ2VzL21haW4tcGFnZS9oZWFkZXIvSGVhZGVyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9hcHAvcGFnZXMvbWFpbi1wYWdlL21haW4vTWFpbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvYXBwL3N0eWxlcy5tb2R1bGVzLnNjc3M/NzEzMiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCBNYWluUGFnZSBmcm9tICdAL3BhZ2VzL01haW5QYWdlJztcbmltcG9ydCB7IGFwcCB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBcHAgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcm9wcyA9IHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW2FwcF0sXG4gICAgICBjaGlsZHJlbjogW25ldyBNYWluUGFnZSgpXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ29tcG9uZW50IHtcbiAgI2VsZW1lbnQgPSBudWxsO1xuICAjY2hpbGRyZW4gPSBbXTtcblxuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIGNvbnN0IHtcbiAgICAgIGVsZW1lbnQsXG4gICAgICBjbGFzc2VzLFxuICAgICAgY29udGVudCxcbiAgICAgIGNoaWxkcmVuLFxuICAgICAgYXR0cmlidXRlcyxcbiAgICAgIHNyYyxcbiAgICAgIGFsdCxcbiAgICAgIG5hbWVzcGFjZSxcbiAgICAgIGhyZWYsXG4gICAgICB0eXBlLFxuICAgICAgcGxhY2Vob2xkZXIsXG4gICAgICBuYW1lLFxuICAgICAgZXZlbnQsXG4gICAgICB0aXRsZSxcbiAgICAgIGlkLFxuICAgIH0gPSBwcm9wcztcbiAgICBpZiAoIWVsZW1lbnQpXG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ0VsZW1lbnQgaXMgbm90IGNyZWF0ZWQuIFByb3ZpZGUgYSB2YWxpZCBgZWxlbWVudGAnKTtcbiAgICBpZiAoZWxlbWVudCkgdGhpcy5jcmVhdGVFbGVtZW50KGVsZW1lbnQsIG5hbWVzcGFjZSk7XG4gICAgaWYgKGV2ZW50KSB0aGlzLmFkZExpc3RlbmVyKGV2ZW50KTtcbiAgICBpZiAoY2xhc3NlcykgdGhpcy5zZXRDbGFzc2VzKGNsYXNzZXMpO1xuICAgIGlmIChjaGlsZHJlbikgdGhpcy5hcHBlbmRDaGlsZHJlbihjaGlsZHJlbik7XG4gICAgaWYgKGF0dHJpYnV0ZXMpIHRoaXMuc2V0QXR0cmlidXRlcyhhdHRyaWJ1dGVzKTtcbiAgICBpZiAoY29udGVudCkgdGhpcy5zZXRUZXh0Q29udGVudChjb250ZW50KTtcbiAgICBpZiAocGxhY2Vob2xkZXIpIHRoaXMuc2V0UGxhY2Vob2xkZXIocGxhY2Vob2xkZXIpO1xuICAgIGlmICh0eXBlKSB0aGlzLnNldFR5cGUodHlwZSk7XG4gICAgaWYgKG5hbWUpIHRoaXMuc2V0TmFtZShuYW1lKTtcbiAgICBpZiAoaHJlZikgdGhpcy5zZXRIcmVmKGhyZWYpO1xuICAgIGlmIChzcmMpIHRoaXMuc2V0U3JjKHNyYyk7XG4gICAgaWYgKGFsdCkgdGhpcy5zZXRBbHQoYWx0KTtcbiAgICBpZiAodGl0bGUpIHRoaXMuc2V0VGl0bGUodGl0bGUpO1xuICAgIGlmIChpZCkgdGhpcy5zZXRJZChpZCk7XG4gIH1cblxuICBnZXQgZWxlbWVudCgpIHtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIGdldCBjaGlsZHJlbigpIHtcbiAgICByZXR1cm4gdGhpcy4jY2hpbGRyZW47XG4gIH1cblxuICBjcmVhdGVFbGVtZW50KGVsZW1lbnQsIG5hbWVzcGFjZSkge1xuICAgIGlmIChuYW1lc3BhY2UpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50TlMobmFtZXNwYWNlLCBlbGVtZW50KTtcbiAgICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLiNlbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChlbGVtZW50KTtcbiAgICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICAgIH1cbiAgfVxuXG4gIHNldENsYXNzZXMoY2xhc3Nlcykge1xuICAgIGlmICh0eXBlb2YgY2xhc3NlcyA9PT0gJ3N0cmluZycpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQuY2xhc3NMaXN0LmFkZChjbGFzc2VzKTtcbiAgICB9IGVsc2UgaWYgKEFycmF5LmlzQXJyYXkoY2xhc3NlcykpIHtcbiAgICAgIGNsYXNzZXMuZm9yRWFjaCgoYykgPT4gdGhpcy4jZWxlbWVudC5jbGFzc0xpc3QuYWRkKGMpKTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBzZXRBdHRyaWJ1dGVzKGF0dHJpYnV0ZXMpIHtcbiAgICBPYmplY3QuZW50cmllcyhhdHRyaWJ1dGVzKS5mb3JFYWNoKChba2V5LCB2YWx1ZV0pID0+XG4gICAgICB0aGlzLiNlbGVtZW50LnNldEF0dHJpYnV0ZShrZXksIHZhbHVlKVxuICAgICk7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBhcHBlbmRDaGlsZHJlbihjaGlsZHJlbikge1xuICAgIGNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiB0aGlzLmFwcGVuZENoaWxkKGNoaWxkKSk7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBhcHBlbmRDaGlsZChjaGlsZCkge1xuICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kKGNoaWxkLmVsZW1lbnQpO1xuICAgIHRoaXMuI2NoaWxkcmVuLnB1c2goY2hpbGQpO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgc2V0VGV4dENvbnRlbnQoY29udGVudCkge1xuICAgIHRoaXMuI2VsZW1lbnQudGV4dENvbnRlbnQgPSBjb250ZW50O1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgc2V0SHJlZihocmVmKSB7XG4gICAgdGhpcy4jZWxlbWVudC5ocmVmID0gaHJlZjtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldFR5cGUodHlwZSkge1xuICAgIHRoaXMuI2VsZW1lbnQudHlwZSA9IHR5cGU7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBzZXRQbGFjZWhvbGRlcihwbGFjZWhvbGRlcikge1xuICAgIHRoaXMuI2VsZW1lbnQucGxhY2Vob2xkZXIgPSBwbGFjZWhvbGRlcjtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIHNldE5hbWUobmFtZSkge1xuICAgIHRoaXMuI2VsZW1lbnQubmFtZSA9IG5hbWU7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBhZGRMaXN0ZW5lcihldmVudCkge1xuICAgIGNvbnN0IGV2ZW50cyA9IE9iamVjdC5lbnRyaWVzKGV2ZW50KTtcbiAgICBldmVudHMuZm9yRWFjaCgoZSkgPT4ge1xuICAgICAgdGhpcy4jZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKGVbMF0sIGVbMV0pO1xuICAgIH0pO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgc2V0U3JjKHNyYykge1xuICAgIHRoaXMuI2VsZW1lbnQuc3JjID0gc3JjO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgc2V0QWx0KGFsdCkge1xuICAgIHRoaXMuI2VsZW1lbnQuYWx0ID0gYWx0O1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgc2V0VGl0bGUodGl0bGUpIHtcbiAgICB0aGlzLiNlbGVtZW50LnRpdGxlID0gdGl0bGU7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICBzZXRJZChpZCkge1xuICAgIHRoaXMuI2VsZW1lbnQuaWQgPSBpZDtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCB7IGFuY2hvciB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBbmNob3IgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBjb250ZW50ID0gJ2xpbmsnLFxuICAgIGhyZWYgPSAnIycsXG4gICAgbW9kaWZpZXIgPSAnJyxcbiAgICBjbGFzc2VzID0gYCR7YW5jaG9yfSR7bW9kaWZpZXIgJiYgJ18nICsgbW9kaWZpZXJ9YFxuICApIHtcbiAgICBzdXBlcih7IGVsZW1lbnQ6ICdhJywgY29udGVudCwgY2xhc3NlcywgaHJlZiB9KTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCB7IGxvZ28gfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgSGVhZGVyIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnYScsXG4gICAgICBocmVmOiAnLycsXG4gICAgICB0aXRsZTogJ2xvZ28nLFxuICAgICAgY2xhc3NlczogW2xvZ29dLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IHsgdGl0bGUgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGl0bGUgZXh0ZW5kcyBDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBlbGVtZW50ID0gJ2gxJyxcbiAgICBjb250ZW50ID0gJ0hlYWRlci0xJyxcbiAgICBtb2RpZmllciA9ICcnLFxuICAgIGNsYXNzZXMgPSBbXG4gICAgICB0aXRsZSxcbiAgICAgIGAke3RpdGxlfV8ke2VsZW1lbnR9YCxcbiAgICAgIGAke3RpdGxlfV8ke2VsZW1lbnR9JHttb2RpZmllciAmJiAnXycgKyBtb2RpZmllcn1gLFxuICAgIF1cbiAgKSB7XG4gICAgc3VwZXIoeyBlbGVtZW50LCBjb250ZW50LCBjbGFzc2VzIH0pO1xuICB9XG59XG4iLCJpbXBvcnQgQ29tcG9uZW50IGZyb20gJ0AvY29tcG9uZW50cy9Db21wb25lbnQnO1xuaW1wb3J0IEhlYWRlciBmcm9tICdAL3BhZ2VzL21haW4tcGFnZS9oZWFkZXIvSGVhZGVyJztcbmltcG9ydCBNYWluIGZyb20gJ0AvcGFnZXMvbWFpbi1wYWdlL21haW4vTWFpbic7XG5pbXBvcnQgRm9vdGVyIGZyb20gJ0AvcGFnZXMvbWFpbi1wYWdlL2Zvb3Rlci9Gb290ZXInO1xuaW1wb3J0IHsgbWFpbl9wYWdlIH0gZnJvbSAnQC9zdHlsZXMubW9kdWxlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE1haW5QYWdlIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFttYWluX3BhZ2VdLFxuICAgICAgY2hpbGRyZW46IFtuZXcgSGVhZGVyKCksIG5ldyBNYWluKCksIG5ldyBGb290ZXIoKV0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgTGlua3MgZnJvbSAnLi9saW5rcy9MaW5rcyc7XG5pbXBvcnQgeyBmb290ZXIgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRm9vdGVyIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnZm9vdGVyJyxcbiAgICAgIGNsYXNzZXM6IFtmb290ZXJdLFxuICAgICAgY2hpbGRyZW46IFtuZXcgTGlua3MoKV0sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgQW5jaG9yIGZyb20gJ0AvY29tcG9uZW50cy9hbmNob3IvQW5jaG9yJztcbmltcG9ydCB7IGxpbmtzX2NvbnRhaW5lciB9IGZyb20gJ0Avc3R5bGVzLm1vZHVsZXMnO1xuXG5jb25zdCBjaGlsZHJlbiA9IFtcbiAgbmV3IEFuY2hvcigndGVsZWdyYW0nLCAnaHR0cHM6Ly90Lm1lL0JuejE5MDUnKSxcbiAgbmV3IEFuY2hvcignZ2l0aHViJywgJ2h0dHBzOi8vZ2l0aHViLmNvbS9QZWNjb3BhJyksXG4gIG5ldyBBbmNob3IoXG4gICAgJ3Jzc2Nob29sJyxcbiAgICAnaHR0cHM6Ly9hcHAucnMuc2Nob29sL2N2LzBkYzYzYTk1LTBmYTItNDJmNC04YmI4LTNiZjgwMTQ5MWY5YidcbiAgKSxcbl07XG5jaGlsZHJlbi5mb3JFYWNoKChhKSA9PlxuICBhLnNldEF0dHJpYnV0ZXMoe1xuICAgIHJlbDogJ25vb3BlbicsXG4gICAgdGFyZ2V0OiAnX2JsYW5rJyxcbiAgfSlcbik7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIExpbmtzIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtsaW5rc19jb250YWluZXJdLFxuICAgICAgY2hpbGRyZW4sXG4gICAgfVxuICApIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gIH1cbn1cbiIsImltcG9ydCBDb21wb25lbnQgZnJvbSAnQC9jb21wb25lbnRzL0NvbXBvbmVudCc7XG5pbXBvcnQgeyBoZWFkZXIgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcbmltcG9ydCBUaXRsZSBmcm9tICdAL2NvbXBvbmVudHMvdGl0bGUvVGl0bGUnO1xuaW1wb3J0IExvZ28gZnJvbSAnQC9jb21wb25lbnRzL2xvZ28vTG9nbyc7XG5cbmNvbnN0IGxvZ28gPSBuZXcgQ29tcG9uZW50KHtcbiAgZWxlbWVudDogJ2EnLFxuICBocmVmOiAnLycsXG4gIHRpdGxlOiAnVGl0bGUnLFxuICBjaGlsZHJlbjogW25ldyBUaXRsZSgnaDEnLCAnVmlydHVhbCBNdXNpYyBLaXQnKV0sXG59KTtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgSGVhZGVyIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJvcHMgPSB7XG4gICAgICBlbGVtZW50OiAnaGVhZGVyJyxcbiAgICAgIGNsYXNzZXM6IFtoZWFkZXJdLFxuICAgICAgY2hpbGRyZW46IFtsb2dvLCBuZXcgTG9nbygpXSxcbiAgICB9XG4gICkge1xuICAgIHN1cGVyKHByb3BzKTtcbiAgfVxufVxuIiwiaW1wb3J0IENvbXBvbmVudCBmcm9tICdAL2NvbXBvbmVudHMvQ29tcG9uZW50JztcbmltcG9ydCB7IG1haW4gfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTWFpbiBleHRlbmRzIENvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKFxuICAgIHByb3BzID0ge1xuICAgICAgZWxlbWVudDogJ21haW4nLFxuICAgICAgY2xhc3NlczogW21haW5dLFxuICAgICAgY2hpbGRyZW46IFtdLFxuICAgIH1cbiAgKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbnZhciBfMSA9IFwic3JjLWFwcC1hbmNob3JcIjtcbnZhciBfMiA9IFwic3JjLWFwcC1hcHBcIjtcbnZhciBfMyA9IFwic3JjLWFwcC1mb290ZXJcIjtcbnZhciBfNCA9IFwic3JjLWFwcC1oZWFkZXJcIjtcbnZhciBfNSA9IFwic3JjLWFwcC1saW5rc19jb250YWluZXJcIjtcbnZhciBfNiA9IFwic3JjLWFwcC1sb2dvXCI7XG52YXIgXzcgPSBcInNyYy1hcHAtbWFpblwiO1xudmFyIF84ID0gXCJzcmMtYXBwLW1haW5fcGFnZVwiO1xudmFyIF85ID0gXCJzcmMtYXBwLW9wYWNpdHlfMVwiO1xudmFyIF9hID0gXCJzcmMtYXBwLXRpdGxlXCI7XG52YXIgX2IgPSBcInNyYy1hcHAtdGl0bGVfaDFcIjtcbmV4cG9ydCB7IF8xIGFzIFwiYW5jaG9yXCIsIF8yIGFzIFwiYXBwXCIsIF8zIGFzIFwiZm9vdGVyXCIsIF80IGFzIFwiaGVhZGVyXCIsIF81IGFzIFwibGlua3NfY29udGFpbmVyXCIsIF82IGFzIFwibG9nb1wiLCBfNyBhcyBcIm1haW5cIiwgXzggYXMgXCJtYWluX3BhZ2VcIiwgXzkgYXMgXCJvcGFjaXR5XzFcIiwgX2EgYXMgXCJ0aXRsZVwiLCBfYiBhcyBcInRpdGxlX2gxXCIgfVxuIiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJpbXBvcnQgQXBwIGZyb20gJy4vYXBwL0FwcCc7XG5pbXBvcnQgeyBvcGFjaXR5XzEgfSBmcm9tICdAL3N0eWxlcy5tb2R1bGVzJztcblxuY29uc3QgYXBwID0gbmV3IEFwcCgpO1xuZG9jdW1lbnQuYm9keS5hcHBlbmQoYXBwLmVsZW1lbnQpO1xuXG5zZXRUaW1lb3V0KCgpID0+IHtcbiAgYXBwLmVsZW1lbnQuY2xhc3NMaXN0LmFkZChvcGFjaXR5XzEpO1xufSwgNjAwKTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==