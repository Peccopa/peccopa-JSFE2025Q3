/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/assets/sounds/deselect.mp3":
/*!****************************************!*\
  !*** ./src/assets/sounds/deselect.mp3 ***!
  \****************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "assets/sounds/deselect.04d55a1f..mp3";

/***/ }),

/***/ "./src/assets/sounds/select.mp3":
/*!**************************************!*\
  !*** ./src/assets/sounds/select.mp3 ***!
  \**************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "assets/sounds/select.26c8dad6..mp3";

/***/ }),

/***/ "./src/assets/sounds/success.mp3":
/*!***************************************!*\
  !*** ./src/assets/sounds/success.mp3 ***!
  \***************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "assets/sounds/success.3ca640f0..mp3";

/***/ }),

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
    });

    this.activeScreen = null;

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_0__["default"].subscribe([
      this.handleShowStartScreen,
      this.handleShowGameScreen,
      this.handleShowSettingsScreen,
      this.handleShowResultsScreen,
    ]);
  }

  onMount() {
    document.addEventListener('keyup', this.handleKeyPress);
  }

  onUnmount() {
    document.removeEventListener('keyup', this.handleKeyPress);

    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }

  // ----------------------
  // ESC KEY HANDLER
  // ----------------------
  handleKeyPress = (event) => {
    if (event.key === 'Escape') {
      const { screen } = _core_appStore__WEBPACK_IMPORTED_MODULE_0__["default"].getState();
      if (screen !== 'START') {
        (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_1__.dispatch)({ type: 'screen_START', from: 'Escape', event });
      }
    }
  };

  // ----------------------
  // SCREEN SWITCH LOGIC
  // ----------------------
  showScreen(ScreenClass) {
    const newScreen = new ScreenClass({ parent: this });

    if (!this.activeScreen) {
      this.setChildren([newScreen]);
      this.activeScreen = newScreen;
      newScreen.show();
      return;
    }

    const oldScreen = this.activeScreen;
    this.activeScreen = newScreen;

    oldScreen.hide();

    const element = oldScreen.element;
    const onEnd = (e) => {
      if (e.target === element && e.propertyName === 'opacity') {
        element.removeEventListener('transitionend', onEnd);
        oldScreen.remove();
        this.setChildren([newScreen]);
        requestAnimationFrame(() => newScreen.show());
      }
    };

    element.addEventListener('transitionend', onEnd);
  }

  // ----------------------
  // STATE WATCHERS
  // ----------------------

  handleShowStartScreen = ({ screen }, { from } = {}) => {
    const blocked = [
      'Timer',
      'Grid',
      'GameModeBtn',
      'NewGameBtn',
      'NewGameBtnReset',
    ];
    if (screen !== 'START' || blocked.includes(from)) return;

    this.showScreen(_components_StartScreen_StartScreen__WEBPACK_IMPORTED_MODULE_3__["default"]);
  };

  handleShowGameScreen = ({ screen }, { from } = {}) => {
    const blocked = [
      'Timer',
      'Grid',
      'NewGameBtnReset',
      'Add',
      'Eraser',
      'Revert',
      'Shuffle',
    ];
    if (screen !== 'GAME' || blocked.includes(from)) return;

    this.showScreen(_GameScreen_GameScreen__WEBPACK_IMPORTED_MODULE_4__["default"]);
  };

  handleShowSettingsScreen = ({ screen }, { from } = {}) => {
    const blocked = ['Timer', 'SettingsSound', 'SettingsTheme'];
    if (screen !== 'SETTINGS' || blocked.includes(from)) return;

    this.showScreen(_SettingsScreen_SettingsScreen__WEBPACK_IMPORTED_MODULE_5__["default"]);
  };

  handleShowResultsScreen = ({ screen }, { from } = {}) => {
    if (screen !== 'RESULTS' || from === 'Timer') return;

    this.showScreen(_ResultsScreen_ResultsScreen__WEBPACK_IMPORTED_MODULE_6__["default"]);
  };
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

/***/ "./src/components/Back/Back.js":
/*!*************************************!*\
  !*** ./src/components/Back/Back.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Back)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Back_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Back.module */ "./src/components/Back/Back.module.scss");
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../core/dispatcher */ "./src/core/dispatcher.js");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/appStore */ "./src/core/appStore.js");





class Back extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Back_module__WEBPACK_IMPORTED_MODULE_1__["default"].back],
      content: '<- Back to ...',
      attributes: { 'data-btn': 'back-btn' },
      parent,
    });

    this.handleClick = this.handleClick.bind(this);

    this.setListeners({
      click: this.handleClick,
    });
  }

  handleClick(event) {
    const prevScreen = _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().prevScreen;
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
      type: `screen_${prevScreen === 'GAME' ? 'GAME' : 'START'}`,
      from: 'Back',
      event,
    });
  }
}


/***/ }),

/***/ "./src/components/Back/Back.module.scss":
/*!**********************************************!*\
  !*** ./src/components/Back/Back.module.scss ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"back":"src-components-Back-back"});

/***/ }),

/***/ "./src/components/GameScreen/AssistPanel/Add/Add.js":
/*!**********************************************************!*\
  !*** ./src/components/GameScreen/AssistPanel/Add/Add.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Add)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Add_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Add.module */ "./src/components/GameScreen/AssistPanel/Add/Add.module.scss");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../core/appStore */ "./src/core/appStore.js");
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../core/dispatcher */ "./src/core/dispatcher.js");





class Add extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Add_module__WEBPACK_IMPORTED_MODULE_1__["default"].add],
      content: 'Add',
      parent,
      id: 'add',
    });

    this.childrenComponents = [];

    // Создаем дочерний элемент для отображения количества
    const countComponent = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      content:
        _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed,
      classes: _Add_module__WEBPACK_IMPORTED_MODULE_1__["default"].count,
      parent: this,
    });

    this.childrenComponents.push(countComponent);

    this.setChildren(this.childrenComponents);

    // Состояние "неактивно", если лимит исчерпан
    const count =
      _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed;
    if (count === 0) this.setClasses('inactive-dark');

    // Подписка на обновления store
    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].subscribe([this.handleUpdateAddNumsLimit]);

    // Навешиваем клик один раз
    this.setListeners({ click: () => this.renewGrid() });
  }

  renewGrid() {
    const grid = this.addNumbers();

    const addNumsUsed =
      _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed > 0
        ? _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed + 1
        : _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed;

    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_3__.dispatch)({ type: 'grid_UPDATE', from: 'Add', grid, addNumsUsed });

    const count =
      _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed;
    if (count === 0) this.setClasses('inactive-dark');

    // Обновляем отображение счетчика
    this.childrenComponents[0].setContent(count);
  }

  addNumbers() {
    const { gameMode, grid } = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState();

    const MAX_ROWS = 50;
    const ROW_SIZE = 9;
    const MAX_CELLS = MAX_ROWS * ROW_SIZE;

    const remainingValues = grid.filter((c) => c.value).map((c) => c.value);

    let addValues;

    switch (gameMode) {
      case 'CLASSIC':
        addValues = remainingValues.slice();
        break;
      case 'RANDOM':
        addValues = this.shuffle(remainingValues);
        break;
      case 'CHAOTIC':
        addValues = remainingValues.map(() => this.randomDigit());
        break;
      default:
        return grid;
    }

    const additions = addValues.map((value) => ({
      id: 0,
      value,
      selected: false,
      active: true,
    }));

    const combined = grid.concat(additions);
    const limited = combined.slice(0, MAX_CELLS);

    const newGrid = limited.map((cell, i) => ({
      ...cell,
      id: i,
    }));

    return newGrid;
  }

  shuffle(arr) {
    return arr.slice().sort(() => Math.random() - 0.5);
  }

  randomDigit() {
    return Math.floor(Math.random() * 9) + 1;
  }

  handleUpdateAddNumsLimit = (_, { from }) => {
    if (from !== 'Add') return;
    const count =
      _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed;
    this.childrenComponents[0].setContent(count);

    if (count === 0) this.setClasses('inactive-dark');
    else this.removeClasses('inactive-dark');
  };

  onUnmount() {
    // Удаляем дочерние компоненты
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    // Отписка от store
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;

    // Удаляем слушатели клика
    this.removeListeners();
  }
}


/***/ }),

/***/ "./src/components/GameScreen/AssistPanel/Add/Add.module.scss":
/*!*******************************************************************!*\
  !*** ./src/components/GameScreen/AssistPanel/Add/Add.module.scss ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"add":"src-components-GameScreen-AssistPanel-Add-add","count":"src-components-GameScreen-AssistPanel-Add-count"});

/***/ }),

/***/ "./src/components/GameScreen/AssistPanel/AssistPanel.js":
/*!**************************************************************!*\
  !*** ./src/components/GameScreen/AssistPanel/AssistPanel.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AssistPanel)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _AssistPanel_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./AssistPanel.module */ "./src/components/GameScreen/AssistPanel/AssistPanel.module.scss");
/* harmony import */ var _Add_Add__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Add/Add */ "./src/components/GameScreen/AssistPanel/Add/Add.js");
/* harmony import */ var _Eraser_Eraser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Eraser/Eraser */ "./src/components/GameScreen/AssistPanel/Eraser/Eraser.js");
/* harmony import */ var _Hints_Hints__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Hints/Hints */ "./src/components/GameScreen/AssistPanel/Hints/Hints.js");
/* harmony import */ var _Reverts_Reverts__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Reverts/Reverts */ "./src/components/GameScreen/AssistPanel/Reverts/Reverts.js");
/* harmony import */ var _Shuffle_Shuffle__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Shuffle/Shuffle */ "./src/components/GameScreen/AssistPanel/Shuffle/Shuffle.js");








class AssistPanel extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_AssistPanel_module__WEBPACK_IMPORTED_MODULE_1__["default"].panel],
      parent,
    });

    this.childrenComponents = []; // для удобного хранения дочерних компонентов
    this.render();
  }

  render() {
    // Сначала удаляем предыдущих детей, если есть
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    const addNumbers = new _Add_Add__WEBPACK_IMPORTED_MODULE_2__["default"]({ parent: this });
    const eraser = new _Eraser_Eraser__WEBPACK_IMPORTED_MODULE_3__["default"]({ parent: this });
    const hints = new _Hints_Hints__WEBPACK_IMPORTED_MODULE_4__["default"]({ parent: this });
    const reverts = new _Reverts_Reverts__WEBPACK_IMPORTED_MODULE_5__["default"]({ parent: this });
    const shuffle = new _Shuffle_Shuffle__WEBPACK_IMPORTED_MODULE_6__["default"]({ parent: this });

    this.childrenComponents.push(addNumbers, eraser, hints, reverts, shuffle);

    // Используем метод setChildren базового класса
    this.setChildren(this.childrenComponents);
  }

  onUnmount() {
    // Удаляем всех детей при размонтировании
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];
  }
}


/***/ }),

/***/ "./src/components/GameScreen/AssistPanel/AssistPanel.module.scss":
/*!***********************************************************************!*\
  !*** ./src/components/GameScreen/AssistPanel/AssistPanel.module.scss ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"panel":"src-components-GameScreen-AssistPanel-panel"});

/***/ }),

/***/ "./src/components/GameScreen/AssistPanel/Eraser/Eraser.js":
/*!****************************************************************!*\
  !*** ./src/components/GameScreen/AssistPanel/Eraser/Eraser.js ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Eraser)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Eraser_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Eraser.module */ "./src/components/GameScreen/AssistPanel/Eraser/Eraser.module.scss");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../core/appStore */ "./src/core/appStore.js");
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../core/dispatcher */ "./src/core/dispatcher.js");





class Eraser extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Eraser_module__WEBPACK_IMPORTED_MODULE_1__["default"].eraser],
      content: 'Eraser',
      parent,
    });

    this.childrenComponents = [];

    // Дочерний компонент для счетчика
    const countComponent = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      content: _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().eraserLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().eraserUsed,
      classes: _Eraser_module__WEBPACK_IMPORTED_MODULE_1__["default"].count,
      parent: this,
    });
    this.childrenComponents.push(countComponent);
    this.setChildren(this.childrenComponents);

    const count =
      _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().eraserLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().eraserUsed;
    if (count === 0) this.setClasses('inactive-dark');

    // Подписка на store
    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].subscribe([this.handleUpdateEraseCount]);

    // Навешиваем клик один раз
    this.setListeners({ click: () => this.tryActivateEraser() });
  }

  tryActivateEraser() {
    const state = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState();

    if (state.eraserUsed >= state.eraserLimit) {
      console.warn('Ластик больше не доступен');
      return;
    }

    this.activateEraser();
  }

  activateEraser() {
    if (!this.root) return;

    this.root.toggleClasses('eraser-mode-none');
    this.toggleClasses('selected-hint');
    this.toggleClasses('eraser-mode-all');

    const grid = this.root.findChild('GameGrid');
    if (grid) {
      grid.children.forEach((e) => e.toggleClasses('eraser-mode-all'));
    }

    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_3__.dispatch)({ type: 'eraser_TOGGLE', from: 'Eraser' });
  }

  handleUpdateEraseCount = (state, { action }) => {
    if (action !== 'UpdateEraseCount') return;

    if (!this.root) return;

    // Обновляем счетчик
    const countComponent = this.childrenComponents[0];
    if (countComponent) {
      const count =
        _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().eraserLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().eraserUsed;
      if (count === 0) this.setClasses('inactive-dark');
      else this.removeClasses('inactive-dark');

      countComponent.setContent(count);
    }

    // Можно включить/выключить визуально
    if (state.eraser === 'ON') this.activateEraser();
    else this.deactivateEraser?.();
  };

  onUnmount() {
    // Удаляем дочерние компоненты
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    // Отписка от store
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;

    // Удаляем слушатели клика
    this.removeListeners();
  }
}


/***/ }),

/***/ "./src/components/GameScreen/AssistPanel/Eraser/Eraser.module.scss":
/*!*************************************************************************!*\
  !*** ./src/components/GameScreen/AssistPanel/Eraser/Eraser.module.scss ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"eraser":"src-components-GameScreen-AssistPanel-Eraser-eraser","count":"src-components-GameScreen-AssistPanel-Eraser-count"});

/***/ }),

/***/ "./src/components/GameScreen/AssistPanel/Hints/Hints.js":
/*!**************************************************************!*\
  !*** ./src/components/GameScreen/AssistPanel/Hints/Hints.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Hints)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _utils_countPairs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/utils/countPairs */ "./src/utils/countPairs.js");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/appStore */ "./src/core/appStore.js");
/* harmony import */ var _Hints_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Hints.module */ "./src/components/GameScreen/AssistPanel/Hints/Hints.module.scss");





class Hints extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Hints_module__WEBPACK_IMPORTED_MODULE_3__["default"].hints],
      content: 'Hints',
      parent,
    });

    this.childrenComponents = [];

    // Дочерний компонент для счетчика
    const countComponent = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      content: _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().hints,
      classes: _Hints_module__WEBPACK_IMPORTED_MODULE_3__["default"].count,
      parent: this,
    });
    this.childrenComponents.push(countComponent);
    this.setChildren(this.childrenComponents);

    // Подписка на store
    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].subscribe([this.handleUpdateHintsCount]);
  }

  handleUpdateHintsCount = (_, { action, from }) => {
    if (
      action === 'UpdateGrid' ||
      action === 'UpdateEraseCount' ||
      action === 'OneUpdateGrid' ||
      from === 'Add' ||
      from === 'Revert'
    ) {
      const grid = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().grid;
      const pairs = (0,_utils_countPairs__WEBPACK_IMPORTED_MODULE_1__.countPairs)(grid);
      if (!pairs) return;

      const hints = pairs.length > 5 ? '5+' : pairs.length;
      const countComponent = this.childrenComponents[0];
      countComponent?.setContent(hints);
    }
  };

  onUnmount() {
    // Удаляем дочерние компоненты
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    // Отписка от store
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;

    // Удаляем слушатели, если они были
    this.removeListeners();
  }
}


/***/ }),

/***/ "./src/components/GameScreen/AssistPanel/Hints/Hints.module.scss":
/*!***********************************************************************!*\
  !*** ./src/components/GameScreen/AssistPanel/Hints/Hints.module.scss ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"hints":"src-components-GameScreen-AssistPanel-Hints-hints","count":"src-components-GameScreen-AssistPanel-Hints-count"});

/***/ }),

/***/ "./src/components/GameScreen/AssistPanel/Reverts/Reverts.js":
/*!******************************************************************!*\
  !*** ./src/components/GameScreen/AssistPanel/Reverts/Reverts.js ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Reverts)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Reverts_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Reverts.module */ "./src/components/GameScreen/AssistPanel/Reverts/Reverts.module.scss");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/appStore */ "./src/core/appStore.js");
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/dispatcher */ "./src/core/dispatcher.js");





class Reverts extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Reverts_module__WEBPACK_IMPORTED_MODULE_1__["default"].reverts],
      content: 'Revert',
      parent,
    });

    // Биндим один раз
    this.handleClick = this.handleClick.bind(this);

    this.setListeners({
      click: this.handleClick,
    });

    this.setChildren([
      (this.count = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'div',
        content: _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().revertCount,
        classes: _Reverts_module__WEBPACK_IMPORTED_MODULE_1__["default"].count,
        parent: this,
      })),
    ]);

    const state = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState();
    if (!state.revertGrid.length || !state.revertCount)
      this.setClasses('inactive-dark');

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].subscribe([this.handleCheckRevert]);
  }

  handleClick() {
    this.clickRevert();
  }

  clickRevert() {
    this.setClasses('inactive-dark');
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_3__.dispatch)({ type: 'revert_USE', from: 'Revert', action: 'UseRevert' });
    this.count.setContent(0);
  }

  handleCheckRevert = (_, { action }) => {
    if (
      action === 'UpdateGrid' ||
      action === 'OneUpdateGrid' ||
      action === 'UseRevert'
    ) {
      const state = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState();
      if (
        state.revertGrid.length &&
        state.revertCount &&
        state.score >= state.revertScore
      ) {
        this.removeClasses('inactive-dark');
        this.count.setContent(1);
      } else {
        this.count.setContent(0);
        this.setClasses('inactive-dark');
      }
    }
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }
}


/***/ }),

/***/ "./src/components/GameScreen/AssistPanel/Reverts/Reverts.module.scss":
/*!***************************************************************************!*\
  !*** ./src/components/GameScreen/AssistPanel/Reverts/Reverts.module.scss ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"reverts":"src-components-GameScreen-AssistPanel-Reverts-reverts","count":"src-components-GameScreen-AssistPanel-Reverts-count"});

/***/ }),

/***/ "./src/components/GameScreen/AssistPanel/Shuffle/Shuffle.js":
/*!******************************************************************!*\
  !*** ./src/components/GameScreen/AssistPanel/Shuffle/Shuffle.js ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Shuffle)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Shuffle_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Shuffle.module */ "./src/components/GameScreen/AssistPanel/Shuffle/Shuffle.module.scss");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/appStore */ "./src/core/appStore.js");
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/dispatcher */ "./src/core/dispatcher.js");





class Shuffle extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Shuffle_module__WEBPACK_IMPORTED_MODULE_1__["default"].shuffle],
      content: 'Shuffle',
      parent,
    });

    this.childrenComponents = [];
    this.handleClick = this.handleClick.bind(this);

    // Навешиваем слушатель единожды
    this.setListeners({
      click: this.handleClick,
    });

    // Компонент счётчика
    this.count = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      content: _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().shuffleCount,
      classes: _Shuffle_module__WEBPACK_IMPORTED_MODULE_1__["default"].count,
      parent: this,
    });

    this.childrenComponents.push(this.count);
    this.setChildren(this.childrenComponents);

    // если счетчик 0 — помечаем неактивным
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().shuffleCount === 0) {
      this.setClasses('inactive');
    }
  }

  handleClick() {
    // защита от многокликов
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().shuffleCount === 0) return;

    // сначала диспатчим действие, чтобы store обновился
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_3__.dispatch)({ type: 'shuffle_USE', from: 'Shuffle', action: 'UseShuffle' });

    // затем читаем текущее состояние и обновляем локальный UI счётчика
    const count = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().shuffleCount;
    this.count.setContent(count);

    if (count === 0) {
      this.setClasses('inactive-dark');
    }
  }

  onUnmount() {
    // Удаляем дочерние компоненты
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    // Отписка слушателей
    this.removeListeners();
  }
}


/***/ }),

/***/ "./src/components/GameScreen/AssistPanel/Shuffle/Shuffle.module.scss":
/*!***************************************************************************!*\
  !*** ./src/components/GameScreen/AssistPanel/Shuffle/Shuffle.module.scss ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"shuffle":"src-components-GameScreen-AssistPanel-Shuffle-shuffle","count":"src-components-GameScreen-AssistPanel-Shuffle-count"});

/***/ }),

/***/ "./src/components/GameScreen/ControlPanel/Continue/Continue.js":
/*!*********************************************************************!*\
  !*** ./src/components/GameScreen/ControlPanel/Continue/Continue.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Continue)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Continue_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Continue.module */ "./src/components/GameScreen/ControlPanel/Continue/Continue.module.scss");



class Continue extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Continue_module__WEBPACK_IMPORTED_MODULE_1__["default"].continue],
      content: 'Continue',
      parent,
    });
  }
}


/***/ }),

/***/ "./src/components/GameScreen/ControlPanel/Continue/Continue.module.scss":
/*!******************************************************************************!*\
  !*** ./src/components/GameScreen/ControlPanel/Continue/Continue.module.scss ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"continue":"src-components-GameScreen-ControlPanel-Continue-continue"});

/***/ }),

/***/ "./src/components/GameScreen/ControlPanel/ControlPanel.js":
/*!****************************************************************!*\
  !*** ./src/components/GameScreen/ControlPanel/ControlPanel.js ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ControlPanel)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _ControlPanel_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ControlPanel.module */ "./src/components/GameScreen/ControlPanel/ControlPanel.module.scss");
/* harmony import */ var _Settings_Settings__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Settings/Settings */ "./src/components/GameScreen/ControlPanel/Settings/Settings.js");
/* harmony import */ var _Continue_Continue__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Continue/Continue */ "./src/components/GameScreen/ControlPanel/Continue/Continue.js");
/* harmony import */ var _Reset_Reset__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Reset/Reset */ "./src/components/GameScreen/ControlPanel/Reset/Reset.js");
/* harmony import */ var _SaveGame_SaveGame__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./SaveGame/SaveGame */ "./src/components/GameScreen/ControlPanel/SaveGame/SaveGame.js");







class ControlPanel extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_ControlPanel_module__WEBPACK_IMPORTED_MODULE_1__["default"].panel],
      parent,
    });

    this.render();
  }

  render() {
    this.setChildren([
      new _Settings_Settings__WEBPACK_IMPORTED_MODULE_2__["default"]({ parent: this }),
      new _Continue_Continue__WEBPACK_IMPORTED_MODULE_3__["default"]({ parent: this }),
      new _Reset_Reset__WEBPACK_IMPORTED_MODULE_4__["default"]({ parent: this }),
      new _SaveGame_SaveGame__WEBPACK_IMPORTED_MODULE_5__["default"]({ parent: this }),
    ]);
  }
}


/***/ }),

/***/ "./src/components/GameScreen/ControlPanel/ControlPanel.module.scss":
/*!*************************************************************************!*\
  !*** ./src/components/GameScreen/ControlPanel/ControlPanel.module.scss ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"panel":"src-components-GameScreen-ControlPanel-panel"});

/***/ }),

/***/ "./src/components/GameScreen/ControlPanel/Reset/Reset.js":
/*!***************************************************************!*\
  !*** ./src/components/GameScreen/ControlPanel/Reset/Reset.js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Reset)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Reset_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Reset.module */ "./src/components/GameScreen/ControlPanel/Reset/Reset.module.scss");



class Reset extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Reset_module__WEBPACK_IMPORTED_MODULE_1__["default"].reset],
      content: 'Reset',
      parent,
    });
  }
}


/***/ }),

/***/ "./src/components/GameScreen/ControlPanel/Reset/Reset.module.scss":
/*!************************************************************************!*\
  !*** ./src/components/GameScreen/ControlPanel/Reset/Reset.module.scss ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"reset":"src-components-GameScreen-ControlPanel-Reset-reset"});

/***/ }),

/***/ "./src/components/GameScreen/ControlPanel/SaveGame/SaveGame.js":
/*!*********************************************************************!*\
  !*** ./src/components/GameScreen/ControlPanel/SaveGame/SaveGame.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SaveGame)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _SaveGame_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./SaveGame.module */ "./src/components/GameScreen/ControlPanel/SaveGame/SaveGame.module.scss");



