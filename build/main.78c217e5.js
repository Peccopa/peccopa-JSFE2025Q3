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
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _components_StartScreen_StartScreen__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/components/StartScreen/StartScreen */ "./src/components/StartScreen/StartScreen.js");
/* harmony import */ var _GameScreen_GameScreen__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../GameScreen/GameScreen */ "./src/components/GameScreen/GameScreen.js");
/* harmony import */ var _SettingsScreen_SettingsScreen__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../SettingsScreen/SettingsScreen */ "./src/components/SettingsScreen/SettingsScreen.js");
/* harmony import */ var _ResultsScreen_ResultsScreen__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../ResultsScreen/ResultsScreen */ "./src/components/ResultsScreen/ResultsScreen.js");
/* harmony import */ var _App_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./App.module */ "./src/components/App/App.module.scss");
/* harmony import */ var _styles_global__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/styles/global */ "./src/styles/global.scss");

// import { dispatch } from '@/core/dispatcher';








class App extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_1__["default"] {
  constructor(props) {
    super({
      ...props,
      element: 'div',
      classes: [_App_module__WEBPACK_IMPORTED_MODULE_6__["default"].app, 'hidden'],
      parent,
    });

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_0__["default"].subscribe([
      this.handleShowStartScreen,
      this.handleShowGameScreen,
      this.handleShowSettingsScreen,
      this.handleShowResultsScreen,
      // this.handleVisibilityChange,
      // this.handleStartNewGame,
    ]);
  }

  // showApp() {
  //   dispatch({ type: 'visible_true' });
  // }

  // hideApp() {
  //   dispatch({ type: 'visible_false' });
  // }

  handleVisibilityChange = (state) => {
    if (state.visible) {
      this.show();
    } else {
      this.hide();
    }
  };

  handleShowStartScreen = ({ screen }, event) => {
    if (screen === 'START' && !event) {
      const startScreen = new _components_StartScreen_StartScreen__WEBPACK_IMPORTED_MODULE_2__["default"]({ parent: this });
      this.children.length
        ? this.switchScreen([startScreen])
        : this.setChildren([startScreen]);
    }
  };

  handleShowGameScreen = ({ screen }) => {
    if (screen === 'GAME') {
      this.switchScreen(new _GameScreen_GameScreen__WEBPACK_IMPORTED_MODULE_3__["default"]({ parent: this }));
    }
  };

  handleShowSettingsScreen = ({ screen }) => {
    if (screen === 'SETTINGS') {
      this.switchScreen(new _SettingsScreen_SettingsScreen__WEBPACK_IMPORTED_MODULE_4__["default"]({ parent: this }));
    }
  };

  handleShowResultsScreen = ({ screen }) => {
    if (screen === 'RESULTS') {
      this.switchScreen(new _ResultsScreen_ResultsScreen__WEBPACK_IMPORTED_MODULE_5__["default"]({ parent: this }));
    }
  };

  switchScreen(screen) {
    this.children.forEach((child) => {
      child.hide();
      const element = child.element;
      const onTransitionEnd = (e) => {
        if (e.target === element && e.propertyName === 'opacity') {
          element.removeEventListener('transitionend', onTransitionEnd);
          child.remove();
          requestAnimationFrame(() => {
            this.setChildren([screen]);
            requestAnimationFrame(() => {
              this.children.forEach((child) => child.show());
            });
          });
        }
      };

      element.addEventListener('transitionend', onTransitionEnd);
    });
  }

  onUnmount() {
    this.unsubscribe?.forEach((u) => u());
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
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"app":"src-components-App-app"});

/***/ }),

/***/ "./src/components/GameScreen/GameScreen.js":
/*!*************************************************!*\
  !*** ./src/components/GameScreen/GameScreen.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ GameScreen)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _GameScreen_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./GameScreen.module */ "./src/components/GameScreen/GameScreen.module.scss");



class GameScreen extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_GameScreen_module__WEBPACK_IMPORTED_MODULE_1__["default"].screen, 'hidden'],
      parent,
    });

    // this.setChildren([new StartScreen({ parent: this })]);
  }
}


/***/ }),

/***/ "./src/components/GameScreen/GameScreen.module.scss":
/*!**********************************************************!*\
  !*** ./src/components/GameScreen/GameScreen.module.scss ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"screen":"src-components-GameScreen-screen"});

/***/ }),

/***/ "./src/components/ResultsScreen/ResultsScreen.js":
/*!*******************************************************!*\
  !*** ./src/components/ResultsScreen/ResultsScreen.js ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ResultsScreen)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _ResultsScreen_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ResultsScreen.module */ "./src/components/ResultsScreen/ResultsScreen.module.scss");



class ResultsScreen extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_ResultsScreen_module__WEBPACK_IMPORTED_MODULE_1__["default"].screen, 'hidden'],
      parent,
    });

    // this.setChildren([new StartScreen({ parent: this })]);
  }
}


/***/ }),

/***/ "./src/components/ResultsScreen/ResultsScreen.module.scss":
/*!****************************************************************!*\
  !*** ./src/components/ResultsScreen/ResultsScreen.module.scss ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"screen":"src-components-ResultsScreen-screen"});

/***/ }),

/***/ "./src/components/SettingsScreen/SettingsScreen.js":
/*!*********************************************************!*\
  !*** ./src/components/SettingsScreen/SettingsScreen.js ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SettingsScreen)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _SettingsScreen_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./SettingsScreen.module */ "./src/components/SettingsScreen/SettingsScreen.module.scss");



class SettingsScreen extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_SettingsScreen_module__WEBPACK_IMPORTED_MODULE_1__["default"].screen, 'hidden'],
      parent,
    });

    // this.setChildren([new StartScreen({ parent: this })]);
  }
}


/***/ }),

/***/ "./src/components/SettingsScreen/SettingsScreen.module.scss":
/*!******************************************************************!*\
  !*** ./src/components/SettingsScreen/SettingsScreen.module.scss ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"screen":"src-components-SettingsScreen-screen"});

/***/ }),

/***/ "./src/components/StartScreen/StartScreen.js":
/*!***************************************************!*\
  !*** ./src/components/StartScreen/StartScreen.js ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ startScreen)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Title_Title__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Title/Title */ "./src/components/Title/Title.js");
/* harmony import */ var _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./StartScreen.module */ "./src/components/StartScreen/StartScreen.module.scss");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/appStore */ "./src/core/appStore.js");
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../core/dispatcher */ "./src/core/dispatcher.js");
/* harmony import */ var _constants_gameConstants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../constants/gameConstants */ "./src/constants/gameConstants.js");







