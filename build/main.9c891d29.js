/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/components/App/App.js":
/*!***********************************!*\
  !*** ./src/components/App/App.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ App)
/* harmony export */ });
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/appStore */ "./src/core/appStore.js");
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/dispatcher */ "./src/core/dispatcher.js");
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _components_StartScreen_StartScreen__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/components/StartScreen/StartScreen */ "./src/components/StartScreen/StartScreen.js");
/* harmony import */ var _App_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./App.module */ "./src/components/App/App.module.scss");
/* harmony import */ var _styles_global__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/styles/global */ "./src/styles/global.scss");







class App extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_2__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_App_module__WEBPACK_IMPORTED_MODULE_4__.app, 'hidden'],
      parent,
    });

    this.setChildren([new _components_StartScreen_StartScreen__WEBPACK_IMPORTED_MODULE_3__["default"]({ parent: this })]);
    this.unsubscribe = _core_appStore__WEBPACK_IMPORTED_MODULE_0__["default"].subscribe(this.handleVisibilityChange);
  }

  showApp() {
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_1__.dispatch)({ type: 'visible_true' });
  }

  hideApp() {
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_1__.dispatch)({ type: 'visible_false' });
  }

  handleVisibilityChange = (state) => {
    if (state.visible) {
      this.show();
    } else {
      this.hide();
    }
  };

  onUnmount() {
    this.unsubscribe?.();
  }
}


/***/ }),

/***/ "./src/components/App/App.module.scss":
/*!********************************************!*\
  !*** ./src/components/App/App.module.scss ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   app: () => (/* binding */ _1)
/* harmony export */ });
// extracted by mini-css-extract-plugin
var _1 = "src-components-App-app";



/***/ }),

/***/ "./src/components/StartScreen/StartScreen.js":
/*!***************************************************!*\
  !*** ./src/components/StartScreen/StartScreen.js ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ StartScreen)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _StartScreen_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./StartScreen.module */ "./src/components/StartScreen/StartScreen.module.scss");



class StartScreen extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(props) {
    super({
      element: 'div',
      classes: _StartScreen_module__WEBPACK_IMPORTED_MODULE_1__.screen,
      ...props,
    });

    // this.startScreen = new StartScreen({ parent: this });
    // this.setChildren([this.startScreen]);
  }
}


/***/ }),

/***/ "./src/components/StartScreen/StartScreen.module.scss":
/*!************************************************************!*\
  !*** ./src/components/StartScreen/StartScreen.module.scss ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   screen: () => (/* binding */ _1)
/* harmony export */ });
// extracted by mini-css-extract-plugin
var _1 = "src-components-StartScreen-screen";



/***/ }),

/***/ "./src/core/BaseComponent.js":
/*!***********************************!*\
  !*** ./src/core/BaseComponent.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ BaseComponent)
/* harmony export */ });
class BaseComponent {
  #element = null;
  #children = [];
  #parent = null;
  #listeners = [];

  constructor({ element, namespace, parent, ...rest }) {
    if (!element) {
      throw new Error('Provide a valid `element`.');
    }

    this.createElement(element, namespace);
    if (parent) this.#parent = parent;

    // Автоматический вызов setX для props
    Object.entries(rest).forEach(([key, value]) => {
      const method = `set${key[0].toUpperCase()}${key.slice(1)}`;
      if (typeof this[method] === 'function') {
        this[method](value);
      }
    });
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
    return this.#parent ? this.#parent.root : this;
  }

  // === CREATION ===
  createElement(element, namespace) {
    this.#element = namespace
      ? document.createElementNS(namespace, element)
      : document.createElement(element);
    return this.#element;
  }

  // === LISTENERS ===
  setListeners(listeners) {
    const entries = Object.entries(listeners);
    entries.forEach(([event, handler]) => {
      this.#element?.addEventListener(event, handler);
      this.#listeners.push({ event, handler });
    });
    return this;
  }