class SaveGame extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_SaveGame_module__WEBPACK_IMPORTED_MODULE_1__["default"].save],
      content: 'Save game',
      parent,
    });
  }
}


/***/ }),

/***/ "./src/components/GameScreen/ControlPanel/SaveGame/SaveGame.module.scss":
/*!******************************************************************************!*\
  !*** ./src/components/GameScreen/ControlPanel/SaveGame/SaveGame.module.scss ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"save":"src-components-GameScreen-ControlPanel-SaveGame-save"});

/***/ }),

/***/ "./src/components/GameScreen/ControlPanel/Settings/Settings.js":
/*!*********************************************************************!*\
  !*** ./src/components/GameScreen/ControlPanel/Settings/Settings.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Settings)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Settings_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Settings.module */ "./src/components/GameScreen/ControlPanel/Settings/Settings.module.scss");
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../core/dispatcher */ "./src/core/dispatcher.js");




class Settings extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Settings_module__WEBPACK_IMPORTED_MODULE_1__["default"].settings],
      content: 'Settings',
      attributes: { 'data-btn': 'back-btn' },
      listeners: {
        click: (event) =>
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `screen_SETTINGS`, from: 'IngameSettings', event }),
      },
      parent,
    });
  }
}


/***/ }),

/***/ "./src/components/GameScreen/ControlPanel/Settings/Settings.module.scss":
/*!******************************************************************************!*\
  !*** ./src/components/GameScreen/ControlPanel/Settings/Settings.module.scss ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"settings":"src-components-GameScreen-ControlPanel-Settings-settings"});

/***/ }),

/***/ "./src/components/GameScreen/GameGrid/Cell/Cell.js":
/*!*********************************************************!*\
  !*** ./src/components/GameScreen/GameGrid/Cell/Cell.js ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Cell)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Cell_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Cell.module */ "./src/components/GameScreen/GameGrid/Cell/Cell.module.scss");



class Cell extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Cell_module__WEBPACK_IMPORTED_MODULE_1__["default"].cell],
      content: '0',
      parent,
    });
  }
}


/***/ }),

/***/ "./src/components/GameScreen/GameGrid/Cell/Cell.module.scss":
/*!******************************************************************!*\
  !*** ./src/components/GameScreen/GameGrid/Cell/Cell.module.scss ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"cell":"src-components-GameScreen-GameGrid-Cell-cell"});

/***/ }),

/***/ "./src/components/GameScreen/GameGrid/GameGrid.js":
/*!********************************************************!*\
  !*** ./src/components/GameScreen/GameGrid/GameGrid.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ GameGrid)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _GameGrid_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./GameGrid.module */ "./src/components/GameScreen/GameGrid/GameGrid.module.scss");
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../core/dispatcher */ "./src/core/dispatcher.js");
/* harmony import */ var _Cell_Cell__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Cell/Cell */ "./src/components/GameScreen/GameGrid/Cell/Cell.js");
/* harmony import */ var _utils_createGrid__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../utils/createGrid */ "./src/utils/createGrid.js");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../core/appStore */ "./src/core/appStore.js");
/* harmony import */ var _utils_gameLogic__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../utils/gameLogic */ "./src/utils/gameLogic.js");
/* harmony import */ var _assets_sounds_deselect_mp3__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/assets/sounds/deselect.mp3 */ "./src/assets/sounds/deselect.mp3");
/* harmony import */ var _utils_shuffleGridValues__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../utils/shuffleGridValues */ "./src/utils/shuffleGridValues.js");










class GameGrid extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_GameGrid_module__WEBPACK_IMPORTED_MODULE_1__["default"].grid],
      parent,
      listeners: {
        click: (event) => {
          if (_core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState().eraser === 'OFF') {
            const newState = this.checkUserClick(event);
            (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
              type: 'update_GAMESTATE',
              from: 'Grid',
              action: 'UpdateGrid',
              newState,
            });
            // console.log(appStore.getState());
          } else {
            this.handleEraserClick(event);
          }
        },
      },
    });

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].subscribe([
      this.handleCellClick,
      this.handleAddCellsInGrid,
      this.handleUseRevert,
      this.handleUseShuffle,
    ]);

    this.getGrid();
  }

  handleUseShuffle = (state, { action }) => {
    if (action === 'UseShuffle') {
      console.log('handleUseShuffle');
      [...this.children].forEach((e) => e.remove());
      const grid = (0,_utils_shuffleGridValues__WEBPACK_IMPORTED_MODULE_8__["default"])(state.grid);
      grid.forEach((c) => (c.selected = false));
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
        type: 'grid_UPDATE',
        from: 'Grid',
        action: 'GridUpdateWithShuffle',
        grid,
      });
      const children = this?.children;
      children.forEach((c, i) => {
        if (!grid[i].active) c.setClasses('inactive');
      });
    }
  };

  handleUseRevert = (state, { action }) => {
    if (action === 'UseRevert') {
      console.log('handleUseRevert');
      [...this.children].forEach((e) => e.remove());
      const grid = state.grid;
      grid.forEach((c) => (c.selected = false));
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
        type: 'grid_UPDATE',
        from: 'Grid',
        action: 'GridUpdateWithRevert',
        grid,
      });
      const children = this?.children;
      children.forEach((c, i) => {
        if (!grid[i].active) c.setClasses('inactive');
      });
    }
  };

  getGrid() {
    // const grid = appStore.getState().grid;
    // if (grid.length)
    const state = _core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState();
    console.log('OneUpdateGrid');
    const grid = state.grid.length ? _core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState().grid : (0,_utils_createGrid__WEBPACK_IMPORTED_MODULE_4__["default"])();
    this.renderGrid(grid);
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
      type: 'grid_CREATE',
      from: 'Grid',
      action: 'OneUpdateGrid',
      grid,
    });
  }

  renderGrid(grid) {
    this.setChildren(
      grid.map(({ value, id, selected }) => {
        const cell = new _Cell_Cell__WEBPACK_IMPORTED_MODULE_3__["default"]({ parent: this });
        if (selected) cell.setClasses(['selected']);
        cell.setContent(value);
        cell.setId(id);
        cell.element.dataset.id = id;
        return cell;
      })
    );
    // dispatch({ type: 'grid_UPDATE', from: 'Grid', grid });
  }

  checkUserClick(event) {
    const cellElement = event.target.closest('[data-id]');
    if (!cellElement) return;
    return (0,_utils_gameLogic__WEBPACK_IMPORTED_MODULE_6__["default"])(event, _core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState());
  }

  handleCellClick = (state, { from }) => {
    // const test = {...structuredClone(state)}
    // console.log(test);

    if (from !== 'Grid') return;

    const { grid } = state;
    if (!grid || grid.length === 0) return; // <--- защита от пустого грида

    this.children.forEach((cell, i) => {
      const data = grid[i];
      if (!data) return; // <--- защита
      cell.setContent(grid[i].value);

      if (!grid[i].active) {
        cell.setClasses('inactive');
      } else {
        cell.removeClasses('inactive');
      }

      if (grid[i].selected) {
        cell.setClasses('selected');
      } else {
        cell.removeClasses('selected');
      }
    });
  };

  handleAddCellsInGrid = (_, { from, action, grid }) => {
    if (
      from === 'Add' ||
      action === 'GridUpdateWithRevert'
      || action === 'GridUpdateWithShuffle'
    ) {
      this.root.setClasses('blocked');
      const newIndexes = grid
        .map((e, i) => (!this.children[i] ? i : null))
        .filter((i) => i !== null);

      if (newIndexes.length === 0) {
        this.root.removeClasses('blocked');
        return;
      }

      const addNext = () => {
        const i = newIndexes.shift();
        if (i === undefined) {
          this.root.removeClasses('blocked');
          return;
        }

        const data = grid[i];
        if (!data) {
          this.root.removeClasses('blocked');
          return;
        }
        const cell = new _Cell_Cell__WEBPACK_IMPORTED_MODULE_3__["default"]({ parent: this });
        cell.setContent(data.value);
        cell.setId(data.id);
        cell.element.dataset.id = data.id;

        this.setChildren([cell]);

        if (
          action === 'GridUpdateWithRevert'
          || action === 'GridUpdateWithShuffle'
        ) {
          addNext();
        } else {
          setTimeout(addNext, 10);
        }
      };

      addNext();
    }
  };

  handleEraserClick = (event) => {
    const cellElement = event.target.closest('[data-id]');
    if (!cellElement) return; // защита

    const cellId = cellElement.dataset.id;
    const grid = _core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState().grid;
    const cellInGrid = grid.find((c) => String(c.id) === String(cellId));
    if (!cellInGrid) return; // защита от null

    if (_core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState().sound === 'ON') {
      const audio = new Audio(_assets_sounds_deselect_mp3__WEBPACK_IMPORTED_MODULE_7__);
      audio.play().catch(() => {});
    }

    cellInGrid.value = '';
    cellInGrid.selected = false;
    cellInGrid.active = false;

    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
      type: 'ERASER_USE',
      from: 'Eraser',
    });

    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
      type: 'grid_UPDATE',
      from: 'Grid',
      action: 'UpdateEraseCount',
      grid,
    });
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }
}


/***/ }),

/***/ "./src/components/GameScreen/GameGrid/GameGrid.module.scss":
/*!*****************************************************************!*\
  !*** ./src/components/GameScreen/GameGrid/GameGrid.module.scss ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"grid":"src-components-GameScreen-GameGrid-grid"});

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
/* harmony import */ var _AssistPanel_AssistPanel__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AssistPanel/AssistPanel */ "./src/components/GameScreen/AssistPanel/AssistPanel.js");
/* harmony import */ var _ControlPanel_ControlPanel__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./ControlPanel/ControlPanel */ "./src/components/GameScreen/ControlPanel/ControlPanel.js");
/* harmony import */ var _InfoPanel_InfoPanel__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./InfoPanel/InfoPanel */ "./src/components/GameScreen/InfoPanel/InfoPanel.js");
/* harmony import */ var _GameGrid_GameGrid__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./GameGrid/GameGrid */ "./src/components/GameScreen/GameGrid/GameGrid.js");
/* harmony import */ var _Back_Back__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Back/Back */ "./src/components/Back/Back.js");








class GameScreen extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_GameScreen_module__WEBPACK_IMPORTED_MODULE_1__["default"].screen, 'hidden'],
      parent,
    });

    this.render();
  }

  render() {
    this.children.forEach((child) => child.remove());
    this.children.length = 0;

    this.setChildren([
      new _InfoPanel_InfoPanel__WEBPACK_IMPORTED_MODULE_4__["default"]({ parent: this }),
      new _ControlPanel_ControlPanel__WEBPACK_IMPORTED_MODULE_3__["default"]({ parent: this }),
      new _AssistPanel_AssistPanel__WEBPACK_IMPORTED_MODULE_2__["default"]({ parent: this }),
      new _GameGrid_GameGrid__WEBPACK_IMPORTED_MODULE_5__["default"]({ parent: this }),
      new _Back_Back__WEBPACK_IMPORTED_MODULE_6__["default"]({ parent: this }),
    ]);
  }

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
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

/***/ "./src/components/GameScreen/InfoPanel/InfoPanel.js":
/*!**********************************************************!*\
  !*** ./src/components/GameScreen/InfoPanel/InfoPanel.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ InfoPanel)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _InfoPanel_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./InfoPanel.module */ "./src/components/GameScreen/InfoPanel/InfoPanel.module.scss");
/* harmony import */ var _Mode_Mode__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Mode/Mode */ "./src/components/GameScreen/InfoPanel/Mode/Mode.js");
/* harmony import */ var _Score_Score__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Score/Score */ "./src/components/GameScreen/InfoPanel/Score/Score.js");
/* harmony import */ var _Timer_Timer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Timer/Timer */ "./src/components/GameScreen/InfoPanel/Timer/Timer.js");






class InfoPanel extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_InfoPanel_module__WEBPACK_IMPORTED_MODULE_1__["default"].panel],
      parent,
    });

    this.render();
  }

  render() {
    this.setChildren([
      new _Mode_Mode__WEBPACK_IMPORTED_MODULE_2__["default"]({ parent: this }),
      new _Score_Score__WEBPACK_IMPORTED_MODULE_3__["default"]({ parent: this }),
      new _Timer_Timer__WEBPACK_IMPORTED_MODULE_4__["default"]({ parent: this }),
    ]);
  }
}


/***/ }),

/***/ "./src/components/GameScreen/InfoPanel/InfoPanel.module.scss":
/*!*******************************************************************!*\
  !*** ./src/components/GameScreen/InfoPanel/InfoPanel.module.scss ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"panel":"src-components-GameScreen-InfoPanel-panel"});

/***/ }),

/***/ "./src/components/GameScreen/InfoPanel/Mode/Mode.js":
/*!**********************************************************!*\
  !*** ./src/components/GameScreen/InfoPanel/Mode/Mode.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Mode)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Mode_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Mode.module */ "./src/components/GameScreen/InfoPanel/Mode/Mode.module.scss");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../core/appStore */ "./src/core/appStore.js");




class Mode extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Mode_module__WEBPACK_IMPORTED_MODULE_1__["default"].mode],
      content: _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().gameMode,
      parent,
    });
  }
}


/***/ }),

/***/ "./src/components/GameScreen/InfoPanel/Mode/Mode.module.scss":
/*!*******************************************************************!*\
  !*** ./src/components/GameScreen/InfoPanel/Mode/Mode.module.scss ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"mode":"src-components-GameScreen-InfoPanel-Mode-mode"});

/***/ }),

/***/ "./src/components/GameScreen/InfoPanel/Score/Score.js":
/*!************************************************************!*\
  !*** ./src/components/GameScreen/InfoPanel/Score/Score.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Score)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Score_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Score.module */ "./src/components/GameScreen/InfoPanel/Score/Score.module.scss");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../core/appStore */ "./src/core/appStore.js");




class Score extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Score_module__WEBPACK_IMPORTED_MODULE_1__["default"].score],
      content: `${_core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().score}/100`,
      parent,
    });

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].subscribe([this.handleCheckScore]);
  }

  handleCheckScore = (state, { from }) => {
    if (from !== 'Grid') return;
    this.setContent(`${_core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().score}/100`);
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
  }
}


/***/ }),

/***/ "./src/components/GameScreen/InfoPanel/Score/Score.module.scss":
/*!*********************************************************************!*\
  !*** ./src/components/GameScreen/InfoPanel/Score/Score.module.scss ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"points":"src-components-GameScreen-InfoPanel-Score-points"});

/***/ }),

/***/ "./src/components/GameScreen/InfoPanel/Timer/Timer.js":
/*!************************************************************!*\
  !*** ./src/components/GameScreen/InfoPanel/Timer/Timer.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Timer)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Timer_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Timer.module */ "./src/components/GameScreen/InfoPanel/Timer/Timer.module.scss");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../core/appStore */ "./src/core/appStore.js");
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../core/dispatcher */ "./src/core/dispatcher.js");





class Timer extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Timer_module__WEBPACK_IMPORTED_MODULE_1__["default"].timer],
      content: '00:00',
      parent,
    });

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].subscribe([this.handleStoreUpdate]);

    const { time = 0, screen } = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState();
    this.updateDisplay(time);
    if (screen === 'GAME') this.startTimer();
  }

  handleStoreUpdate = (state) => {
    const { screen, time = 0 } = state;
    this.updateDisplay(time);
    if (screen === 'GAME') {
      if (!this.timer) this.startTimer();
    } else {
      if (this.timer) this.stopTimer();
    }
  };

  updateDisplay(seconds = 0) {
    if (!this.element) return; // элемент уже удалён, просто выходим
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    this.setContent(`${m}:${s}`);
  }

  startTimer() {
    this.stopTimer();
    this.timer = setInterval((event) => {
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_3__.dispatch)({ type: 'timer_TICK', from: 'Timer', event });
    }, 1000);
  }

  stopTimer() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  onUnmount() {
    if (Array.isArray(this.unsubscribes)) {
      this.unsubscribes.forEach((u) => typeof u === 'function' && u());
    } else if (typeof this.unsubscribes === 'function') {
      this.unsubscribes();
    }
    this.stopTimer();
  }
}


/***/ }),

/***/ "./src/components/GameScreen/InfoPanel/Timer/Timer.module.scss":
/*!*********************************************************************!*\
  !*** ./src/components/GameScreen/InfoPanel/Timer/Timer.module.scss ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"timer":"src-components-GameScreen-InfoPanel-Timer-timer"});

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
/* harmony import */ var _Title_Title__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Title/Title */ "./src/components/Title/Title.js");
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../core/dispatcher */ "./src/core/dispatcher.js");
/* harmony import */ var _SettingsScreen_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./SettingsScreen.module */ "./src/components/SettingsScreen/SettingsScreen.module.scss");
/* harmony import */ var _Back_Back__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Back/Back */ "./src/components/Back/Back.js");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../core/appStore */ "./src/core/appStore.js");







class SettingsScreen extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_SettingsScreen_module__WEBPACK_IMPORTED_MODULE_3__["default"].screen, 'hidden'],
      parent,
    });

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].subscribe([
      this.handleChangeSound,
      this.handleChangeTheme,
    ]);

    this.render();
  }

  render() {
    const container = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      parent: this,
      element: 'div',
      classes: _SettingsScreen_module__WEBPACK_IMPORTED_MODULE_3__["default"].container,
    });

    const sound = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `SOUND: ${_core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState().sound}`,
      parent: container,
      listeners: {
        click: (event) =>
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
            type: `sound_TOGGLE`,
            from: 'SettingsSound',
            event,
          }),
      },
    });

    const theme = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `THEME: ${_core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState().theme}`,
      parent: container,
      listeners: {
        click: (event) =>
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
            type: `theme_TOGGLE`,
            from: 'SettingsTheme',
            event,
          }),
      },
    });

    this.setChildren([
      container.setChildren([sound, theme]),
      new _Back_Back__WEBPACK_IMPORTED_MODULE_4__["default"]({ parent: this }),
    ]);
  }

  handleChangeSound(_, { from, event } = {}) {
    if (from === 'SettingsSound') {
      event.target.textContent = `SOUND: ${_core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState().sound}`;
    }
  }

  handleChangeTheme(_, { from, event } = {}) {
    if (from === 'SettingsTheme') {
      event.target.textContent = `THEME: ${_core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState().theme}`;
      const current = document.documentElement.getAttribute('data-theme');
      if (current === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    }
  }

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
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
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"screen":"src-components-SettingsScreen-screen","container":"src-components-SettingsScreen-container"});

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
/* harmony import */ var _Title_Title__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Title/Title */ "./src/components/Title/Title.js");
/* harmony import */ var _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./StartScreen.module */ "./src/components/StartScreen/StartScreen.module.scss");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/appStore */ "./src/core/appStore.js");
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../core/dispatcher */ "./src/core/dispatcher.js");
/* harmony import */ var _constants_gameConstants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../constants/gameConstants */ "./src/constants/gameConstants.js");







