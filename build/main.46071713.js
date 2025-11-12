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
/* harmony import */ var _GameScreen_GameScreen__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../GameScreen/GameScreen */ "./src/components/GameScreen/GameScreen.js");
/* harmony import */ var _SettingsScreen_SettingsScreen__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../SettingsScreen/SettingsScreen */ "./src/components/SettingsScreen/SettingsScreen.js");
/* harmony import */ var _ResultsScreen_ResultsScreen__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../ResultsScreen/ResultsScreen */ "./src/components/ResultsScreen/ResultsScreen.js");
/* harmony import */ var _App_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./App.module */ "./src/components/App/App.module.scss");
/* harmony import */ var _styles_global__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/styles/global */ "./src/styles/global.scss");










class App extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_2__["default"] {
  constructor(props) {
    super({
      ...props,
      element: 'div',
      classes: [_App_module__WEBPACK_IMPORTED_MODULE_7__["default"].app, 'hidden'],
      parent,
    });

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_0__["default"].subscribe([
      this.handleShowStartScreen,
      this.handleShowGameScreen,
      this.handleShowSettingsScreen,
      this.handleShowResultsScreen,
      this.handleKeyPress,
    ]);

    document.addEventListener('keyup', this.handleKeyPress);
  }

  handleKeyPress = (event) => {
    if (event.key === 'Escape') {
      const { screen } = _core_appStore__WEBPACK_IMPORTED_MODULE_0__["default"].getState();
      if (screen !== 'START') {
        (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_1__.dispatch)({ type: 'screen_START' }, event);
      }
    }
  };

  handleShowStartScreen = ({ screen }, event) => {
    const startScreen = new _components_StartScreen_StartScreen__WEBPACK_IMPORTED_MODULE_3__["default"]({ parent: this });
    if (!this.children.length) {
      this.setChildren([startScreen]);
      startScreen.show();
    } else if (screen === 'START' && event?.key === 'Escape') {
      this.switchScreen(startScreen);
    }
  };

  handleShowGameScreen = ({ screen }) => {
    if (screen === 'GAME') {
      this.switchScreen(new _GameScreen_GameScreen__WEBPACK_IMPORTED_MODULE_4__["default"]({ parent: this }));
    }
  };

  handleShowSettingsScreen = ({ screen }) => {
    if (screen === 'SETTINGS') {
      this.switchScreen(new _SettingsScreen_SettingsScreen__WEBPACK_IMPORTED_MODULE_5__["default"]({ parent: this }));
    }
  };