class startScreen extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(props) {
    super({
      ...props,
      element: 'div',
      classes: [_StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].screen],
    });

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].subscribe([this.handleChangeGameMode]);
    this.setChildren(this.render());
  }

  render() {
    return [this.renderTitle(), this.renderMenu()];
  }

  renderTitle() {
    const container = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      parent: this,
      element: 'div',
      classes: _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].container,
    });

    const title = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h1',
      content: `Pair 'em Up`,
      parent: container,
    });

    const link = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'a',
      href: 'https://github.com/Peccopa',
      attributes: { target: '_blanlk' },
      content: 'by Peccopa',
      parent: container,
    });

    return container.setChildren([title, link]);
  }

  renderMenu() {
    const container = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      parent: this,
      element: 'div',
      classes: _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].container,
    });

    const start = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `NEW GAME`,
      parent: container,
      listeners: {
        click: (event) => (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_GAME` }, event),
      },
    });

    const resume = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `CONTINUE`,
      parent: container,
      classes: _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().hasSave ? '' : _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].disabled,
      listeners: {
        click: (event) => (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_GAME` }, event),
      },
    });

    const settings = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `SETTINGS`,
      parent: container,
      listeners: {
        click: (event) => (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_SETTINGS` }, event),
      },
    });

    const results = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `RESULTS`,
      parent: container,
      classes: _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().hasResults ? '' : _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].disabled,
      listeners: {
        click: (event) => (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_RESULTS` }, event),
      },
    });

    const mode = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().gameMode,
      parent: container,
      listeners: {
        click: (event) => {
          const modes = _constants_gameConstants__WEBPACK_IMPORTED_MODULE_5__.constants.modes;
          let currentMode = _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().gameMode;
          const nextMode =
            modes[(modes.indexOf(currentMode) + 1) % modes.length];
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `gameMode_${nextMode}` }, event);
        },
      },
    });

    return container.setChildren([start, resume, mode, settings, results]);
  }

  handleChangeGameMode = ({ gameMode }, event) => {
    if (!event) return;
    const content = event.target.textContent;
    if (_constants_gameConstants__WEBPACK_IMPORTED_MODULE_5__.constants.modes.includes(content)) event.target.textContent = gameMode;
  };

  onUnmount() {
    this.unsubscribe?.forEach((u) => u());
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
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"screen":"src-components-StartScreen-screen","container":"src-components-StartScreen-container","disabled":"src-components-StartScreen-disabled"});

/***/ }),

/***/ "./src/components/Title/Title.js":
/*!***************************************!*\
  !*** ./src/components/Title/Title.js ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Title)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Title_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Title.module */ "./src/components/Title/Title.module.scss");



class Title extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(props) {
    super({
      classes: _Title_module__WEBPACK_IMPORTED_MODULE_1__["default"][props.element],
      ...props,
    });
  }
}


/***/ }),

/***/ "./src/components/Title/Title.module.scss":
/*!************************************************!*\
  !*** ./src/components/Title/Title.module.scss ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"h1":"src-components-Title-h1","h2":"src-components-Title-h2"});

/***/ }),

/***/ "./src/constants/gameConstants.js":
/*!****************************************!*\
  !*** ./src/constants/gameConstants.js ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   constants: () => (/* binding */ constants)