  removeListeners() {
    this.#listeners.forEach(({ event, handler }) =>
      this.#element?.removeEventListener(event, handler)
    );
    this.#listeners = [];
    return this;
  }

  // === CLASSES ===
  setClasses(classes) {
    this.#element?.classList.add(...this.#normalizeArray(classes));
    return this;
  }

  removeClasses(classes) {
    this.#element?.classList.remove(...this.#normalizeArray(classes));
    return this;
  }

  // === ATTRIBUTES ===
  setAttributes(attributes) {
    if (!attributes) return this;
    Object.entries(attributes).forEach(([key, value]) => {
      if (value === false || value === null || value === undefined) {
        this.#element.removeAttribute(key);
      } else {
        this.#element.setAttribute(key, value);
      }
    });
    return this;
  }

  // === CHILDREN ===
  setChildren(children) {
    const fragment = document.createDocumentFragment();
    children.forEach((child) => {
      fragment.appendChild(child.element);
      this.#children.push(child);
      child.#parent = this;
    });
    this.#element.appendChild(fragment);
    return this;
  }

  setChild(child) {
    this.#element.append(child.element);
    this.#children.push(child);
    child.#parent = this;
    return this;
  }

  removeChild(child) {
    const index = this.#children.indexOf(child);
    if (index !== -1) {
      child.remove();
      this.#children.splice(index, 1);
    }
    return this;
  }

  // === CONTENT ===
  setContent(content) {
    if (typeof content === 'string' || typeof content === 'number') {
      this.#element.textContent = content;
    } else if (content instanceof Node) {
      this.#element.textContent = '';
      this.#element.appendChild(content);
    }
    return this;
  }

  // === SHORTCUT SETTERS ===
  setId(id) {
    this.#element.id = id;
    return this;
  }
  setTitle(title) {
    this.#element.title = title;
    return this;
  }
  setSrc(src) {
    this.#element.src = src;
    return this;
  }
  setHref(href) {
    this.#element.href = href;
    return this;
  }
  setType(type) {
    this.#element.type = type;
    return this;
  }
  setAlt(alt) {
    this.#element.alt = alt;
    return this;
  }
  setName(name) {
    this.#element.name = name;
    return this;
  }
  setPlaceholder(p) {
    this.#element.placeholder = p;
    return this;
  }

  // === SEARCH ===
  findParent(className) {
    let current = this.parent;
    while (current) {
      if (current.constructor.name === className) return current;
      current = current.parent;
    }
    return null;
  }

  findChild(className) {
    for (const child of this.#children) {
      if (child.constructor.name === className) return child;
      const found = child.findChild(className);
      if (found) return found;
    }
    return null;
  }

  // === LIFECYCLE ===
  onMount() {}
  onUnmount() {}

  remove() {
    this.onUnmount();
    this.removeListeners();

    if (this.#element?.parentNode) {
      this.#element.parentNode.removeChild(this.#element);
    }

    this.#children.forEach((child) => child.remove());
    this.#children = [];

    if (this.#parent) {
      const index = this.#parent.children.indexOf(this);
      if (index !== -1) this.#parent.children.splice(index, 1);
    }

    this.#parent = null;
    this.#element = null;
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

  toggle() {
    if (this.element.classList.contains('hidden')) {
      this.show();
    } else {
      this.hide();
    }
  }

  // === UTILS ===
  #normalizeArray(value) {
    return Array.isArray(value) ? value : [value];
  }
}


/***/ }),

/***/ "./src/core/Store.js":
/*!***************************!*\
  !*** ./src/core/Store.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Store)
/* harmony export */ });
class Store {
  #state; // это будет наше глобальное хранилище
  #listeners = new Set(); // уникальные функции, которые уведомляются об изменении state

  constructor(initialState = {}) {
    this.#state = { ...initialState };
  }

  getState() {
    return { ...this.#state };
  }

  setState(partialState) {
    this.#state = { ...this.#state, ...partialState };
    this.#notify(); // после изменения состояния (после setState)
  }

  subscribe(listener) {
    // а это мы добавляем колбэки
    if (typeof listener !== 'function')
      throw new Error('Listener must be a function');
    this.#listeners.add(listener); // в пачки с колбэками
    listener(this.getState()); // первый вызов после добавления с текущисм состоянием, инициализация так сказать
    return () => this.#listeners.delete(listener); // возвращает выражение (ключ) для дальнейшей работы с "отпиской"
  }

  #notify() {
    // типа оповещение попыщикофф
    [...this.#listeners].forEach((callback) => {
      //пробрасываем изменённое состояние по всем слушателям
      try {
        callback(this.getState()); // вызываем коллбэк с новым состоянмк
      } catch (err) {
        throw new Error(err); // бросаемся ошибками
      }
    });
  }
}


/***/ }),

/***/ "./src/core/appStore.js":
/*!******************************!*\
  !*** ./src/core/appStore.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Store__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Store */ "./src/core/Store.js");


const initial = {
  visible: false,
};

const appStore = new _Store__WEBPACK_IMPORTED_MODULE_0__["default"](initial);
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (appStore);


/***/ }),

/***/ "./src/core/dispatcher.js":
/*!********************************!*\
  !*** ./src/core/dispatcher.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   dispatch: () => (/* binding */ dispatch)
/* harmony export */ });
/* harmony import */ var _appStore__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./appStore */ "./src/core/appStore.js");
/* harmony import */ var _reducer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./reducer */ "./src/core/reducer.js");