  handleShowResultsScreen = ({ screen }) => {
    if (screen === 'RESULTS') {
      this.switchScreen(new _ResultsScreen_ResultsScreen__WEBPACK_IMPORTED_MODULE_6__["default"]({ parent: this }));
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
      classes: [_StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].screen, 'hidden'],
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
    case 'screen_START':
      return { ...state, screen: 'START' };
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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Ozs7O1VDQUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7Ozs7V0N0QkE7V0FDQTtXQUNBO1dBQ0E7V0FDQSx5Q0FBeUMsd0NBQXdDO1dBQ2pGO1dBQ0E7V0FDQSxFOzs7OztXQ1BBLHdGOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RCxFOzs7Ozs7Ozs7Ozs7QUNOdUM7O0FBRXZDLGdCQUFnQiwyREFBRztBQUNuQjs7QUFFQTtBQUNBO0FBQ0EsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0FwcC9BcHAuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvQXBwL0FwcC5tb2R1bGUuc2Nzcz82ZjJhIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vR2FtZVNjcmVlbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVTY3JlZW4ubW9kdWxlLnNjc3M/MDU1NyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9SZXN1bHRzU2NyZWVuL1Jlc3VsdHNTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvUmVzdWx0c1NjcmVlbi9SZXN1bHRzU2NyZWVuLm1vZHVsZS5zY3NzP2FkMTkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU2V0dGluZ3NTY3JlZW4vU2V0dGluZ3NTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU2V0dGluZ3NTY3JlZW4vU2V0dGluZ3NTY3JlZW4ubW9kdWxlLnNjc3M/YjlmOCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbi5tb2R1bGUuc2Nzcz8xOWRlIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1RpdGxlL1RpdGxlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1RpdGxlL1RpdGxlLm1vZHVsZS5zY3NzPzcxZjkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbnN0YW50cy9nYW1lQ29uc3RhbnRzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL0Jhc2VDb21wb25lbnQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvU3RvcmUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvYXBwU3RvcmUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvZGlzcGF0Y2hlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9yZWR1Y2VyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9zdHlsZXMvZ2xvYmFsLnNjc3M/ODEzMiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBTdGFydFNjcmVlbiBmcm9tICdAL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4nO1xuaW1wb3J0IEdhbWVTY3JlZW4gZnJvbSAnLi4vR2FtZVNjcmVlbi9HYW1lU2NyZWVuJztcbmltcG9ydCBTZXR0aW5nc1NjcmVlbiBmcm9tICcuLi9TZXR0aW5nc1NjcmVlbi9TZXR0aW5nc1NjcmVlbic7XG5pbXBvcnQgUmVzdWx0c1NjcmVlbiBmcm9tICcuLi9SZXN1bHRzU2NyZWVuL1Jlc3VsdHNTY3JlZW4nO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0FwcC5tb2R1bGUnO1xuaW1wb3J0ICdAL3N0eWxlcy9nbG9iYWwnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBcHAgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcih7XG4gICAgICAuLi5wcm9wcyxcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5hcHAsICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFtcbiAgICAgIHRoaXMuaGFuZGxlU2hvd1N0YXJ0U2NyZWVuLFxuICAgICAgdGhpcy5oYW5kbGVTaG93R2FtZVNjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd1NldHRpbmdzU2NyZWVuLFxuICAgICAgdGhpcy5oYW5kbGVTaG93UmVzdWx0c1NjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlS2V5UHJlc3MsXG4gICAgXSk7XG5cbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdrZXl1cCcsIHRoaXMuaGFuZGxlS2V5UHJlc3MpO1xuICB9XG5cbiAgaGFuZGxlS2V5UHJlc3MgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoZXZlbnQua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgY29uc3QgeyBzY3JlZW4gfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgICBpZiAoc2NyZWVuICE9PSAnU1RBUlQnKSB7XG4gICAgICAgIGRpc3BhdGNoKHsgdHlwZTogJ3NjcmVlbl9TVEFSVCcgfSwgZXZlbnQpO1xuICAgICAgfVxuICAgIH1cbiAgfTtcblxuICBoYW5kbGVTaG93U3RhcnRTY3JlZW4gPSAoeyBzY3JlZW4gfSwgZXZlbnQpID0+IHtcbiAgICBjb25zdCBzdGFydFNjcmVlbiA9IG5ldyBTdGFydFNjcmVlbih7IHBhcmVudDogdGhpcyB9KTtcbiAgICBpZiAoIXRoaXMuY2hpbGRyZW4ubGVuZ3RoKSB7XG4gICAgICB0aGlzLnNldENoaWxkcmVuKFtzdGFydFNjcmVlbl0pO1xuICAgICAgc3RhcnRTY3JlZW4uc2hvdygpO1xuICAgIH0gZWxzZSBpZiAoc2NyZWVuID09PSAnU1RBUlQnICYmIGV2ZW50Py5rZXkgPT09ICdFc2NhcGUnKSB7XG4gICAgICB0aGlzLnN3aXRjaFNjcmVlbihzdGFydFNjcmVlbik7XG4gICAgfVxuICB9O1xuXG4gIGhhbmRsZVNob3dHYW1lU2NyZWVuID0gKHsgc2NyZWVuIH0pID0+IHtcbiAgICBpZiAoc2NyZWVuID09PSAnR0FNRScpIHtcbiAgICAgIHRoaXMuc3dpdGNoU2NyZWVuKG5ldyBHYW1lU2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pKTtcbiAgICB9XG4gIH07XG5cbiAgaGFuZGxlU2hvd1NldHRpbmdzU2NyZWVuID0gKHsgc2NyZWVuIH0pID0+IHtcbiAgICBpZiAoc2NyZWVuID09PSAnU0VUVElOR1MnKSB7XG4gICAgICB0aGlzLnN3aXRjaFNjcmVlbihuZXcgU2V0dGluZ3NTY3JlZW4oeyBwYXJlbnQ6IHRoaXMgfSkpO1xuICAgIH1cbiAgfTtcblxuICBoYW5kbGVTaG93UmVzdWx0c1NjcmVlbiA9ICh7IHNjcmVlbiB9KSA9PiB7XG4gICAgaWYgKHNjcmVlbiA9PT0gJ1JFU1VMVFMnKSB7XG4gICAgICB0aGlzLnN3aXRjaFNjcmVlbihuZXcgUmVzdWx0c1NjcmVlbih7IHBhcmVudDogdGhpcyB9KSk7XG4gICAgfVxuICB9O1xuXG4gIHN3aXRjaFNjcmVlbihzY3JlZW4pIHtcbiAgICB0aGlzLmNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiB7XG4gICAgICBjaGlsZC5oaWRlKCk7XG4gICAgICBjb25zdCBlbGVtZW50ID0gY2hpbGQuZWxlbWVudDtcbiAgICAgIGNvbnN0IG9uVHJhbnNpdGlvbkVuZCA9IChlKSA9PiB7XG4gICAgICAgIGlmIChlLnRhcmdldCA9PT0gZWxlbWVudCAmJiBlLnByb3BlcnR5TmFtZSA9PT0gJ29wYWNpdHknKSB7XG4gICAgICAgICAgZWxlbWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCd0cmFuc2l0aW9uZW5kJywgb25UcmFuc2l0aW9uRW5kKTtcbiAgICAgICAgICBjaGlsZC5yZW1vdmUoKTtcbiAgICAgICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5zZXRDaGlsZHJlbihbc2NyZWVuXSk7XG4gICAgICAgICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuICAgICAgICAgICAgICB0aGlzLmNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5zaG93KCkpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH07XG5cbiAgICAgIGVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigndHJhbnNpdGlvbmVuZCcsIG9uVHJhbnNpdGlvbkVuZCk7XG4gICAgfSk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZT8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJhcHBcIjpcInNyYy1jb21wb25lbnRzLUFwcC1hcHBcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0dhbWVTY3JlZW4ubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgR2FtZVNjcmVlbiBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NyZWVuLCAnaGlkZGVuJ10sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICAvLyB0aGlzLnNldENoaWxkcmVuKFtuZXcgU3RhcnRTY3JlZW4oeyBwYXJlbnQ6IHRoaXMgfSldKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tc2NyZWVuXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9SZXN1bHRzU2NyZWVuLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlc3VsdHNTY3JlZW4gZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgLy8gdGhpcy5zZXRDaGlsZHJlbihbbmV3IFN0YXJ0U2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1SZXN1bHRzU2NyZWVuLXNjcmVlblwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2V0dGluZ3NTY3JlZW4ubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2V0dGluZ3NTY3JlZW4gZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgLy8gdGhpcy5zZXRDaGlsZHJlbihbbmV3IFN0YXJ0U2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1TZXR0aW5nc1NjcmVlbi1zY3JlZW5cIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IFRpdGxlIGZyb20gJy4uL1RpdGxlL1RpdGxlJztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TdGFydFNjcmVlbi5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHsgY29uc3RhbnRzIH0gZnJvbSAnLi4vLi4vY29uc3RhbnRzL2dhbWVDb25zdGFudHMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBzdGFydFNjcmVlbiBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHtcbiAgICAgIC4uLnByb3BzLFxuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlQ2hhbmdlR2FtZU1vZGVdKTtcbiAgICB0aGlzLnNldENoaWxkcmVuKHRoaXMucmVuZGVyKCkpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIHJldHVybiBbdGhpcy5yZW5kZXJUaXRsZSgpLCB0aGlzLnJlbmRlck1lbnUoKV07XG4gIH1cblxuICByZW5kZXJUaXRsZSgpIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCB0aXRsZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDEnLFxuICAgICAgY29udGVudDogYFBhaXIgJ2VtIFVwYCxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgY29uc3QgbGluayA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdhJyxcbiAgICAgIGhyZWY6ICdodHRwczovL2dpdGh1Yi5jb20vUGVjY29wYScsXG4gICAgICBhdHRyaWJ1dGVzOiB7IHRhcmdldDogJ19ibGFubGsnIH0sXG4gICAgICBjb250ZW50OiAnYnkgUGVjY29wYScsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIHJldHVybiBjb250YWluZXIuc2V0Q2hpbGRyZW4oW3RpdGxlLCBsaW5rXSk7XG4gIH1cblxuICByZW5kZXJNZW51KCkge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnN0IHN0YXJ0ID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgTkVXIEdBTUVgLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4gZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgIH0sIGV2ZW50KSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBjb25zdCByZXN1bWUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBDT05USU5VRWAsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGNsYXNzZXM6IGFwcFN0b3JlLmdldFN0YXRlKCkuaGFzU2F2ZSA/ICcnIDogc3R5bGVzLmRpc2FibGVkLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9HQU1FYCB9LCBldmVudCksXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgY29uc3Qgc2V0dGluZ3MgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBTRVRUSU5HU2AsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PiBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fU0VUVElOR1NgIH0sIGV2ZW50KSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBjb25zdCByZXN1bHRzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgUkVTVUxUU2AsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGNsYXNzZXM6IGFwcFN0b3JlLmdldFN0YXRlKCkuaGFzUmVzdWx0cyA/ICcnIDogc3R5bGVzLmRpc2FibGVkLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9SRVNVTFRTYCB9LCBldmVudCksXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgY29uc3QgbW9kZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5nYW1lTW9kZSxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBjb25zdCBtb2RlcyA9IGNvbnN0YW50cy5tb2RlcztcbiAgICAgICAgICBsZXQgY3VycmVudE1vZGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdhbWVNb2RlO1xuICAgICAgICAgIGNvbnN0IG5leHRNb2RlID1cbiAgICAgICAgICAgIG1vZGVzWyhtb2Rlcy5pbmRleE9mKGN1cnJlbnRNb2RlKSArIDEpICUgbW9kZXMubGVuZ3RoXTtcbiAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGBnYW1lTW9kZV8ke25leHRNb2RlfWAgfSwgZXZlbnQpO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHJldHVybiBjb250YWluZXIuc2V0Q2hpbGRyZW4oW3N0YXJ0LCByZXN1bWUsIG1vZGUsIHNldHRpbmdzLCByZXN1bHRzXSk7XG4gIH1cblxuICBoYW5kbGVDaGFuZ2VHYW1lTW9kZSA9ICh7IGdhbWVNb2RlIH0sIGV2ZW50KSA9PiB7XG4gICAgaWYgKCFldmVudCkgcmV0dXJuO1xuICAgIGNvbnN0IGNvbnRlbnQgPSBldmVudC50YXJnZXQudGV4dENvbnRlbnQ7XG4gICAgaWYgKGNvbnN0YW50cy5tb2Rlcy5pbmNsdWRlcyhjb250ZW50KSkgZXZlbnQudGFyZ2V0LnRleHRDb250ZW50ID0gZ2FtZU1vZGU7XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmU/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1zY3JlZW5cIixcImNvbnRhaW5lclwiOlwic3JjLWNvbXBvbmVudHMtU3RhcnRTY3JlZW4tY29udGFpbmVyXCIsXCJkaXNhYmxlZFwiOlwic3JjLWNvbXBvbmVudHMtU3RhcnRTY3JlZW4tZGlzYWJsZWRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlIGZyb20gJy4vVGl0bGUubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGl0bGUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcih7XG4gICAgICBjbGFzc2VzOiBzdHlsZVtwcm9wcy5lbGVtZW50XSxcbiAgICAgIC4uLnByb3BzLFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImgxXCI6XCJzcmMtY29tcG9uZW50cy1UaXRsZS1oMVwiLFwiaDJcIjpcInNyYy1jb21wb25lbnRzLVRpdGxlLWgyXCJ9OyIsImV4cG9ydCBjb25zdCBjb25zdGFudHMgPSB7XG4gIG1vZGVzOiBbJ0NMQVNTSUMnLCAnUkFORE9NJywgJ0NIQU9USUMnXSxcbn07XG4iLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBCYXNlQ29tcG9uZW50IHtcbiAgI2VsZW1lbnQgPSBudWxsO1xuICAjY2hpbGRyZW4gPSBbXTtcbiAgI3BhcmVudCA9IG51bGw7XG4gICNsaXN0ZW5lcnMgPSBbXTtcblxuICBjb25zdHJ1Y3Rvcih7IGVsZW1lbnQsIG5hbWVzcGFjZSwgcGFyZW50LCAuLi5yZXN0IH0pIHtcbiAgICBpZiAoIWVsZW1lbnQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignUHJvdmlkZSBhIHZhbGlkIGBlbGVtZW50YC4nKTtcbiAgICB9XG5cbiAgICB0aGlzLmNyZWF0ZUVsZW1lbnQoZWxlbWVudCwgbmFtZXNwYWNlKTtcbiAgICBpZiAocGFyZW50KSB0aGlzLiNwYXJlbnQgPSBwYXJlbnQ7XG5cbiAgICAvLyDQkNCy0YLQvtC80LDRgtC40YfQtdGB0LrQuNC5INCy0YvQt9C+0LIgc2V0WCDQtNC70Y8gcHJvcHNcbiAgICBPYmplY3QuZW50cmllcyhyZXN0KS5mb3JFYWNoKChba2V5LCB2YWx1ZV0pID0+IHtcbiAgICAgIGNvbnN0IG1ldGhvZCA9IGBzZXQke2tleVswXS50b1VwcGVyQ2FzZSgpfSR7a2V5LnNsaWNlKDEpfWA7XG4gICAgICBpZiAodHlwZW9mIHRoaXNbbWV0aG9kXSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICB0aGlzW21ldGhvZF0odmFsdWUpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgLy8gPT09IEdFVFRFUlMgPT09XG4gIGdldCBlbGVtZW50KCkge1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG4gIGdldCBjaGlsZHJlbigpIHtcbiAgICByZXR1cm4gdGhpcy4jY2hpbGRyZW47XG4gIH1cbiAgZ2V0IHBhcmVudCgpIHtcbiAgICByZXR1cm4gdGhpcy4jcGFyZW50O1xuICB9XG4gIGdldCByb290KCkge1xuICAgIHJldHVybiB0aGlzLiNwYXJlbnQgPyB0aGlzLiNwYXJlbnQucm9vdCA6IHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ1JFQVRJT04gPT09XG4gIGNyZWF0ZUVsZW1lbnQoZWxlbWVudCwgbmFtZXNwYWNlKSB7XG4gICAgdGhpcy4jZWxlbWVudCA9IG5hbWVzcGFjZVxuICAgICAgPyBkb2N1bWVudC5jcmVhdGVFbGVtZW50TlMobmFtZXNwYWNlLCBlbGVtZW50KVxuICAgICAgOiBkb2N1bWVudC5jcmVhdGVFbGVtZW50KGVsZW1lbnQpO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgLy8gPT09IExJU1RFTkVSUyA9PT1cbiAgc2V0TGlzdGVuZXJzKGxpc3RlbmVycykge1xuICAgIGNvbnN0IGVudHJpZXMgPSBPYmplY3QuZW50cmllcyhsaXN0ZW5lcnMpO1xuICAgIGVudHJpZXMuZm9yRWFjaCgoW2V2ZW50LCBoYW5kbGVyXSkgPT4ge1xuICAgICAgdGhpcy4jZWxlbWVudD8uYWRkRXZlbnRMaXN0ZW5lcihldmVudCwgaGFuZGxlcik7XG4gICAgICB0aGlzLiNsaXN0ZW5lcnMucHVzaCh7IGV2ZW50LCBoYW5kbGVyIH0pO1xuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlTGlzdGVuZXJzKCkge1xuICAgIHRoaXMuI2xpc3RlbmVycy5mb3JFYWNoKCh7IGV2ZW50LCBoYW5kbGVyIH0pID0+XG4gICAgICB0aGlzLiNlbGVtZW50Py5yZW1vdmVFdmVudExpc3RlbmVyKGV2ZW50LCBoYW5kbGVyKVxuICAgICk7XG4gICAgdGhpcy4jbGlzdGVuZXJzID0gW107XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ0xBU1NFUyA9PT1cbiAgc2V0Q2xhc3NlcyhjbGFzc2VzKSB7XG4gICAgdGhpcy4jZWxlbWVudD8uY2xhc3NMaXN0LmFkZCguLi50aGlzLiNub3JtYWxpemVBcnJheShjbGFzc2VzKSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZW1vdmVDbGFzc2VzKGNsYXNzZXMpIHtcbiAgICB0aGlzLiNlbGVtZW50Py5jbGFzc0xpc3QucmVtb3ZlKC4uLnRoaXMuI25vcm1hbGl6ZUFycmF5KGNsYXNzZXMpKTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBBVFRSSUJVVEVTID09PVxuICBzZXRBdHRyaWJ1dGVzKGF0dHJpYnV0ZXMpIHtcbiAgICBpZiAoIWF0dHJpYnV0ZXMpIHJldHVybiB0aGlzO1xuICAgIE9iamVjdC5lbnRyaWVzKGF0dHJpYnV0ZXMpLmZvckVhY2goKFtrZXksIHZhbHVlXSkgPT4ge1xuICAgICAgaWYgKHZhbHVlID09PSBmYWxzZSB8fCB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIHRoaXMuI2VsZW1lbnQucmVtb3ZlQXR0cmlidXRlKGtleSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLiNlbGVtZW50LnNldEF0dHJpYnV0ZShrZXksIHZhbHVlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBDSElMRFJFTiA9PT1cbiAgc2V0Q2hpbGRyZW4oY2hpbGRyZW4pIHtcbiAgICBjb25zdCBmcmFnbWVudCA9IGRvY3VtZW50LmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKTtcbiAgICBjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4ge1xuICAgICAgZnJhZ21lbnQuYXBwZW5kQ2hpbGQoY2hpbGQuZWxlbWVudCk7XG4gICAgICB0aGlzLiNjaGlsZHJlbi5wdXNoKGNoaWxkKTtcbiAgICAgIGNoaWxkLiNwYXJlbnQgPSB0aGlzO1xuICAgIH0pO1xuICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kQ2hpbGQoZnJhZ21lbnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgc2V0Q2hpbGQoY2hpbGQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmFwcGVuZChjaGlsZC5lbGVtZW50KTtcbiAgICB0aGlzLiNjaGlsZHJlbi5wdXNoKGNoaWxkKTtcbiAgICBjaGlsZC4jcGFyZW50ID0gdGhpcztcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHJlbW92ZUNoaWxkKGNoaWxkKSB7XG4gICAgY29uc3QgaW5kZXggPSB0aGlzLiNjaGlsZHJlbi5pbmRleE9mKGNoaWxkKTtcbiAgICBpZiAoaW5kZXggIT09IC0xKSB7XG4gICAgICBjaGlsZC5yZW1vdmUoKTtcbiAgICAgIHRoaXMuI2NoaWxkcmVuLnNwbGljZShpbmRleCwgMSk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENPTlRFTlQgPT09XG4gIHNldENvbnRlbnQoY29udGVudCkge1xuICAgIGlmICh0eXBlb2YgY29udGVudCA9PT0gJ3N0cmluZycgfHwgdHlwZW9mIGNvbnRlbnQgPT09ICdudW1iZXInKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LnRleHRDb250ZW50ID0gY29udGVudDtcbiAgICB9IGVsc2UgaWYgKGNvbnRlbnQgaW5zdGFuY2VvZiBOb2RlKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LnRleHRDb250ZW50ID0gJyc7XG4gICAgICB0aGlzLiNlbGVtZW50LmFwcGVuZENoaWxkKGNvbnRlbnQpO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBTSE9SVENVVCBTRVRURVJTID09PVxuICBzZXRJZChpZCkge1xuICAgIHRoaXMuI2VsZW1lbnQuaWQgPSBpZDtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRUaXRsZSh0aXRsZSkge1xuICAgIHRoaXMuI2VsZW1lbnQudGl0bGUgPSB0aXRsZTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRTcmMoc3JjKSB7XG4gICAgdGhpcy4jZWxlbWVudC5zcmMgPSBzcmM7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0SHJlZihocmVmKSB7XG4gICAgdGhpcy4jZWxlbWVudC5ocmVmID0gaHJlZjtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRUeXBlKHR5cGUpIHtcbiAgICB0aGlzLiNlbGVtZW50LnR5cGUgPSB0eXBlO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldEFsdChhbHQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmFsdCA9IGFsdDtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXROYW1lKG5hbWUpIHtcbiAgICB0aGlzLiNlbGVtZW50Lm5hbWUgPSBuYW1lO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFBsYWNlaG9sZGVyKHApIHtcbiAgICB0aGlzLiNlbGVtZW50LnBsYWNlaG9sZGVyID0gcDtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBTRUFSQ0ggPT09XG4gIGZpbmRQYXJlbnQoY2xhc3NOYW1lKSB7XG4gICAgbGV0IGN1cnJlbnQgPSB0aGlzLnBhcmVudDtcbiAgICB3aGlsZSAoY3VycmVudCkge1xuICAgICAgaWYgKGN1cnJlbnQuY29uc3RydWN0b3IubmFtZSA9PT0gY2xhc3NOYW1lKSByZXR1cm4gY3VycmVudDtcbiAgICAgIGN1cnJlbnQgPSBjdXJyZW50LnBhcmVudDtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBmaW5kQ2hpbGQoY2xhc3NOYW1lKSB7XG4gICAgZm9yIChjb25zdCBjaGlsZCBvZiB0aGlzLiNjaGlsZHJlbikge1xuICAgICAgaWYgKGNoaWxkLmNvbnN0cnVjdG9yLm5hbWUgPT09IGNsYXNzTmFtZSkgcmV0dXJuIGNoaWxkO1xuICAgICAgY29uc3QgZm91bmQgPSBjaGlsZC5maW5kQ2hpbGQoY2xhc3NOYW1lKTtcbiAgICAgIGlmIChmb3VuZCkgcmV0dXJuIGZvdW5kO1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIC8vID09PSBMSUZFQ1lDTEUgPT09XG4gIG9uTW91bnQoKSB7fVxuICBvblVubW91bnQoKSB7fVxuXG4gIHJlbW92ZSgpIHtcbiAgICB0aGlzLm9uVW5tb3VudCgpO1xuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG5cbiAgICBpZiAodGhpcy4jZWxlbWVudD8ucGFyZW50Tm9kZSkge1xuICAgICAgdGhpcy4jZWxlbWVudC5wYXJlbnROb2RlLnJlbW92ZUNoaWxkKHRoaXMuI2VsZW1lbnQpO1xuICAgIH1cblxuICAgIHRoaXMuI2NoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy4jY2hpbGRyZW4gPSBbXTtcblxuICAgIGlmICh0aGlzLiNwYXJlbnQpIHtcbiAgICAgIGNvbnN0IGluZGV4ID0gdGhpcy4jcGFyZW50LmNoaWxkcmVuLmluZGV4T2YodGhpcyk7XG4gICAgICBpZiAoaW5kZXggIT09IC0xKSB0aGlzLiNwYXJlbnQuY2hpbGRyZW4uc3BsaWNlKGluZGV4LCAxKTtcbiAgICB9XG5cbiAgICB0aGlzLiNwYXJlbnQgPSBudWxsO1xuICAgIHRoaXMuI2VsZW1lbnQgPSBudWxsO1xuICB9XG5cbiAgLy8gPT09IFZJU0lCSUxJVFkgPT09XG5cbiAgc2hvdygpIHtcbiAgICB0aGlzLnJlbW92ZUNsYXNzZXMoJ2hpZGRlbicpO1xuICAgIHRoaXMuc2V0Q2xhc3NlcygndmlzaWJsZScpO1xuICB9XG5cbiAgaGlkZSgpIHtcbiAgICB0aGlzLnJlbW92ZUNsYXNzZXMoJ3Zpc2libGUnKTtcbiAgICB0aGlzLnNldENsYXNzZXMoJ2hpZGRlbicpO1xuICB9XG5cbiAgdG9nZ2xlKCkge1xuICAgIGlmICh0aGlzLmVsZW1lbnQuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgdGhpcy5zaG93KCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaGlkZSgpO1xuICAgIH1cbiAgfVxuXG4gIC8vID09PSBVVElMUyA9PT1cbiAgI25vcm1hbGl6ZUFycmF5KHZhbHVlKSB7XG4gICAgcmV0dXJuIEFycmF5LmlzQXJyYXkodmFsdWUpID8gdmFsdWUgOiBbdmFsdWVdO1xuICB9XG59XG4iLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBTdG9yZSB7XG4gICNzdGF0ZTsgLy8g0Y3RgtC+INCx0YPQtNC10YIg0L3QsNGI0LUg0LPQu9C+0LHQsNC70YzQvdC+0LUg0YXRgNCw0L3QuNC70LjRidC1XG4gICNsaXN0ZW5lcnMgPSBuZXcgU2V0KCk7IC8vINGD0L3QuNC60LDQu9GM0L3Ri9C1INGE0YPQvdC60YbQuNC4LCDQutC+0YLQvtGA0YvQtSDRg9Cy0LXQtNC+0LzQu9GP0Y7RgtGB0Y8g0L7QsSDQuNC30LzQtdC90LXQvdC40Lggc3RhdGVcblxuICBjb25zdHJ1Y3Rvcihpbml0aWFsU3RhdGUgPSB7fSkge1xuICAgIHRoaXMuI3N0YXRlID0geyAuLi5pbml0aWFsU3RhdGUgfTtcbiAgfVxuXG4gIGdldFN0YXRlKCkge1xuICAgIHJldHVybiB7IC4uLnRoaXMuI3N0YXRlIH07XG4gIH1cblxuICBzZXRTdGF0ZShwYXJ0aWFsU3RhdGUsIGV2ZW50KSB7XG4gICAgdGhpcy4jc3RhdGUgPSB7IC4uLnRoaXMuI3N0YXRlLCAuLi5wYXJ0aWFsU3RhdGUgfTtcbiAgICB0aGlzLiNub3RpZnkoZXZlbnQpOyAvLyDQv9C+0YHQu9C1INC40LfQvNC10L3QtdC90LjRjyDRgdC+0YHRgtC+0Y/QvdC40Y8gKNC/0L7RgdC70LUgc2V0U3RhdGUpXG4gIH1cblxuICBzdWJzY3JpYmUobGlzdGVuZXJzKSB7XG4gICAgLy8g0LAg0Y3RgtC+INC80Ysg0LTQvtCx0LDQstC70Y/QtdC8INC60L7Qu9Cx0Y3QutC4XG4gICAgcmV0dXJuIGxpc3RlbmVycy5tYXAoKGxpc3RlbmVyKSA9PiB7XG4gICAgICB0aGlzLiNsaXN0ZW5lcnMuYWRkKGxpc3RlbmVyKTtcbiAgICAgIGxpc3RlbmVyKHRoaXMuZ2V0U3RhdGUoKSk7IC8vINC/0LXRgNCy0YvQuSDQstGL0LfQvtCyINC/0L7RgdC70LUg0LTQvtCx0LDQstC70LXQvdC40Y8g0YEg0YLQtdC60YPRidC40YHQvCDRgdC+0YHRgtC+0Y/QvdC40LXQvCwg0LjQvdC40YbQuNCw0LvQuNC30LDRhtC40Y8g0YLQsNC6INGB0LrQsNC30LDRgtGMXG4gICAgICByZXR1cm4gKCkgPT4gdGhpcy4jbGlzdGVuZXJzLmRlbGV0ZShsaXN0ZW5lcik7IC8vINCy0L7Qt9Cy0YDQsNGJ0LDQtdGCINCy0YvRgNCw0LbQtdC90LjQtSAo0LrQu9GO0YcpINC00LvRjyDQtNCw0LvRjNC90LXQudGI0LXQuSDRgNCw0LHQvtGC0Ysg0YEgXCLQvtGC0L/QuNGB0LrQvtC5XCJcbiAgICB9KTtcbiAgICAvLyDQsiDQv9Cw0YfQutC4INGBINC60L7Qu9Cx0Y3QutCw0LzQuFxuICB9XG5cbiAgI25vdGlmeShldmVudCkge1xuICAgIC8vINGC0LjQv9CwINC+0L/QvtCy0LXRidC10L3QuNC1INC/0L7Qv9GL0YnQuNC60L7RhNGEXG4gICAgWy4uLnRoaXMuI2xpc3RlbmVyc10uZm9yRWFjaCgoY2FsbGJhY2spID0+IHtcbiAgICAgIC8v0L/RgNC+0LHRgNCw0YHRi9Cy0LDQtdC8INC40LfQvNC10L3RkdC90L3QvtC1INGB0L7RgdGC0L7Rj9C90LjQtSDQv9C+INCy0YHQtdC8INGB0LvRg9GI0LDRgtC10LvRj9C8XG4gICAgICB0cnkge1xuICAgICAgICBjYWxsYmFjayh0aGlzLmdldFN0YXRlKCksIGV2ZW50KTsgLy8g0LLRi9C30YvQstCw0LXQvCDQutC+0LvQu9Cx0Y3QuiDRgSDQvdC+0LLRi9C8INGB0L7RgdGC0L7Rj9C90LzQulxuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihlcnIpOyAvLyDQsdGA0L7RgdCw0LXQvNGB0Y8g0L7RiNC40LHQutCw0LzQuFxuICAgICAgfVxuICAgIH0pO1xuICB9XG59XG4iLCJpbXBvcnQgU3RvcmUgZnJvbSAnLi9TdG9yZSc7XG5cbmNvbnN0IGluaXRpYWwgPSB7XG4gIGdhbWVNb2RlOiAnQ0xBU1NJQycsXG4gIHNjcmVlbjogJ1NUQVJUJyxcbiAgaGFzU2F2ZTogZmFsc2UsXG59O1xuXG5jb25zdCBhcHBTdG9yZSA9IG5ldyBTdG9yZShpbml0aWFsKTtcbmV4cG9ydCBkZWZhdWx0IGFwcFN0b3JlO1xuIiwiaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4vYXBwU3RvcmUnO1xuaW1wb3J0IHsgYXBwUmVkdWNlciB9IGZyb20gJy4vcmVkdWNlcic7XG4vLyDQtNC+0LHRgNGL0Lkg0LLQtdGH0LXRgCwg0Y8g0LTQuNGB0L/QtdGC0YfQtdGALCDQtNC10YDQttC40YLQtSDQvtCx0YrQtdC60YIg0YEg0YLQuNC/0L7QvCDQtNC10LnRgdGC0LLQuNGPXG5leHBvcnQgZnVuY3Rpb24gZGlzcGF0Y2goYWN0aW9uLCBldmVudCA9IG51bGwpIHtcbiAgLy8geyB0eXBlOiAnU0hPV19BUFAnIH1cbiAgY29uc3QgbmV3U3RhdGUgPSBhcHBSZWR1Y2VyKGFwcFN0b3JlLmdldFN0YXRlKCksIGFjdGlvbik7IC8vINCy0YvQt9C+0LIg0YDQtdC00Y7RgdC10YDQsCDRgSDRgtC10LrRg9GJ0LjQvCDRgdC+0YHRgtC+0Y/QvdC40LXQvCDQuCDQvtCx0YrQtdC60YLQvtC8INGC0LjQv9CwINC00LXQudGB0YLQstC40Y9cbiAgLy8g0YDQtdC00Y7RgdC10YAg0LrQvtC70LTRg9C10YIgLT4g0YHQvNC+0YDRgtC4INGA0LXQtNGO0YHQtdGAXG5cbiAgYXBwU3RvcmUuc2V0U3RhdGUobmV3U3RhdGUsIGV2ZW50KTsgLy8g0L/RgNC40YHQstCw0LjQstCw0LXRgiDQvdC+0LLRi9C5INC+0LHRitC10LrRgiDRgdC+0YHRgtC+0Y/QvdC8XG4gIC8v0LTQsNC70LXQtSDQv9GA0L7QuNGB0YXQvtC00LjRgiDQvtC/0L7QstC10YnQtdC90LjQtSDQv9C+0LTQv9C40YHQvtGC0YtcbiAgLy8g0YHQu9C+0LbQvdCw0LDQsNCw0LDQsFxufVxuIiwiZXhwb3J0IGZ1bmN0aW9uIGFwcFJlZHVjZXIoc3RhdGUsIGFjdGlvbikge1xuICAvLyBjb25zb2xlLmxvZyhzdGF0ZSwgYWN0aW9uKTtcblxuICAvLyDQv9C+0LvRg9GH0LDQtdGCINGC0LXQutGD0YnQtdC1INCz0LvQvtCx0LDQu9GM0L3QvtC1INGB0L7RgdGC0L7Rj9C90LjQtSDQuCDQtNC10LnRgdGC0LLQuNC1INC40Lcg0LTQuNGB0L/QutGC0YfQtdGA0LBcbiAgc3dpdGNoIChcbiAgICBhY3Rpb24udHlwZSAvLyDQstGL0LHQvtGAINC00LXQudGB0YLQstC40Y8g0LjQtyDRgdC/0LjRgdC60LBcbiAgKSB7XG4gICAgLy8gY2FzZSAndmlzaWJsZV90cnVlJzpcbiAgICAvLyAgIHJldHVybiB7IC4uLnN0YXRlLCB2aXNpYmxlOiB0cnVlIH07IC8vINCy0L7Qt9Cy0YDQsNGJ0LDQtdGCINC90L7QstGL0Lkg0L7QsdGK0LXQutGCINGB0L7RgdGC0L7Rj9C90LjRjyDQsiDQtNC40YHQv9C10YLRh9C10YBcbiAgICAvLyBjYXNlICd2aXNpYmxlX2ZhbHNlJzpcbiAgICAvLyAgIHJldHVybiB7IC4uLnN0YXRlLCB2aXNpYmxlOiBmYWxzZSB9O1xuICAgIGNhc2UgJ3NjcmVlbl9TVEFSVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgc2NyZWVuOiAnU1RBUlQnIH07XG4gICAgY2FzZSAnc2NyZWVuX0dBTUUnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHNjcmVlbjogJ0dBTUUnIH07XG4gICAgY2FzZSAnc2NyZWVuX1NFVFRJTkdTJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBzY3JlZW46ICdTRVRUSU5HUycgfTtcbiAgICBjYXNlICdzY3JlZW5fUkVTVUxUUyc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgc2NyZWVuOiAnUkVTVUxUUycgfTtcbiAgICBjYXNlICdnYW1lTW9kZV9DTEFTU0lDJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBnYW1lTW9kZTogJ0NMQVNTSUMnIH07XG4gICAgY2FzZSAnZ2FtZU1vZGVfUkFORE9NJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBnYW1lTW9kZTogJ1JBTkRPTScgfTtcbiAgICBjYXNlICdnYW1lTW9kZV9DSEFPVElDJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBnYW1lTW9kZTogJ0NIQU9USUMnIH07XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiBzdGF0ZTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJpbXBvcnQgQXBwIGZyb20gJ0AvY29tcG9uZW50cy9BcHAvQXBwJztcblxuY29uc3QgYXBwID0gbmV3IEFwcChudWxsKTtcbmRvY3VtZW50LmJvZHkuYXBwZW5kKGFwcC5lbGVtZW50KTtcblxud2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2xvYWQnLCAoKSA9PiB7XG4gIGFwcC5zaG93KCk7XG59KTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==