/* harmony export */ });
const constants = {
  modes: ['CLASSIC', 'RANDOM', 'CHAOTIC'],
};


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

  setState(partialState, event) {
    this.#state = { ...this.#state, ...partialState };
    this.#notify(event); // после изменения состояния (после setState)
  }

  subscribe(listeners) {
    // а это мы добавляем колбэки
    return listeners.map((listener) => {
      this.#listeners.add(listener);
      listener(this.getState()); // первый вызов после добавления с текущисм состоянием, инициализация так сказать
      return () => this.#listeners.delete(listener); // возвращает выражение (ключ) для дальнейшей работы с "отпиской"
    });
    // в пачки с колбэками
  }

  #notify(event) {
    // типа оповещение попыщикофф
    [...this.#listeners].forEach((callback) => {
      //пробрасываем изменённое состояние по всем слушателям
      try {
        callback(this.getState(), event); // вызываем коллбэк с новым состоянмк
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
  gameMode: 'CLASSIC',
  screen: 'START',
  hasSave: false,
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
function dispatch(action, event = null) {
  // { type: 'SHOW_APP' }
  const newState = (0,_reducer__WEBPACK_IMPORTED_MODULE_1__.appReducer)(_appStore__WEBPACK_IMPORTED_MODULE_0__["default"].getState(), action); // вызов редюсера с текущим состоянием и объектом типа действия
  // редюсер колдует -> сморти редюсер

  _appStore__WEBPACK_IMPORTED_MODULE_0__["default"].setState(newState, event); // присваивает новый объект состоянм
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
  // console.log(state, action);

  // получает текущее глобальное состояние и действие из диспктчера
  switch (
    action.type // выбор действия из списка
  ) {
    // case 'visible_true':
    //   return { ...state, visible: true }; // возвращает новый объект состояния в диспетчер
    // case 'visible_false':
    //   return { ...state, visible: false };
    case 'screen_MENU':
      return { ...state, screen: 'MENU' };
    case 'screen_GAME':
      return { ...state, screen: 'GAME' };
    case 'screen_SETTINGS':
      return { ...state, screen: 'SETTINGS' };
    case 'screen_RESULTS':
      return { ...state, screen: 'RESULTS' };
    case 'gameMode_CLASSIC':
      return { ...state, gameMode: 'CLASSIC' };
    case 'gameMode_RANDOM':
      return { ...state, gameMode: 'RANDOM' };
    case 'gameMode_CHAOTIC':
      return { ...state, gameMode: 'CHAOTIC' };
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
  app.show();
});


})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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O0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsMkJBQTJCLHFCQUFxQixFQUFFLGFBQWE7QUFDL0Q7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSw2QkFBNkIsZ0JBQWdCO0FBQzdDLEtBQUs7QUFDTDtBQUNBOztBQUVBO0FBQ0EsK0JBQStCLGdCQUFnQjtBQUMvQztBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsUUFBUTtBQUNSO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSxNQUFNO0FBQ047QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUNuT2U7QUFDZixVQUFVO0FBQ1YsMEJBQTBCOztBQUUxQiwrQkFBK0I7QUFDL0Isb0JBQW9CO0FBQ3BCOztBQUVBO0FBQ0EsYUFBYTtBQUNiOztBQUVBO0FBQ0Esb0JBQW9CO0FBQ3BCLHlCQUF5QjtBQUN6Qjs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGlDQUFpQztBQUNqQyxxREFBcUQ7QUFDckQsS0FBSztBQUNMO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDBDQUEwQztBQUMxQyxRQUFRO0FBQ1IsOEJBQThCO0FBQzlCO0FBQ0EsS0FBSztBQUNMO0FBQ0E7Ozs7Ozs7Ozs7Ozs7Ozs7QUN0QzRCOztBQUU1QjtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLHFCQUFxQiw4Q0FBSztBQUMxQixpRUFBZSxRQUFRLEVBQUM7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDVFU7QUFDSztBQUN2QztBQUNPO0FBQ1AsT0FBTztBQUNQLG1CQUFtQixvREFBVSxDQUFDLGlEQUFRLHNCQUFzQjtBQUM1RDs7QUFFQSxFQUFFLGlEQUFRLDRCQUE0QjtBQUN0QztBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7OztBQ1hPO0FBQ1A7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGtCQUFrQiwyQkFBMkI7QUFDN0M7QUFDQSxrQkFBa0I7QUFDbEI7QUFDQSxlQUFlO0FBQ2Y7QUFDQSxlQUFlO0FBQ2Y7QUFDQSxlQUFlO0FBQ2Y7QUFDQSxlQUFlO0FBQ2Y7QUFDQSxlQUFlO0FBQ2Y7QUFDQSxlQUFlO0FBQ2Y7QUFDQSxlQUFlO0FBQ2Y7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7OztBQzVCQTs7Ozs7OztVQ0FBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7O1dDdEJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0EsRTs7Ozs7V0NQQSx3Rjs7Ozs7V0NBQTtXQUNBO1dBQ0E7V0FDQSx1REFBdUQsaUJBQWlCO1dBQ3hFO1dBQ0EsZ0RBQWdELGFBQWE7V0FDN0QsRTs7Ozs7Ozs7Ozs7O0FDTnVDOztBQUV2QyxnQkFBZ0IsMkRBQUc7QUFDbkI7O0FBRUE7QUFDQTtBQUNBLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9BcHAvQXBwLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0FwcC9BcHAubW9kdWxlLnNjc3M/NmYyYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lU2NyZWVuLm1vZHVsZS5zY3NzPzA1NTciLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvUmVzdWx0c1NjcmVlbi9SZXN1bHRzU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1Jlc3VsdHNTY3JlZW4vUmVzdWx0c1NjcmVlbi5tb2R1bGUuc2Nzcz9hZDE5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuLm1vZHVsZS5zY3NzP2I5ZjgiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4ubW9kdWxlLnNjc3M/MTlkZSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9UaXRsZS9UaXRsZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9UaXRsZS9UaXRsZS5tb2R1bGUuc2Nzcz83MWY5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb25zdGFudHMvZ2FtZUNvbnN0YW50cy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9CYXNlQ29tcG9uZW50LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL1N0b3JlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL2FwcFN0b3JlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL2Rpc3BhdGNoZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvcmVkdWNlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvc3R5bGVzL2dsb2JhbC5zY3NzPzgxMzIiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvZGVmaW5lIHByb3BlcnR5IGdldHRlcnMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuLy8gaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICdAL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgU3RhcnRTY3JlZW4gZnJvbSAnQC9jb21wb25lbnRzL1N0YXJ0U2NyZWVuL1N0YXJ0U2NyZWVuJztcbmltcG9ydCBHYW1lU2NyZWVuIGZyb20gJy4uL0dhbWVTY3JlZW4vR2FtZVNjcmVlbic7XG5pbXBvcnQgU2V0dGluZ3NTY3JlZW4gZnJvbSAnLi4vU2V0dGluZ3NTY3JlZW4vU2V0dGluZ3NTY3JlZW4nO1xuaW1wb3J0IFJlc3VsdHNTY3JlZW4gZnJvbSAnLi4vUmVzdWx0c1NjcmVlbi9SZXN1bHRzU2NyZWVuJztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9BcHAubW9kdWxlJztcbmltcG9ydCAnQC9zdHlsZXMvZ2xvYmFsJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXBwIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgLi4ucHJvcHMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuYXBwLCAnaGlkZGVuJ10sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbXG4gICAgICB0aGlzLmhhbmRsZVNob3dTdGFydFNjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd0dhbWVTY3JlZW4sXG4gICAgICB0aGlzLmhhbmRsZVNob3dTZXR0aW5nc1NjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd1Jlc3VsdHNTY3JlZW4sXG4gICAgICAvLyB0aGlzLmhhbmRsZVZpc2liaWxpdHlDaGFuZ2UsXG4gICAgICAvLyB0aGlzLmhhbmRsZVN0YXJ0TmV3R2FtZSxcbiAgICBdKTtcbiAgfVxuXG4gIC8vIHNob3dBcHAoKSB7XG4gIC8vICAgZGlzcGF0Y2goeyB0eXBlOiAndmlzaWJsZV90cnVlJyB9KTtcbiAgLy8gfVxuXG4gIC8vIGhpZGVBcHAoKSB7XG4gIC8vICAgZGlzcGF0Y2goeyB0eXBlOiAndmlzaWJsZV9mYWxzZScgfSk7XG4gIC8vIH1cblxuICBoYW5kbGVWaXNpYmlsaXR5Q2hhbmdlID0gKHN0YXRlKSA9PiB7XG4gICAgaWYgKHN0YXRlLnZpc2libGUpIHtcbiAgICAgIHRoaXMuc2hvdygpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmhpZGUoKTtcbiAgICB9XG4gIH07XG5cbiAgaGFuZGxlU2hvd1N0YXJ0U2NyZWVuID0gKHsgc2NyZWVuIH0sIGV2ZW50KSA9PiB7XG4gICAgaWYgKHNjcmVlbiA9PT0gJ1NUQVJUJyAmJiAhZXZlbnQpIHtcbiAgICAgIGNvbnN0IHN0YXJ0U2NyZWVuID0gbmV3IFN0YXJ0U2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgICAgdGhpcy5jaGlsZHJlbi5sZW5ndGhcbiAgICAgICAgPyB0aGlzLnN3aXRjaFNjcmVlbihbc3RhcnRTY3JlZW5dKVxuICAgICAgICA6IHRoaXMuc2V0Q2hpbGRyZW4oW3N0YXJ0U2NyZWVuXSk7XG4gICAgfVxuICB9O1xuXG4gIGhhbmRsZVNob3dHYW1lU2NyZWVuID0gKHsgc2NyZWVuIH0pID0+IHtcbiAgICBpZiAoc2NyZWVuID09PSAnR0FNRScpIHtcbiAgICAgIHRoaXMuc3dpdGNoU2NyZWVuKG5ldyBHYW1lU2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pKTtcbiAgICB9XG4gIH07XG5cbiAgaGFuZGxlU2hvd1NldHRpbmdzU2NyZWVuID0gKHsgc2NyZWVuIH0pID0+IHtcbiAgICBpZiAoc2NyZWVuID09PSAnU0VUVElOR1MnKSB7XG4gICAgICB0aGlzLnN3aXRjaFNjcmVlbihuZXcgU2V0dGluZ3NTY3JlZW4oeyBwYXJlbnQ6IHRoaXMgfSkpO1xuICAgIH1cbiAgfTtcblxuICBoYW5kbGVTaG93UmVzdWx0c1NjcmVlbiA9ICh7IHNjcmVlbiB9KSA9PiB7XG4gICAgaWYgKHNjcmVlbiA9PT0gJ1JFU1VMVFMnKSB7XG4gICAgICB0aGlzLnN3aXRjaFNjcmVlbihuZXcgUmVzdWx0c1NjcmVlbih7IHBhcmVudDogdGhpcyB9KSk7XG4gICAgfVxuICB9O1xuXG4gIHN3aXRjaFNjcmVlbihzY3JlZW4pIHtcbiAgICB0aGlzLmNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiB7XG4gICAgICBjaGlsZC5oaWRlKCk7XG4gICAgICBjb25zdCBlbGVtZW50ID0gY2hpbGQuZWxlbWVudDtcbiAgICAgIGNvbnN0IG9uVHJhbnNpdGlvbkVuZCA9IChlKSA9PiB7XG4gICAgICAgIGlmIChlLnRhcmdldCA9PT0gZWxlbWVudCAmJiBlLnByb3BlcnR5TmFtZSA9PT0gJ29wYWNpdHknKSB7XG4gICAgICAgICAgZWxlbWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCd0cmFuc2l0aW9uZW5kJywgb25UcmFuc2l0aW9uRW5kKTtcbiAgICAgICAgICBjaGlsZC5yZW1vdmUoKTtcbiAgICAgICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5zZXRDaGlsZHJlbihbc2NyZWVuXSk7XG4gICAgICAgICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuICAgICAgICAgICAgICB0aGlzLmNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5zaG93KCkpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH07XG5cbiAgICAgIGVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigndHJhbnNpdGlvbmVuZCcsIG9uVHJhbnNpdGlvbkVuZCk7XG4gICAgfSk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZT8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJhcHBcIjpcInNyYy1jb21wb25lbnRzLUFwcC1hcHBcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0dhbWVTY3JlZW4ubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgR2FtZVNjcmVlbiBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NyZWVuLCAnaGlkZGVuJ10sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICAvLyB0aGlzLnNldENoaWxkcmVuKFtuZXcgU3RhcnRTY3JlZW4oeyBwYXJlbnQ6IHRoaXMgfSldKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tc2NyZWVuXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9SZXN1bHRzU2NyZWVuLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlc3VsdHNTY3JlZW4gZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgLy8gdGhpcy5zZXRDaGlsZHJlbihbbmV3IFN0YXJ0U2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1SZXN1bHRzU2NyZWVuLXNjcmVlblwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2V0dGluZ3NTY3JlZW4ubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2V0dGluZ3NTY3JlZW4gZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgLy8gdGhpcy5zZXRDaGlsZHJlbihbbmV3IFN0YXJ0U2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1TZXR0aW5nc1NjcmVlbi1zY3JlZW5cIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IFRpdGxlIGZyb20gJy4uL1RpdGxlL1RpdGxlJztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TdGFydFNjcmVlbi5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHsgY29uc3RhbnRzIH0gZnJvbSAnLi4vLi4vY29uc3RhbnRzL2dhbWVDb25zdGFudHMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBzdGFydFNjcmVlbiBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHtcbiAgICAgIC4uLnByb3BzLFxuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbl0sXG4gICAgfSk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVDaGFuZ2VHYW1lTW9kZV0pO1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5yZW5kZXIoKSk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgcmV0dXJuIFt0aGlzLnJlbmRlclRpdGxlKCksIHRoaXMucmVuZGVyTWVudSgpXTtcbiAgfVxuXG4gIHJlbmRlclRpdGxlKCkge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnN0IHRpdGxlID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMScsXG4gICAgICBjb250ZW50OiBgUGFpciAnZW0gVXBgLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBsaW5rID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2EnLFxuICAgICAgaHJlZjogJ2h0dHBzOi8vZ2l0aHViLmNvbS9QZWNjb3BhJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHsgdGFyZ2V0OiAnX2JsYW5saycgfSxcbiAgICAgIGNvbnRlbnQ6ICdieSBQZWNjb3BhJyxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgcmV0dXJuIGNvbnRhaW5lci5zZXRDaGlsZHJlbihbdGl0bGUsIGxpbmtdKTtcbiAgfVxuXG4gIHJlbmRlck1lbnUoKSB7XG4gICAgY29uc3QgY29udGFpbmVyID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgcGFyZW50OiB0aGlzLFxuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgY29uc3Qgc3RhcnQgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBORVcgR0FNRWAsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PiBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fR0FNRWAgfSwgZXZlbnQpLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IHJlc3VtZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYENPTlRJTlVFYCxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgICAgY2xhc3NlczogYXBwU3RvcmUuZ2V0U3RhdGUoKS5oYXNTYXZlID8gJycgOiBzdHlsZXMuZGlzYWJsZWQsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4gZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgIH0sIGV2ZW50KSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBjb25zdCBzZXR0aW5ncyA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYFNFVFRJTkdTYCxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9TRVRUSU5HU2AgfSwgZXZlbnQpLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IHJlc3VsdHMgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBSRVNVTFRTYCxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgICAgY2xhc3NlczogYXBwU3RvcmUuZ2V0U3RhdGUoKS5oYXNSZXN1bHRzID8gJycgOiBzdHlsZXMuZGlzYWJsZWQsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4gZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX1JFU1VMVFNgIH0sIGV2ZW50KSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBjb25zdCBtb2RlID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdhbWVNb2RlLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4ge1xuICAgICAgICAgIGNvbnN0IG1vZGVzID0gY29uc3RhbnRzLm1vZGVzO1xuICAgICAgICAgIGxldCBjdXJyZW50TW9kZSA9IGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZU1vZGU7XG4gICAgICAgICAgY29uc3QgbmV4dE1vZGUgPVxuICAgICAgICAgICAgbW9kZXNbKG1vZGVzLmluZGV4T2YoY3VycmVudE1vZGUpICsgMSkgJSBtb2Rlcy5sZW5ndGhdO1xuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYGdhbWVNb2RlXyR7bmV4dE1vZGV9YCB9LCBldmVudCk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgcmV0dXJuIGNvbnRhaW5lci5zZXRDaGlsZHJlbihbc3RhcnQsIHJlc3VtZSwgbW9kZSwgc2V0dGluZ3MsIHJlc3VsdHNdKTtcbiAgfVxuXG4gIGhhbmRsZUNoYW5nZUdhbWVNb2RlID0gKHsgZ2FtZU1vZGUgfSwgZXZlbnQpID0+IHtcbiAgICBpZiAoIWV2ZW50KSByZXR1cm47XG4gICAgY29uc3QgY29udGVudCA9IGV2ZW50LnRhcmdldC50ZXh0Q29udGVudDtcbiAgICBpZiAoY29uc3RhbnRzLm1vZGVzLmluY2x1ZGVzKGNvbnRlbnQpKSBldmVudC50YXJnZXQudGV4dENvbnRlbnQgPSBnYW1lTW9kZTtcbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZT8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLVN0YXJ0U2NyZWVuLXNjcmVlblwiLFwiY29udGFpbmVyXCI6XCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1jb250YWluZXJcIixcImRpc2FibGVkXCI6XCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1kaXNhYmxlZFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGUgZnJvbSAnLi9UaXRsZS5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBUaXRsZSBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHtcbiAgICAgIGNsYXNzZXM6IHN0eWxlW3Byb3BzLmVsZW1lbnRdLFxuICAgICAgLi4ucHJvcHMsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiaDFcIjpcInNyYy1jb21wb25lbnRzLVRpdGxlLWgxXCIsXCJoMlwiOlwic3JjLWNvbXBvbmVudHMtVGl0bGUtaDJcIn07IiwiZXhwb3J0IGNvbnN0IGNvbnN0YW50cyA9IHtcbiAgbW9kZXM6IFsnQ0xBU1NJQycsICdSQU5ET00nLCAnQ0hBT1RJQyddLFxufTtcbiIsImV4cG9ydCBkZWZhdWx0IGNsYXNzIEJhc2VDb21wb25lbnQge1xuICAjZWxlbWVudCA9IG51bGw7XG4gICNjaGlsZHJlbiA9IFtdO1xuICAjcGFyZW50ID0gbnVsbDtcbiAgI2xpc3RlbmVycyA9IFtdO1xuXG4gIGNvbnN0cnVjdG9yKHsgZWxlbWVudCwgbmFtZXNwYWNlLCBwYXJlbnQsIC4uLnJlc3QgfSkge1xuICAgIGlmICghZWxlbWVudCkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdQcm92aWRlIGEgdmFsaWQgYGVsZW1lbnRgLicpO1xuICAgIH1cblxuICAgIHRoaXMuY3JlYXRlRWxlbWVudChlbGVtZW50LCBuYW1lc3BhY2UpO1xuICAgIGlmIChwYXJlbnQpIHRoaXMuI3BhcmVudCA9IHBhcmVudDtcblxuICAgIC8vINCQ0LLRgtC+0LzQsNGC0LjRh9C10YHQutC40Lkg0LLRi9C30L7QsiBzZXRYINC00LvRjyBwcm9wc1xuICAgIE9iamVjdC5lbnRyaWVzKHJlc3QpLmZvckVhY2goKFtrZXksIHZhbHVlXSkgPT4ge1xuICAgICAgY29uc3QgbWV0aG9kID0gYHNldCR7a2V5WzBdLnRvVXBwZXJDYXNlKCl9JHtrZXkuc2xpY2UoMSl9YDtcbiAgICAgIGlmICh0eXBlb2YgdGhpc1ttZXRob2RdID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHRoaXNbbWV0aG9kXSh2YWx1ZSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICAvLyA9PT0gR0VUVEVSUyA9PT1cbiAgZ2V0IGVsZW1lbnQoKSB7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cbiAgZ2V0IGNoaWxkcmVuKCkge1xuICAgIHJldHVybiB0aGlzLiNjaGlsZHJlbjtcbiAgfVxuICBnZXQgcGFyZW50KCkge1xuICAgIHJldHVybiB0aGlzLiNwYXJlbnQ7XG4gIH1cbiAgZ2V0IHJvb3QoKSB7XG4gICAgcmV0dXJuIHRoaXMuI3BhcmVudCA/IHRoaXMuI3BhcmVudC5yb290IDogdGhpcztcbiAgfVxuXG4gIC8vID09PSBDUkVBVElPTiA9PT1cbiAgY3JlYXRlRWxlbWVudChlbGVtZW50LCBuYW1lc3BhY2UpIHtcbiAgICB0aGlzLiNlbGVtZW50ID0gbmFtZXNwYWNlXG4gICAgICA/IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnROUyhuYW1lc3BhY2UsIGVsZW1lbnQpXG4gICAgICA6IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoZWxlbWVudCk7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICAvLyA9PT0gTElTVEVORVJTID09PVxuICBzZXRMaXN0ZW5lcnMobGlzdGVuZXJzKSB7XG4gICAgY29uc3QgZW50cmllcyA9IE9iamVjdC5lbnRyaWVzKGxpc3RlbmVycyk7XG4gICAgZW50cmllcy5mb3JFYWNoKChbZXZlbnQsIGhhbmRsZXJdKSA9PiB7XG4gICAgICB0aGlzLiNlbGVtZW50Py5hZGRFdmVudExpc3RlbmVyKGV2ZW50LCBoYW5kbGVyKTtcbiAgICAgIHRoaXMuI2xpc3RlbmVycy5wdXNoKHsgZXZlbnQsIGhhbmRsZXIgfSk7XG4gICAgfSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZW1vdmVMaXN0ZW5lcnMoKSB7XG4gICAgdGhpcy4jbGlzdGVuZXJzLmZvckVhY2goKHsgZXZlbnQsIGhhbmRsZXIgfSkgPT5cbiAgICAgIHRoaXMuI2VsZW1lbnQ/LnJlbW92ZUV2ZW50TGlzdGVuZXIoZXZlbnQsIGhhbmRsZXIpXG4gICAgKTtcbiAgICB0aGlzLiNsaXN0ZW5lcnMgPSBbXTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBDTEFTU0VTID09PVxuICBzZXRDbGFzc2VzKGNsYXNzZXMpIHtcbiAgICB0aGlzLiNlbGVtZW50Py5jbGFzc0xpc3QuYWRkKC4uLnRoaXMuI25vcm1hbGl6ZUFycmF5KGNsYXNzZXMpKTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHJlbW92ZUNsYXNzZXMoY2xhc3Nlcykge1xuICAgIHRoaXMuI2VsZW1lbnQ/LmNsYXNzTGlzdC5yZW1vdmUoLi4udGhpcy4jbm9ybWFsaXplQXJyYXkoY2xhc3NlcykpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IEFUVFJJQlVURVMgPT09XG4gIHNldEF0dHJpYnV0ZXMoYXR0cmlidXRlcykge1xuICAgIGlmICghYXR0cmlidXRlcykgcmV0dXJuIHRoaXM7XG4gICAgT2JqZWN0LmVudHJpZXMoYXR0cmlidXRlcykuZm9yRWFjaCgoW2tleSwgdmFsdWVdKSA9PiB7XG4gICAgICBpZiAodmFsdWUgPT09IGZhbHNlIHx8IHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgdGhpcy4jZWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUoa2V5KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuI2VsZW1lbnQuc2V0QXR0cmlidXRlKGtleSwgdmFsdWUpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENISUxEUkVOID09PVxuICBzZXRDaGlsZHJlbihjaGlsZHJlbikge1xuICAgIGNvbnN0IGZyYWdtZW50ID0gZG9jdW1lbnQuY3JlYXRlRG9jdW1lbnRGcmFnbWVudCgpO1xuICAgIGNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiB7XG4gICAgICBmcmFnbWVudC5hcHBlbmRDaGlsZChjaGlsZC5lbGVtZW50KTtcbiAgICAgIHRoaXMuI2NoaWxkcmVuLnB1c2goY2hpbGQpO1xuICAgICAgY2hpbGQuI3BhcmVudCA9IHRoaXM7XG4gICAgfSk7XG4gICAgdGhpcy4jZWxlbWVudC5hcHBlbmRDaGlsZChmcmFnbWVudCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICBzZXRDaGlsZChjaGlsZCkge1xuICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kKGNoaWxkLmVsZW1lbnQpO1xuICAgIHRoaXMuI2NoaWxkcmVuLnB1c2goY2hpbGQpO1xuICAgIGNoaWxkLiNwYXJlbnQgPSB0aGlzO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlQ2hpbGQoY2hpbGQpIHtcbiAgICBjb25zdCBpbmRleCA9IHRoaXMuI2NoaWxkcmVuLmluZGV4T2YoY2hpbGQpO1xuICAgIGlmIChpbmRleCAhPT0gLTEpIHtcbiAgICAgIGNoaWxkLnJlbW92ZSgpO1xuICAgICAgdGhpcy4jY2hpbGRyZW4uc3BsaWNlKGluZGV4LCAxKTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ09OVEVOVCA9PT1cbiAgc2V0Q29udGVudChjb250ZW50KSB7XG4gICAgaWYgKHR5cGVvZiBjb250ZW50ID09PSAnc3RyaW5nJyB8fCB0eXBlb2YgY29udGVudCA9PT0gJ251bWJlcicpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQudGV4dENvbnRlbnQgPSBjb250ZW50O1xuICAgIH0gZWxzZSBpZiAoY29udGVudCBpbnN0YW5jZW9mIE5vZGUpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQudGV4dENvbnRlbnQgPSAnJztcbiAgICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kQ2hpbGQoY29udGVudCk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IFNIT1JUQ1VUIFNFVFRFUlMgPT09XG4gIHNldElkKGlkKSB7XG4gICAgdGhpcy4jZWxlbWVudC5pZCA9IGlkO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFRpdGxlKHRpdGxlKSB7XG4gICAgdGhpcy4jZWxlbWVudC50aXRsZSA9IHRpdGxlO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFNyYyhzcmMpIHtcbiAgICB0aGlzLiNlbGVtZW50LnNyYyA9IHNyYztcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRIcmVmKGhyZWYpIHtcbiAgICB0aGlzLiNlbGVtZW50LmhyZWYgPSBocmVmO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFR5cGUodHlwZSkge1xuICAgIHRoaXMuI2VsZW1lbnQudHlwZSA9IHR5cGU7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0QWx0KGFsdCkge1xuICAgIHRoaXMuI2VsZW1lbnQuYWx0ID0gYWx0O1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldE5hbWUobmFtZSkge1xuICAgIHRoaXMuI2VsZW1lbnQubmFtZSA9IG5hbWU7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0UGxhY2Vob2xkZXIocCkge1xuICAgIHRoaXMuI2VsZW1lbnQucGxhY2Vob2xkZXIgPSBwO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IFNFQVJDSCA9PT1cbiAgZmluZFBhcmVudChjbGFzc05hbWUpIHtcbiAgICBsZXQgY3VycmVudCA9IHRoaXMucGFyZW50O1xuICAgIHdoaWxlIChjdXJyZW50KSB7XG4gICAgICBpZiAoY3VycmVudC5jb25zdHJ1Y3Rvci5uYW1lID09PSBjbGFzc05hbWUpIHJldHVybiBjdXJyZW50O1xuICAgICAgY3VycmVudCA9IGN1cnJlbnQucGFyZW50O1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIGZpbmRDaGlsZChjbGFzc05hbWUpIHtcbiAgICBmb3IgKGNvbnN0IGNoaWxkIG9mIHRoaXMuI2NoaWxkcmVuKSB7XG4gICAgICBpZiAoY2hpbGQuY29uc3RydWN0b3IubmFtZSA9PT0gY2xhc3NOYW1lKSByZXR1cm4gY2hpbGQ7XG4gICAgICBjb25zdCBmb3VuZCA9IGNoaWxkLmZpbmRDaGlsZChjbGFzc05hbWUpO1xuICAgICAgaWYgKGZvdW5kKSByZXR1cm4gZm91bmQ7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgLy8gPT09IExJRkVDWUNMRSA9PT1cbiAgb25Nb3VudCgpIHt9XG4gIG9uVW5tb3VudCgpIHt9XG5cbiAgcmVtb3ZlKCkge1xuICAgIHRoaXMub25Vbm1vdW50KCk7XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcblxuICAgIGlmICh0aGlzLiNlbGVtZW50Py5wYXJlbnROb2RlKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQodGhpcy4jZWxlbWVudCk7XG4gICAgfVxuXG4gICAgdGhpcy4jY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLiNjaGlsZHJlbiA9IFtdO1xuXG4gICAgaWYgKHRoaXMuI3BhcmVudCkge1xuICAgICAgY29uc3QgaW5kZXggPSB0aGlzLiNwYXJlbnQuY2hpbGRyZW4uaW5kZXhPZih0aGlzKTtcbiAgICAgIGlmIChpbmRleCAhPT0gLTEpIHRoaXMuI3BhcmVudC5jaGlsZHJlbi5zcGxpY2UoaW5kZXgsIDEpO1xuICAgIH1cblxuICAgIHRoaXMuI3BhcmVudCA9IG51bGw7XG4gICAgdGhpcy4jZWxlbWVudCA9IG51bGw7XG4gIH1cblxuICAvLyA9PT0gVklTSUJJTElUWSA9PT1cblxuICBzaG93KCkge1xuICAgIHRoaXMucmVtb3ZlQ2xhc3NlcygnaGlkZGVuJyk7XG4gICAgdGhpcy5zZXRDbGFzc2VzKCd2aXNpYmxlJyk7XG4gIH1cblxuICBoaWRlKCkge1xuICAgIHRoaXMucmVtb3ZlQ2xhc3NlcygndmlzaWJsZScpO1xuICAgIHRoaXMuc2V0Q2xhc3NlcygnaGlkZGVuJyk7XG4gIH1cblxuICB0b2dnbGUoKSB7XG4gICAgaWYgKHRoaXMuZWxlbWVudC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICB0aGlzLnNob3coKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5oaWRlKCk7XG4gICAgfVxuICB9XG5cbiAgLy8gPT09IFVUSUxTID09PVxuICAjbm9ybWFsaXplQXJyYXkodmFsdWUpIHtcbiAgICByZXR1cm4gQXJyYXkuaXNBcnJheSh2YWx1ZSkgPyB2YWx1ZSA6IFt2YWx1ZV07XG4gIH1cbn1cbiIsImV4cG9ydCBkZWZhdWx0IGNsYXNzIFN0b3JlIHtcbiAgI3N0YXRlOyAvLyDRjdGC0L4g0LHRg9C00LXRgiDQvdCw0YjQtSDQs9C70L7QsdCw0LvRjNC90L7QtSDRhdGA0LDQvdC40LvQuNGJ0LVcbiAgI2xpc3RlbmVycyA9IG5ldyBTZXQoKTsgLy8g0YPQvdC40LrQsNC70YzQvdGL0LUg0YTRg9C90LrRhtC40LgsINC60L7RgtC+0YDRi9C1INGD0LLQtdC00L7QvNC70Y/RjtGC0YHRjyDQvtCxINC40LfQvNC10L3QtdC90LjQuCBzdGF0ZVxuXG4gIGNvbnN0cnVjdG9yKGluaXRpYWxTdGF0ZSA9IHt9KSB7XG4gICAgdGhpcy4jc3RhdGUgPSB7IC4uLmluaXRpYWxTdGF0ZSB9O1xuICB9XG5cbiAgZ2V0U3RhdGUoKSB7XG4gICAgcmV0dXJuIHsgLi4udGhpcy4jc3RhdGUgfTtcbiAgfVxuXG4gIHNldFN0YXRlKHBhcnRpYWxTdGF0ZSwgZXZlbnQpIHtcbiAgICB0aGlzLiNzdGF0ZSA9IHsgLi4udGhpcy4jc3RhdGUsIC4uLnBhcnRpYWxTdGF0ZSB9O1xuICAgIHRoaXMuI25vdGlmeShldmVudCk7IC8vINC/0L7RgdC70LUg0LjQt9C80LXQvdC10L3QuNGPINGB0L7RgdGC0L7Rj9C90LjRjyAo0L/QvtGB0LvQtSBzZXRTdGF0ZSlcbiAgfVxuXG4gIHN1YnNjcmliZShsaXN0ZW5lcnMpIHtcbiAgICAvLyDQsCDRjdGC0L4g0LzRiyDQtNC+0LHQsNCy0LvRj9C10Lwg0LrQvtC70LHRjdC60LhcbiAgICByZXR1cm4gbGlzdGVuZXJzLm1hcCgobGlzdGVuZXIpID0+IHtcbiAgICAgIHRoaXMuI2xpc3RlbmVycy5hZGQobGlzdGVuZXIpO1xuICAgICAgbGlzdGVuZXIodGhpcy5nZXRTdGF0ZSgpKTsgLy8g0L/QtdGA0LLRi9C5INCy0YvQt9C+0LIg0L/QvtGB0LvQtSDQtNC+0LHQsNCy0LvQtdC90LjRjyDRgSDRgtC10LrRg9GJ0LjRgdC8INGB0L7RgdGC0L7Rj9C90LjQtdC8LCDQuNC90LjRhtC40LDQu9C40LfQsNGG0LjRjyDRgtCw0Log0YHQutCw0LfQsNGC0YxcbiAgICAgIHJldHVybiAoKSA9PiB0aGlzLiNsaXN0ZW5lcnMuZGVsZXRlKGxpc3RlbmVyKTsgLy8g0LLQvtC30LLRgNCw0YnQsNC10YIg0LLRi9GA0LDQttC10L3QuNC1ICjQutC70Y7Rhykg0LTQu9GPINC00LDQu9GM0L3QtdC50YjQtdC5INGA0LDQsdC+0YLRiyDRgSBcItC+0YLQv9C40YHQutC+0LlcIlxuICAgIH0pO1xuICAgIC8vINCyINC/0LDRh9C60Lgg0YEg0LrQvtC70LHRjdC60LDQvNC4XG4gIH1cblxuICAjbm90aWZ5KGV2ZW50KSB7XG4gICAgLy8g0YLQuNC/0LAg0L7Qv9C+0LLQtdGJ0LXQvdC40LUg0L/QvtC/0YvRidC40LrQvtGE0YRcbiAgICBbLi4udGhpcy4jbGlzdGVuZXJzXS5mb3JFYWNoKChjYWxsYmFjaykgPT4ge1xuICAgICAgLy/Qv9GA0L7QsdGA0LDRgdGL0LLQsNC10Lwg0LjQt9C80LXQvdGR0L3QvdC+0LUg0YHQvtGB0YLQvtGP0L3QuNC1INC/0L4g0LLRgdC10Lwg0YHQu9GD0YjQsNGC0LXQu9GP0LxcbiAgICAgIHRyeSB7XG4gICAgICAgIGNhbGxiYWNrKHRoaXMuZ2V0U3RhdGUoKSwgZXZlbnQpOyAvLyDQstGL0LfRi9Cy0LDQtdC8INC60L7Qu9C70LHRjdC6INGBINC90L7QstGL0Lwg0YHQvtGB0YLQvtGP0L3QvNC6XG4gICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGVycik7IC8vINCx0YDQvtGB0LDQtdC80YHRjyDQvtGI0LjQsdC60LDQvNC4XG4gICAgICB9XG4gICAgfSk7XG4gIH1cbn1cbiIsImltcG9ydCBTdG9yZSBmcm9tICcuL1N0b3JlJztcblxuY29uc3QgaW5pdGlhbCA9IHtcbiAgZ2FtZU1vZGU6ICdDTEFTU0lDJyxcbiAgc2NyZWVuOiAnU1RBUlQnLFxuICBoYXNTYXZlOiBmYWxzZSxcbn07XG5cbmNvbnN0IGFwcFN0b3JlID0gbmV3IFN0b3JlKGluaXRpYWwpO1xuZXhwb3J0IGRlZmF1bHQgYXBwU3RvcmU7XG4iLCJpbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi9hcHBTdG9yZSc7XG5pbXBvcnQgeyBhcHBSZWR1Y2VyIH0gZnJvbSAnLi9yZWR1Y2VyJztcbi8vINC00L7QsdGA0YvQuSDQstC10YfQtdGALCDRjyDQtNC40YHQv9C10YLRh9C10YAsINC00LXRgNC20LjRgtC1INC+0LHRitC10LrRgiDRgSDRgtC40L/QvtC8INC00LXQudGB0YLQstC40Y9cbmV4cG9ydCBmdW5jdGlvbiBkaXNwYXRjaChhY3Rpb24sIGV2ZW50ID0gbnVsbCkge1xuICAvLyB7IHR5cGU6ICdTSE9XX0FQUCcgfVxuICBjb25zdCBuZXdTdGF0ZSA9IGFwcFJlZHVjZXIoYXBwU3RvcmUuZ2V0U3RhdGUoKSwgYWN0aW9uKTsgLy8g0LLRi9C30L7QsiDRgNC10LTRjtGB0LXRgNCwINGBINGC0LXQutGD0YnQuNC8INGB0L7RgdGC0L7Rj9C90LjQtdC8INC4INC+0LHRitC10LrRgtC+0Lwg0YLQuNC/0LAg0LTQtdC50YHRgtCy0LjRj1xuICAvLyDRgNC10LTRjtGB0LXRgCDQutC+0LvQtNGD0LXRgiAtPiDRgdC80L7RgNGC0Lgg0YDQtdC00Y7RgdC10YBcblxuICBhcHBTdG9yZS5zZXRTdGF0ZShuZXdTdGF0ZSwgZXZlbnQpOyAvLyDQv9GA0LjRgdCy0LDQuNCy0LDQtdGCINC90L7QstGL0Lkg0L7QsdGK0LXQutGCINGB0L7RgdGC0L7Rj9C90LxcbiAgLy/QtNCw0LvQtdC1INC/0YDQvtC40YHRhdC+0LTQuNGCINC+0L/QvtCy0LXRidC10L3QuNC1INC/0L7QtNC/0LjRgdC+0YLRi1xuICAvLyDRgdC70L7QttC90LDQsNCw0LDQsNCwXG59XG4iLCJleHBvcnQgZnVuY3Rpb24gYXBwUmVkdWNlcihzdGF0ZSwgYWN0aW9uKSB7XG4gIC8vIGNvbnNvbGUubG9nKHN0YXRlLCBhY3Rpb24pO1xuXG4gIC8vINC/0L7Qu9GD0YfQsNC10YIg0YLQtdC60YPRidC10LUg0LPQu9C+0LHQsNC70YzQvdC+0LUg0YHQvtGB0YLQvtGP0L3QuNC1INC4INC00LXQudGB0YLQstC40LUg0LjQtyDQtNC40YHQv9C60YLRh9C10YDQsFxuICBzd2l0Y2ggKFxuICAgIGFjdGlvbi50eXBlIC8vINCy0YvQsdC+0YAg0LTQtdC50YHRgtCy0LjRjyDQuNC3INGB0L/QuNGB0LrQsFxuICApIHtcbiAgICAvLyBjYXNlICd2aXNpYmxlX3RydWUnOlxuICAgIC8vICAgcmV0dXJuIHsgLi4uc3RhdGUsIHZpc2libGU6IHRydWUgfTsgLy8g0LLQvtC30LLRgNCw0YnQsNC10YIg0L3QvtCy0YvQuSDQvtCx0YrQtdC60YIg0YHQvtGB0YLQvtGP0L3QuNGPINCyINC00LjRgdC/0LXRgtGH0LXRgFxuICAgIC8vIGNhc2UgJ3Zpc2libGVfZmFsc2UnOlxuICAgIC8vICAgcmV0dXJuIHsgLi4uc3RhdGUsIHZpc2libGU6IGZhbHNlIH07XG4gICAgY2FzZSAnc2NyZWVuX01FTlUnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHNjcmVlbjogJ01FTlUnIH07XG4gICAgY2FzZSAnc2NyZWVuX0dBTUUnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHNjcmVlbjogJ0dBTUUnIH07XG4gICAgY2FzZSAnc2NyZWVuX1NFVFRJTkdTJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBzY3JlZW46ICdTRVRUSU5HUycgfTtcbiAgICBjYXNlICdzY3JlZW5fUkVTVUxUUyc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgc2NyZWVuOiAnUkVTVUxUUycgfTtcbiAgICBjYXNlICdnYW1lTW9kZV9DTEFTU0lDJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBnYW1lTW9kZTogJ0NMQVNTSUMnIH07XG4gICAgY2FzZSAnZ2FtZU1vZGVfUkFORE9NJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBnYW1lTW9kZTogJ1JBTkRPTScgfTtcbiAgICBjYXNlICdnYW1lTW9kZV9DSEFPVElDJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBnYW1lTW9kZTogJ0NIQU9USUMnIH07XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiBzdGF0ZTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJpbXBvcnQgQXBwIGZyb20gJ0AvY29tcG9uZW50cy9BcHAvQXBwJztcblxuY29uc3QgYXBwID0gbmV3IEFwcChudWxsKTtcbmRvY3VtZW50LmJvZHkuYXBwZW5kKGFwcC5lbGVtZW50KTtcblxud2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2xvYWQnLCAoKSA9PiB7XG4gIGFwcC5zaG93KCk7XG59KTtcblxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9