// добрый вечер, я диспетчер, держите объект с типом действия
function dispatch(action) {
  // { type: 'SHOW_APP' }
  const newState = (0,_reducer__WEBPACK_IMPORTED_MODULE_1__.appReducer)(_appStore__WEBPACK_IMPORTED_MODULE_0__["default"].getState(), action); // вызов редюсера с текущим состоянием и объектом типа действия
  // редюсер колдует -> сморти редюсер

  _appStore__WEBPACK_IMPORTED_MODULE_0__["default"].setState(newState); // присваивает новый объект состоянм
  //далее происходит оповещение подписоты
  // сложнаааааа
}


/***/ }),

/***/ "./src/core/reducer.js":
/*!*****************************!*\
  !*** ./src/core/reducer.js ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   appReducer: () => (/* binding */ appReducer)
/* harmony export */ });
function appReducer(state, action) {
  // получает текущее глобальное состояние и действие из диспктчера
  switch (
    action.type // выбор действия из списка
  ) {
    case 'visible_true':
      return { ...state, visible: true }; // возвращает новый объект состояния в диспетчер
    case 'visible_false':
      return { ...state, visible: false };
    default:
      return state;
  }
}


/***/ }),

/***/ "./src/styles/global.scss":
/*!********************************!*\
  !*** ./src/styles/global.scss ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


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
/* harmony import */ var _components_App_App__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/App/App */ "./src/components/App/App.js");


const app = new _components_App_App__WEBPACK_IMPORTED_MODULE_0__["default"](null);
document.body.append(app.element);