class StartScreen extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(props) {
    super({
      ...props,
      element: 'div',
      classes: [_StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].screen, 'hidden'],
    });

    this.childrenComponents = [];
    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].subscribe([this.handleChangeGameMode]);

    const tree = this.render();
    this.setChildren(tree);
  }

  // --- RENDER ROOT ---
  render() {
    const title = this.renderTitle();
    const menu = this.renderMenu();
    this.childrenComponents.push(title, menu);
    return [title, menu];
  }

  // --- TITLE SECTION ---
  renderTitle() {
    const container = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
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
      attributes: { target: '_blank' },
      content: 'by Peccopa',
      parent: container,
    });

    container.setChildren([title, link]);

    return container;
  }

  // --- MENU SECTION ---
  renderMenu() {
    const container = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      classes: _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].container,
    });

    // RESUME GAME
    this.resumeGame = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `RESUME`,
      classes: _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().time ? [] : _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].disabled,
      listeners: {
        click: this.onResumeClick,
      },
      parent: container,
    });

    // NEW GAME
    const newGame = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `NEW GAME`,
      listeners: {
        click: this.onNewGameClick,
      },
      parent: container,
    });

    // CONTINUE GAME
    const continueGame = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `CONTINUE`,
      classes: _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().hasSave ? [] : _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].disabled,
      listeners: {
        click: this.onContinueClick,
      },
      parent: container,
    });

    // GAME SETTINGS
    const gameSettings = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `SETTINGS`,
      listeners: {
        click: this.onSettingsClick,
      },
      parent: container,
    });

    // GAME RESULTS
    const gameResults = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `RESULTS`,
      classes: _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().hasResults ? [] : _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].disabled,
      listeners: {
        click: this.onResultsClick,
      },
      parent: container,
    });

    // GAME MODE SWITCHER
    this.gameMode = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().gameMode,
      listeners: {
        click: this.onChangeModeClick,
      },
      parent: container,
    });

    const children = [
      this.resumeGame,
      newGame,
      continueGame,
      this.gameMode,
      gameSettings,
      gameResults,
    ];

    container.setChildren(children);

    return container;
  }

  // --- HANDLERS ---
  onResumeClick = (event) => {
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_GAME`, from: 'ResumeGameBtn', event });
  };

  onNewGameClick = (event) => {
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `shuffle_RESET`, from: 'NewGameBtnReset' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `revert_RESET`, from: 'NewGameBtnReset' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `grid_RESET`, from: 'NewGameBtnReset', event });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `score_RESET`, from: 'NewGameBtn', event });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `timer_RESET`, from: 'NewGameBtn', event });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `eraser_RESET`, from: 'NewGameBtn' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `addNums_RESET`, from: 'NewGameBtn', event });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_GAME`, from: 'NewGameBtn', event });
  };

  onContinueClick = (event) => {
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_GAME`, from: 'ContinueBtn', event });
  };

  onSettingsClick = (event) => {
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_SETTINGS`, from: 'SettingsBtn', event });
  };

  onResultsClick = (event) => {
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_RESULTS`, from: 'ResultsBtn', event });
  };

  onChangeModeClick = (event) => {
    const modes = _constants_gameConstants__WEBPACK_IMPORTED_MODULE_5__.constants.modes;
    const currentMode = _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().gameMode;
    const nextMode = modes[(modes.indexOf(currentMode) + 1) % modes.length];

    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `grid_RESET`, from: 'GameModeBtn', event });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `score_RESET`, from: 'GameModeBtn', event });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `timer_RESET`, from: 'GameModeBtn', event });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `gameMode_${nextMode}`, from: 'GameModeBtn', event });
  };

  // --- STORE CHANGE ---
  handleChangeGameMode = ({ gameMode }, { from, event }) => {
    if (from !== 'GameModeBtn' || !event) return;

    if (_constants_gameConstants__WEBPACK_IMPORTED_MODULE_5__.constants.modes.includes(event.target.textContent)) {
      event.target.textContent = gameMode;
    }

    this.resumeGame.setClasses(_core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().time ? [] : _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].disabled);
  };

  // --- CLEANUP ---
  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;

    // удаляем всех детей
    this.childrenComponents.forEach((c) => c.remove());
    this.childrenComponents = [];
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
  classicGrid: [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 1, 1, 2, 1, 3, 1, 4, 1, 5, 1, 6, 1, 7, 1, 8,
    1, 9,
  ],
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

  toggleClasses(classes) {
    this.#normalizeArray(classes).forEach((cls) => {
      this.#element?.classList.toggle(cls);
    });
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
    // 1. Удаляем слушатели
    this.removeListeners();

    // 2. Снимаем подписки от Store
    if (Array.isArray(this.unsubscribes)) {
      this.unsubscribes.forEach((u) => typeof u === 'function' && u());
      this.unsubscribes = null;
    }

    // 3. Удаляем детей ДО удаления DOM
    const children = [...this.children]; // через публичный геттер
    this.#children = [];
    children.forEach((child) => child.remove());

    // 4. Единственный вызов onUnmount()
    this.onUnmount?.();

    // 5. Удаляем DOM
    if (this.#element?.parentNode) {
      this.#element.parentNode.removeChild(this.#element);
    }

    // 6. Удаляем себя из родителя
    if (this.#parent) {
      const index = this.#parent.children.indexOf(this);
      if (index !== -1) {
        this.#parent.children.splice(index, 1);
      }
    }

    // 7. Обнуляем ссылки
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
  #state;
  #listeners = new Set();

  constructor(initialState = {}) {
    this.#state = structuredClone(initialState);
  }

  getState() {
    return structuredClone(this.#state);
  }

  setState(partialState, signal = {}) {
    this.#state = { ...this.#state, ...structuredClone(partialState) };
    this.#notify(signal);
  }

  subscribe(listeners) {
    return listeners.map((listener) => {
      const signal = {};
      this.#listeners.add(listener);
      listener(this.getState(), signal);
      return () => this.#listeners.delete(listener);
    });
  }

  // #notify(signal) {
  //   for (const listener of this.#listeners) {
  //     try {
  //       listener(this.getState(), signal);
  //     } catch (err) {
  //       throw new Error(err);
  //     }
  //   }
  // }

  #notify(signal) {
    // превращаем Set в массив, чтобы иметь стабильноe перечисление
    [...this.#listeners].forEach((listener) => {
      try {
        listener(this.getState(), signal);
      } catch (err) {
        // выводим информацию о проблемном слушателе
        try {
          const name = listener.name || listener.toString().slice(0, 120);
          console.error(
            'Store listener error in:',
            name,
            '\nsignal:',
            signal,
            '\nerror:',
            err
          );
        } catch (err) {
          console.error(
            'Store listener error (could not stringify listener).',
            err
          );
        }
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
  prevScreen: 'START',
  hasSave: false,
  time: 0,
  sound: 'ON',
  theme: 'LIGHT',

  grid: [],
  score: 0,
  prevScore: 0,

  addNumsLimit: 10,
  addNumsUsed: 0,

  eraser: 'OFF',
  eraserLimit: 5,
  eraserUsed: 0,

  revertCount: 1,
  revertGrid: [],
  revertScore: 0,

  shuffleCount: 5,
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
function dispatch(signal) {
  // { type: 'SHOW_APP' }
  const newState = (0,_reducer__WEBPACK_IMPORTED_MODULE_1__.appReducer)(_appStore__WEBPACK_IMPORTED_MODULE_0__["default"].getState(), signal); // вызов редюсера с текущим состоянием и объектом типа действия
  // редюсер колдует -> сморти редюсер

  _appStore__WEBPACK_IMPORTED_MODULE_0__["default"].setState(newState, signal); // присваивает новый объект состоянм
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
function appReducer(state, signal) {
  const { type } = signal;

  // Смена экрана
  if (type.startsWith('screen_')) {
    const newState = {
      ...state,
      prevScreen: state.screen,
      screen: type.split('_').at(-1),
    };

    return newState;
  }

  switch (type) {
    // Смена режима игры — теперь также обнуляем грид
    case 'gameMode_CLASSIC':
    case 'gameMode_RANDOM':
    case 'gameMode_CHAOTIC':
      return {
        ...state,
        gameMode: type.split('_')[1], // 'CLASSIC', 'RANDOM', 'CHAOTIC'
        grid: [], // сброс грида при смене режима
      };

    case 'timer_TICK':
      return { ...state, time: state.time + 1 };
    case 'timer_RESET':
      return { ...state, time: 0 };
    case 'revert_RESET':
      return { ...state, revertCount: 1, revertGrid: [], revertScore: 0 };
    case 'score_RESET':
      return { ...state, score: 0 };
    case 'addNums_RESET':
      return { ...state, addNumsUsed: 0 };
    case 'eraser_RESET':
      return { ...state, eraserUsed: 0 };
    case 'shuffle_RESET':
      return { ...state, shuffleCount: 5 };
    case 'grid_RESET':
      return { ...state, grid: [] };
    case 'sound_TOGGLE':
      return { ...state, sound: state.sound === 'ON' ? 'OFF' : 'ON' };
    case 'eraser_TOGGLE':
      return { ...state, eraser: state.eraser === 'ON' ? 'OFF' : 'ON' };
    case 'theme_TOGGLE':
      return { ...state, theme: state.theme === 'LIGHT' ? 'DARK' : 'LIGHT' };
    case 'grid_CREATE':
      return {
        ...state,
        // revertGrid: [...signal.grid],
        grid: [...signal.grid],
        addNumsUsed: signal.addNumsUsed ?? state.addNumsUsed,
      };
    case 'grid_UPDATE':
      return {
        ...state,
        grid: [...signal.grid],
        addNumsUsed: signal.addNumsUsed ?? state.addNumsUsed,
        revertCount: 1,
      };
    case 'update_GAMESTATE': {
      const prevScore = state?.score ?? 0;
      const newScore = signal?.newState?.score ?? 0;

      return {
        ...structuredClone(signal.newState),
        revertGrid:
          prevScore < newScore
            ? [...state.grid]
            : [...(state.revertGrid || [])],
        revertScore: prevScore,
      };
    }

    case 'ERASER_USE':
      if (state.eraserUsed >= state.eraserLimit) return state; // лимит достигнут
      return {
        ...state,
        eraserUsed: state.eraserUsed + 1,
      };
    case 'revert_USE':
      return {
        ...state,
        revertCount: 0,
        grid: [...state.revertGrid],
        score: state.revertScore,
      };
    case 'shuffle_USE':
      return {
        ...state,
        shuffleCount: state.shuffleCount - 1,
      };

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


/***/ }),

/***/ "./src/utils/countPairs.js":
/*!*********************************!*\
  !*** ./src/utils/countPairs.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   countPairs: () => (/* binding */ countPairs)
/* harmony export */ });
// import appStore from '../core/appStore';

function countPairs(grid) {
  const COLS = 9;
  const allPairs = [];

  const normalize = (v) => {
    if (v === '' || v === null || v === undefined) return null;
    const num = Number(v);
    return Number.isFinite(num) ? num : null;
  };

  const n = grid.length;

  function pathClear(i1, i2) {
    if (i1 === i2) return false;

    const r1 = Math.floor(i1 / COLS);
    const r2 = Math.floor(i2 / COLS);
    const c1 = i1 % COLS;
    const c2 = i2 % COLS;

    if (r1 === r2) {
      // same row
      const start = Math.min(i1, i2) + 1;
      const end = Math.max(i1, i2);
      return grid.slice(start, end).every((c) => c.value === '');
    }

    if (c1 === c2) {
      // same column
      const startRow = Math.min(r1, r2) + 1;
      const endRow = Math.max(r1, r2);
      for (let r = startRow; r < endRow; r++) {
        const idx = r * COLS + c1;
        if (grid[idx]?.value !== '') return false;
      }
      return true;
    }

    // adjacent rows: wrap case
    if (Math.abs(r1 - r2) === 1) {
      const top = Math.min(i1, i2);
      const bottom = Math.max(i1, i2);

      const topRowEnd = Math.floor(top / COLS) * COLS + (COLS - 1);
      const bottomRowStart = Math.floor(bottom / COLS) * COLS;

      const part1 = grid.slice(top + 1, topRowEnd + 1);
      const part2 = grid.slice(bottomRowStart, bottom);
      return [...part1, ...part2].every((c) => c.value === '');
    }

    return false;
  }

  for (let i = 0; i < n; i++) {
    const vi = normalize(grid[i].value);
    if (vi == null) continue;

    for (let j = i + 1; j < n; j++) {
      const vj = normalize(grid[j].value);
      if (vj == null) continue;

      if (!pathClear(i, j)) continue;

      if (vi === vj || vi + vj === 10) {
        allPairs.push([i, j]);
      }
    }
  }

  // console.log(appStore.getState().grid);
  // console.log(allPairs);
  return allPairs;
}


/***/ }),

/***/ "./src/utils/createGrid.js":
/*!*********************************!*\
  !*** ./src/utils/createGrid.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ createGrid)
/* harmony export */ });
/* harmony import */ var _constants_gameConstants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/constants/gameConstants */ "./src/constants/gameConstants.js");
/* harmony import */ var _utils_getRandomInt__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/utils/getRandomInt */ "./src/utils/getRandomInt.js");
/* harmony import */ var _utils_shuffleArray__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/utils/shuffleArray */ "./src/utils/shuffleArray.js");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/appStore */ "./src/core/appStore.js");





function createGrid() {
  const { gameMode } = _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState();
  const base = _constants_gameConstants__WEBPACK_IMPORTED_MODULE_0__.constants.classicGrid;
  const arr = {
    CLASSIC: base,
    RANDOM: (0,_utils_shuffleArray__WEBPACK_IMPORTED_MODULE_2__["default"])(base),
    CHAOTIC: Array.from({ length: 27 }, () => (0,_utils_getRandomInt__WEBPACK_IMPORTED_MODULE_1__["default"])(1, 9)),
  }[gameMode];

  return arr.map((value, id) => ({ id, value, selected: false, active: true }));
}


/***/ }),

/***/ "./src/utils/gameLogic.js":
/*!********************************!*\
  !*** ./src/utils/gameLogic.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ gameLogic)
/* harmony export */ });
/* harmony import */ var _assets_sounds_select_mp3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../assets/sounds/select.mp3 */ "./src/assets/sounds/select.mp3");
/* harmony import */ var _assets_sounds_deselect_mp3__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../assets/sounds/deselect.mp3 */ "./src/assets/sounds/deselect.mp3");
/* harmony import */ var _assets_sounds_success_mp3__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../assets/sounds/success.mp3 */ "./src/assets/sounds/success.mp3");




// cellState = { id, value, selected: false, active: true }

function gameLogic(event, appStoreCopy) {
  const state = appStoreCopy;
  const cell = event.target;
  const cellId = cell?.dataset?.id;
  if (cellId == null) return state;

  const cellState = state.grid.find((e) => String(cellId) === String(e.id));
  if (!cellState) return state;

  handleSelection(state, cellState);

  return state;
}

function handleSelection(state, cellState) {
  const firstSelected = state.grid.find((c) => c.selected && c !== cellState);

  if (!firstSelected || cellState.selected) {
    cellState.selected
      ? deselectCell(state, cellState)
      : selectCell(state, cellState);
  } else {
    checkPair(state, firstSelected, cellState);
  }
}

function selectCell(state, cellState) {
  cellState.selected = true;
  playSound(state, _assets_sounds_select_mp3__WEBPACK_IMPORTED_MODULE_0__);
}

function deselectCell(state, cellState) {
  cellState.selected = false;
  playSound(state, _assets_sounds_deselect_mp3__WEBPACK_IMPORTED_MODULE_1__);
}

function playSound(state, soundFile) {
  if (state.sound === 'ON') {
    const audio = new Audio(soundFile);
    audio
      .play()
      .catch((err) => console.error('Ошибка воспроизведения звука:', err));
  }
}

function checkPair(state, firstCell, secondCell) {
  const firstIndex = state.grid.indexOf(firstCell);
  const secondIndex = state.grid.indexOf(secondCell);
  const firstValue = firstCell.value;
  const secondValue = secondCell.value;

  const cols = 9; // ширина грида

  let pathClear = false;

  if (firstIndex === secondIndex) return;

  const firstRow = Math.floor(firstIndex / cols);
  const secondRow = Math.floor(secondIndex / cols);

  const firstCol = firstIndex % cols;
  const secondCol = secondIndex % cols;

  if (firstRow === secondRow) {
    // Горизонталь: проверяем все клетки между
    const start = Math.min(firstIndex, secondIndex) + 1;
    const end = Math.max(firstIndex, secondIndex);
    pathClear = state.grid.slice(start, end).every((c) => c.value === '');
  } else if (firstCol === secondCol) {
    // Вертикаль: проверяем все клетки между
    const startRow = Math.min(firstRow, secondRow) + 1;
    const endRow = Math.max(firstRow, secondRow);
    pathClear = true;
    for (let r = startRow; r < endRow; r++) {
      const idx = r * cols + firstCol;
      if (state.grid[idx]?.value !== '') {
        pathClear = false;
        break;
      }
    }
  } else if (Math.abs(firstRow - secondRow) === 1) {
    // Проверка перехода через границу строк (последняя клетка одной строки и первая другой)
    const topIndex = Math.min(firstIndex, secondIndex);
    const bottomIndex = Math.max(firstIndex, secondIndex);

    const topRowEnd = Math.floor(topIndex / cols) * cols + (cols - 1);
    const bottomRowStart = Math.floor(bottomIndex / cols) * cols;

    const part1 = state.grid.slice(topIndex + 1, topRowEnd + 1);
    const part2 = state.grid.slice(bottomRowStart, bottomIndex);

    pathClear = [...part1, ...part2].every((c) => c.value === '');
  }

  // Проверка на валидную пару
  const isValidPair =
    firstValue === secondValue || // одинаковые числа
    firstValue + secondValue === 10 || // сумма 10
    (firstValue === 5 && secondValue === 5); // двойная пятёрка бонус

  if (pathClear && isValidPair) {
    // Убираем числа из грида
    [firstCell, secondCell].forEach((c) => {
      c.value = '';
      c.selected = false;
      c.active = false;
    });

    // Начисление очков
    if (firstValue === 5 && secondValue === 5) {
      state.score += 3;
    } else if (firstValue + secondValue === 10) {
      state.score += 2;
    } else {
      state.score += 1;
    }

    playSound(state, _assets_sounds_success_mp3__WEBPACK_IMPORTED_MODULE_2__);
  } else {
    // Невалидная пара — снимаем выделение
    [firstCell, secondCell].forEach((c) => (c.selected = false));
    playSound(state, _assets_sounds_deselect_mp3__WEBPACK_IMPORTED_MODULE_1__);
  }
}


/***/ }),

/***/ "./src/utils/getRandomInt.js":
/*!***********************************!*\
  !*** ./src/utils/getRandomInt.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ getRandomInt)
/* harmony export */ });
/**
 * Возвращает случайное целое число в диапазоне [min, max] включительно.
 * @param {number} min - Нижняя граница (включительно)
 * @param {number} max - Верхняя граница (включительно)
 * @returns {number} Случайное целое число
 */
function getRandomInt(min, max) {
  const lower = Math.ceil(min);
  const upper = Math.floor(max);
  return Math.floor(Math.random() * (upper - lower + 1)) + lower;
}


/***/ }),

/***/ "./src/utils/shuffleArray.js":
/*!***********************************!*\
  !*** ./src/utils/shuffleArray.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ shuffleArray)
/* harmony export */ });
/**
 * Перемешивает массив по алгоритму Фишера–Йетса.
 */
function shuffleArray(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}



/***/ }),

/***/ "./src/utils/shuffleGridValues.js":
/*!****************************************!*\
  !*** ./src/utils/shuffleGridValues.js ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ shuffleGridValues)
/* harmony export */ });
function shuffleGridValues(grid) {
  // Берём только значения, которые НЕ пустые
  const values = grid.map((cell) => cell.value).filter((v) => v !== '');

  // Перемешиваем эти значения
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }

  // Собираем новый grid,
  // возвращая пустые строки на старые места
  // а все остальные — заменяя перемешанными значениями
  let index = 0;
  const result = grid.map((cell) => {
    if (cell.value === '') {
      return { ...cell }; // пустой — оставляем как есть
    }

    const newValue = values[index];
    index += 1;

    return {
      ...cell,
      value: newValue,
    };
  });

  return result;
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
/* harmony import */ var _components_App_App__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/components/App/App */ "./src/components/App/App.js");


const app = new _components_App_App__WEBPACK_IMPORTED_MODULE_0__["default"]();
document.body.append(app.element);

window.addEventListener('load', () => {
  app.show();
});

})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUNBO0FBQ0E7QUFDQTtBQUNBLFFBQVE7QUFDUjtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLHlDQUF5QztBQUN6QztBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUMxUGU7QUFDZjtBQUNBOztBQUVBLCtCQUErQjtBQUMvQjtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQSxvQ0FBb0M7QUFDcEMsb0JBQW9CO0FBQ3BCO0FBQ0E7O0FBRUE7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QUNBO0FBQ0EsR0FBRzs7QUFFSDtBQUNBOzs7Ozs7O1VDN0JBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7O1dDdEJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0EsRTs7Ozs7V0NQQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLEdBQUc7V0FDSDtXQUNBO1dBQ0EsQ0FBQyxJOzs7OztXQ1BELHdGOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RCxFOzs7OztXQ05BO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLGtDOzs7Ozs7Ozs7Ozs7QUNsQnVDOztBQUV2QyxnQkFBZ0IsMkRBQUc7QUFDbkI7O0FBRUE7QUFDQTtBQUNBLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9BcHAvQXBwLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0FwcC9BcHAubW9kdWxlLnNjc3M/NmYyYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9CYWNrL0JhY2suanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvQmFjay9CYWNrLm1vZHVsZS5zY3NzP2RhYTYiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9BZGQvQWRkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvQWRkL0FkZC5tb2R1bGUuc2Nzcz9lYTIzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvQXNzaXN0UGFuZWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9Bc3Npc3RQYW5lbC5tb2R1bGUuc2Nzcz83NjA1Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvRXJhc2VyL0VyYXNlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0VyYXNlci9FcmFzZXIubW9kdWxlLnNjc3M/MDJmNSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0hpbnRzL0hpbnRzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvSGludHMvSGludHMubW9kdWxlLnNjc3M/OTJjYyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL1JldmVydHMvUmV2ZXJ0cy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL1JldmVydHMvUmV2ZXJ0cy5tb2R1bGUuc2Nzcz9mMDY5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvU2h1ZmZsZS9TaHVmZmxlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvU2h1ZmZsZS9TaHVmZmxlLm1vZHVsZS5zY3NzPzZhMTEiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udGludWUvQ29udGludWUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udGludWUvQ29udGludWUubW9kdWxlLnNjc3M/YzEyZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9Db250cm9sUGFuZWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udHJvbFBhbmVsLm1vZHVsZS5zY3NzP2JjZDEiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvUmVzZXQvUmVzZXQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvUmVzZXQvUmVzZXQubW9kdWxlLnNjc3M/MzcxOCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9TYXZlR2FtZS9TYXZlR2FtZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9TYXZlR2FtZS9TYXZlR2FtZS5tb2R1bGUuc2Nzcz8wODk0Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NldHRpbmdzL1NldHRpbmdzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NldHRpbmdzL1NldHRpbmdzLm1vZHVsZS5zY3NzPzQwNWQiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9DZWxsL0NlbGwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9DZWxsL0NlbGwubW9kdWxlLnNjc3M/OTcxYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVHcmlkL0dhbWVHcmlkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vR2FtZUdyaWQvR2FtZUdyaWQubW9kdWxlLnNjc3M/YTY1MiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lU2NyZWVuLm1vZHVsZS5zY3NzPzA1NTciLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvSW5mb1BhbmVsLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL0luZm9QYW5lbC5tb2R1bGUuc2Nzcz8xMzQ2Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL01vZGUvTW9kZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9Nb2RlL01vZGUubW9kdWxlLnNjc3M/NzRmNSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9TY29yZS9TY29yZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9TY29yZS9TY29yZS5tb2R1bGUuc2Nzcz9mMGFmIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1RpbWVyL1RpbWVyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1RpbWVyL1RpbWVyLm1vZHVsZS5zY3NzPzk4NDkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvUmVzdWx0c1NjcmVlbi9SZXN1bHRzU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1Jlc3VsdHNTY3JlZW4vUmVzdWx0c1NjcmVlbi5tb2R1bGUuc2Nzcz9hZDE5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuLm1vZHVsZS5zY3NzP2I5ZjgiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4ubW9kdWxlLnNjc3M/MTlkZSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9UaXRsZS9UaXRsZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9UaXRsZS9UaXRsZS5tb2R1bGUuc2Nzcz83MWY5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb25zdGFudHMvZ2FtZUNvbnN0YW50cy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9CYXNlQ29tcG9uZW50LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL1N0b3JlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL2FwcFN0b3JlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL2Rpc3BhdGNoZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvcmVkdWNlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvc3R5bGVzL2dsb2JhbC5zY3NzPzgxMzIiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL2NvdW50UGFpcnMuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL2NyZWF0ZUdyaWQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL2dhbWVMb2dpYy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvZ2V0UmFuZG9tSW50LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy91dGlscy9zaHVmZmxlQXJyYXkuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL3NodWZmbGVHcmlkVmFsdWVzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvZ2xvYmFsIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcblxuaW1wb3J0IFN0YXJ0U2NyZWVuIGZyb20gJ0AvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbic7XG5pbXBvcnQgR2FtZVNjcmVlbiBmcm9tICcuLi9HYW1lU2NyZWVuL0dhbWVTY3JlZW4nO1xuaW1wb3J0IFNldHRpbmdzU2NyZWVuIGZyb20gJy4uL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuJztcbmltcG9ydCBSZXN1bHRzU2NyZWVuIGZyb20gJy4uL1Jlc3VsdHNTY3JlZW4vUmVzdWx0c1NjcmVlbic7XG5cbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9BcHAubW9kdWxlJztcbmltcG9ydCAnQC9zdHlsZXMvZ2xvYmFsJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXBwIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgLi4ucHJvcHMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuYXBwLCAnaGlkZGVuJ10sXG4gICAgfSk7XG5cbiAgICB0aGlzLmFjdGl2ZVNjcmVlbiA9IG51bGw7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbXG4gICAgICB0aGlzLmhhbmRsZVNob3dTdGFydFNjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd0dhbWVTY3JlZW4sXG4gICAgICB0aGlzLmhhbmRsZVNob3dTZXR0aW5nc1NjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd1Jlc3VsdHNTY3JlZW4sXG4gICAgXSk7XG4gIH1cblxuICBvbk1vdW50KCkge1xuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgdGhpcy5oYW5kbGVLZXlQcmVzcyk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigna2V5dXAnLCB0aGlzLmhhbmRsZUtleVByZXNzKTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgfVxuXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgLy8gRVNDIEtFWSBIQU5ETEVSXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgaGFuZGxlS2V5UHJlc3MgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoZXZlbnQua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgY29uc3QgeyBzY3JlZW4gfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgICBpZiAoc2NyZWVuICE9PSAnU1RBUlQnKSB7XG4gICAgICAgIGRpc3BhdGNoKHsgdHlwZTogJ3NjcmVlbl9TVEFSVCcsIGZyb206ICdFc2NhcGUnLCBldmVudCB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAvLyBTQ1JFRU4gU1dJVENIIExPR0lDXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgc2hvd1NjcmVlbihTY3JlZW5DbGFzcykge1xuICAgIGNvbnN0IG5ld1NjcmVlbiA9IG5ldyBTY3JlZW5DbGFzcyh7IHBhcmVudDogdGhpcyB9KTtcblxuICAgIGlmICghdGhpcy5hY3RpdmVTY3JlZW4pIHtcbiAgICAgIHRoaXMuc2V0Q2hpbGRyZW4oW25ld1NjcmVlbl0pO1xuICAgICAgdGhpcy5hY3RpdmVTY3JlZW4gPSBuZXdTY3JlZW47XG4gICAgICBuZXdTY3JlZW4uc2hvdygpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG9sZFNjcmVlbiA9IHRoaXMuYWN0aXZlU2NyZWVuO1xuICAgIHRoaXMuYWN0aXZlU2NyZWVuID0gbmV3U2NyZWVuO1xuXG4gICAgb2xkU2NyZWVuLmhpZGUoKTtcblxuICAgIGNvbnN0IGVsZW1lbnQgPSBvbGRTY3JlZW4uZWxlbWVudDtcbiAgICBjb25zdCBvbkVuZCA9IChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IGVsZW1lbnQgJiYgZS5wcm9wZXJ0eU5hbWUgPT09ICdvcGFjaXR5Jykge1xuICAgICAgICBlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RyYW5zaXRpb25lbmQnLCBvbkVuZCk7XG4gICAgICAgIG9sZFNjcmVlbi5yZW1vdmUoKTtcbiAgICAgICAgdGhpcy5zZXRDaGlsZHJlbihbbmV3U2NyZWVuXSk7XG4gICAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiBuZXdTY3JlZW4uc2hvdygpKTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKCd0cmFuc2l0aW9uZW5kJywgb25FbmQpO1xuICB9XG5cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAvLyBTVEFURSBXQVRDSEVSU1xuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgaGFuZGxlU2hvd1N0YXJ0U2NyZWVuID0gKHsgc2NyZWVuIH0sIHsgZnJvbSB9ID0ge30pID0+IHtcbiAgICBjb25zdCBibG9ja2VkID0gW1xuICAgICAgJ1RpbWVyJyxcbiAgICAgICdHcmlkJyxcbiAgICAgICdHYW1lTW9kZUJ0bicsXG4gICAgICAnTmV3R2FtZUJ0bicsXG4gICAgICAnTmV3R2FtZUJ0blJlc2V0JyxcbiAgICBdO1xuICAgIGlmIChzY3JlZW4gIT09ICdTVEFSVCcgfHwgYmxvY2tlZC5pbmNsdWRlcyhmcm9tKSkgcmV0dXJuO1xuXG4gICAgdGhpcy5zaG93U2NyZWVuKFN0YXJ0U2NyZWVuKTtcbiAgfTtcblxuICBoYW5kbGVTaG93R2FtZVNjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgY29uc3QgYmxvY2tlZCA9IFtcbiAgICAgICdUaW1lcicsXG4gICAgICAnR3JpZCcsXG4gICAgICAnTmV3R2FtZUJ0blJlc2V0JyxcbiAgICAgICdBZGQnLFxuICAgICAgJ0VyYXNlcicsXG4gICAgICAnUmV2ZXJ0JyxcbiAgICAgICdTaHVmZmxlJyxcbiAgICBdO1xuICAgIGlmIChzY3JlZW4gIT09ICdHQU1FJyB8fCBibG9ja2VkLmluY2x1ZGVzKGZyb20pKSByZXR1cm47XG5cbiAgICB0aGlzLnNob3dTY3JlZW4oR2FtZVNjcmVlbik7XG4gIH07XG5cbiAgaGFuZGxlU2hvd1NldHRpbmdzU2NyZWVuID0gKHsgc2NyZWVuIH0sIHsgZnJvbSB9ID0ge30pID0+IHtcbiAgICBjb25zdCBibG9ja2VkID0gWydUaW1lcicsICdTZXR0aW5nc1NvdW5kJywgJ1NldHRpbmdzVGhlbWUnXTtcbiAgICBpZiAoc2NyZWVuICE9PSAnU0VUVElOR1MnIHx8IGJsb2NrZWQuaW5jbHVkZXMoZnJvbSkpIHJldHVybjtcblxuICAgIHRoaXMuc2hvd1NjcmVlbihTZXR0aW5nc1NjcmVlbik7XG4gIH07XG5cbiAgaGFuZGxlU2hvd1Jlc3VsdHNTY3JlZW4gPSAoeyBzY3JlZW4gfSwgeyBmcm9tIH0gPSB7fSkgPT4ge1xuICAgIGlmIChzY3JlZW4gIT09ICdSRVNVTFRTJyB8fCBmcm9tID09PSAnVGltZXInKSByZXR1cm47XG5cbiAgICB0aGlzLnNob3dTY3JlZW4oUmVzdWx0c1NjcmVlbik7XG4gIH07XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImFwcFwiOlwic3JjLWNvbXBvbmVudHMtQXBwLWFwcFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQmFjay5tb2R1bGUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBCYWNrIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5iYWNrXSxcbiAgICAgIGNvbnRlbnQ6ICc8LSBCYWNrIHRvIC4uLicsXG4gICAgICBhdHRyaWJ1dGVzOiB7ICdkYXRhLWJ0bic6ICdiYWNrLWJ0bicgfSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuaGFuZGxlQ2xpY2sgPSB0aGlzLmhhbmRsZUNsaWNrLmJpbmQodGhpcyk7XG5cbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrKGV2ZW50KSB7XG4gICAgY29uc3QgcHJldlNjcmVlbiA9IGFwcFN0b3JlLmdldFN0YXRlKCkucHJldlNjcmVlbjtcbiAgICBkaXNwYXRjaCh7XG4gICAgICB0eXBlOiBgc2NyZWVuXyR7cHJldlNjcmVlbiA9PT0gJ0dBTUUnID8gJ0dBTUUnIDogJ1NUQVJUJ31gLFxuICAgICAgZnJvbTogJ0JhY2snLFxuICAgICAgZXZlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiYmFja1wiOlwic3JjLWNvbXBvbmVudHMtQmFjay1iYWNrXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9BZGQubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQWRkIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5hZGRdLFxuICAgICAgY29udGVudDogJ0FkZCcsXG4gICAgICBwYXJlbnQsXG4gICAgICBpZDogJ2FkZCcsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0KHQvtC30LTQsNC10Lwg0LTQvtGH0LXRgNC90LjQuSDRjdC70LXQvNC10L3RgiDQtNC70Y8g0L7RgtC+0LHRgNCw0LbQtdC90LjRjyDQutC+0LvQuNGH0LXRgdGC0LLQsFxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjb250ZW50OlxuICAgICAgICBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWQsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY291bnQsXG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKGNvdW50Q29tcG9uZW50KTtcblxuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuXG4gICAgLy8g0KHQvtGB0YLQvtGP0L3QuNC1IFwi0L3QtdCw0LrRgtC40LLQvdC+XCIsINC10YHQu9C4INC70LjQvNC40YIg0LjRgdGH0LXRgNC/0LDQvVxuICAgIGNvbnN0IGNvdW50ID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZDtcbiAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuXG4gICAgLy8g0J/QvtC00L/QuNGB0LrQsCDQvdCwINC+0LHQvdC+0LLQu9C10L3QuNGPIHN0b3JlXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlVXBkYXRlQWRkTnVtc0xpbWl0XSk7XG5cbiAgICAvLyDQndCw0LLQtdGI0LjQstCw0LXQvCDQutC70LjQuiDQvtC00LjQvSDRgNCw0LdcbiAgICB0aGlzLnNldExpc3RlbmVycyh7IGNsaWNrOiAoKSA9PiB0aGlzLnJlbmV3R3JpZCgpIH0pO1xuICB9XG5cbiAgcmVuZXdHcmlkKCkge1xuICAgIGNvbnN0IGdyaWQgPSB0aGlzLmFkZE51bWJlcnMoKTtcblxuICAgIGNvbnN0IGFkZE51bXNVc2VkID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZCA+IDBcbiAgICAgICAgPyBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkICsgMVxuICAgICAgICA6IGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWQ7XG5cbiAgICBkaXNwYXRjaCh7IHR5cGU6ICdncmlkX1VQREFURScsIGZyb206ICdBZGQnLCBncmlkLCBhZGROdW1zVXNlZCB9KTtcblxuICAgIGNvbnN0IGNvdW50ID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZDtcbiAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuXG4gICAgLy8g0J7QsdC90L7QstC70Y/QtdC8INC+0YLQvtCx0YDQsNC20LXQvdC40LUg0YHRh9C10YLRh9C40LrQsFxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzWzBdLnNldENvbnRlbnQoY291bnQpO1xuICB9XG5cbiAgYWRkTnVtYmVycygpIHtcbiAgICBjb25zdCB7IGdhbWVNb2RlLCBncmlkIH0gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuXG4gICAgY29uc3QgTUFYX1JPV1MgPSA1MDtcbiAgICBjb25zdCBST1dfU0laRSA9IDk7XG4gICAgY29uc3QgTUFYX0NFTExTID0gTUFYX1JPV1MgKiBST1dfU0laRTtcblxuICAgIGNvbnN0IHJlbWFpbmluZ1ZhbHVlcyA9IGdyaWQuZmlsdGVyKChjKSA9PiBjLnZhbHVlKS5tYXAoKGMpID0+IGMudmFsdWUpO1xuXG4gICAgbGV0IGFkZFZhbHVlcztcblxuICAgIHN3aXRjaCAoZ2FtZU1vZGUpIHtcbiAgICAgIGNhc2UgJ0NMQVNTSUMnOlxuICAgICAgICBhZGRWYWx1ZXMgPSByZW1haW5pbmdWYWx1ZXMuc2xpY2UoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdSQU5ET00nOlxuICAgICAgICBhZGRWYWx1ZXMgPSB0aGlzLnNodWZmbGUocmVtYWluaW5nVmFsdWVzKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdDSEFPVElDJzpcbiAgICAgICAgYWRkVmFsdWVzID0gcmVtYWluaW5nVmFsdWVzLm1hcCgoKSA9PiB0aGlzLnJhbmRvbURpZ2l0KCkpO1xuICAgICAgICBicmVhaztcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIHJldHVybiBncmlkO1xuICAgIH1cblxuICAgIGNvbnN0IGFkZGl0aW9ucyA9IGFkZFZhbHVlcy5tYXAoKHZhbHVlKSA9PiAoe1xuICAgICAgaWQ6IDAsXG4gICAgICB2YWx1ZSxcbiAgICAgIHNlbGVjdGVkOiBmYWxzZSxcbiAgICAgIGFjdGl2ZTogdHJ1ZSxcbiAgICB9KSk7XG5cbiAgICBjb25zdCBjb21iaW5lZCA9IGdyaWQuY29uY2F0KGFkZGl0aW9ucyk7XG4gICAgY29uc3QgbGltaXRlZCA9IGNvbWJpbmVkLnNsaWNlKDAsIE1BWF9DRUxMUyk7XG5cbiAgICBjb25zdCBuZXdHcmlkID0gbGltaXRlZC5tYXAoKGNlbGwsIGkpID0+ICh7XG4gICAgICAuLi5jZWxsLFxuICAgICAgaWQ6IGksXG4gICAgfSkpO1xuXG4gICAgcmV0dXJuIG5ld0dyaWQ7XG4gIH1cblxuICBzaHVmZmxlKGFycikge1xuICAgIHJldHVybiBhcnIuc2xpY2UoKS5zb3J0KCgpID0+IE1hdGgucmFuZG9tKCkgLSAwLjUpO1xuICB9XG5cbiAgcmFuZG9tRGlnaXQoKSB7XG4gICAgcmV0dXJuIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDkpICsgMTtcbiAgfVxuXG4gIGhhbmRsZVVwZGF0ZUFkZE51bXNMaW1pdCA9IChfLCB7IGZyb20gfSkgPT4ge1xuICAgIGlmIChmcm9tICE9PSAnQWRkJykgcmV0dXJuO1xuICAgIGNvbnN0IGNvdW50ID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZDtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50c1swXS5zZXRDb250ZW50KGNvdW50KTtcblxuICAgIGlmIChjb3VudCA9PT0gMCkgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gICAgZWxzZSB0aGlzLnJlbW92ZUNsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINC+0YIgc3RvcmVcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG5cbiAgICAvLyDQo9C00LDQu9GP0LXQvCDRgdC70YPRiNCw0YLQtdC70Lgg0LrQu9C40LrQsFxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiYWRkXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUFkZC1hZGRcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUFkZC1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQXNzaXN0UGFuZWwubW9kdWxlJztcbmltcG9ydCBBZGROdW1iZXJzIGZyb20gJy4vQWRkL0FkZCc7XG5pbXBvcnQgRXJhc2VyIGZyb20gJy4vRXJhc2VyL0VyYXNlcic7XG5pbXBvcnQgSGludHMgZnJvbSAnLi9IaW50cy9IaW50cyc7XG5pbXBvcnQgUmV2ZXJ0cyBmcm9tICcuL1JldmVydHMvUmV2ZXJ0cyc7XG5pbXBvcnQgU2h1ZmZsZSBmcm9tICcuL1NodWZmbGUvU2h1ZmZsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEFzc2lzdFBhbmVsIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5wYW5lbF0sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdOyAvLyDQtNC70Y8g0YPQtNC+0LHQvdC+0LPQviDRhdGA0LDQvdC10L3QuNGPINC00L7Rh9C10YDQvdC40YUg0LrQvtC80L/QvtC90LXQvdGC0L7QslxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgLy8g0KHQvdCw0YfQsNC70LAg0YPQtNCw0LvRj9C10Lwg0L/RgNC10LTRi9C00YPRidC40YUg0LTQtdGC0LXQuSwg0LXRgdC70Lgg0LXRgdGC0YxcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICBjb25zdCBhZGROdW1iZXJzID0gbmV3IEFkZE51bWJlcnMoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgY29uc3QgZXJhc2VyID0gbmV3IEVyYXNlcih7IHBhcmVudDogdGhpcyB9KTtcbiAgICBjb25zdCBoaW50cyA9IG5ldyBIaW50cyh7IHBhcmVudDogdGhpcyB9KTtcbiAgICBjb25zdCByZXZlcnRzID0gbmV3IFJldmVydHMoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgY29uc3Qgc2h1ZmZsZSA9IG5ldyBTaHVmZmxlKHsgcGFyZW50OiB0aGlzIH0pO1xuXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMucHVzaChhZGROdW1iZXJzLCBlcmFzZXIsIGhpbnRzLCByZXZlcnRzLCBzaHVmZmxlKTtcblxuICAgIC8vINCY0YHQv9C+0LvRjNC30YPQtdC8INC80LXRgtC+0LQgc2V0Q2hpbGRyZW4g0LHQsNC30L7QstC+0LPQviDQutC70LDRgdGB0LBcbiAgICB0aGlzLnNldENoaWxkcmVuKHRoaXMuY2hpbGRyZW5Db21wb25lbnRzKTtcbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQstGB0LXRhSDQtNC10YLQtdC5INC/0YDQuCDRgNCw0LfQvNC+0L3RgtC40YDQvtCy0LDQvdC40LhcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicGFuZWxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtcGFuZWxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0VyYXNlci5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBFcmFzZXIgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmVyYXNlcl0sXG4gICAgICBjb250ZW50OiAnRXJhc2VyJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQlNC+0YfQtdGA0L3QuNC5INC60L7QvNC/0L7QvdC10L3RgiDQtNC70Y8g0YHRh9C10YLRh9C40LrQsFxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjb250ZW50OiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlckxpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJVc2VkLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgcGFyZW50OiB0aGlzLFxuICAgIH0pO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2goY291bnRDb21wb25lbnQpO1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuXG4gICAgY29uc3QgY291bnQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyVXNlZDtcbiAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuXG4gICAgLy8g0J/QvtC00L/QuNGB0LrQsCDQvdCwIHN0b3JlXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlVXBkYXRlRXJhc2VDb3VudF0pO1xuXG4gICAgLy8g0J3QsNCy0LXRiNC40LLQsNC10Lwg0LrQu9C40Log0L7QtNC40L0g0YDQsNC3XG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoeyBjbGljazogKCkgPT4gdGhpcy50cnlBY3RpdmF0ZUVyYXNlcigpIH0pO1xuICB9XG5cbiAgdHJ5QWN0aXZhdGVFcmFzZXIoKSB7XG4gICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuXG4gICAgaWYgKHN0YXRlLmVyYXNlclVzZWQgPj0gc3RhdGUuZXJhc2VyTGltaXQpIHtcbiAgICAgIGNvbnNvbGUud2Fybign0JvQsNGB0YLQuNC6INCx0L7Qu9GM0YjQtSDQvdC1INC00L7RgdGC0YPQv9C10L0nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmFjdGl2YXRlRXJhc2VyKCk7XG4gIH1cblxuICBhY3RpdmF0ZUVyYXNlcigpIHtcbiAgICBpZiAoIXRoaXMucm9vdCkgcmV0dXJuO1xuXG4gICAgdGhpcy5yb290LnRvZ2dsZUNsYXNzZXMoJ2VyYXNlci1tb2RlLW5vbmUnKTtcbiAgICB0aGlzLnRvZ2dsZUNsYXNzZXMoJ3NlbGVjdGVkLWhpbnQnKTtcbiAgICB0aGlzLnRvZ2dsZUNsYXNzZXMoJ2VyYXNlci1tb2RlLWFsbCcpO1xuXG4gICAgY29uc3QgZ3JpZCA9IHRoaXMucm9vdC5maW5kQ2hpbGQoJ0dhbWVHcmlkJyk7XG4gICAgaWYgKGdyaWQpIHtcbiAgICAgIGdyaWQuY2hpbGRyZW4uZm9yRWFjaCgoZSkgPT4gZS50b2dnbGVDbGFzc2VzKCdlcmFzZXItbW9kZS1hbGwnKSk7XG4gICAgfVxuXG4gICAgZGlzcGF0Y2goeyB0eXBlOiAnZXJhc2VyX1RPR0dMRScsIGZyb206ICdFcmFzZXInIH0pO1xuICB9XG5cbiAgaGFuZGxlVXBkYXRlRXJhc2VDb3VudCA9IChzdGF0ZSwgeyBhY3Rpb24gfSkgPT4ge1xuICAgIGlmIChhY3Rpb24gIT09ICdVcGRhdGVFcmFzZUNvdW50JykgcmV0dXJuO1xuXG4gICAgaWYgKCF0aGlzLnJvb3QpIHJldHVybjtcblxuICAgIC8vINCe0LHQvdC+0LLQu9GP0LXQvCDRgdGH0LXRgtGH0LjQulxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gdGhpcy5jaGlsZHJlbkNvbXBvbmVudHNbMF07XG4gICAgaWYgKGNvdW50Q29tcG9uZW50KSB7XG4gICAgICBjb25zdCBjb3VudCA9XG4gICAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlclVzZWQ7XG4gICAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICAgICAgZWxzZSB0aGlzLnJlbW92ZUNsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcblxuICAgICAgY291bnRDb21wb25lbnQuc2V0Q29udGVudChjb3VudCk7XG4gICAgfVxuXG4gICAgLy8g0JzQvtC20L3QviDQstC60LvRjtGH0LjRgtGML9Cy0YvQutC70Y7Rh9C40YLRjCDQstC40LfRg9Cw0LvRjNC90L5cbiAgICBpZiAoc3RhdGUuZXJhc2VyID09PSAnT04nKSB0aGlzLmFjdGl2YXRlRXJhc2VyKCk7XG4gICAgZWxzZSB0aGlzLmRlYWN0aXZhdGVFcmFzZXI/LigpO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQtNC+0YfQtdGA0L3QuNC1INC60L7QvNC/0L7QvdC10L3RgtGLXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0J7RgtC/0LjRgdC60LAg0L7RgiBzdG9yZVxuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcblxuICAgIC8vINCj0LTQsNC70Y/QtdC8INGB0LvRg9GI0LDRgtC10LvQuCDQutC70LjQutCwXG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJlcmFzZXJcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtRXJhc2VyLWVyYXNlclwiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtRXJhc2VyLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCB7IGNvdW50UGFpcnMgfSBmcm9tICdAL3V0aWxzL2NvdW50UGFpcnMnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vSGludHMubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgSGludHMgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmhpbnRzXSxcbiAgICAgIGNvbnRlbnQ6ICdIaW50cycsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0JTQvtGH0LXRgNC90LjQuSDQutC+0LzQv9C+0L3QtdC90YIg0LTQu9GPINGB0YfQtdGC0YfQuNC60LBcbiAgICBjb25zdCBjb3VudENvbXBvbmVudCA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5oaW50cyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKGNvdW50Q29tcG9uZW50KTtcbiAgICB0aGlzLnNldENoaWxkcmVuKHRoaXMuY2hpbGRyZW5Db21wb25lbnRzKTtcblxuICAgIC8vINCf0L7QtNC/0LjRgdC60LAg0L3QsCBzdG9yZVxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZVVwZGF0ZUhpbnRzQ291bnRdKTtcbiAgfVxuXG4gIGhhbmRsZVVwZGF0ZUhpbnRzQ291bnQgPSAoXywgeyBhY3Rpb24sIGZyb20gfSkgPT4ge1xuICAgIGlmIChcbiAgICAgIGFjdGlvbiA9PT0gJ1VwZGF0ZUdyaWQnIHx8XG4gICAgICBhY3Rpb24gPT09ICdVcGRhdGVFcmFzZUNvdW50JyB8fFxuICAgICAgYWN0aW9uID09PSAnT25lVXBkYXRlR3JpZCcgfHxcbiAgICAgIGZyb20gPT09ICdBZGQnIHx8XG4gICAgICBmcm9tID09PSAnUmV2ZXJ0J1xuICAgICkge1xuICAgICAgY29uc3QgZ3JpZCA9IGFwcFN0b3JlLmdldFN0YXRlKCkuZ3JpZDtcbiAgICAgIGNvbnN0IHBhaXJzID0gY291bnRQYWlycyhncmlkKTtcbiAgICAgIGlmICghcGFpcnMpIHJldHVybjtcblxuICAgICAgY29uc3QgaGludHMgPSBwYWlycy5sZW5ndGggPiA1ID8gJzUrJyA6IHBhaXJzLmxlbmd0aDtcbiAgICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gdGhpcy5jaGlsZHJlbkNvbXBvbmVudHNbMF07XG4gICAgICBjb3VudENvbXBvbmVudD8uc2V0Q29udGVudChoaW50cyk7XG4gICAgfVxuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQtNC+0YfQtdGA0L3QuNC1INC60L7QvNC/0L7QvdC10L3RgtGLXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0J7RgtC/0LjRgdC60LAg0L7RgiBzdG9yZVxuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcblxuICAgIC8vINCj0LTQsNC70Y/QtdC8INGB0LvRg9GI0LDRgtC10LvQuCwg0LXRgdC70Lgg0L7QvdC4INCx0YvQu9C4XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJoaW50c1wiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1IaW50cy1oaW50c1wiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtSGludHMtY291bnRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1JldmVydHMubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICdAL2NvcmUvZGlzcGF0Y2hlcic7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJldmVydHMgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnJldmVydHNdLFxuICAgICAgY29udGVudDogJ1JldmVydCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICAvLyDQkdC40L3QtNC40Lwg0L7QtNC40L0g0YDQsNC3XG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcblxuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuXG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICAodGhpcy5jb3VudCA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgIGNvbnRlbnQ6IGFwcFN0b3JlLmdldFN0YXRlKCkucmV2ZXJ0Q291bnQsXG4gICAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgICAgcGFyZW50OiB0aGlzLFxuICAgICAgfSkpLFxuICAgIF0pO1xuXG4gICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgIGlmICghc3RhdGUucmV2ZXJ0R3JpZC5sZW5ndGggfHwgIXN0YXRlLnJldmVydENvdW50KVxuICAgICAgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVDaGVja1JldmVydF0pO1xuICB9XG5cbiAgaGFuZGxlQ2xpY2soKSB7XG4gICAgdGhpcy5jbGlja1JldmVydCgpO1xuICB9XG5cbiAgY2xpY2tSZXZlcnQoKSB7XG4gICAgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiAncmV2ZXJ0X1VTRScsIGZyb206ICdSZXZlcnQnLCBhY3Rpb246ICdVc2VSZXZlcnQnIH0pO1xuICAgIHRoaXMuY291bnQuc2V0Q29udGVudCgwKTtcbiAgfVxuXG4gIGhhbmRsZUNoZWNrUmV2ZXJ0ID0gKF8sIHsgYWN0aW9uIH0pID0+IHtcbiAgICBpZiAoXG4gICAgICBhY3Rpb24gPT09ICdVcGRhdGVHcmlkJyB8fFxuICAgICAgYWN0aW9uID09PSAnT25lVXBkYXRlR3JpZCcgfHxcbiAgICAgIGFjdGlvbiA9PT0gJ1VzZVJldmVydCdcbiAgICApIHtcbiAgICAgIGNvbnN0IHN0YXRlID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcbiAgICAgIGlmIChcbiAgICAgICAgc3RhdGUucmV2ZXJ0R3JpZC5sZW5ndGggJiZcbiAgICAgICAgc3RhdGUucmV2ZXJ0Q291bnQgJiZcbiAgICAgICAgc3RhdGUuc2NvcmUgPj0gc3RhdGUucmV2ZXJ0U2NvcmVcbiAgICAgICkge1xuICAgICAgICB0aGlzLnJlbW92ZUNsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICAgICAgdGhpcy5jb3VudC5zZXRDb250ZW50KDEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5jb3VudC5zZXRDb250ZW50KDApO1xuICAgICAgICB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJyZXZlcnRzXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLVJldmVydHMtcmV2ZXJ0c1wiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtUmV2ZXJ0cy1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2h1ZmZsZS5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2h1ZmZsZSBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2h1ZmZsZV0sXG4gICAgICBjb250ZW50OiAnU2h1ZmZsZScsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuICAgIHRoaXMuaGFuZGxlQ2xpY2sgPSB0aGlzLmhhbmRsZUNsaWNrLmJpbmQodGhpcyk7XG5cbiAgICAvLyDQndCw0LLQtdGI0LjQstCw0LXQvCDRgdC70YPRiNCw0YLQtdC70Ywg0LXQtNC40L3QvtC20LTRi1xuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuXG4gICAgLy8g0JrQvtC80L/QvtC90LXQvdGCINGB0YfRkdGC0YfQuNC60LBcbiAgICB0aGlzLmNvdW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjb250ZW50OiBhcHBTdG9yZS5nZXRTdGF0ZSgpLnNodWZmbGVDb3VudCxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2godGhpcy5jb3VudCk7XG4gICAgdGhpcy5zZXRDaGlsZHJlbih0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyk7XG5cbiAgICAvLyDQtdGB0LvQuCDRgdGH0LXRgtGH0LjQuiAwIOKAlCDQv9C+0LzQtdGH0LDQtdC8INC90LXQsNC60YLQuNCy0L3Ri9C8XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc2h1ZmZsZUNvdW50ID09PSAwKSB7XG4gICAgICB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlJyk7XG4gICAgfVxuICB9XG5cbiAgaGFuZGxlQ2xpY2soKSB7XG4gICAgLy8g0LfQsNGJ0LjRgtCwINC+0YIg0LzQvdC+0LPQvtC60LvQuNC60L7QslxuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNodWZmbGVDb3VudCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgLy8g0YHQvdCw0YfQsNC70LAg0LTQuNGB0L/QsNGC0YfQuNC8INC00LXQudGB0YLQstC40LUsINGH0YLQvtCx0Ysgc3RvcmUg0L7QsdC90L7QstC40LvRgdGPXG4gICAgZGlzcGF0Y2goeyB0eXBlOiAnc2h1ZmZsZV9VU0UnLCBmcm9tOiAnU2h1ZmZsZScsIGFjdGlvbjogJ1VzZVNodWZmbGUnIH0pO1xuXG4gICAgLy8g0LfQsNGC0LXQvCDRh9C40YLQsNC10Lwg0YLQtdC60YPRidC10LUg0YHQvtGB0YLQvtGP0L3QuNC1INC4INC+0LHQvdC+0LLQu9GP0LXQvCDQu9C+0LrQsNC70YzQvdGL0LkgVUkg0YHRh9GR0YLRh9C40LrQsFxuICAgIGNvbnN0IGNvdW50ID0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5zaHVmZmxlQ291bnQ7XG4gICAgdGhpcy5jb3VudC5zZXRDb250ZW50KGNvdW50KTtcblxuICAgIGlmIChjb3VudCA9PT0gMCkge1xuICAgICAgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gICAgfVxuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIC8vINCj0LTQsNC70Y/QtdC8INC00L7Rh9C10YDQvdC40LUg0LrQvtC80L/QvtC90LXQvdGC0YtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQntGC0L/QuNGB0LrQsCDRgdC70YPRiNCw0YLQtdC70LXQuVxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2h1ZmZsZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1TaHVmZmxlLXNodWZmbGVcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLVNodWZmbGUtY291bnRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0NvbnRpbnVlLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbnRpbnVlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5jb250aW51ZV0sXG4gICAgICBjb250ZW50OiAnQ29udGludWUnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImNvbnRpbnVlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUNvbnRyb2xQYW5lbC1Db250aW51ZS1jb250aW51ZVwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQ29udHJvbFBhbmVsLm1vZHVsZSc7XG5pbXBvcnQgU2V0dGluZ3MgZnJvbSAnLi9TZXR0aW5ncy9TZXR0aW5ncyc7XG5pbXBvcnQgQ29udGludWUgZnJvbSAnLi9Db250aW51ZS9Db250aW51ZSc7XG5pbXBvcnQgUmVzZXQgZnJvbSAnLi9SZXNldC9SZXNldCc7XG5pbXBvcnQgU2F2ZUdhbWUgZnJvbSAnLi9TYXZlR2FtZS9TYXZlR2FtZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbnRyb2xQYW5lbCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMucGFuZWxdLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBTZXR0aW5ncyh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBDb250aW51ZSh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBSZXNldCh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBTYXZlR2FtZSh7IHBhcmVudDogdGhpcyB9KSxcbiAgICBdKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJwYW5lbFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtcGFuZWxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1Jlc2V0Lm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlc2V0IGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5yZXNldF0sXG4gICAgICBjb250ZW50OiAnUmVzZXQnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInJlc2V0XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUNvbnRyb2xQYW5lbC1SZXNldC1yZXNldFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2F2ZUdhbWUubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2F2ZUdhbWUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNhdmVdLFxuICAgICAgY29udGVudDogJ1NhdmUgZ2FtZScsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2F2ZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtU2F2ZUdhbWUtc2F2ZVwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2V0dGluZ3MubW9kdWxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2V0dGluZ3MgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNldHRpbmdzXSxcbiAgICAgIGNvbnRlbnQ6ICdTZXR0aW5ncycsXG4gICAgICBhdHRyaWJ1dGVzOiB7ICdkYXRhLWJ0bic6ICdiYWNrLWJ0bicgfSxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PlxuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9TRVRUSU5HU2AsIGZyb206ICdJbmdhbWVTZXR0aW5ncycsIGV2ZW50IH0pLFxuICAgICAgfSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzZXR0aW5nc1wiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtU2V0dGluZ3Mtc2V0dGluZ3NcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0NlbGwubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ2VsbCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuY2VsbF0sXG4gICAgICBjb250ZW50OiAnMCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiY2VsbFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1HYW1lR3JpZC1DZWxsLWNlbGxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0dhbWVHcmlkLm1vZHVsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgQ2VsbCBmcm9tICcuL0NlbGwvQ2VsbCc7XG5pbXBvcnQgY3JlYXRlR3JpZCBmcm9tICcuLi8uLi8uLi91dGlscy9jcmVhdGVHcmlkJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCBnYW1lTG9naWMgZnJvbSAnLi4vLi4vLi4vdXRpbHMvZ2FtZUxvZ2ljJztcbmltcG9ydCBlcmFzZVNvdW5kIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9kZXNlbGVjdC5tcDMnO1xuaW1wb3J0IHNodWZmbGVHcmlkVmFsdWVzIGZyb20gJy4uLy4uLy4uL3V0aWxzL3NodWZmbGVHcmlkVmFsdWVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgR2FtZUdyaWQgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmdyaWRdLFxuICAgICAgcGFyZW50LFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXIgPT09ICdPRkYnKSB7XG4gICAgICAgICAgICBjb25zdCBuZXdTdGF0ZSA9IHRoaXMuY2hlY2tVc2VyQ2xpY2soZXZlbnQpO1xuICAgICAgICAgICAgZGlzcGF0Y2goe1xuICAgICAgICAgICAgICB0eXBlOiAndXBkYXRlX0dBTUVTVEFURScsXG4gICAgICAgICAgICAgIGZyb206ICdHcmlkJyxcbiAgICAgICAgICAgICAgYWN0aW9uOiAnVXBkYXRlR3JpZCcsXG4gICAgICAgICAgICAgIG5ld1N0YXRlLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhhcHBTdG9yZS5nZXRTdGF0ZSgpKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5oYW5kbGVFcmFzZXJDbGljayhldmVudCk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFtcbiAgICAgIHRoaXMuaGFuZGxlQ2VsbENsaWNrLFxuICAgICAgdGhpcy5oYW5kbGVBZGRDZWxsc0luR3JpZCxcbiAgICAgIHRoaXMuaGFuZGxlVXNlUmV2ZXJ0LFxuICAgICAgdGhpcy5oYW5kbGVVc2VTaHVmZmxlLFxuICAgIF0pO1xuXG4gICAgdGhpcy5nZXRHcmlkKCk7XG4gIH1cblxuICBoYW5kbGVVc2VTaHVmZmxlID0gKHN0YXRlLCB7IGFjdGlvbiB9KSA9PiB7XG4gICAgaWYgKGFjdGlvbiA9PT0gJ1VzZVNodWZmbGUnKSB7XG4gICAgICBjb25zb2xlLmxvZygnaGFuZGxlVXNlU2h1ZmZsZScpO1xuICAgICAgWy4uLnRoaXMuY2hpbGRyZW5dLmZvckVhY2goKGUpID0+IGUucmVtb3ZlKCkpO1xuICAgICAgY29uc3QgZ3JpZCA9IHNodWZmbGVHcmlkVmFsdWVzKHN0YXRlLmdyaWQpO1xuICAgICAgZ3JpZC5mb3JFYWNoKChjKSA9PiAoYy5zZWxlY3RlZCA9IGZhbHNlKSk7XG4gICAgICBkaXNwYXRjaCh7XG4gICAgICAgIHR5cGU6ICdncmlkX1VQREFURScsXG4gICAgICAgIGZyb206ICdHcmlkJyxcbiAgICAgICAgYWN0aW9uOiAnR3JpZFVwZGF0ZVdpdGhTaHVmZmxlJyxcbiAgICAgICAgZ3JpZCxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgY2hpbGRyZW4gPSB0aGlzPy5jaGlsZHJlbjtcbiAgICAgIGNoaWxkcmVuLmZvckVhY2goKGMsIGkpID0+IHtcbiAgICAgICAgaWYgKCFncmlkW2ldLmFjdGl2ZSkgYy5zZXRDbGFzc2VzKCdpbmFjdGl2ZScpO1xuICAgICAgfSk7XG4gICAgfVxuICB9O1xuXG4gIGhhbmRsZVVzZVJldmVydCA9IChzdGF0ZSwgeyBhY3Rpb24gfSkgPT4ge1xuICAgIGlmIChhY3Rpb24gPT09ICdVc2VSZXZlcnQnKSB7XG4gICAgICBjb25zb2xlLmxvZygnaGFuZGxlVXNlUmV2ZXJ0Jyk7XG4gICAgICBbLi4udGhpcy5jaGlsZHJlbl0uZm9yRWFjaCgoZSkgPT4gZS5yZW1vdmUoKSk7XG4gICAgICBjb25zdCBncmlkID0gc3RhdGUuZ3JpZDtcbiAgICAgIGdyaWQuZm9yRWFjaCgoYykgPT4gKGMuc2VsZWN0ZWQgPSBmYWxzZSkpO1xuICAgICAgZGlzcGF0Y2goe1xuICAgICAgICB0eXBlOiAnZ3JpZF9VUERBVEUnLFxuICAgICAgICBmcm9tOiAnR3JpZCcsXG4gICAgICAgIGFjdGlvbjogJ0dyaWRVcGRhdGVXaXRoUmV2ZXJ0JyxcbiAgICAgICAgZ3JpZCxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgY2hpbGRyZW4gPSB0aGlzPy5jaGlsZHJlbjtcbiAgICAgIGNoaWxkcmVuLmZvckVhY2goKGMsIGkpID0+IHtcbiAgICAgICAgaWYgKCFncmlkW2ldLmFjdGl2ZSkgYy5zZXRDbGFzc2VzKCdpbmFjdGl2ZScpO1xuICAgICAgfSk7XG4gICAgfVxuICB9O1xuXG4gIGdldEdyaWQoKSB7XG4gICAgLy8gY29uc3QgZ3JpZCA9IGFwcFN0b3JlLmdldFN0YXRlKCkuZ3JpZDtcbiAgICAvLyBpZiAoZ3JpZC5sZW5ndGgpXG4gICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgIGNvbnNvbGUubG9nKCdPbmVVcGRhdGVHcmlkJyk7XG4gICAgY29uc3QgZ3JpZCA9IHN0YXRlLmdyaWQubGVuZ3RoID8gYXBwU3RvcmUuZ2V0U3RhdGUoKS5ncmlkIDogY3JlYXRlR3JpZCgpO1xuICAgIHRoaXMucmVuZGVyR3JpZChncmlkKTtcbiAgICBkaXNwYXRjaCh7XG4gICAgICB0eXBlOiAnZ3JpZF9DUkVBVEUnLFxuICAgICAgZnJvbTogJ0dyaWQnLFxuICAgICAgYWN0aW9uOiAnT25lVXBkYXRlR3JpZCcsXG4gICAgICBncmlkLFxuICAgIH0pO1xuICB9XG5cbiAgcmVuZGVyR3JpZChncmlkKSB7XG4gICAgdGhpcy5zZXRDaGlsZHJlbihcbiAgICAgIGdyaWQubWFwKCh7IHZhbHVlLCBpZCwgc2VsZWN0ZWQgfSkgPT4ge1xuICAgICAgICBjb25zdCBjZWxsID0gbmV3IENlbGwoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgICAgIGlmIChzZWxlY3RlZCkgY2VsbC5zZXRDbGFzc2VzKFsnc2VsZWN0ZWQnXSk7XG4gICAgICAgIGNlbGwuc2V0Q29udGVudCh2YWx1ZSk7XG4gICAgICAgIGNlbGwuc2V0SWQoaWQpO1xuICAgICAgICBjZWxsLmVsZW1lbnQuZGF0YXNldC5pZCA9IGlkO1xuICAgICAgICByZXR1cm4gY2VsbDtcbiAgICAgIH0pXG4gICAgKTtcbiAgICAvLyBkaXNwYXRjaCh7IHR5cGU6ICdncmlkX1VQREFURScsIGZyb206ICdHcmlkJywgZ3JpZCB9KTtcbiAgfVxuXG4gIGNoZWNrVXNlckNsaWNrKGV2ZW50KSB7XG4gICAgY29uc3QgY2VsbEVsZW1lbnQgPSBldmVudC50YXJnZXQuY2xvc2VzdCgnW2RhdGEtaWRdJyk7XG4gICAgaWYgKCFjZWxsRWxlbWVudCkgcmV0dXJuO1xuICAgIHJldHVybiBnYW1lTG9naWMoZXZlbnQsIGFwcFN0b3JlLmdldFN0YXRlKCkpO1xuICB9XG5cbiAgaGFuZGxlQ2VsbENsaWNrID0gKHN0YXRlLCB7IGZyb20gfSkgPT4ge1xuICAgIC8vIGNvbnN0IHRlc3QgPSB7Li4uc3RydWN0dXJlZENsb25lKHN0YXRlKX1cbiAgICAvLyBjb25zb2xlLmxvZyh0ZXN0KTtcblxuICAgIGlmIChmcm9tICE9PSAnR3JpZCcpIHJldHVybjtcblxuICAgIGNvbnN0IHsgZ3JpZCB9ID0gc3RhdGU7XG4gICAgaWYgKCFncmlkIHx8IGdyaWQubGVuZ3RoID09PSAwKSByZXR1cm47IC8vIDwtLS0g0LfQsNGJ0LjRgtCwINC+0YIg0L/Rg9GB0YLQvtCz0L4g0LPRgNC40LTQsFxuXG4gICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjZWxsLCBpKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gZ3JpZFtpXTtcbiAgICAgIGlmICghZGF0YSkgcmV0dXJuOyAvLyA8LS0tINC30LDRidC40YLQsFxuICAgICAgY2VsbC5zZXRDb250ZW50KGdyaWRbaV0udmFsdWUpO1xuXG4gICAgICBpZiAoIWdyaWRbaV0uYWN0aXZlKSB7XG4gICAgICAgIGNlbGwuc2V0Q2xhc3NlcygnaW5hY3RpdmUnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNlbGwucmVtb3ZlQ2xhc3NlcygnaW5hY3RpdmUnKTtcbiAgICAgIH1cblxuICAgICAgaWYgKGdyaWRbaV0uc2VsZWN0ZWQpIHtcbiAgICAgICAgY2VsbC5zZXRDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2VsbC5yZW1vdmVDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgfVxuICAgIH0pO1xuICB9O1xuXG4gIGhhbmRsZUFkZENlbGxzSW5HcmlkID0gKF8sIHsgZnJvbSwgYWN0aW9uLCBncmlkIH0pID0+IHtcbiAgICBpZiAoXG4gICAgICBmcm9tID09PSAnQWRkJyB8fFxuICAgICAgYWN0aW9uID09PSAnR3JpZFVwZGF0ZVdpdGhSZXZlcnQnXG4gICAgICB8fCBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFNodWZmbGUnXG4gICAgKSB7XG4gICAgICB0aGlzLnJvb3Quc2V0Q2xhc3NlcygnYmxvY2tlZCcpO1xuICAgICAgY29uc3QgbmV3SW5kZXhlcyA9IGdyaWRcbiAgICAgICAgLm1hcCgoZSwgaSkgPT4gKCF0aGlzLmNoaWxkcmVuW2ldID8gaSA6IG51bGwpKVxuICAgICAgICAuZmlsdGVyKChpKSA9PiBpICE9PSBudWxsKTtcblxuICAgICAgaWYgKG5ld0luZGV4ZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYWRkTmV4dCA9ICgpID0+IHtcbiAgICAgICAgY29uc3QgaSA9IG5ld0luZGV4ZXMuc2hpZnQoKTtcbiAgICAgICAgaWYgKGkgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZGF0YSA9IGdyaWRbaV07XG4gICAgICAgIGlmICghZGF0YSkge1xuICAgICAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGNlbGwgPSBuZXcgQ2VsbCh7IHBhcmVudDogdGhpcyB9KTtcbiAgICAgICAgY2VsbC5zZXRDb250ZW50KGRhdGEudmFsdWUpO1xuICAgICAgICBjZWxsLnNldElkKGRhdGEuaWQpO1xuICAgICAgICBjZWxsLmVsZW1lbnQuZGF0YXNldC5pZCA9IGRhdGEuaWQ7XG5cbiAgICAgICAgdGhpcy5zZXRDaGlsZHJlbihbY2VsbF0pO1xuXG4gICAgICAgIGlmIChcbiAgICAgICAgICBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFJldmVydCdcbiAgICAgICAgICB8fCBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFNodWZmbGUnXG4gICAgICAgICkge1xuICAgICAgICAgIGFkZE5leHQoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzZXRUaW1lb3V0KGFkZE5leHQsIDEwKTtcbiAgICAgICAgfVxuICAgICAgfTtcblxuICAgICAgYWRkTmV4dCgpO1xuICAgIH1cbiAgfTtcblxuICBoYW5kbGVFcmFzZXJDbGljayA9IChldmVudCkgPT4ge1xuICAgIGNvbnN0IGNlbGxFbGVtZW50ID0gZXZlbnQudGFyZ2V0LmNsb3Nlc3QoJ1tkYXRhLWlkXScpO1xuICAgIGlmICghY2VsbEVsZW1lbnQpIHJldHVybjsgLy8g0LfQsNGJ0LjRgtCwXG5cbiAgICBjb25zdCBjZWxsSWQgPSBjZWxsRWxlbWVudC5kYXRhc2V0LmlkO1xuICAgIGNvbnN0IGdyaWQgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQ7XG4gICAgY29uc3QgY2VsbEluR3JpZCA9IGdyaWQuZmluZCgoYykgPT4gU3RyaW5nKGMuaWQpID09PSBTdHJpbmcoY2VsbElkKSk7XG4gICAgaWYgKCFjZWxsSW5HcmlkKSByZXR1cm47IC8vINC30LDRidC40YLQsCDQvtGCIG51bGxcblxuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpbyhlcmFzZVNvdW5kKTtcbiAgICAgIGF1ZGlvLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuXG4gICAgY2VsbEluR3JpZC52YWx1ZSA9ICcnO1xuICAgIGNlbGxJbkdyaWQuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgICBjZWxsSW5HcmlkLmFjdGl2ZSA9IGZhbHNlO1xuXG4gICAgZGlzcGF0Y2goe1xuICAgICAgdHlwZTogJ0VSQVNFUl9VU0UnLFxuICAgICAgZnJvbTogJ0VyYXNlcicsXG4gICAgfSk7XG5cbiAgICBkaXNwYXRjaCh7XG4gICAgICB0eXBlOiAnZ3JpZF9VUERBVEUnLFxuICAgICAgZnJvbTogJ0dyaWQnLFxuICAgICAgYWN0aW9uOiAnVXBkYXRlRXJhc2VDb3VudCcsXG4gICAgICBncmlkLFxuICAgIH0pO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiZ3JpZFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1HYW1lR3JpZC1ncmlkXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9HYW1lU2NyZWVuLm1vZHVsZSc7XG5pbXBvcnQgQXNzaXN0UGFuZWwgZnJvbSAnLi9Bc3Npc3RQYW5lbC9Bc3Npc3RQYW5lbCc7XG5pbXBvcnQgQ29udHJvbFBhbmVsIGZyb20gJy4vQ29udHJvbFBhbmVsL0NvbnRyb2xQYW5lbCc7XG5pbXBvcnQgSW5mb1BhbmVsIGZyb20gJy4vSW5mb1BhbmVsL0luZm9QYW5lbCc7XG5pbXBvcnQgR2FtZUdyaWQgZnJvbSAnLi9HYW1lR3JpZC9HYW1lR3JpZCc7XG5pbXBvcnQgQmFjayBmcm9tICcuLi9CYWNrL0JhY2snO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBHYW1lU2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW4ubGVuZ3RoID0gMDtcblxuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgbmV3IEluZm9QYW5lbCh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBDb250cm9sUGFuZWwoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgQXNzaXN0UGFuZWwoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgR2FtZUdyaWQoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgQmFjayh7IHBhcmVudDogdGhpcyB9KSxcbiAgICBdKTtcbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLXNjcmVlblwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vSW5mb1BhbmVsLm1vZHVsZSc7XG5pbXBvcnQgTW9kZSBmcm9tICcuL01vZGUvTW9kZSc7XG5pbXBvcnQgUG9pbnRzIGZyb20gJy4vU2NvcmUvU2NvcmUnO1xuaW1wb3J0IFRpbWVyIGZyb20gJy4vVGltZXIvVGltZXInO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBJbmZvUGFuZWwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnBhbmVsXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBuZXcgTW9kZSh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBQb2ludHMoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgVGltZXIoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicGFuZWxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tSW5mb1BhbmVsLXBhbmVsXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9Nb2RlLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE1vZGUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLm1vZGVdLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5nYW1lTW9kZSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJtb2RlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1Nb2RlLW1vZGVcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1Njb3JlLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNjb3JlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY29yZV0sXG4gICAgICBjb250ZW50OiBgJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnNjb3JlfS8xMDBgLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlQ2hlY2tTY29yZV0pO1xuICB9XG5cbiAgaGFuZGxlQ2hlY2tTY29yZSA9IChzdGF0ZSwgeyBmcm9tIH0pID0+IHtcbiAgICBpZiAoZnJvbSAhPT0gJ0dyaWQnKSByZXR1cm47XG4gICAgdGhpcy5zZXRDb250ZW50KGAke2FwcFN0b3JlLmdldFN0YXRlKCkuc2NvcmV9LzEwMGApO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJwb2ludHNcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tSW5mb1BhbmVsLVNjb3JlLXBvaW50c1wifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vVGltZXIubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGltZXIgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnRpbWVyXSxcbiAgICAgIGNvbnRlbnQ6ICcwMDowMCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVTdG9yZVVwZGF0ZV0pO1xuXG4gICAgY29uc3QgeyB0aW1lID0gMCwgc2NyZWVuIH0gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgIHRoaXMudXBkYXRlRGlzcGxheSh0aW1lKTtcbiAgICBpZiAoc2NyZWVuID09PSAnR0FNRScpIHRoaXMuc3RhcnRUaW1lcigpO1xuICB9XG5cbiAgaGFuZGxlU3RvcmVVcGRhdGUgPSAoc3RhdGUpID0+IHtcbiAgICBjb25zdCB7IHNjcmVlbiwgdGltZSA9IDAgfSA9IHN0YXRlO1xuICAgIHRoaXMudXBkYXRlRGlzcGxheSh0aW1lKTtcbiAgICBpZiAoc2NyZWVuID09PSAnR0FNRScpIHtcbiAgICAgIGlmICghdGhpcy50aW1lcikgdGhpcy5zdGFydFRpbWVyKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICh0aGlzLnRpbWVyKSB0aGlzLnN0b3BUaW1lcigpO1xuICAgIH1cbiAgfTtcblxuICB1cGRhdGVEaXNwbGF5KHNlY29uZHMgPSAwKSB7XG4gICAgaWYgKCF0aGlzLmVsZW1lbnQpIHJldHVybjsgLy8g0Y3Qu9C10LzQtdC90YIg0YPQttC1INGD0LTQsNC70ZHQvSwg0L/RgNC+0YHRgtC+INCy0YvRhdC+0LTQuNC8XG4gICAgY29uc3QgbSA9IFN0cmluZyhNYXRoLmZsb29yKHNlY29uZHMgLyA2MCkpLnBhZFN0YXJ0KDIsICcwJyk7XG4gICAgY29uc3QgcyA9IFN0cmluZyhzZWNvbmRzICUgNjApLnBhZFN0YXJ0KDIsICcwJyk7XG4gICAgdGhpcy5zZXRDb250ZW50KGAke219OiR7c31gKTtcbiAgfVxuXG4gIHN0YXJ0VGltZXIoKSB7XG4gICAgdGhpcy5zdG9wVGltZXIoKTtcbiAgICB0aGlzLnRpbWVyID0gc2V0SW50ZXJ2YWwoKGV2ZW50KSA9PiB7XG4gICAgICBkaXNwYXRjaCh7IHR5cGU6ICd0aW1lcl9USUNLJywgZnJvbTogJ1RpbWVyJywgZXZlbnQgfSk7XG4gICAgfSwgMTAwMCk7XG4gIH1cblxuICBzdG9wVGltZXIoKSB7XG4gICAgaWYgKHRoaXMudGltZXIpIHtcbiAgICAgIGNsZWFySW50ZXJ2YWwodGhpcy50aW1lcik7XG4gICAgICB0aGlzLnRpbWVyID0gbnVsbDtcbiAgICB9XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkodGhpcy51bnN1YnNjcmliZXMpKSB7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcy5mb3JFYWNoKCh1KSA9PiB0eXBlb2YgdSA9PT0gJ2Z1bmN0aW9uJyAmJiB1KCkpO1xuICAgIH0gZWxzZSBpZiAodHlwZW9mIHRoaXMudW5zdWJzY3JpYmVzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcygpO1xuICAgIH1cbiAgICB0aGlzLnN0b3BUaW1lcigpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInRpbWVyXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1UaW1lci10aW1lclwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vUmVzdWx0c1NjcmVlbi5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZXN1bHRzU2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIC8vIHRoaXMuc2V0Q2hpbGRyZW4oW25ldyBTdGFydFNjcmVlbih7IHBhcmVudDogdGhpcyB9KV0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNjcmVlblwiOlwic3JjLWNvbXBvbmVudHMtUmVzdWx0c1NjcmVlbi1zY3JlZW5cIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IFRpdGxlIGZyb20gJy4uL1RpdGxlL1RpdGxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TZXR0aW5nc1NjcmVlbi5tb2R1bGUnO1xuaW1wb3J0IEJhY2sgZnJvbSAnLi4vQmFjay9CYWNrJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi9jb3JlL2FwcFN0b3JlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2V0dGluZ3NTY3JlZW4gZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW1xuICAgICAgdGhpcy5oYW5kbGVDaGFuZ2VTb3VuZCxcbiAgICAgIHRoaXMuaGFuZGxlQ2hhbmdlVGhlbWUsXG4gICAgXSk7XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnN0IHNvdW5kID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgU09VTkQ6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZH1gLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT5cbiAgICAgICAgICBkaXNwYXRjaCh7XG4gICAgICAgICAgICB0eXBlOiBgc291bmRfVE9HR0xFYCxcbiAgICAgICAgICAgIGZyb206ICdTZXR0aW5nc1NvdW5kJyxcbiAgICAgICAgICAgIGV2ZW50LFxuICAgICAgICAgIH0pLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IHRoZW1lID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgVEhFTUU6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS50aGVtZX1gLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT5cbiAgICAgICAgICBkaXNwYXRjaCh7XG4gICAgICAgICAgICB0eXBlOiBgdGhlbWVfVE9HR0xFYCxcbiAgICAgICAgICAgIGZyb206ICdTZXR0aW5nc1RoZW1lJyxcbiAgICAgICAgICAgIGV2ZW50LFxuICAgICAgICAgIH0pLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgY29udGFpbmVyLnNldENoaWxkcmVuKFtzb3VuZCwgdGhlbWVdKSxcbiAgICAgIG5ldyBCYWNrKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgIF0pO1xuICB9XG5cbiAgaGFuZGxlQ2hhbmdlU291bmQoXywgeyBmcm9tLCBldmVudCB9ID0ge30pIHtcbiAgICBpZiAoZnJvbSA9PT0gJ1NldHRpbmdzU291bmQnKSB7XG4gICAgICBldmVudC50YXJnZXQudGV4dENvbnRlbnQgPSBgU09VTkQ6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZH1gO1xuICAgIH1cbiAgfVxuXG4gIGhhbmRsZUNoYW5nZVRoZW1lKF8sIHsgZnJvbSwgZXZlbnQgfSA9IHt9KSB7XG4gICAgaWYgKGZyb20gPT09ICdTZXR0aW5nc1RoZW1lJykge1xuICAgICAgZXZlbnQudGFyZ2V0LnRleHRDb250ZW50ID0gYFRIRU1FOiAke2FwcFN0b3JlLmdldFN0YXRlKCkudGhlbWV9YDtcbiAgICAgIGNvbnN0IGN1cnJlbnQgPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuZ2V0QXR0cmlidXRlKCdkYXRhLXRoZW1lJyk7XG4gICAgICBpZiAoY3VycmVudCA9PT0gJ2RhcmsnKSB7XG4gICAgICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zZXRBdHRyaWJ1dGUoJ2RhdGEtdGhlbWUnLCAnbGlnaHQnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zZXRBdHRyaWJ1dGUoJ2RhdGEtdGhlbWUnLCAnZGFyaycpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLVNldHRpbmdzU2NyZWVuLXNjcmVlblwiLFwiY29udGFpbmVyXCI6XCJzcmMtY29tcG9uZW50cy1TZXR0aW5nc1NjcmVlbi1jb250YWluZXJcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IFRpdGxlIGZyb20gJy4uL1RpdGxlL1RpdGxlJztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TdGFydFNjcmVlbi5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHsgY29uc3RhbnRzIH0gZnJvbSAnLi4vLi4vY29uc3RhbnRzL2dhbWVDb25zdGFudHMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTdGFydFNjcmVlbiBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHtcbiAgICAgIC4uLnByb3BzLFxuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgIH0pO1xuXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVDaGFuZ2VHYW1lTW9kZV0pO1xuXG4gICAgY29uc3QgdHJlZSA9IHRoaXMucmVuZGVyKCk7XG4gICAgdGhpcy5zZXRDaGlsZHJlbih0cmVlKTtcbiAgfVxuXG4gIC8vIC0tLSBSRU5ERVIgUk9PVCAtLS1cbiAgcmVuZGVyKCkge1xuICAgIGNvbnN0IHRpdGxlID0gdGhpcy5yZW5kZXJUaXRsZSgpO1xuICAgIGNvbnN0IG1lbnUgPSB0aGlzLnJlbmRlck1lbnUoKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKHRpdGxlLCBtZW51KTtcbiAgICByZXR1cm4gW3RpdGxlLCBtZW51XTtcbiAgfVxuXG4gIC8vIC0tLSBUSVRMRSBTRUNUSU9OIC0tLVxuICByZW5kZXJUaXRsZSgpIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCB0aXRsZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDEnLFxuICAgICAgY29udGVudDogYFBhaXIgJ2VtIFVwYCxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgY29uc3QgbGluayA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdhJyxcbiAgICAgIGhyZWY6ICdodHRwczovL2dpdGh1Yi5jb20vUGVjY29wYScsXG4gICAgICBhdHRyaWJ1dGVzOiB7IHRhcmdldDogJ19ibGFuaycgfSxcbiAgICAgIGNvbnRlbnQ6ICdieSBQZWNjb3BhJyxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgY29udGFpbmVyLnNldENoaWxkcmVuKFt0aXRsZSwgbGlua10pO1xuXG4gICAgcmV0dXJuIGNvbnRhaW5lcjtcbiAgfVxuXG4gIC8vIC0tLSBNRU5VIFNFQ1RJT04gLS0tXG4gIHJlbmRlck1lbnUoKSB7XG4gICAgY29uc3QgY29udGFpbmVyID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgLy8gUkVTVU1FIEdBTUVcbiAgICB0aGlzLnJlc3VtZUdhbWUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBSRVNVTUVgLFxuICAgICAgY2xhc3NlczogYXBwU3RvcmUuZ2V0U3RhdGUoKS50aW1lID8gW10gOiBzdHlsZXMuZGlzYWJsZWQsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IHRoaXMub25SZXN1bWVDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIE5FVyBHQU1FXG4gICAgY29uc3QgbmV3R2FtZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYE5FVyBHQU1FYCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vbk5ld0dhbWVDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIENPTlRJTlVFIEdBTUVcbiAgICBjb25zdCBjb250aW51ZUdhbWUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBDT05USU5VRWAsXG4gICAgICBjbGFzc2VzOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmhhc1NhdmUgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vbkNvbnRpbnVlQ2xpY2ssXG4gICAgICB9LFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICAvLyBHQU1FIFNFVFRJTkdTXG4gICAgY29uc3QgZ2FtZVNldHRpbmdzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgU0VUVElOR1NgLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiB0aGlzLm9uU2V0dGluZ3NDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIEdBTUUgUkVTVUxUU1xuICAgIGNvbnN0IGdhbWVSZXN1bHRzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgUkVTVUxUU2AsXG4gICAgICBjbGFzc2VzOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmhhc1Jlc3VsdHMgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vblJlc3VsdHNDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIEdBTUUgTU9ERSBTV0lUQ0hFUlxuICAgIHRoaXMuZ2FtZU1vZGUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZU1vZGUsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IHRoaXMub25DaGFuZ2VNb2RlQ2xpY2ssXG4gICAgICB9LFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBjaGlsZHJlbiA9IFtcbiAgICAgIHRoaXMucmVzdW1lR2FtZSxcbiAgICAgIG5ld0dhbWUsXG4gICAgICBjb250aW51ZUdhbWUsXG4gICAgICB0aGlzLmdhbWVNb2RlLFxuICAgICAgZ2FtZVNldHRpbmdzLFxuICAgICAgZ2FtZVJlc3VsdHMsXG4gICAgXTtcblxuICAgIGNvbnRhaW5lci5zZXRDaGlsZHJlbihjaGlsZHJlbik7XG5cbiAgICByZXR1cm4gY29udGFpbmVyO1xuICB9XG5cbiAgLy8gLS0tIEhBTkRMRVJTIC0tLVxuICBvblJlc3VtZUNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnUmVzdW1lR2FtZUJ0bicsIGV2ZW50IH0pO1xuICB9O1xuXG4gIG9uTmV3R2FtZUNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2h1ZmZsZV9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHJldmVydF9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYGdyaWRfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0blJlc2V0JywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NvcmVfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHRpbWVyX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG4nLCBldmVudCB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBlcmFzZXJfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgYWRkTnVtc19SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuJywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICB9O1xuXG4gIG9uQ29udGludWVDbGljayA9IChldmVudCkgPT4ge1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9HQU1FYCwgZnJvbTogJ0NvbnRpbnVlQnRuJywgZXZlbnQgfSk7XG4gIH07XG5cbiAgb25TZXR0aW5nc0NsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX1NFVFRJTkdTYCwgZnJvbTogJ1NldHRpbmdzQnRuJywgZXZlbnQgfSk7XG4gIH07XG5cbiAgb25SZXN1bHRzQ2xpY2sgPSAoZXZlbnQpID0+IHtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fUkVTVUxUU2AsIGZyb206ICdSZXN1bHRzQnRuJywgZXZlbnQgfSk7XG4gIH07XG5cbiAgb25DaGFuZ2VNb2RlQ2xpY2sgPSAoZXZlbnQpID0+IHtcbiAgICBjb25zdCBtb2RlcyA9IGNvbnN0YW50cy5tb2RlcztcbiAgICBjb25zdCBjdXJyZW50TW9kZSA9IGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZU1vZGU7XG4gICAgY29uc3QgbmV4dE1vZGUgPSBtb2Rlc1sobW9kZXMuaW5kZXhPZihjdXJyZW50TW9kZSkgKyAxKSAlIG1vZGVzLmxlbmd0aF07XG5cbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBncmlkX1JFU0VUYCwgZnJvbTogJ0dhbWVNb2RlQnRuJywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NvcmVfUkVTRVRgLCBmcm9tOiAnR2FtZU1vZGVCdG4nLCBldmVudCB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGB0aW1lcl9SRVNFVGAsIGZyb206ICdHYW1lTW9kZUJ0bicsIGV2ZW50IH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYGdhbWVNb2RlXyR7bmV4dE1vZGV9YCwgZnJvbTogJ0dhbWVNb2RlQnRuJywgZXZlbnQgfSk7XG4gIH07XG5cbiAgLy8gLS0tIFNUT1JFIENIQU5HRSAtLS1cbiAgaGFuZGxlQ2hhbmdlR2FtZU1vZGUgPSAoeyBnYW1lTW9kZSB9LCB7IGZyb20sIGV2ZW50IH0pID0+IHtcbiAgICBpZiAoZnJvbSAhPT0gJ0dhbWVNb2RlQnRuJyB8fCAhZXZlbnQpIHJldHVybjtcblxuICAgIGlmIChjb25zdGFudHMubW9kZXMuaW5jbHVkZXMoZXZlbnQudGFyZ2V0LnRleHRDb250ZW50KSkge1xuICAgICAgZXZlbnQudGFyZ2V0LnRleHRDb250ZW50ID0gZ2FtZU1vZGU7XG4gICAgfVxuXG4gICAgdGhpcy5yZXN1bWVHYW1lLnNldENsYXNzZXMoYXBwU3RvcmUuZ2V0U3RhdGUoKS50aW1lID8gW10gOiBzdHlsZXMuZGlzYWJsZWQpO1xuICB9O1xuXG4gIC8vIC0tLSBDTEVBTlVQIC0tLVxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuXG4gICAgLy8g0YPQtNCw0LvRj9C10Lwg0LLRgdC10YUg0LTQtdGC0LXQuVxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGMpID0+IGMucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1zY3JlZW5cIixcImNvbnRhaW5lclwiOlwic3JjLWNvbXBvbmVudHMtU3RhcnRTY3JlZW4tY29udGFpbmVyXCIsXCJkaXNhYmxlZFwiOlwic3JjLWNvbXBvbmVudHMtU3RhcnRTY3JlZW4tZGlzYWJsZWRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlIGZyb20gJy4vVGl0bGUubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGl0bGUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcih7XG4gICAgICBjbGFzc2VzOiBzdHlsZVtwcm9wcy5lbGVtZW50XSxcbiAgICAgIC4uLnByb3BzLFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImgxXCI6XCJzcmMtY29tcG9uZW50cy1UaXRsZS1oMVwiLFwiaDJcIjpcInNyYy1jb21wb25lbnRzLVRpdGxlLWgyXCJ9OyIsImV4cG9ydCBjb25zdCBjb25zdGFudHMgPSB7XG4gIG1vZGVzOiBbJ0NMQVNTSUMnLCAnUkFORE9NJywgJ0NIQU9USUMnXSxcbiAgY2xhc3NpY0dyaWQ6IFtcbiAgICAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5LCAxLCAxLCAxLCAyLCAxLCAzLCAxLCA0LCAxLCA1LCAxLCA2LCAxLCA3LCAxLCA4LFxuICAgIDEsIDksXG4gIF0sXG59O1xuIiwiZXhwb3J0IGRlZmF1bHQgY2xhc3MgQmFzZUNvbXBvbmVudCB7XG4gICNlbGVtZW50ID0gbnVsbDtcbiAgI2NoaWxkcmVuID0gW107XG4gICNwYXJlbnQgPSBudWxsO1xuICAjbGlzdGVuZXJzID0gW107XG5cbiAgY29uc3RydWN0b3IoeyBlbGVtZW50LCBuYW1lc3BhY2UsIHBhcmVudCwgLi4ucmVzdCB9KSB7XG4gICAgaWYgKCFlbGVtZW50KSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ1Byb3ZpZGUgYSB2YWxpZCBgZWxlbWVudGAuJyk7XG4gICAgfVxuXG4gICAgdGhpcy5jcmVhdGVFbGVtZW50KGVsZW1lbnQsIG5hbWVzcGFjZSk7XG4gICAgaWYgKHBhcmVudCkgdGhpcy4jcGFyZW50ID0gcGFyZW50O1xuXG4gICAgLy8g0JDQstGC0L7QvNCw0YLQuNGH0LXRgdC60LjQuSDQstGL0LfQvtCyIHNldFgg0LTQu9GPIHByb3BzXG4gICAgT2JqZWN0LmVudHJpZXMocmVzdCkuZm9yRWFjaCgoW2tleSwgdmFsdWVdKSA9PiB7XG4gICAgICBjb25zdCBtZXRob2QgPSBgc2V0JHtrZXlbMF0udG9VcHBlckNhc2UoKX0ke2tleS5zbGljZSgxKX1gO1xuICAgICAgaWYgKHR5cGVvZiB0aGlzW21ldGhvZF0gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgdGhpc1ttZXRob2RdKHZhbHVlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIC8vID09PSBHRVRURVJTID09PVxuICBnZXQgZWxlbWVudCgpIHtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuICBnZXQgY2hpbGRyZW4oKSB7XG4gICAgcmV0dXJuIHRoaXMuI2NoaWxkcmVuO1xuICB9XG4gIGdldCBwYXJlbnQoKSB7XG4gICAgcmV0dXJuIHRoaXMuI3BhcmVudDtcbiAgfVxuICBnZXQgcm9vdCgpIHtcbiAgICByZXR1cm4gdGhpcy4jcGFyZW50ID8gdGhpcy4jcGFyZW50LnJvb3QgOiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENSRUFUSU9OID09PVxuICBjcmVhdGVFbGVtZW50KGVsZW1lbnQsIG5hbWVzcGFjZSkge1xuICAgIHRoaXMuI2VsZW1lbnQgPSBuYW1lc3BhY2VcbiAgICAgID8gZG9jdW1lbnQuY3JlYXRlRWxlbWVudE5TKG5hbWVzcGFjZSwgZWxlbWVudClcbiAgICAgIDogZG9jdW1lbnQuY3JlYXRlRWxlbWVudChlbGVtZW50KTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIC8vID09PSBMSVNURU5FUlMgPT09XG4gIHNldExpc3RlbmVycyhsaXN0ZW5lcnMpIHtcbiAgICBjb25zdCBlbnRyaWVzID0gT2JqZWN0LmVudHJpZXMobGlzdGVuZXJzKTtcbiAgICBlbnRyaWVzLmZvckVhY2goKFtldmVudCwgaGFuZGxlcl0pID0+IHtcbiAgICAgIHRoaXMuI2VsZW1lbnQ/LmFkZEV2ZW50TGlzdGVuZXIoZXZlbnQsIGhhbmRsZXIpO1xuICAgICAgdGhpcy4jbGlzdGVuZXJzLnB1c2goeyBldmVudCwgaGFuZGxlciB9KTtcbiAgICB9KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHJlbW92ZUxpc3RlbmVycygpIHtcbiAgICB0aGlzLiNsaXN0ZW5lcnMuZm9yRWFjaCgoeyBldmVudCwgaGFuZGxlciB9KSA9PlxuICAgICAgdGhpcy4jZWxlbWVudD8ucmVtb3ZlRXZlbnRMaXN0ZW5lcihldmVudCwgaGFuZGxlcilcbiAgICApO1xuICAgIHRoaXMuI2xpc3RlbmVycyA9IFtdO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENMQVNTRVMgPT09XG4gIHNldENsYXNzZXMoY2xhc3Nlcykge1xuICAgIHRoaXMuI2VsZW1lbnQ/LmNsYXNzTGlzdC5hZGQoLi4udGhpcy4jbm9ybWFsaXplQXJyYXkoY2xhc3NlcykpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlQ2xhc3NlcyhjbGFzc2VzKSB7XG4gICAgdGhpcy4jZWxlbWVudD8uY2xhc3NMaXN0LnJlbW92ZSguLi50aGlzLiNub3JtYWxpemVBcnJheShjbGFzc2VzKSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB0b2dnbGVDbGFzc2VzKGNsYXNzZXMpIHtcbiAgICB0aGlzLiNub3JtYWxpemVBcnJheShjbGFzc2VzKS5mb3JFYWNoKChjbHMpID0+IHtcbiAgICAgIHRoaXMuI2VsZW1lbnQ/LmNsYXNzTGlzdC50b2dnbGUoY2xzKTtcbiAgICB9KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBBVFRSSUJVVEVTID09PVxuICBzZXRBdHRyaWJ1dGVzKGF0dHJpYnV0ZXMpIHtcbiAgICBpZiAoIWF0dHJpYnV0ZXMpIHJldHVybiB0aGlzO1xuICAgIE9iamVjdC5lbnRyaWVzKGF0dHJpYnV0ZXMpLmZvckVhY2goKFtrZXksIHZhbHVlXSkgPT4ge1xuICAgICAgaWYgKHZhbHVlID09PSBmYWxzZSB8fCB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIHRoaXMuI2VsZW1lbnQucmVtb3ZlQXR0cmlidXRlKGtleSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLiNlbGVtZW50LnNldEF0dHJpYnV0ZShrZXksIHZhbHVlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBDSElMRFJFTiA9PT1cbiAgc2V0Q2hpbGRyZW4oY2hpbGRyZW4pIHtcbiAgICBjb25zdCBmcmFnbWVudCA9IGRvY3VtZW50LmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKTtcbiAgICBjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4ge1xuICAgICAgZnJhZ21lbnQuYXBwZW5kQ2hpbGQoY2hpbGQuZWxlbWVudCk7XG4gICAgICB0aGlzLiNjaGlsZHJlbi5wdXNoKGNoaWxkKTtcbiAgICAgIGNoaWxkLiNwYXJlbnQgPSB0aGlzO1xuICAgIH0pO1xuICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kQ2hpbGQoZnJhZ21lbnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgc2V0Q2hpbGQoY2hpbGQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmFwcGVuZChjaGlsZC5lbGVtZW50KTtcbiAgICB0aGlzLiNjaGlsZHJlbi5wdXNoKGNoaWxkKTtcbiAgICBjaGlsZC4jcGFyZW50ID0gdGhpcztcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHJlbW92ZUNoaWxkKGNoaWxkKSB7XG4gICAgY29uc3QgaW5kZXggPSB0aGlzLiNjaGlsZHJlbi5pbmRleE9mKGNoaWxkKTtcbiAgICBpZiAoaW5kZXggIT09IC0xKSB7XG4gICAgICBjaGlsZC5yZW1vdmUoKTtcbiAgICAgIHRoaXMuI2NoaWxkcmVuLnNwbGljZShpbmRleCwgMSk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENPTlRFTlQgPT09XG4gIHNldENvbnRlbnQoY29udGVudCkge1xuICAgIGlmICh0eXBlb2YgY29udGVudCA9PT0gJ3N0cmluZycgfHwgdHlwZW9mIGNvbnRlbnQgPT09ICdudW1iZXInKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LnRleHRDb250ZW50ID0gY29udGVudDtcbiAgICB9IGVsc2UgaWYgKGNvbnRlbnQgaW5zdGFuY2VvZiBOb2RlKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LnRleHRDb250ZW50ID0gJyc7XG4gICAgICB0aGlzLiNlbGVtZW50LmFwcGVuZENoaWxkKGNvbnRlbnQpO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBTSE9SVENVVCBTRVRURVJTID09PVxuICBzZXRJZChpZCkge1xuICAgIHRoaXMuI2VsZW1lbnQuaWQgPSBpZDtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRUaXRsZSh0aXRsZSkge1xuICAgIHRoaXMuI2VsZW1lbnQudGl0bGUgPSB0aXRsZTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRTcmMoc3JjKSB7XG4gICAgdGhpcy4jZWxlbWVudC5zcmMgPSBzcmM7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0SHJlZihocmVmKSB7XG4gICAgdGhpcy4jZWxlbWVudC5ocmVmID0gaHJlZjtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRUeXBlKHR5cGUpIHtcbiAgICB0aGlzLiNlbGVtZW50LnR5cGUgPSB0eXBlO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldEFsdChhbHQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmFsdCA9IGFsdDtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXROYW1lKG5hbWUpIHtcbiAgICB0aGlzLiNlbGVtZW50Lm5hbWUgPSBuYW1lO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFBsYWNlaG9sZGVyKHApIHtcbiAgICB0aGlzLiNlbGVtZW50LnBsYWNlaG9sZGVyID0gcDtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBTRUFSQ0ggPT09XG4gIGZpbmRQYXJlbnQoY2xhc3NOYW1lKSB7XG4gICAgbGV0IGN1cnJlbnQgPSB0aGlzLnBhcmVudDtcbiAgICB3aGlsZSAoY3VycmVudCkge1xuICAgICAgaWYgKGN1cnJlbnQuY29uc3RydWN0b3IubmFtZSA9PT0gY2xhc3NOYW1lKSByZXR1cm4gY3VycmVudDtcbiAgICAgIGN1cnJlbnQgPSBjdXJyZW50LnBhcmVudDtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBmaW5kQ2hpbGQoY2xhc3NOYW1lKSB7XG4gICAgZm9yIChjb25zdCBjaGlsZCBvZiB0aGlzLiNjaGlsZHJlbikge1xuICAgICAgaWYgKGNoaWxkLmNvbnN0cnVjdG9yLm5hbWUgPT09IGNsYXNzTmFtZSkgcmV0dXJuIGNoaWxkO1xuICAgICAgY29uc3QgZm91bmQgPSBjaGlsZC5maW5kQ2hpbGQoY2xhc3NOYW1lKTtcbiAgICAgIGlmIChmb3VuZCkgcmV0dXJuIGZvdW5kO1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIC8vID09PSBMSUZFQ1lDTEUgPT09XG4gIG9uTW91bnQoKSB7fVxuICBvblVubW91bnQoKSB7fVxuXG4gIHJlbW92ZSgpIHtcbiAgICAvLyAxLiDQo9C00LDQu9GP0LXQvCDRgdC70YPRiNCw0YLQtdC70LhcbiAgICB0aGlzLnJlbW92ZUxpc3RlbmVycygpO1xuXG4gICAgLy8gMi4g0KHQvdC40LzQsNC10Lwg0L/QvtC00L/QuNGB0LrQuCDQvtGCIFN0b3JlXG4gICAgaWYgKEFycmF5LmlzQXJyYXkodGhpcy51bnN1YnNjcmliZXMpKSB7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcy5mb3JFYWNoKCh1KSA9PiB0eXBlb2YgdSA9PT0gJ2Z1bmN0aW9uJyAmJiB1KCkpO1xuICAgICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuICAgIH1cblxuICAgIC8vIDMuINCj0LTQsNC70Y/QtdC8INC00LXRgtC10Lkg0JTQniDRg9C00LDQu9C10L3QuNGPIERPTVxuICAgIGNvbnN0IGNoaWxkcmVuID0gWy4uLnRoaXMuY2hpbGRyZW5dOyAvLyDRh9C10YDQtdC3INC/0YPQsdC70LjRh9C90YvQuSDQs9C10YLRgtC10YBcbiAgICB0aGlzLiNjaGlsZHJlbiA9IFtdO1xuICAgIGNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG5cbiAgICAvLyA0LiDQldC00LjQvdGB0YLQstC10L3QvdGL0Lkg0LLRi9C30L7QsiBvblVubW91bnQoKVxuICAgIHRoaXMub25Vbm1vdW50Py4oKTtcblxuICAgIC8vIDUuINCj0LTQsNC70Y/QtdC8IERPTVxuICAgIGlmICh0aGlzLiNlbGVtZW50Py5wYXJlbnROb2RlKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQodGhpcy4jZWxlbWVudCk7XG4gICAgfVxuXG4gICAgLy8gNi4g0KPQtNCw0LvRj9C10Lwg0YHQtdCx0Y8g0LjQtyDRgNC+0LTQuNGC0LXQu9GPXG4gICAgaWYgKHRoaXMuI3BhcmVudCkge1xuICAgICAgY29uc3QgaW5kZXggPSB0aGlzLiNwYXJlbnQuY2hpbGRyZW4uaW5kZXhPZih0aGlzKTtcbiAgICAgIGlmIChpbmRleCAhPT0gLTEpIHtcbiAgICAgICAgdGhpcy4jcGFyZW50LmNoaWxkcmVuLnNwbGljZShpbmRleCwgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNy4g0J7QsdC90YPQu9GP0LXQvCDRgdGB0YvQu9C60LhcbiAgICB0aGlzLiNwYXJlbnQgPSBudWxsO1xuICAgIHRoaXMuI2VsZW1lbnQgPSBudWxsO1xuICB9XG5cbiAgLy8gPT09IFZJU0lCSUxJVFkgPT09XG5cbiAgc2hvdygpIHtcbiAgICB0aGlzLnJlbW92ZUNsYXNzZXMoJ2hpZGRlbicpO1xuICAgIHRoaXMuc2V0Q2xhc3NlcygndmlzaWJsZScpO1xuICB9XG5cbiAgaGlkZSgpIHtcbiAgICB0aGlzLnJlbW92ZUNsYXNzZXMoJ3Zpc2libGUnKTtcbiAgICB0aGlzLnNldENsYXNzZXMoJ2hpZGRlbicpO1xuICB9XG5cbiAgdG9nZ2xlKCkge1xuICAgIGlmICh0aGlzLmVsZW1lbnQuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgdGhpcy5zaG93KCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaGlkZSgpO1xuICAgIH1cbiAgfVxuXG4gIC8vID09PSBVVElMUyA9PT1cbiAgI25vcm1hbGl6ZUFycmF5KHZhbHVlKSB7XG4gICAgcmV0dXJuIEFycmF5LmlzQXJyYXkodmFsdWUpID8gdmFsdWUgOiBbdmFsdWVdO1xuICB9XG59XG4iLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBTdG9yZSB7XG4gICNzdGF0ZTtcbiAgI2xpc3RlbmVycyA9IG5ldyBTZXQoKTtcblxuICBjb25zdHJ1Y3Rvcihpbml0aWFsU3RhdGUgPSB7fSkge1xuICAgIHRoaXMuI3N0YXRlID0gc3RydWN0dXJlZENsb25lKGluaXRpYWxTdGF0ZSk7XG4gIH1cblxuICBnZXRTdGF0ZSgpIHtcbiAgICByZXR1cm4gc3RydWN0dXJlZENsb25lKHRoaXMuI3N0YXRlKTtcbiAgfVxuXG4gIHNldFN0YXRlKHBhcnRpYWxTdGF0ZSwgc2lnbmFsID0ge30pIHtcbiAgICB0aGlzLiNzdGF0ZSA9IHsgLi4udGhpcy4jc3RhdGUsIC4uLnN0cnVjdHVyZWRDbG9uZShwYXJ0aWFsU3RhdGUpIH07XG4gICAgdGhpcy4jbm90aWZ5KHNpZ25hbCk7XG4gIH1cblxuICBzdWJzY3JpYmUobGlzdGVuZXJzKSB7XG4gICAgcmV0dXJuIGxpc3RlbmVycy5tYXAoKGxpc3RlbmVyKSA9PiB7XG4gICAgICBjb25zdCBzaWduYWwgPSB7fTtcbiAgICAgIHRoaXMuI2xpc3RlbmVycy5hZGQobGlzdGVuZXIpO1xuICAgICAgbGlzdGVuZXIodGhpcy5nZXRTdGF0ZSgpLCBzaWduYWwpO1xuICAgICAgcmV0dXJuICgpID0+IHRoaXMuI2xpc3RlbmVycy5kZWxldGUobGlzdGVuZXIpO1xuICAgIH0pO1xuICB9XG5cbiAgLy8gI25vdGlmeShzaWduYWwpIHtcbiAgLy8gICBmb3IgKGNvbnN0IGxpc3RlbmVyIG9mIHRoaXMuI2xpc3RlbmVycykge1xuICAvLyAgICAgdHJ5IHtcbiAgLy8gICAgICAgbGlzdGVuZXIodGhpcy5nZXRTdGF0ZSgpLCBzaWduYWwpO1xuICAvLyAgICAgfSBjYXRjaCAoZXJyKSB7XG4gIC8vICAgICAgIHRocm93IG5ldyBFcnJvcihlcnIpO1xuICAvLyAgICAgfVxuICAvLyAgIH1cbiAgLy8gfVxuXG4gICNub3RpZnkoc2lnbmFsKSB7XG4gICAgLy8g0L/RgNC10LLRgNCw0YnQsNC10LwgU2V0INCyINC80LDRgdGB0LjQsiwg0YfRgtC+0LHRiyDQuNC80LXRgtGMINGB0YLQsNCx0LjQu9GM0L3QvmUg0L/QtdGA0LXRh9C40YHQu9C10L3QuNC1XG4gICAgWy4uLnRoaXMuI2xpc3RlbmVyc10uZm9yRWFjaCgobGlzdGVuZXIpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGxpc3RlbmVyKHRoaXMuZ2V0U3RhdGUoKSwgc2lnbmFsKTtcbiAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAvLyDQstGL0LLQvtC00LjQvCDQuNC90YTQvtGA0LzQsNGG0LjRjiDQviDQv9GA0L7QsdC70LXQvNC90L7QvCDRgdC70YPRiNCw0YLQtdC70LVcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBuYW1lID0gbGlzdGVuZXIubmFtZSB8fCBsaXN0ZW5lci50b1N0cmluZygpLnNsaWNlKDAsIDEyMCk7XG4gICAgICAgICAgY29uc29sZS5lcnJvcihcbiAgICAgICAgICAgICdTdG9yZSBsaXN0ZW5lciBlcnJvciBpbjonLFxuICAgICAgICAgICAgbmFtZSxcbiAgICAgICAgICAgICdcXG5zaWduYWw6JyxcbiAgICAgICAgICAgIHNpZ25hbCxcbiAgICAgICAgICAgICdcXG5lcnJvcjonLFxuICAgICAgICAgICAgZXJyXG4gICAgICAgICAgKTtcbiAgICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgY29uc29sZS5lcnJvcihcbiAgICAgICAgICAgICdTdG9yZSBsaXN0ZW5lciBlcnJvciAoY291bGQgbm90IHN0cmluZ2lmeSBsaXN0ZW5lcikuJyxcbiAgICAgICAgICAgIGVyclxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgfVxufVxuIiwiaW1wb3J0IFN0b3JlIGZyb20gJy4vU3RvcmUnO1xuXG5jb25zdCBpbml0aWFsID0ge1xuICBnYW1lTW9kZTogJ0NMQVNTSUMnLFxuICBzY3JlZW46ICdTVEFSVCcsXG4gIHByZXZTY3JlZW46ICdTVEFSVCcsXG4gIGhhc1NhdmU6IGZhbHNlLFxuICB0aW1lOiAwLFxuICBzb3VuZDogJ09OJyxcbiAgdGhlbWU6ICdMSUdIVCcsXG5cbiAgZ3JpZDogW10sXG4gIHNjb3JlOiAwLFxuICBwcmV2U2NvcmU6IDAsXG5cbiAgYWRkTnVtc0xpbWl0OiAxMCxcbiAgYWRkTnVtc1VzZWQ6IDAsXG5cbiAgZXJhc2VyOiAnT0ZGJyxcbiAgZXJhc2VyTGltaXQ6IDUsXG4gIGVyYXNlclVzZWQ6IDAsXG5cbiAgcmV2ZXJ0Q291bnQ6IDEsXG4gIHJldmVydEdyaWQ6IFtdLFxuICByZXZlcnRTY29yZTogMCxcblxuICBzaHVmZmxlQ291bnQ6IDUsXG59O1xuXG5jb25zdCBhcHBTdG9yZSA9IG5ldyBTdG9yZShpbml0aWFsKTtcbmV4cG9ydCBkZWZhdWx0IGFwcFN0b3JlO1xuIiwiaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4vYXBwU3RvcmUnO1xuaW1wb3J0IHsgYXBwUmVkdWNlciB9IGZyb20gJy4vcmVkdWNlcic7XG4vLyDQtNC+0LHRgNGL0Lkg0LLQtdGH0LXRgCwg0Y8g0LTQuNGB0L/QtdGC0YfQtdGALCDQtNC10YDQttC40YLQtSDQvtCx0YrQtdC60YIg0YEg0YLQuNC/0L7QvCDQtNC10LnRgdGC0LLQuNGPXG5leHBvcnQgZnVuY3Rpb24gZGlzcGF0Y2goc2lnbmFsKSB7XG4gIC8vIHsgdHlwZTogJ1NIT1dfQVBQJyB9XG4gIGNvbnN0IG5ld1N0YXRlID0gYXBwUmVkdWNlcihhcHBTdG9yZS5nZXRTdGF0ZSgpLCBzaWduYWwpOyAvLyDQstGL0LfQvtCyINGA0LXQtNGO0YHQtdGA0LAg0YEg0YLQtdC60YPRidC40Lwg0YHQvtGB0YLQvtGP0L3QuNC10Lwg0Lgg0L7QsdGK0LXQutGC0L7QvCDRgtC40L/QsCDQtNC10LnRgdGC0LLQuNGPXG4gIC8vINGA0LXQtNGO0YHQtdGAINC60L7Qu9C00YPQtdGCIC0+INGB0LzQvtGA0YLQuCDRgNC10LTRjtGB0LXRgFxuXG4gIGFwcFN0b3JlLnNldFN0YXRlKG5ld1N0YXRlLCBzaWduYWwpOyAvLyDQv9GA0LjRgdCy0LDQuNCy0LDQtdGCINC90L7QstGL0Lkg0L7QsdGK0LXQutGCINGB0L7RgdGC0L7Rj9C90LxcbiAgLy/QtNCw0LvQtdC1INC/0YDQvtC40YHRhdC+0LTQuNGCINC+0L/QvtCy0LXRidC10L3QuNC1INC/0L7QtNC/0LjRgdC+0YLRi1xuICAvLyDRgdC70L7QttC90LDQsNCw0LDQsNCwXG59XG4iLCJleHBvcnQgZnVuY3Rpb24gYXBwUmVkdWNlcihzdGF0ZSwgc2lnbmFsKSB7XG4gIGNvbnN0IHsgdHlwZSB9ID0gc2lnbmFsO1xuXG4gIC8vINCh0LzQtdC90LAg0Y3QutGA0LDQvdCwXG4gIGlmICh0eXBlLnN0YXJ0c1dpdGgoJ3NjcmVlbl8nKSkge1xuICAgIGNvbnN0IG5ld1N0YXRlID0ge1xuICAgICAgLi4uc3RhdGUsXG4gICAgICBwcmV2U2NyZWVuOiBzdGF0ZS5zY3JlZW4sXG4gICAgICBzY3JlZW46IHR5cGUuc3BsaXQoJ18nKS5hdCgtMSksXG4gICAgfTtcblxuICAgIHJldHVybiBuZXdTdGF0ZTtcbiAgfVxuXG4gIHN3aXRjaCAodHlwZSkge1xuICAgIC8vINCh0LzQtdC90LAg0YDQtdC20LjQvNCwINC40LPRgNGLIOKAlCDRgtC10L/QtdGA0Ywg0YLQsNC60LbQtSDQvtCx0L3Rg9C70Y/QtdC8INCz0YDQuNC0XG4gICAgY2FzZSAnZ2FtZU1vZGVfQ0xBU1NJQyc6XG4gICAgY2FzZSAnZ2FtZU1vZGVfUkFORE9NJzpcbiAgICBjYXNlICdnYW1lTW9kZV9DSEFPVElDJzpcbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICBnYW1lTW9kZTogdHlwZS5zcGxpdCgnXycpWzFdLCAvLyAnQ0xBU1NJQycsICdSQU5ET00nLCAnQ0hBT1RJQydcbiAgICAgICAgZ3JpZDogW10sIC8vINGB0LHRgNC+0YEg0LPRgNC40LTQsCDQv9GA0Lgg0YHQvNC10L3QtSDRgNC10LbQuNC80LBcbiAgICAgIH07XG5cbiAgICBjYXNlICd0aW1lcl9USUNLJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCB0aW1lOiBzdGF0ZS50aW1lICsgMSB9O1xuICAgIGNhc2UgJ3RpbWVyX1JFU0VUJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCB0aW1lOiAwIH07XG4gICAgY2FzZSAncmV2ZXJ0X1JFU0VUJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCByZXZlcnRDb3VudDogMSwgcmV2ZXJ0R3JpZDogW10sIHJldmVydFNjb3JlOiAwIH07XG4gICAgY2FzZSAnc2NvcmVfUkVTRVQnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHNjb3JlOiAwIH07XG4gICAgY2FzZSAnYWRkTnVtc19SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgYWRkTnVtc1VzZWQ6IDAgfTtcbiAgICBjYXNlICdlcmFzZXJfUkVTRVQnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIGVyYXNlclVzZWQ6IDAgfTtcbiAgICBjYXNlICdzaHVmZmxlX1JFU0VUJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBzaHVmZmxlQ291bnQ6IDUgfTtcbiAgICBjYXNlICdncmlkX1JFU0VUJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBncmlkOiBbXSB9O1xuICAgIGNhc2UgJ3NvdW5kX1RPR0dMRSc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgc291bmQ6IHN0YXRlLnNvdW5kID09PSAnT04nID8gJ09GRicgOiAnT04nIH07XG4gICAgY2FzZSAnZXJhc2VyX1RPR0dMRSc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgZXJhc2VyOiBzdGF0ZS5lcmFzZXIgPT09ICdPTicgPyAnT0ZGJyA6ICdPTicgfTtcbiAgICBjYXNlICd0aGVtZV9UT0dHTEUnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHRoZW1lOiBzdGF0ZS50aGVtZSA9PT0gJ0xJR0hUJyA/ICdEQVJLJyA6ICdMSUdIVCcgfTtcbiAgICBjYXNlICdncmlkX0NSRUFURSc6XG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgLy8gcmV2ZXJ0R3JpZDogWy4uLnNpZ25hbC5ncmlkXSxcbiAgICAgICAgZ3JpZDogWy4uLnNpZ25hbC5ncmlkXSxcbiAgICAgICAgYWRkTnVtc1VzZWQ6IHNpZ25hbC5hZGROdW1zVXNlZCA/PyBzdGF0ZS5hZGROdW1zVXNlZCxcbiAgICAgIH07XG4gICAgY2FzZSAnZ3JpZF9VUERBVEUnOlxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIGdyaWQ6IFsuLi5zaWduYWwuZ3JpZF0sXG4gICAgICAgIGFkZE51bXNVc2VkOiBzaWduYWwuYWRkTnVtc1VzZWQgPz8gc3RhdGUuYWRkTnVtc1VzZWQsXG4gICAgICAgIHJldmVydENvdW50OiAxLFxuICAgICAgfTtcbiAgICBjYXNlICd1cGRhdGVfR0FNRVNUQVRFJzoge1xuICAgICAgY29uc3QgcHJldlNjb3JlID0gc3RhdGU/LnNjb3JlID8/IDA7XG4gICAgICBjb25zdCBuZXdTY29yZSA9IHNpZ25hbD8ubmV3U3RhdGU/LnNjb3JlID8/IDA7XG5cbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLnN0cnVjdHVyZWRDbG9uZShzaWduYWwubmV3U3RhdGUpLFxuICAgICAgICByZXZlcnRHcmlkOlxuICAgICAgICAgIHByZXZTY29yZSA8IG5ld1Njb3JlXG4gICAgICAgICAgICA/IFsuLi5zdGF0ZS5ncmlkXVxuICAgICAgICAgICAgOiBbLi4uKHN0YXRlLnJldmVydEdyaWQgfHwgW10pXSxcbiAgICAgICAgcmV2ZXJ0U2NvcmU6IHByZXZTY29yZSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgY2FzZSAnRVJBU0VSX1VTRSc6XG4gICAgICBpZiAoc3RhdGUuZXJhc2VyVXNlZCA+PSBzdGF0ZS5lcmFzZXJMaW1pdCkgcmV0dXJuIHN0YXRlOyAvLyDQu9C40LzQuNGCINC00L7RgdGC0LjQs9C90YPRglxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIGVyYXNlclVzZWQ6IHN0YXRlLmVyYXNlclVzZWQgKyAxLFxuICAgICAgfTtcbiAgICBjYXNlICdyZXZlcnRfVVNFJzpcbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICByZXZlcnRDb3VudDogMCxcbiAgICAgICAgZ3JpZDogWy4uLnN0YXRlLnJldmVydEdyaWRdLFxuICAgICAgICBzY29yZTogc3RhdGUucmV2ZXJ0U2NvcmUsXG4gICAgICB9O1xuICAgIGNhc2UgJ3NodWZmbGVfVVNFJzpcbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICBzaHVmZmxlQ291bnQ6IHN0YXRlLnNodWZmbGVDb3VudCAtIDEsXG4gICAgICB9O1xuXG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiBzdGF0ZTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZnVuY3Rpb24gY291bnRQYWlycyhncmlkKSB7XG4gIGNvbnN0IENPTFMgPSA5O1xuICBjb25zdCBhbGxQYWlycyA9IFtdO1xuXG4gIGNvbnN0IG5vcm1hbGl6ZSA9ICh2KSA9PiB7XG4gICAgaWYgKHYgPT09ICcnIHx8IHYgPT09IG51bGwgfHwgdiA9PT0gdW5kZWZpbmVkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBudW0gPSBOdW1iZXIodik7XG4gICAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZShudW0pID8gbnVtIDogbnVsbDtcbiAgfTtcblxuICBjb25zdCBuID0gZ3JpZC5sZW5ndGg7XG5cbiAgZnVuY3Rpb24gcGF0aENsZWFyKGkxLCBpMikge1xuICAgIGlmIChpMSA9PT0gaTIpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IHIxID0gTWF0aC5mbG9vcihpMSAvIENPTFMpO1xuICAgIGNvbnN0IHIyID0gTWF0aC5mbG9vcihpMiAvIENPTFMpO1xuICAgIGNvbnN0IGMxID0gaTEgJSBDT0xTO1xuICAgIGNvbnN0IGMyID0gaTIgJSBDT0xTO1xuXG4gICAgaWYgKHIxID09PSByMikge1xuICAgICAgLy8gc2FtZSByb3dcbiAgICAgIGNvbnN0IHN0YXJ0ID0gTWF0aC5taW4oaTEsIGkyKSArIDE7XG4gICAgICBjb25zdCBlbmQgPSBNYXRoLm1heChpMSwgaTIpO1xuICAgICAgcmV0dXJuIGdyaWQuc2xpY2Uoc3RhcnQsIGVuZCkuZXZlcnkoKGMpID0+IGMudmFsdWUgPT09ICcnKTtcbiAgICB9XG5cbiAgICBpZiAoYzEgPT09IGMyKSB7XG4gICAgICAvLyBzYW1lIGNvbHVtblxuICAgICAgY29uc3Qgc3RhcnRSb3cgPSBNYXRoLm1pbihyMSwgcjIpICsgMTtcbiAgICAgIGNvbnN0IGVuZFJvdyA9IE1hdGgubWF4KHIxLCByMik7XG4gICAgICBmb3IgKGxldCByID0gc3RhcnRSb3c7IHIgPCBlbmRSb3c7IHIrKykge1xuICAgICAgICBjb25zdCBpZHggPSByICogQ09MUyArIGMxO1xuICAgICAgICBpZiAoZ3JpZFtpZHhdPy52YWx1ZSAhPT0gJycpIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIC8vIGFkamFjZW50IHJvd3M6IHdyYXAgY2FzZVxuICAgIGlmIChNYXRoLmFicyhyMSAtIHIyKSA9PT0gMSkge1xuICAgICAgY29uc3QgdG9wID0gTWF0aC5taW4oaTEsIGkyKTtcbiAgICAgIGNvbnN0IGJvdHRvbSA9IE1hdGgubWF4KGkxLCBpMik7XG5cbiAgICAgIGNvbnN0IHRvcFJvd0VuZCA9IE1hdGguZmxvb3IodG9wIC8gQ09MUykgKiBDT0xTICsgKENPTFMgLSAxKTtcbiAgICAgIGNvbnN0IGJvdHRvbVJvd1N0YXJ0ID0gTWF0aC5mbG9vcihib3R0b20gLyBDT0xTKSAqIENPTFM7XG5cbiAgICAgIGNvbnN0IHBhcnQxID0gZ3JpZC5zbGljZSh0b3AgKyAxLCB0b3BSb3dFbmQgKyAxKTtcbiAgICAgIGNvbnN0IHBhcnQyID0gZ3JpZC5zbGljZShib3R0b21Sb3dTdGFydCwgYm90dG9tKTtcbiAgICAgIHJldHVybiBbLi4ucGFydDEsIC4uLnBhcnQyXS5ldmVyeSgoYykgPT4gYy52YWx1ZSA9PT0gJycpO1xuICAgIH1cblxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgbjsgaSsrKSB7XG4gICAgY29uc3QgdmkgPSBub3JtYWxpemUoZ3JpZFtpXS52YWx1ZSk7XG4gICAgaWYgKHZpID09IG51bGwpIGNvbnRpbnVlO1xuXG4gICAgZm9yIChsZXQgaiA9IGkgKyAxOyBqIDwgbjsgaisrKSB7XG4gICAgICBjb25zdCB2aiA9IG5vcm1hbGl6ZShncmlkW2pdLnZhbHVlKTtcbiAgICAgIGlmICh2aiA9PSBudWxsKSBjb250aW51ZTtcblxuICAgICAgaWYgKCFwYXRoQ2xlYXIoaSwgaikpIGNvbnRpbnVlO1xuXG4gICAgICBpZiAodmkgPT09IHZqIHx8IHZpICsgdmogPT09IDEwKSB7XG4gICAgICAgIGFsbFBhaXJzLnB1c2goW2ksIGpdKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyBjb25zb2xlLmxvZyhhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQpO1xuICAvLyBjb25zb2xlLmxvZyhhbGxQYWlycyk7XG4gIHJldHVybiBhbGxQYWlycztcbn1cbiIsImltcG9ydCB7IGNvbnN0YW50cyB9IGZyb20gJ0AvY29uc3RhbnRzL2dhbWVDb25zdGFudHMnO1xuaW1wb3J0IGdldFJhbmRvbUludCBmcm9tICdAL3V0aWxzL2dldFJhbmRvbUludCc7XG5pbXBvcnQgc2h1ZmZsZUFycmF5IGZyb20gJ0AvdXRpbHMvc2h1ZmZsZUFycmF5JztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBjcmVhdGVHcmlkKCkge1xuICBjb25zdCB7IGdhbWVNb2RlIH0gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICBjb25zdCBiYXNlID0gY29uc3RhbnRzLmNsYXNzaWNHcmlkO1xuICBjb25zdCBhcnIgPSB7XG4gICAgQ0xBU1NJQzogYmFzZSxcbiAgICBSQU5ET006IHNodWZmbGVBcnJheShiYXNlKSxcbiAgICBDSEFPVElDOiBBcnJheS5mcm9tKHsgbGVuZ3RoOiAyNyB9LCAoKSA9PiBnZXRSYW5kb21JbnQoMSwgOSkpLFxuICB9W2dhbWVNb2RlXTtcblxuICByZXR1cm4gYXJyLm1hcCgodmFsdWUsIGlkKSA9PiAoeyBpZCwgdmFsdWUsIHNlbGVjdGVkOiBmYWxzZSwgYWN0aXZlOiB0cnVlIH0pKTtcbn1cbiIsImltcG9ydCBzZWxlY3RTb3VuZCBmcm9tICcuLi9hc3NldHMvc291bmRzL3NlbGVjdC5tcDMnO1xuaW1wb3J0IGRlc2VsZWN0U291bmQgZnJvbSAnLi4vYXNzZXRzL3NvdW5kcy9kZXNlbGVjdC5tcDMnO1xuaW1wb3J0IHN1Y2Nlc3NTb3VuZCBmcm9tICcuLi9hc3NldHMvc291bmRzL3N1Y2Nlc3MubXAzJztcblxuLy8gY2VsbFN0YXRlID0geyBpZCwgdmFsdWUsIHNlbGVjdGVkOiBmYWxzZSwgYWN0aXZlOiB0cnVlIH1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gZ2FtZUxvZ2ljKGV2ZW50LCBhcHBTdG9yZUNvcHkpIHtcbiAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZUNvcHk7XG4gIGNvbnN0IGNlbGwgPSBldmVudC50YXJnZXQ7XG4gIGNvbnN0IGNlbGxJZCA9IGNlbGw/LmRhdGFzZXQ/LmlkO1xuICBpZiAoY2VsbElkID09IG51bGwpIHJldHVybiBzdGF0ZTtcblxuICBjb25zdCBjZWxsU3RhdGUgPSBzdGF0ZS5ncmlkLmZpbmQoKGUpID0+IFN0cmluZyhjZWxsSWQpID09PSBTdHJpbmcoZS5pZCkpO1xuICBpZiAoIWNlbGxTdGF0ZSkgcmV0dXJuIHN0YXRlO1xuXG4gIGhhbmRsZVNlbGVjdGlvbihzdGF0ZSwgY2VsbFN0YXRlKTtcblxuICByZXR1cm4gc3RhdGU7XG59XG5cbmZ1bmN0aW9uIGhhbmRsZVNlbGVjdGlvbihzdGF0ZSwgY2VsbFN0YXRlKSB7XG4gIGNvbnN0IGZpcnN0U2VsZWN0ZWQgPSBzdGF0ZS5ncmlkLmZpbmQoKGMpID0+IGMuc2VsZWN0ZWQgJiYgYyAhPT0gY2VsbFN0YXRlKTtcblxuICBpZiAoIWZpcnN0U2VsZWN0ZWQgfHwgY2VsbFN0YXRlLnNlbGVjdGVkKSB7XG4gICAgY2VsbFN0YXRlLnNlbGVjdGVkXG4gICAgICA/IGRlc2VsZWN0Q2VsbChzdGF0ZSwgY2VsbFN0YXRlKVxuICAgICAgOiBzZWxlY3RDZWxsKHN0YXRlLCBjZWxsU3RhdGUpO1xuICB9IGVsc2Uge1xuICAgIGNoZWNrUGFpcihzdGF0ZSwgZmlyc3RTZWxlY3RlZCwgY2VsbFN0YXRlKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBzZWxlY3RDZWxsKHN0YXRlLCBjZWxsU3RhdGUpIHtcbiAgY2VsbFN0YXRlLnNlbGVjdGVkID0gdHJ1ZTtcbiAgcGxheVNvdW5kKHN0YXRlLCBzZWxlY3RTb3VuZCk7XG59XG5cbmZ1bmN0aW9uIGRlc2VsZWN0Q2VsbChzdGF0ZSwgY2VsbFN0YXRlKSB7XG4gIGNlbGxTdGF0ZS5zZWxlY3RlZCA9IGZhbHNlO1xuICBwbGF5U291bmQoc3RhdGUsIGRlc2VsZWN0U291bmQpO1xufVxuXG5mdW5jdGlvbiBwbGF5U291bmQoc3RhdGUsIHNvdW5kRmlsZSkge1xuICBpZiAoc3RhdGUuc291bmQgPT09ICdPTicpIHtcbiAgICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpbyhzb3VuZEZpbGUpO1xuICAgIGF1ZGlvXG4gICAgICAucGxheSgpXG4gICAgICAuY2F0Y2goKGVycikgPT4gY29uc29sZS5lcnJvcign0J7RiNC40LHQutCwINCy0L7RgdC/0YDQvtC40LfQstC10LTQtdC90LjRjyDQt9Cy0YPQutCwOicsIGVycikpO1xuICB9XG59XG5cbmZ1bmN0aW9uIGNoZWNrUGFpcihzdGF0ZSwgZmlyc3RDZWxsLCBzZWNvbmRDZWxsKSB7XG4gIGNvbnN0IGZpcnN0SW5kZXggPSBzdGF0ZS5ncmlkLmluZGV4T2YoZmlyc3RDZWxsKTtcbiAgY29uc3Qgc2Vjb25kSW5kZXggPSBzdGF0ZS5ncmlkLmluZGV4T2Yoc2Vjb25kQ2VsbCk7XG4gIGNvbnN0IGZpcnN0VmFsdWUgPSBmaXJzdENlbGwudmFsdWU7XG4gIGNvbnN0IHNlY29uZFZhbHVlID0gc2Vjb25kQ2VsbC52YWx1ZTtcblxuICBjb25zdCBjb2xzID0gOTsgLy8g0YjQuNGA0LjQvdCwINCz0YDQuNC00LBcblxuICBsZXQgcGF0aENsZWFyID0gZmFsc2U7XG5cbiAgaWYgKGZpcnN0SW5kZXggPT09IHNlY29uZEluZGV4KSByZXR1cm47XG5cbiAgY29uc3QgZmlyc3RSb3cgPSBNYXRoLmZsb29yKGZpcnN0SW5kZXggLyBjb2xzKTtcbiAgY29uc3Qgc2Vjb25kUm93ID0gTWF0aC5mbG9vcihzZWNvbmRJbmRleCAvIGNvbHMpO1xuXG4gIGNvbnN0IGZpcnN0Q29sID0gZmlyc3RJbmRleCAlIGNvbHM7XG4gIGNvbnN0IHNlY29uZENvbCA9IHNlY29uZEluZGV4ICUgY29scztcblxuICBpZiAoZmlyc3RSb3cgPT09IHNlY29uZFJvdykge1xuICAgIC8vINCT0L7RgNC40LfQvtC90YLQsNC70Yw6INC/0YDQvtCy0LXRgNGP0LXQvCDQstGB0LUg0LrQu9C10YLQutC4INC80LXQttC00YNcbiAgICBjb25zdCBzdGFydCA9IE1hdGgubWluKGZpcnN0SW5kZXgsIHNlY29uZEluZGV4KSArIDE7XG4gICAgY29uc3QgZW5kID0gTWF0aC5tYXgoZmlyc3RJbmRleCwgc2Vjb25kSW5kZXgpO1xuICAgIHBhdGhDbGVhciA9IHN0YXRlLmdyaWQuc2xpY2Uoc3RhcnQsIGVuZCkuZXZlcnkoKGMpID0+IGMudmFsdWUgPT09ICcnKTtcbiAgfSBlbHNlIGlmIChmaXJzdENvbCA9PT0gc2Vjb25kQ29sKSB7XG4gICAgLy8g0JLQtdGA0YLQuNC60LDQu9GMOiDQv9GA0L7QstC10YDRj9C10Lwg0LLRgdC1INC60LvQtdGC0LrQuCDQvNC10LbQtNGDXG4gICAgY29uc3Qgc3RhcnRSb3cgPSBNYXRoLm1pbihmaXJzdFJvdywgc2Vjb25kUm93KSArIDE7XG4gICAgY29uc3QgZW5kUm93ID0gTWF0aC5tYXgoZmlyc3RSb3csIHNlY29uZFJvdyk7XG4gICAgcGF0aENsZWFyID0gdHJ1ZTtcbiAgICBmb3IgKGxldCByID0gc3RhcnRSb3c7IHIgPCBlbmRSb3c7IHIrKykge1xuICAgICAgY29uc3QgaWR4ID0gciAqIGNvbHMgKyBmaXJzdENvbDtcbiAgICAgIGlmIChzdGF0ZS5ncmlkW2lkeF0/LnZhbHVlICE9PSAnJykge1xuICAgICAgICBwYXRoQ2xlYXIgPSBmYWxzZTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuICB9IGVsc2UgaWYgKE1hdGguYWJzKGZpcnN0Um93IC0gc2Vjb25kUm93KSA9PT0gMSkge1xuICAgIC8vINCf0YDQvtCy0LXRgNC60LAg0L/QtdGA0LXRhdC+0LTQsCDRh9C10YDQtdC3INCz0YDQsNC90LjRhtGDINGB0YLRgNC+0LogKNC/0L7RgdC70LXQtNC90Y/RjyDQutC70LXRgtC60LAg0L7QtNC90L7QuSDRgdGC0YDQvtC60Lgg0Lgg0L/QtdGA0LLQsNGPINC00YDRg9Cz0L7QuSlcbiAgICBjb25zdCB0b3BJbmRleCA9IE1hdGgubWluKGZpcnN0SW5kZXgsIHNlY29uZEluZGV4KTtcbiAgICBjb25zdCBib3R0b21JbmRleCA9IE1hdGgubWF4KGZpcnN0SW5kZXgsIHNlY29uZEluZGV4KTtcblxuICAgIGNvbnN0IHRvcFJvd0VuZCA9IE1hdGguZmxvb3IodG9wSW5kZXggLyBjb2xzKSAqIGNvbHMgKyAoY29scyAtIDEpO1xuICAgIGNvbnN0IGJvdHRvbVJvd1N0YXJ0ID0gTWF0aC5mbG9vcihib3R0b21JbmRleCAvIGNvbHMpICogY29scztcblxuICAgIGNvbnN0IHBhcnQxID0gc3RhdGUuZ3JpZC5zbGljZSh0b3BJbmRleCArIDEsIHRvcFJvd0VuZCArIDEpO1xuICAgIGNvbnN0IHBhcnQyID0gc3RhdGUuZ3JpZC5zbGljZShib3R0b21Sb3dTdGFydCwgYm90dG9tSW5kZXgpO1xuXG4gICAgcGF0aENsZWFyID0gWy4uLnBhcnQxLCAuLi5wYXJ0Ml0uZXZlcnkoKGMpID0+IGMudmFsdWUgPT09ICcnKTtcbiAgfVxuXG4gIC8vINCf0YDQvtCy0LXRgNC60LAg0L3QsCDQstCw0LvQuNC00L3Rg9GOINC/0LDRgNGDXG4gIGNvbnN0IGlzVmFsaWRQYWlyID1cbiAgICBmaXJzdFZhbHVlID09PSBzZWNvbmRWYWx1ZSB8fCAvLyDQvtC00LjQvdCw0LrQvtCy0YvQtSDRh9C40YHQu9CwXG4gICAgZmlyc3RWYWx1ZSArIHNlY29uZFZhbHVlID09PSAxMCB8fCAvLyDRgdGD0LzQvNCwIDEwXG4gICAgKGZpcnN0VmFsdWUgPT09IDUgJiYgc2Vjb25kVmFsdWUgPT09IDUpOyAvLyDQtNCy0L7QudC90LDRjyDQv9GP0YLRkdGA0LrQsCDQsdC+0L3Rg9GBXG5cbiAgaWYgKHBhdGhDbGVhciAmJiBpc1ZhbGlkUGFpcikge1xuICAgIC8vINCj0LHQuNGA0LDQtdC8INGH0LjRgdC70LAg0LjQtyDQs9GA0LjQtNCwXG4gICAgW2ZpcnN0Q2VsbCwgc2Vjb25kQ2VsbF0uZm9yRWFjaCgoYykgPT4ge1xuICAgICAgYy52YWx1ZSA9ICcnO1xuICAgICAgYy5zZWxlY3RlZCA9IGZhbHNlO1xuICAgICAgYy5hY3RpdmUgPSBmYWxzZTtcbiAgICB9KTtcblxuICAgIC8vINCd0LDRh9C40YHQu9C10L3QuNC1INC+0YfQutC+0LJcbiAgICBpZiAoZmlyc3RWYWx1ZSA9PT0gNSAmJiBzZWNvbmRWYWx1ZSA9PT0gNSkge1xuICAgICAgc3RhdGUuc2NvcmUgKz0gMztcbiAgICB9IGVsc2UgaWYgKGZpcnN0VmFsdWUgKyBzZWNvbmRWYWx1ZSA9PT0gMTApIHtcbiAgICAgIHN0YXRlLnNjb3JlICs9IDI7XG4gICAgfSBlbHNlIHtcbiAgICAgIHN0YXRlLnNjb3JlICs9IDE7XG4gICAgfVxuXG4gICAgcGxheVNvdW5kKHN0YXRlLCBzdWNjZXNzU291bmQpO1xuICB9IGVsc2Uge1xuICAgIC8vINCd0LXQstCw0LvQuNC00L3QsNGPINC/0LDRgNCwIOKAlCDRgdC90LjQvNCw0LXQvCDQstGL0LTQtdC70LXQvdC40LVcbiAgICBbZmlyc3RDZWxsLCBzZWNvbmRDZWxsXS5mb3JFYWNoKChjKSA9PiAoYy5zZWxlY3RlZCA9IGZhbHNlKSk7XG4gICAgcGxheVNvdW5kKHN0YXRlLCBkZXNlbGVjdFNvdW5kKTtcbiAgfVxufVxuIiwiLyoqXG4gKiDQktC+0LfQstGA0LDRidCw0LXRgiDRgdC70YPRh9Cw0LnQvdC+0LUg0YbQtdC70L7QtSDRh9C40YHQu9C+INCyINC00LjQsNC/0LDQt9C+0L3QtSBbbWluLCBtYXhdINCy0LrQu9GO0YfQuNGC0LXQu9GM0L3Qvi5cbiAqIEBwYXJhbSB7bnVtYmVyfSBtaW4gLSDQndC40LbQvdGP0Y8g0LPRgNCw0L3QuNGG0LAgKNCy0LrQu9GO0YfQuNGC0LXQu9GM0L3QvilcbiAqIEBwYXJhbSB7bnVtYmVyfSBtYXggLSDQktC10YDRhdC90Y/RjyDQs9GA0LDQvdC40YbQsCAo0LLQutC70Y7Rh9C40YLQtdC70YzQvdC+KVxuICogQHJldHVybnMge251bWJlcn0g0KHQu9GD0YfQsNC50L3QvtC1INGG0LXQu9C+0LUg0YfQuNGB0LvQvlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBnZXRSYW5kb21JbnQobWluLCBtYXgpIHtcbiAgY29uc3QgbG93ZXIgPSBNYXRoLmNlaWwobWluKTtcbiAgY29uc3QgdXBwZXIgPSBNYXRoLmZsb29yKG1heCk7XG4gIHJldHVybiBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAodXBwZXIgLSBsb3dlciArIDEpKSArIGxvd2VyO1xufVxuIiwiLyoqXG4gKiDQn9C10YDQtdC80LXRiNC40LLQsNC10YIg0LzQsNGB0YHQuNCyINC/0L4g0LDQu9Cz0L7RgNC40YLQvNGDINCk0LjRiNC10YDQsOKAk9CZ0LXRgtGB0LAuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHNodWZmbGVBcnJheShhcnJheSkge1xuICBjb25zdCByZXN1bHQgPSBbLi4uYXJyYXldO1xuICBmb3IgKGxldCBpID0gcmVzdWx0Lmxlbmd0aCAtIDE7IGkgPiAwOyBpLS0pIHtcbiAgICBjb25zdCBqID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogKGkgKyAxKSk7XG4gICAgW3Jlc3VsdFtpXSwgcmVzdWx0W2pdXSA9IFtyZXN1bHRbal0sIHJlc3VsdFtpXV07XG4gIH1cbiAgcmV0dXJuIHJlc3VsdDtcbn1cblxuIiwiZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gc2h1ZmZsZUdyaWRWYWx1ZXMoZ3JpZCkge1xuICAvLyDQkdC10YDRkdC8INGC0L7Qu9GM0LrQviDQt9C90LDRh9C10L3QuNGPLCDQutC+0YLQvtGA0YvQtSDQndCVINC/0YPRgdGC0YvQtVxuICBjb25zdCB2YWx1ZXMgPSBncmlkLm1hcCgoY2VsbCkgPT4gY2VsbC52YWx1ZSkuZmlsdGVyKCh2KSA9PiB2ICE9PSAnJyk7XG5cbiAgLy8g0J/QtdGA0LXQvNC10YjQuNCy0LDQtdC8INGN0YLQuCDQt9C90LDRh9C10L3QuNGPXG4gIGZvciAobGV0IGkgPSB2YWx1ZXMubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuICAgIGNvbnN0IGogPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAoaSArIDEpKTtcbiAgICBbdmFsdWVzW2ldLCB2YWx1ZXNbal1dID0gW3ZhbHVlc1tqXSwgdmFsdWVzW2ldXTtcbiAgfVxuXG4gIC8vINCh0L7QsdC40YDQsNC10Lwg0L3QvtCy0YvQuSBncmlkLFxuICAvLyDQstC+0LfQstGA0LDRidCw0Y8g0L/Rg9GB0YLRi9C1INGB0YLRgNC+0LrQuCDQvdCwINGB0YLQsNGA0YvQtSDQvNC10YHRgtCwXG4gIC8vINCwINCy0YHQtSDQvtGB0YLQsNC70YzQvdGL0LUg4oCUINC30LDQvNC10L3Rj9GPINC/0LXRgNC10LzQtdGI0LDQvdC90YvQvNC4INC30L3QsNGH0LXQvdC40Y/QvNC4XG4gIGxldCBpbmRleCA9IDA7XG4gIGNvbnN0IHJlc3VsdCA9IGdyaWQubWFwKChjZWxsKSA9PiB7XG4gICAgaWYgKGNlbGwudmFsdWUgPT09ICcnKSB7XG4gICAgICByZXR1cm4geyAuLi5jZWxsIH07IC8vINC/0YPRgdGC0L7QuSDigJQg0L7RgdGC0LDQstC70Y/QtdC8INC60LDQuiDQtdGB0YLRjFxuICAgIH1cblxuICAgIGNvbnN0IG5ld1ZhbHVlID0gdmFsdWVzW2luZGV4XTtcbiAgICBpbmRleCArPSAxO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIC4uLmNlbGwsXG4gICAgICB2YWx1ZTogbmV3VmFsdWUsXG4gICAgfTtcbiAgfSk7XG5cbiAgcmV0dXJuIHJlc3VsdDtcbn1cbiIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLmcgPSAoZnVuY3Rpb24oKSB7XG5cdGlmICh0eXBlb2YgZ2xvYmFsVGhpcyA9PT0gJ29iamVjdCcpIHJldHVybiBnbG9iYWxUaGlzO1xuXHR0cnkge1xuXHRcdHJldHVybiB0aGlzIHx8IG5ldyBGdW5jdGlvbigncmV0dXJuIHRoaXMnKSgpO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0aWYgKHR5cGVvZiB3aW5kb3cgPT09ICdvYmplY3QnKSByZXR1cm4gd2luZG93O1xuXHR9XG59KSgpOyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJ2YXIgc2NyaXB0VXJsO1xuaWYgKF9fd2VicGFja19yZXF1aXJlX18uZy5pbXBvcnRTY3JpcHRzKSBzY3JpcHRVcmwgPSBfX3dlYnBhY2tfcmVxdWlyZV9fLmcubG9jYXRpb24gKyBcIlwiO1xudmFyIGRvY3VtZW50ID0gX193ZWJwYWNrX3JlcXVpcmVfXy5nLmRvY3VtZW50O1xuaWYgKCFzY3JpcHRVcmwgJiYgZG9jdW1lbnQpIHtcblx0aWYgKGRvY3VtZW50LmN1cnJlbnRTY3JpcHQgJiYgZG9jdW1lbnQuY3VycmVudFNjcmlwdC50YWdOYW1lLnRvVXBwZXJDYXNlKCkgPT09ICdTQ1JJUFQnKVxuXHRcdHNjcmlwdFVybCA9IGRvY3VtZW50LmN1cnJlbnRTY3JpcHQuc3JjO1xuXHRpZiAoIXNjcmlwdFVybCkge1xuXHRcdHZhciBzY3JpcHRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUoXCJzY3JpcHRcIik7XG5cdFx0aWYoc2NyaXB0cy5sZW5ndGgpIHtcblx0XHRcdHZhciBpID0gc2NyaXB0cy5sZW5ndGggLSAxO1xuXHRcdFx0d2hpbGUgKGkgPiAtMSAmJiAoIXNjcmlwdFVybCB8fCAhL15odHRwKHM/KTovLnRlc3Qoc2NyaXB0VXJsKSkpIHNjcmlwdFVybCA9IHNjcmlwdHNbaS0tXS5zcmM7XG5cdFx0fVxuXHR9XG59XG4vLyBXaGVuIHN1cHBvcnRpbmcgYnJvd3NlcnMgd2hlcmUgYW4gYXV0b21hdGljIHB1YmxpY1BhdGggaXMgbm90IHN1cHBvcnRlZCB5b3UgbXVzdCBzcGVjaWZ5IGFuIG91dHB1dC5wdWJsaWNQYXRoIG1hbnVhbGx5IHZpYSBjb25maWd1cmF0aW9uXG4vLyBvciBwYXNzIGFuIGVtcHR5IHN0cmluZyAoXCJcIikgYW5kIHNldCB0aGUgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gdmFyaWFibGUgZnJvbSB5b3VyIGNvZGUgdG8gdXNlIHlvdXIgb3duIGxvZ2ljLlxuaWYgKCFzY3JpcHRVcmwpIHRocm93IG5ldyBFcnJvcihcIkF1dG9tYXRpYyBwdWJsaWNQYXRoIGlzIG5vdCBzdXBwb3J0ZWQgaW4gdGhpcyBicm93c2VyXCIpO1xuc2NyaXB0VXJsID0gc2NyaXB0VXJsLnJlcGxhY2UoL15ibG9iOi8sIFwiXCIpLnJlcGxhY2UoLyMuKiQvLCBcIlwiKS5yZXBsYWNlKC9cXD8uKiQvLCBcIlwiKS5yZXBsYWNlKC9cXC9bXlxcL10rJC8sIFwiL1wiKTtcbl9fd2VicGFja19yZXF1aXJlX18ucCA9IHNjcmlwdFVybDsiLCJpbXBvcnQgQXBwIGZyb20gJ0AvY29tcG9uZW50cy9BcHAvQXBwJztcblxuY29uc3QgYXBwID0gbmV3IEFwcCgpO1xuZG9jdW1lbnQuYm9keS5hcHBlbmQoYXBwLmVsZW1lbnQpO1xuXG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignbG9hZCcsICgpID0+IHtcbiAgYXBwLnNob3coKTtcbn0pO1xuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9