window.addEventListener('load', () => {
  app.showApp();
});

})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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OztBQUVBO0FBQ0Esb0JBQW9CO0FBQ3BCLG9CQUFvQjtBQUNwQjs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG1DQUFtQztBQUNuQywrQkFBK0I7QUFDL0IsbURBQW1EO0FBQ25EOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxtQ0FBbUM7QUFDbkMsUUFBUTtBQUNSLDhCQUE4QjtBQUM5QjtBQUNBLEtBQUs7QUFDTDtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7O0FDckM0Qjs7QUFFNUI7QUFDQTtBQUNBOztBQUVBLHFCQUFxQiw4Q0FBSztBQUMxQixpRUFBZSxRQUFRLEVBQUM7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDUFU7QUFDSztBQUN2QztBQUNPO0FBQ1AsT0FBTztBQUNQLG1CQUFtQixvREFBVSxDQUFDLGlEQUFRLHNCQUFzQjtBQUM1RDs7QUFFQSxFQUFFLGlEQUFRLHFCQUFxQjtBQUMvQjtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7OztBQ1hPO0FBQ1A7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGVBQWUsMkJBQTJCO0FBQzFDO0FBQ0EsZUFBZTtBQUNmO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7QUNaQTs7Ozs7OztVQ0FBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7O1dDdEJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0EsRTs7Ozs7V0NQQSx3Rjs7Ozs7V0NBQTtXQUNBO1dBQ0E7V0FDQSx1REFBdUQsaUJBQWlCO1dBQ3hFO1dBQ0EsZ0RBQWdELGFBQWE7V0FDN0QsRTs7Ozs7Ozs7Ozs7O0FDTnVDOztBQUV2QyxnQkFBZ0IsMkRBQUc7QUFDbkI7O0FBRUE7QUFDQTtBQUNBLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9BcHAvQXBwLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0FwcC9BcHAubW9kdWxlLnNjc3M/NmYyYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbi5tb2R1bGUuc2Nzcz8xOWRlIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL0Jhc2VDb21wb25lbnQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvU3RvcmUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvYXBwU3RvcmUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvZGlzcGF0Y2hlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9yZWR1Y2VyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9zdHlsZXMvZ2xvYmFsLnNjc3M/ODEzMiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBTdGFydFNjcmVlbiBmcm9tICdAL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4nO1xuaW1wb3J0IHsgYXBwIH0gZnJvbSAnLi9BcHAubW9kdWxlJztcbmltcG9ydCAnQC9zdHlsZXMvZ2xvYmFsJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXBwIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW2FwcCwgJ2hpZGRlbiddLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5zZXRDaGlsZHJlbihbbmV3IFN0YXJ0U2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pXSk7XG4gICAgdGhpcy51bnN1YnNjcmliZSA9IGFwcFN0b3JlLnN1YnNjcmliZSh0aGlzLmhhbmRsZVZpc2liaWxpdHlDaGFuZ2UpO1xuICB9XG5cbiAgc2hvd0FwcCgpIHtcbiAgICBkaXNwYXRjaCh7IHR5cGU6ICd2aXNpYmxlX3RydWUnIH0pO1xuICB9XG5cbiAgaGlkZUFwcCgpIHtcbiAgICBkaXNwYXRjaCh7IHR5cGU6ICd2aXNpYmxlX2ZhbHNlJyB9KTtcbiAgfVxuXG4gIGhhbmRsZVZpc2liaWxpdHlDaGFuZ2UgPSAoc3RhdGUpID0+IHtcbiAgICBpZiAoc3RhdGUudmlzaWJsZSkge1xuICAgICAgdGhpcy5zaG93KCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaGlkZSgpO1xuICAgIH1cbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZT8uKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxudmFyIF8xID0gXCJzcmMtY29tcG9uZW50cy1BcHAtYXBwXCI7XG5leHBvcnQgeyBfMSBhcyBcImFwcFwiIH1cbiIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCB7IHNjcmVlbiB9IGZyb20gJy4vU3RhcnRTY3JlZW4ubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU3RhcnRTY3JlZW4gZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IHNjcmVlbixcbiAgICAgIC4uLnByb3BzLFxuICAgIH0pO1xuXG4gICAgLy8gdGhpcy5zdGFydFNjcmVlbiA9IG5ldyBTdGFydFNjcmVlbih7IHBhcmVudDogdGhpcyB9KTtcbiAgICAvLyB0aGlzLnNldENoaWxkcmVuKFt0aGlzLnN0YXJ0U2NyZWVuXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxudmFyIF8xID0gXCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1zY3JlZW5cIjtcbmV4cG9ydCB7IF8xIGFzIFwic2NyZWVuXCIgfVxuIiwiZXhwb3J0IGRlZmF1bHQgY2xhc3MgQmFzZUNvbXBvbmVudCB7XG4gICNlbGVtZW50ID0gbnVsbDtcbiAgI2NoaWxkcmVuID0gW107XG4gICNwYXJlbnQgPSBudWxsO1xuICAjbGlzdGVuZXJzID0gW107XG5cbiAgY29uc3RydWN0b3IoeyBlbGVtZW50LCBuYW1lc3BhY2UsIHBhcmVudCwgLi4ucmVzdCB9KSB7XG4gICAgaWYgKCFlbGVtZW50KSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ1Byb3ZpZGUgYSB2YWxpZCBgZWxlbWVudGAuJyk7XG4gICAgfVxuXG4gICAgdGhpcy5jcmVhdGVFbGVtZW50KGVsZW1lbnQsIG5hbWVzcGFjZSk7XG4gICAgaWYgKHBhcmVudCkgdGhpcy4jcGFyZW50ID0gcGFyZW50O1xuXG4gICAgLy8g0JDQstGC0L7QvNCw0YLQuNGH0LXRgdC60LjQuSDQstGL0LfQvtCyIHNldFgg0LTQu9GPIHByb3BzXG4gICAgT2JqZWN0LmVudHJpZXMocmVzdCkuZm9yRWFjaCgoW2tleSwgdmFsdWVdKSA9PiB7XG4gICAgICBjb25zdCBtZXRob2QgPSBgc2V0JHtrZXlbMF0udG9VcHBlckNhc2UoKX0ke2tleS5zbGljZSgxKX1gO1xuICAgICAgaWYgKHR5cGVvZiB0aGlzW21ldGhvZF0gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgdGhpc1ttZXRob2RdKHZhbHVlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIC8vID09PSBHRVRURVJTID09PVxuICBnZXQgZWxlbWVudCgpIHtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuICBnZXQgY2hpbGRyZW4oKSB7XG4gICAgcmV0dXJuIHRoaXMuI2NoaWxkcmVuO1xuICB9XG4gIGdldCBwYXJlbnQoKSB7XG4gICAgcmV0dXJuIHRoaXMuI3BhcmVudDtcbiAgfVxuICBnZXQgcm9vdCgpIHtcbiAgICByZXR1cm4gdGhpcy4jcGFyZW50ID8gdGhpcy4jcGFyZW50LnJvb3QgOiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENSRUFUSU9OID09PVxuICBjcmVhdGVFbGVtZW50KGVsZW1lbnQsIG5hbWVzcGFjZSkge1xuICAgIHRoaXMuI2VsZW1lbnQgPSBuYW1lc3BhY2VcbiAgICAgID8gZG9jdW1lbnQuY3JlYXRlRWxlbWVudE5TKG5hbWVzcGFjZSwgZWxlbWVudClcbiAgICAgIDogZG9jdW1lbnQuY3JlYXRlRWxlbWVudChlbGVtZW50KTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIC8vID09PSBMSVNURU5FUlMgPT09XG4gIHNldExpc3RlbmVycyhsaXN0ZW5lcnMpIHtcbiAgICBjb25zdCBlbnRyaWVzID0gT2JqZWN0LmVudHJpZXMobGlzdGVuZXJzKTtcbiAgICBlbnRyaWVzLmZvckVhY2goKFtldmVudCwgaGFuZGxlcl0pID0+IHtcbiAgICAgIHRoaXMuI2VsZW1lbnQ/LmFkZEV2ZW50TGlzdGVuZXIoZXZlbnQsIGhhbmRsZXIpO1xuICAgICAgdGhpcy4jbGlzdGVuZXJzLnB1c2goeyBldmVudCwgaGFuZGxlciB9KTtcbiAgICB9KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHJlbW92ZUxpc3RlbmVycygpIHtcbiAgICB0aGlzLiNsaXN0ZW5lcnMuZm9yRWFjaCgoeyBldmVudCwgaGFuZGxlciB9KSA9PlxuICAgICAgdGhpcy4jZWxlbWVudD8ucmVtb3ZlRXZlbnRMaXN0ZW5lcihldmVudCwgaGFuZGxlcilcbiAgICApO1xuICAgIHRoaXMuI2xpc3RlbmVycyA9IFtdO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENMQVNTRVMgPT09XG4gIHNldENsYXNzZXMoY2xhc3Nlcykge1xuICAgIHRoaXMuI2VsZW1lbnQ/LmNsYXNzTGlzdC5hZGQoLi4udGhpcy4jbm9ybWFsaXplQXJyYXkoY2xhc3NlcykpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlQ2xhc3NlcyhjbGFzc2VzKSB7XG4gICAgdGhpcy4jZWxlbWVudD8uY2xhc3NMaXN0LnJlbW92ZSguLi50aGlzLiNub3JtYWxpemVBcnJheShjbGFzc2VzKSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQVRUUklCVVRFUyA9PT1cbiAgc2V0QXR0cmlidXRlcyhhdHRyaWJ1dGVzKSB7XG4gICAgaWYgKCFhdHRyaWJ1dGVzKSByZXR1cm4gdGhpcztcbiAgICBPYmplY3QuZW50cmllcyhhdHRyaWJ1dGVzKS5mb3JFYWNoKChba2V5LCB2YWx1ZV0pID0+IHtcbiAgICAgIGlmICh2YWx1ZSA9PT0gZmFsc2UgfHwgdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICB0aGlzLiNlbGVtZW50LnJlbW92ZUF0dHJpYnV0ZShrZXkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy4jZWxlbWVudC5zZXRBdHRyaWJ1dGUoa2V5LCB2YWx1ZSk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ0hJTERSRU4gPT09XG4gIHNldENoaWxkcmVuKGNoaWxkcmVuKSB7XG4gICAgY29uc3QgZnJhZ21lbnQgPSBkb2N1bWVudC5jcmVhdGVEb2N1bWVudEZyYWdtZW50KCk7XG4gICAgY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IHtcbiAgICAgIGZyYWdtZW50LmFwcGVuZENoaWxkKGNoaWxkLmVsZW1lbnQpO1xuICAgICAgdGhpcy4jY2hpbGRyZW4ucHVzaChjaGlsZCk7XG4gICAgICBjaGlsZC4jcGFyZW50ID0gdGhpcztcbiAgICB9KTtcbiAgICB0aGlzLiNlbGVtZW50LmFwcGVuZENoaWxkKGZyYWdtZW50KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHNldENoaWxkKGNoaWxkKSB7XG4gICAgdGhpcy4jZWxlbWVudC5hcHBlbmQoY2hpbGQuZWxlbWVudCk7XG4gICAgdGhpcy4jY2hpbGRyZW4ucHVzaChjaGlsZCk7XG4gICAgY2hpbGQuI3BhcmVudCA9IHRoaXM7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZW1vdmVDaGlsZChjaGlsZCkge1xuICAgIGNvbnN0IGluZGV4ID0gdGhpcy4jY2hpbGRyZW4uaW5kZXhPZihjaGlsZCk7XG4gICAgaWYgKGluZGV4ICE9PSAtMSkge1xuICAgICAgY2hpbGQucmVtb3ZlKCk7XG4gICAgICB0aGlzLiNjaGlsZHJlbi5zcGxpY2UoaW5kZXgsIDEpO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBDT05URU5UID09PVxuICBzZXRDb250ZW50KGNvbnRlbnQpIHtcbiAgICBpZiAodHlwZW9mIGNvbnRlbnQgPT09ICdzdHJpbmcnIHx8IHR5cGVvZiBjb250ZW50ID09PSAnbnVtYmVyJykge1xuICAgICAgdGhpcy4jZWxlbWVudC50ZXh0Q29udGVudCA9IGNvbnRlbnQ7XG4gICAgfSBlbHNlIGlmIChjb250ZW50IGluc3RhbmNlb2YgTm9kZSkge1xuICAgICAgdGhpcy4jZWxlbWVudC50ZXh0Q29udGVudCA9ICcnO1xuICAgICAgdGhpcy4jZWxlbWVudC5hcHBlbmRDaGlsZChjb250ZW50KTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gU0hPUlRDVVQgU0VUVEVSUyA9PT1cbiAgc2V0SWQoaWQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmlkID0gaWQ7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0VGl0bGUodGl0bGUpIHtcbiAgICB0aGlzLiNlbGVtZW50LnRpdGxlID0gdGl0bGU7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0U3JjKHNyYykge1xuICAgIHRoaXMuI2VsZW1lbnQuc3JjID0gc3JjO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldEhyZWYoaHJlZikge1xuICAgIHRoaXMuI2VsZW1lbnQuaHJlZiA9IGhyZWY7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0VHlwZSh0eXBlKSB7XG4gICAgdGhpcy4jZWxlbWVudC50eXBlID0gdHlwZTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRBbHQoYWx0KSB7XG4gICAgdGhpcy4jZWxlbWVudC5hbHQgPSBhbHQ7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0TmFtZShuYW1lKSB7XG4gICAgdGhpcy4jZWxlbWVudC5uYW1lID0gbmFtZTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRQbGFjZWhvbGRlcihwKSB7XG4gICAgdGhpcy4jZWxlbWVudC5wbGFjZWhvbGRlciA9IHA7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gU0VBUkNIID09PVxuICBmaW5kUGFyZW50KGNsYXNzTmFtZSkge1xuICAgIGxldCBjdXJyZW50ID0gdGhpcy5wYXJlbnQ7XG4gICAgd2hpbGUgKGN1cnJlbnQpIHtcbiAgICAgIGlmIChjdXJyZW50LmNvbnN0cnVjdG9yLm5hbWUgPT09IGNsYXNzTmFtZSkgcmV0dXJuIGN1cnJlbnQ7XG4gICAgICBjdXJyZW50ID0gY3VycmVudC5wYXJlbnQ7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgZmluZENoaWxkKGNsYXNzTmFtZSkge1xuICAgIGZvciAoY29uc3QgY2hpbGQgb2YgdGhpcy4jY2hpbGRyZW4pIHtcbiAgICAgIGlmIChjaGlsZC5jb25zdHJ1Y3Rvci5uYW1lID09PSBjbGFzc05hbWUpIHJldHVybiBjaGlsZDtcbiAgICAgIGNvbnN0IGZvdW5kID0gY2hpbGQuZmluZENoaWxkKGNsYXNzTmFtZSk7XG4gICAgICBpZiAoZm91bmQpIHJldHVybiBmb3VuZDtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICAvLyA9PT0gTElGRUNZQ0xFID09PVxuICBvbk1vdW50KCkge31cbiAgb25Vbm1vdW50KCkge31cblxuICByZW1vdmUoKSB7XG4gICAgdGhpcy5vblVubW91bnQoKTtcbiAgICB0aGlzLnJlbW92ZUxpc3RlbmVycygpO1xuXG4gICAgaWYgKHRoaXMuI2VsZW1lbnQ/LnBhcmVudE5vZGUpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQucGFyZW50Tm9kZS5yZW1vdmVDaGlsZCh0aGlzLiNlbGVtZW50KTtcbiAgICB9XG5cbiAgICB0aGlzLiNjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuI2NoaWxkcmVuID0gW107XG5cbiAgICBpZiAodGhpcy4jcGFyZW50KSB7XG4gICAgICBjb25zdCBpbmRleCA9IHRoaXMuI3BhcmVudC5jaGlsZHJlbi5pbmRleE9mKHRoaXMpO1xuICAgICAgaWYgKGluZGV4ICE9PSAtMSkgdGhpcy4jcGFyZW50LmNoaWxkcmVuLnNwbGljZShpbmRleCwgMSk7XG4gICAgfVxuXG4gICAgdGhpcy4jcGFyZW50ID0gbnVsbDtcbiAgICB0aGlzLiNlbGVtZW50ID0gbnVsbDtcbiAgfVxuXG4gIC8vID09PSBWSVNJQklMSVRZID09PVxuXG4gIHNob3coKSB7XG4gICAgdGhpcy5yZW1vdmVDbGFzc2VzKCdoaWRkZW4nKTtcbiAgICB0aGlzLnNldENsYXNzZXMoJ3Zpc2libGUnKTtcbiAgfVxuXG4gIGhpZGUoKSB7XG4gICAgdGhpcy5yZW1vdmVDbGFzc2VzKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5zZXRDbGFzc2VzKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHRvZ2dsZSgpIHtcbiAgICBpZiAodGhpcy5lbGVtZW50LmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHtcbiAgICAgIHRoaXMuc2hvdygpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmhpZGUoKTtcbiAgICB9XG4gIH1cblxuICAvLyA9PT0gVVRJTFMgPT09XG4gICNub3JtYWxpemVBcnJheSh2YWx1ZSkge1xuICAgIHJldHVybiBBcnJheS5pc0FycmF5KHZhbHVlKSA/IHZhbHVlIDogW3ZhbHVlXTtcbiAgfVxufVxuIiwiZXhwb3J0IGRlZmF1bHQgY2xhc3MgU3RvcmUge1xuICAjc3RhdGU7IC8vINGN0YLQviDQsdGD0LTQtdGCINC90LDRiNC1INCz0LvQvtCx0LDQu9GM0L3QvtC1INGF0YDQsNC90LjQu9C40YnQtVxuICAjbGlzdGVuZXJzID0gbmV3IFNldCgpOyAvLyDRg9C90LjQutCw0LvRjNC90YvQtSDRhNGD0L3QutGG0LjQuCwg0LrQvtGC0L7RgNGL0LUg0YPQstC10LTQvtC80LvRj9GO0YLRgdGPINC+0LEg0LjQt9C80LXQvdC10L3QuNC4IHN0YXRlXG5cbiAgY29uc3RydWN0b3IoaW5pdGlhbFN0YXRlID0ge30pIHtcbiAgICB0aGlzLiNzdGF0ZSA9IHsgLi4uaW5pdGlhbFN0YXRlIH07XG4gIH1cblxuICBnZXRTdGF0ZSgpIHtcbiAgICByZXR1cm4geyAuLi50aGlzLiNzdGF0ZSB9O1xuICB9XG5cbiAgc2V0U3RhdGUocGFydGlhbFN0YXRlKSB7XG4gICAgdGhpcy4jc3RhdGUgPSB7IC4uLnRoaXMuI3N0YXRlLCAuLi5wYXJ0aWFsU3RhdGUgfTtcbiAgICB0aGlzLiNub3RpZnkoKTsgLy8g0L/QvtGB0LvQtSDQuNC30LzQtdC90LXQvdC40Y8g0YHQvtGB0YLQvtGP0L3QuNGPICjQv9C+0YHQu9C1IHNldFN0YXRlKVxuICB9XG5cbiAgc3Vic2NyaWJlKGxpc3RlbmVyKSB7XG4gICAgLy8g0LAg0Y3RgtC+INC80Ysg0LTQvtCx0LDQstC70Y/QtdC8INC60L7Qu9Cx0Y3QutC4XG4gICAgaWYgKHR5cGVvZiBsaXN0ZW5lciAhPT0gJ2Z1bmN0aW9uJylcbiAgICAgIHRocm93IG5ldyBFcnJvcignTGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gICAgdGhpcy4jbGlzdGVuZXJzLmFkZChsaXN0ZW5lcik7IC8vINCyINC/0LDRh9C60Lgg0YEg0LrQvtC70LHRjdC60LDQvNC4XG4gICAgbGlzdGVuZXIodGhpcy5nZXRTdGF0ZSgpKTsgLy8g0L/QtdGA0LLRi9C5INCy0YvQt9C+0LIg0L/QvtGB0LvQtSDQtNC+0LHQsNCy0LvQtdC90LjRjyDRgSDRgtC10LrRg9GJ0LjRgdC8INGB0L7RgdGC0L7Rj9C90LjQtdC8LCDQuNC90LjRhtC40LDQu9C40LfQsNGG0LjRjyDRgtCw0Log0YHQutCw0LfQsNGC0YxcbiAgICByZXR1cm4gKCkgPT4gdGhpcy4jbGlzdGVuZXJzLmRlbGV0ZShsaXN0ZW5lcik7IC8vINCy0L7Qt9Cy0YDQsNGJ0LDQtdGCINCy0YvRgNCw0LbQtdC90LjQtSAo0LrQu9GO0YcpINC00LvRjyDQtNCw0LvRjNC90LXQudGI0LXQuSDRgNCw0LHQvtGC0Ysg0YEgXCLQvtGC0L/QuNGB0LrQvtC5XCJcbiAgfVxuXG4gICNub3RpZnkoKSB7XG4gICAgLy8g0YLQuNC/0LAg0L7Qv9C+0LLQtdGJ0LXQvdC40LUg0L/QvtC/0YvRidC40LrQvtGE0YRcbiAgICBbLi4udGhpcy4jbGlzdGVuZXJzXS5mb3JFYWNoKChjYWxsYmFjaykgPT4ge1xuICAgICAgLy/Qv9GA0L7QsdGA0LDRgdGL0LLQsNC10Lwg0LjQt9C80LXQvdGR0L3QvdC+0LUg0YHQvtGB0YLQvtGP0L3QuNC1INC/0L4g0LLRgdC10Lwg0YHQu9GD0YjQsNGC0LXQu9GP0LxcbiAgICAgIHRyeSB7XG4gICAgICAgIGNhbGxiYWNrKHRoaXMuZ2V0U3RhdGUoKSk7IC8vINCy0YvQt9GL0LLQsNC10Lwg0LrQvtC70LvQsdGN0Log0YEg0L3QvtCy0YvQvCDRgdC+0YHRgtC+0Y/QvdC80LpcbiAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoZXJyKTsgLy8g0LHRgNC+0YHQsNC10LzRgdGPINC+0YjQuNCx0LrQsNC80LhcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxufVxuIiwiaW1wb3J0IFN0b3JlIGZyb20gJy4vU3RvcmUnO1xuXG5jb25zdCBpbml0aWFsID0ge1xuICB2aXNpYmxlOiBmYWxzZSxcbn07XG5cbmNvbnN0IGFwcFN0b3JlID0gbmV3IFN0b3JlKGluaXRpYWwpO1xuZXhwb3J0IGRlZmF1bHQgYXBwU3RvcmU7XG4iLCJpbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi9hcHBTdG9yZSc7XG5pbXBvcnQgeyBhcHBSZWR1Y2VyIH0gZnJvbSAnLi9yZWR1Y2VyJztcbi8vINC00L7QsdGA0YvQuSDQstC10YfQtdGALCDRjyDQtNC40YHQv9C10YLRh9C10YAsINC00LXRgNC20LjRgtC1INC+0LHRitC10LrRgiDRgSDRgtC40L/QvtC8INC00LXQudGB0YLQstC40Y9cbmV4cG9ydCBmdW5jdGlvbiBkaXNwYXRjaChhY3Rpb24pIHtcbiAgLy8geyB0eXBlOiAnU0hPV19BUFAnIH1cbiAgY29uc3QgbmV3U3RhdGUgPSBhcHBSZWR1Y2VyKGFwcFN0b3JlLmdldFN0YXRlKCksIGFjdGlvbik7IC8vINCy0YvQt9C+0LIg0YDQtdC00Y7RgdC10YDQsCDRgSDRgtC10LrRg9GJ0LjQvCDRgdC+0YHRgtC+0Y/QvdC40LXQvCDQuCDQvtCx0YrQtdC60YLQvtC8INGC0LjQv9CwINC00LXQudGB0YLQstC40Y9cbiAgLy8g0YDQtdC00Y7RgdC10YAg0LrQvtC70LTRg9C10YIgLT4g0YHQvNC+0YDRgtC4INGA0LXQtNGO0YHQtdGAXG5cbiAgYXBwU3RvcmUuc2V0U3RhdGUobmV3U3RhdGUpOyAvLyDQv9GA0LjRgdCy0LDQuNCy0LDQtdGCINC90L7QstGL0Lkg0L7QsdGK0LXQutGCINGB0L7RgdGC0L7Rj9C90LxcbiAgLy/QtNCw0LvQtdC1INC/0YDQvtC40YHRhdC+0LTQuNGCINC+0L/QvtCy0LXRidC10L3QuNC1INC/0L7QtNC/0LjRgdC+0YLRi1xuICAvLyDRgdC70L7QttC90LDQsNCw0LDQsNCwXG59XG4iLCJleHBvcnQgZnVuY3Rpb24gYXBwUmVkdWNlcihzdGF0ZSwgYWN0aW9uKSB7XG4gIC8vINC/0L7Qu9GD0YfQsNC10YIg0YLQtdC60YPRidC10LUg0LPQu9C+0LHQsNC70YzQvdC+0LUg0YHQvtGB0YLQvtGP0L3QuNC1INC4INC00LXQudGB0YLQstC40LUg0LjQtyDQtNC40YHQv9C60YLRh9C10YDQsFxuICBzd2l0Y2ggKFxuICAgIGFjdGlvbi50eXBlIC8vINCy0YvQsdC+0YAg0LTQtdC50YHRgtCy0LjRjyDQuNC3INGB0L/QuNGB0LrQsFxuICApIHtcbiAgICBjYXNlICd2aXNpYmxlX3RydWUnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHZpc2libGU6IHRydWUgfTsgLy8g0LLQvtC30LLRgNCw0YnQsNC10YIg0L3QvtCy0YvQuSDQvtCx0YrQtdC60YIg0YHQvtGB0YLQvtGP0L3QuNGPINCyINC00LjRgdC/0LXRgtGH0LXRgFxuICAgIGNhc2UgJ3Zpc2libGVfZmFsc2UnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHZpc2libGU6IGZhbHNlIH07XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiBzdGF0ZTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJpbXBvcnQgQXBwIGZyb20gJ0AvY29tcG9uZW50cy9BcHAvQXBwJztcblxuY29uc3QgYXBwID0gbmV3IEFwcChudWxsKTtcbmRvY3VtZW50LmJvZHkuYXBwZW5kKGFwcC5lbGVtZW50KTtcblxud2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2xvYWQnLCAoKSA9PiB7XG4gIGFwcC5zaG93QXBwKCk7XG59KTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==