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

/***/ "./src/assets/sounds/panel-click.mp3":
/*!*******************************************!*\
  !*** ./src/assets/sounds/panel-click.mp3 ***!
  \*******************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "assets/sounds/panel-click.0987340d..mp3";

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
/* harmony import */ var _assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/assets/sounds/panel-click.mp3 */ "./src/assets/sounds/panel-click.mp3");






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
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_4__);
      click.play();
    }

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
/* harmony import */ var _assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/assets/sounds/panel-click.mp3 */ "./src/assets/sounds/panel-click.mp3");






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

    if (_core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_4__);
      click.play();
    }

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
/* harmony import */ var _assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/assets/sounds/panel-click.mp3 */ "./src/assets/sounds/panel-click.mp3");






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
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_4__);
      click.play();
    }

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
/* harmony import */ var _assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/assets/sounds/panel-click.mp3 */ "./src/assets/sounds/panel-click.mp3");






class Hints extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Hints_module__WEBPACK_IMPORTED_MODULE_3__["default"].hints],
      content: 'Hints',
      parent,
    });

    this.handleClick = this.handleClick.bind(this);
    this.childrenComponents = [];

    this.setListeners({
      click: this.handleClick,
    });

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

  handleClick() {
    this.root.setClasses('blocked');

    const pairs = (0,_utils_countPairs__WEBPACK_IMPORTED_MODULE_1__.countPairs)(_core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().grid);
    const grid = this.root.findChild('GameGrid').children;

    const interval = 600;

    pairs.forEach((pair, index) => {
      const [a, b] = pair;

      setTimeout(() => {
        if (_core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().sound === 'ON') {
          const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_4__);
          click.play();
        }
        grid[a].setClasses('selected');
        grid[b].setClasses('selected');
      }, index * interval);

      setTimeout(
        () => {
          grid[a].removeClasses('selected');
          grid[b].removeClasses('selected');
        },
        index * interval + interval * 0.8
      );
    });

    // ----------- СНИМАЕМ БЛОК ПОСЛЕ ПОСЛЕДНЕЙ ПАРЫ ----------------
    const totalTime = (pairs.length - 1) * interval + interval * 0.8;

    setTimeout(() => {
      this.root.removeClasses('blocked');
    }, totalTime);
  }

  handleUpdateHintsCount = (_, { action, from }) => {
    if (
      action === 'GridUpdateWithShuffle' ||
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
/* harmony import */ var _assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/assets/sounds/panel-click.mp3 */ "./src/assets/sounds/panel-click.mp3");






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
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_4__);
      click.play();
    }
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
/* harmony import */ var _assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/assets/sounds/panel-click.mp3 */ "./src/assets/sounds/panel-click.mp3");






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
      this.setClasses('inactive-dark');
    }
  }

  handleClick() {
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_4__);
      click.play();
    }
    // защита от многокликов
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().shuffleCount === 0) return;

    // сначала диспатчим действие, чтобы store обновился
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_3__.dispatch)({ type: 'shuffle_USE', from: 'Shuffle', action: 'UseShuffle' });

    // затем читаем текущее состояние и обновляем локальный UI счётчика
    const count = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().shuffleCount;
    this.count.setContent(count);

    if (count === 0) this.setClasses('inactive-dark');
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
/* harmony import */ var _assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/assets/sounds/panel-click.mp3 */ "./src/assets/sounds/panel-click.mp3");





class Settings extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Settings_module__WEBPACK_IMPORTED_MODULE_1__["default"].settings],
      content: 'Settings',
      attributes: { 'data-btn': 'back-btn' },
      listeners: {
        click: (event) => {
          const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_3__);
          click.play();
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `screen_SETTINGS`, from: 'IngameSettings', event });
        },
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
      action === 'GridUpdateWithRevert' ||
      action === 'GridUpdateWithShuffle'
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
          action === 'GridUpdateWithRevert' ||
          action === 'GridUpdateWithShuffle'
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
  eraserLimit: 99,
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
const COLS = 9;

function countPairs(grid) {
  const pairs = [];

  for (let i = 0; i < grid.length; i++) {
    const first = grid[i];
    if (!first.active || first.value === '') continue;

    for (let j = i + 1; j < grid.length; j++) {
      const second = grid[j];
      if (!second.active || second.value === '') continue;

      if (!isPathClear(grid, i, j)) continue;

      const isPair =
        first.value === second.value ||
        first.value + second.value === 10 ||
        (first.value === 5 && second.value === 5);

      if (isPair) pairs.push([i, j]);
    }
  }

  return pairs;
}

// проверка прямого пути между индексами
function isPathClear(grid, idxA, idxB) {
  const minIdx = Math.min(idxA, idxB);
  const maxIdx = Math.max(idxA, idxB);

  const colA = idxA % COLS;
  const colB = idxB % COLS;

  // Горизонталь: индексы между min и max
  if (colA !== colB) {
    for (let i = minIdx + 1; i < maxIdx; i++) {
      if (grid[i]?.value !== '') return false;
    }
    return true;
  }

  // Вертикаль: элементы в колонке
  if (colA === colB) {
    for (let i = minIdx + COLS; i < maxIdx; i += COLS) {
      if (grid[i]?.value !== '') return false;
    }
    return true;
  }

  return false;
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




const COLS = 9; // ширина грида для вертикальной проверки

function gameLogic(event, state) {
  const cellEl = event.target;
  const cellId = cellEl?.dataset?.id;
  if (cellId == null) return state;

  const cell = state.grid.find((c) => String(c.id) === String(cellId));
  if (!cell || !cell.active) return state;

  handleSelection(state, cell);
  return state;
}

function handleSelection(state, cell) {
  const firstSelected = state.grid.find((c) => c.selected && c !== cell);

  if (!firstSelected || cell.selected) {
    cell.selected ? deselectCell(state, cell) : selectCell(state, cell);
  } else {
    checkPair(state, firstSelected, cell, state);
  }
}

function selectCell(state, cell) {
  cell.selected = true;
  playSound(state, _assets_sounds_select_mp3__WEBPACK_IMPORTED_MODULE_0__);
}

function deselectCell(state, cell) {
  cell.selected = false;
  playSound(state, _assets_sounds_deselect_mp3__WEBPACK_IMPORTED_MODULE_1__);
}

function playSound(state, soundFile) {
  if (state.sound === 'ON') {
    const audio = new Audio(soundFile);
    audio.play().catch(() => {});
  }
}

function checkPair(state, first, second) {
  const firstIdx = state.grid.indexOf(first);
  const secondIdx = state.grid.indexOf(second);

  if (!isPathClear(state.grid, firstIdx, secondIdx)) {
    [first, second].forEach((c) => (c.selected = false));
    playSound(state, _assets_sounds_deselect_mp3__WEBPACK_IMPORTED_MODULE_1__);
    return;
  }

  const isPair =
    first.value === second.value ||
    first.value + second.value === 10 ||
    (first.value === 5 && second.value === 5);

  if (isPair) {
    [first, second].forEach((c) => {
      c.value = '';
      c.selected = false;
      c.active = false;
    });

    if (first.value === 5 && second.value === 5) state.score += 3;
    else if (first.value + second.value === 10) state.score += 2;
    else state.score += 1;

    playSound(state, _assets_sounds_success_mp3__WEBPACK_IMPORTED_MODULE_2__);
  } else {
    [first, second].forEach((c) => (c.selected = false));
    playSound(state, _assets_sounds_deselect_mp3__WEBPACK_IMPORTED_MODULE_1__);
  }
}

// проверка прямого пути между индексами
function isPathClear(grid, idxA, idxB) {
  const minIdx = Math.min(idxA, idxB);
  const maxIdx = Math.max(idxA, idxB);

  const colA = idxA % COLS;
  const colB = idxB % COLS;

  // Горизонталь: любой индекс между min и max
  if (colA !== colB) {
    for (let i = minIdx + 1; i < maxIdx; i++) {
      if (grid[i]?.value !== '') return false;
    }
    return true;
  }

  // Вертикаль: те же индексы по колонке
  if (colA === colB) {
    for (let i = minIdx + COLS; i < maxIdx; i += COLS) {
      if (grid[i]?.value !== '') return false;
    }
    return true;
  }

  return false; // диагонали не считаем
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9BcHAvQXBwLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0FwcC9BcHAubW9kdWxlLnNjc3M/NmYyYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9CYWNrL0JhY2suanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvQmFjay9CYWNrLm1vZHVsZS5zY3NzP2RhYTYiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9BZGQvQWRkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvQWRkL0FkZC5tb2R1bGUuc2Nzcz9lYTIzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvQXNzaXN0UGFuZWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9Bc3Npc3RQYW5lbC5tb2R1bGUuc2Nzcz83NjA1Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvRXJhc2VyL0VyYXNlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0VyYXNlci9FcmFzZXIubW9kdWxlLnNjc3M/MDJmNSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0hpbnRzL0hpbnRzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvSGludHMvSGludHMubW9kdWxlLnNjc3M/OTJjYyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL1JldmVydHMvUmV2ZXJ0cy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL1JldmVydHMvUmV2ZXJ0cy5tb2R1bGUuc2Nzcz9mMDY5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvU2h1ZmZsZS9TaHVmZmxlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvU2h1ZmZsZS9TaHVmZmxlLm1vZHVsZS5zY3NzPzZhMTEiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udGludWUvQ29udGludWUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udGludWUvQ29udGludWUubW9kdWxlLnNjc3M/YzEyZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9Db250cm9sUGFuZWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udHJvbFBhbmVsLm1vZHVsZS5zY3NzP2JjZDEiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvUmVzZXQvUmVzZXQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvUmVzZXQvUmVzZXQubW9kdWxlLnNjc3M/MzcxOCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9TYXZlR2FtZS9TYXZlR2FtZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9TYXZlR2FtZS9TYXZlR2FtZS5tb2R1bGUuc2Nzcz8wODk0Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NldHRpbmdzL1NldHRpbmdzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NldHRpbmdzL1NldHRpbmdzLm1vZHVsZS5zY3NzPzQwNWQiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9DZWxsL0NlbGwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9DZWxsL0NlbGwubW9kdWxlLnNjc3M/OTcxYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVHcmlkL0dhbWVHcmlkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vR2FtZUdyaWQvR2FtZUdyaWQubW9kdWxlLnNjc3M/YTY1MiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lU2NyZWVuLm1vZHVsZS5zY3NzPzA1NTciLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvSW5mb1BhbmVsLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL0luZm9QYW5lbC5tb2R1bGUuc2Nzcz8xMzQ2Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL01vZGUvTW9kZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9Nb2RlL01vZGUubW9kdWxlLnNjc3M/NzRmNSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9TY29yZS9TY29yZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9TY29yZS9TY29yZS5tb2R1bGUuc2Nzcz9mMGFmIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1RpbWVyL1RpbWVyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1RpbWVyL1RpbWVyLm1vZHVsZS5zY3NzPzk4NDkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvUmVzdWx0c1NjcmVlbi9SZXN1bHRzU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1Jlc3VsdHNTY3JlZW4vUmVzdWx0c1NjcmVlbi5tb2R1bGUuc2Nzcz9hZDE5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuLm1vZHVsZS5zY3NzP2I5ZjgiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4ubW9kdWxlLnNjc3M/MTlkZSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9UaXRsZS9UaXRsZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9UaXRsZS9UaXRsZS5tb2R1bGUuc2Nzcz83MWY5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb25zdGFudHMvZ2FtZUNvbnN0YW50cy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9CYXNlQ29tcG9uZW50LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL1N0b3JlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL2FwcFN0b3JlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL2Rpc3BhdGNoZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvcmVkdWNlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvc3R5bGVzL2dsb2JhbC5zY3NzPzgxMzIiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL2NvdW50UGFpcnMuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL2NyZWF0ZUdyaWQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL2dhbWVMb2dpYy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvZ2V0UmFuZG9tSW50LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy91dGlscy9zaHVmZmxlQXJyYXkuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL3NodWZmbGVHcmlkVmFsdWVzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvZ2xvYmFsIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcblxuaW1wb3J0IFN0YXJ0U2NyZWVuIGZyb20gJ0AvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbic7XG5pbXBvcnQgR2FtZVNjcmVlbiBmcm9tICcuLi9HYW1lU2NyZWVuL0dhbWVTY3JlZW4nO1xuaW1wb3J0IFNldHRpbmdzU2NyZWVuIGZyb20gJy4uL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuJztcbmltcG9ydCBSZXN1bHRzU2NyZWVuIGZyb20gJy4uL1Jlc3VsdHNTY3JlZW4vUmVzdWx0c1NjcmVlbic7XG5cbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9BcHAubW9kdWxlJztcbmltcG9ydCAnQC9zdHlsZXMvZ2xvYmFsJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXBwIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgLi4ucHJvcHMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuYXBwLCAnaGlkZGVuJ10sXG4gICAgfSk7XG5cbiAgICB0aGlzLmFjdGl2ZVNjcmVlbiA9IG51bGw7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbXG4gICAgICB0aGlzLmhhbmRsZVNob3dTdGFydFNjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd0dhbWVTY3JlZW4sXG4gICAgICB0aGlzLmhhbmRsZVNob3dTZXR0aW5nc1NjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd1Jlc3VsdHNTY3JlZW4sXG4gICAgXSk7XG4gIH1cblxuICBvbk1vdW50KCkge1xuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgdGhpcy5oYW5kbGVLZXlQcmVzcyk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigna2V5dXAnLCB0aGlzLmhhbmRsZUtleVByZXNzKTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgfVxuXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgLy8gRVNDIEtFWSBIQU5ETEVSXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgaGFuZGxlS2V5UHJlc3MgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoZXZlbnQua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgY29uc3QgeyBzY3JlZW4gfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgICBpZiAoc2NyZWVuICE9PSAnU1RBUlQnKSB7XG4gICAgICAgIGRpc3BhdGNoKHsgdHlwZTogJ3NjcmVlbl9TVEFSVCcsIGZyb206ICdFc2NhcGUnLCBldmVudCB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAvLyBTQ1JFRU4gU1dJVENIIExPR0lDXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgc2hvd1NjcmVlbihTY3JlZW5DbGFzcykge1xuICAgIGNvbnN0IG5ld1NjcmVlbiA9IG5ldyBTY3JlZW5DbGFzcyh7IHBhcmVudDogdGhpcyB9KTtcblxuICAgIGlmICghdGhpcy5hY3RpdmVTY3JlZW4pIHtcbiAgICAgIHRoaXMuc2V0Q2hpbGRyZW4oW25ld1NjcmVlbl0pO1xuICAgICAgdGhpcy5hY3RpdmVTY3JlZW4gPSBuZXdTY3JlZW47XG4gICAgICBuZXdTY3JlZW4uc2hvdygpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG9sZFNjcmVlbiA9IHRoaXMuYWN0aXZlU2NyZWVuO1xuICAgIHRoaXMuYWN0aXZlU2NyZWVuID0gbmV3U2NyZWVuO1xuXG4gICAgb2xkU2NyZWVuLmhpZGUoKTtcblxuICAgIGNvbnN0IGVsZW1lbnQgPSBvbGRTY3JlZW4uZWxlbWVudDtcbiAgICBjb25zdCBvbkVuZCA9IChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IGVsZW1lbnQgJiYgZS5wcm9wZXJ0eU5hbWUgPT09ICdvcGFjaXR5Jykge1xuICAgICAgICBlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RyYW5zaXRpb25lbmQnLCBvbkVuZCk7XG4gICAgICAgIG9sZFNjcmVlbi5yZW1vdmUoKTtcbiAgICAgICAgdGhpcy5zZXRDaGlsZHJlbihbbmV3U2NyZWVuXSk7XG4gICAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiBuZXdTY3JlZW4uc2hvdygpKTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKCd0cmFuc2l0aW9uZW5kJywgb25FbmQpO1xuICB9XG5cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAvLyBTVEFURSBXQVRDSEVSU1xuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgaGFuZGxlU2hvd1N0YXJ0U2NyZWVuID0gKHsgc2NyZWVuIH0sIHsgZnJvbSB9ID0ge30pID0+IHtcbiAgICBjb25zdCBibG9ja2VkID0gW1xuICAgICAgJ1RpbWVyJyxcbiAgICAgICdHcmlkJyxcbiAgICAgICdHYW1lTW9kZUJ0bicsXG4gICAgICAnTmV3R2FtZUJ0bicsXG4gICAgICAnTmV3R2FtZUJ0blJlc2V0JyxcbiAgICBdO1xuICAgIGlmIChzY3JlZW4gIT09ICdTVEFSVCcgfHwgYmxvY2tlZC5pbmNsdWRlcyhmcm9tKSkgcmV0dXJuO1xuXG4gICAgdGhpcy5zaG93U2NyZWVuKFN0YXJ0U2NyZWVuKTtcbiAgfTtcblxuICBoYW5kbGVTaG93R2FtZVNjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgY29uc3QgYmxvY2tlZCA9IFtcbiAgICAgICdUaW1lcicsXG4gICAgICAnR3JpZCcsXG4gICAgICAnTmV3R2FtZUJ0blJlc2V0JyxcbiAgICAgICdBZGQnLFxuICAgICAgJ0VyYXNlcicsXG4gICAgICAnUmV2ZXJ0JyxcbiAgICAgICdTaHVmZmxlJyxcbiAgICBdO1xuICAgIGlmIChzY3JlZW4gIT09ICdHQU1FJyB8fCBibG9ja2VkLmluY2x1ZGVzKGZyb20pKSByZXR1cm47XG5cbiAgICB0aGlzLnNob3dTY3JlZW4oR2FtZVNjcmVlbik7XG4gIH07XG5cbiAgaGFuZGxlU2hvd1NldHRpbmdzU2NyZWVuID0gKHsgc2NyZWVuIH0sIHsgZnJvbSB9ID0ge30pID0+IHtcbiAgICBjb25zdCBibG9ja2VkID0gWydUaW1lcicsICdTZXR0aW5nc1NvdW5kJywgJ1NldHRpbmdzVGhlbWUnXTtcbiAgICBpZiAoc2NyZWVuICE9PSAnU0VUVElOR1MnIHx8IGJsb2NrZWQuaW5jbHVkZXMoZnJvbSkpIHJldHVybjtcblxuICAgIHRoaXMuc2hvd1NjcmVlbihTZXR0aW5nc1NjcmVlbik7XG4gIH07XG5cbiAgaGFuZGxlU2hvd1Jlc3VsdHNTY3JlZW4gPSAoeyBzY3JlZW4gfSwgeyBmcm9tIH0gPSB7fSkgPT4ge1xuICAgIGlmIChzY3JlZW4gIT09ICdSRVNVTFRTJyB8fCBmcm9tID09PSAnVGltZXInKSByZXR1cm47XG5cbiAgICB0aGlzLnNob3dTY3JlZW4oUmVzdWx0c1NjcmVlbik7XG4gIH07XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImFwcFwiOlwic3JjLWNvbXBvbmVudHMtQXBwLWFwcFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQmFjay5tb2R1bGUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHNvdW5kUGFuZWxDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQmFjayBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuYmFja10sXG4gICAgICBjb250ZW50OiAnPC0gQmFjayB0byAuLi4nLFxuICAgICAgYXR0cmlidXRlczogeyAnZGF0YS1idG4nOiAnYmFjay1idG4nIH0sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgICAgY2xpY2s6IHRoaXMuaGFuZGxlQ2xpY2ssXG4gICAgfSk7XG4gIH1cblxuICBoYW5kbGVDbGljayhldmVudCkge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZFBhbmVsQ2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cblxuICAgIGNvbnN0IHByZXZTY3JlZW4gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLnByZXZTY3JlZW47XG4gICAgZGlzcGF0Y2goe1xuICAgICAgdHlwZTogYHNjcmVlbl8ke3ByZXZTY3JlZW4gPT09ICdHQU1FJyA/ICdHQU1FJyA6ICdTVEFSVCd9YCxcbiAgICAgIGZyb206ICdCYWNrJyxcbiAgICAgIGV2ZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImJhY2tcIjpcInNyYy1jb21wb25lbnRzLUJhY2stYmFja1wifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQWRkLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBZGQgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmFkZF0sXG4gICAgICBjb250ZW50OiAnQWRkJyxcbiAgICAgIHBhcmVudCxcbiAgICAgIGlkOiAnYWRkJyxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQodC+0LfQtNCw0LXQvCDQtNC+0YfQtdGA0L3QuNC5INGN0LvQtdC80LXQvdGCINC00LvRjyDQvtGC0L7QsdGA0LDQttC10L3QuNGPINC60L7Qu9C40YfQtdGB0YLQstCwXG4gICAgY29uc3QgY291bnRDb21wb25lbnQgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNvbnRlbnQ6XG4gICAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZCxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2goY291bnRDb21wb25lbnQpO1xuXG4gICAgdGhpcy5zZXRDaGlsZHJlbih0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyk7XG5cbiAgICAvLyDQodC+0YHRgtC+0Y/QvdC40LUgXCLQvdC10LDQutGC0LjQstC90L5cIiwg0LXRgdC70Lgg0LvQuNC80LjRgiDQuNGB0YfQtdGA0L/QsNC9XG4gICAgY29uc3QgY291bnQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkO1xuICAgIGlmIChjb3VudCA9PT0gMCkgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG5cbiAgICAvLyDQn9C+0LTQv9C40YHQutCwINC90LAg0L7QsdC90L7QstC70LXQvdC40Y8gc3RvcmVcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVVcGRhdGVBZGROdW1zTGltaXRdKTtcblxuICAgIC8vINCd0LDQstC10YjQuNCy0LDQtdC8INC60LvQuNC6INC+0LTQuNC9INGA0LDQt1xuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHsgY2xpY2s6ICgpID0+IHRoaXMucmVuZXdHcmlkKCkgfSk7XG4gIH1cblxuICByZW5ld0dyaWQoKSB7XG4gICAgY29uc3QgZ3JpZCA9IHRoaXMuYWRkTnVtYmVycygpO1xuXG4gICAgY29uc3QgYWRkTnVtc1VzZWQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkID4gMFxuICAgICAgICA/IGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWQgKyAxXG4gICAgICAgIDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZDtcblxuICAgIGRpc3BhdGNoKHsgdHlwZTogJ2dyaWRfVVBEQVRFJywgZnJvbTogJ0FkZCcsIGdyaWQsIGFkZE51bXNVc2VkIH0pO1xuXG4gICAgY29uc3QgY291bnQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkO1xuICAgIGlmIChjb3VudCA9PT0gMCkgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG5cbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG5cbiAgICAvLyDQntCx0L3QvtCy0LvRj9C10Lwg0L7RgtC+0LHRgNCw0LbQtdC90LjQtSDRgdGH0LXRgtGH0LjQutCwXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHNbMF0uc2V0Q29udGVudChjb3VudCk7XG4gIH1cblxuICBhZGROdW1iZXJzKCkge1xuICAgIGNvbnN0IHsgZ2FtZU1vZGUsIGdyaWQgfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG5cbiAgICBjb25zdCBNQVhfUk9XUyA9IDUwO1xuICAgIGNvbnN0IFJPV19TSVpFID0gOTtcbiAgICBjb25zdCBNQVhfQ0VMTFMgPSBNQVhfUk9XUyAqIFJPV19TSVpFO1xuXG4gICAgY29uc3QgcmVtYWluaW5nVmFsdWVzID0gZ3JpZC5maWx0ZXIoKGMpID0+IGMudmFsdWUpLm1hcCgoYykgPT4gYy52YWx1ZSk7XG5cbiAgICBsZXQgYWRkVmFsdWVzO1xuXG4gICAgc3dpdGNoIChnYW1lTW9kZSkge1xuICAgICAgY2FzZSAnQ0xBU1NJQyc6XG4gICAgICAgIGFkZFZhbHVlcyA9IHJlbWFpbmluZ1ZhbHVlcy5zbGljZSgpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ1JBTkRPTSc6XG4gICAgICAgIGFkZFZhbHVlcyA9IHRoaXMuc2h1ZmZsZShyZW1haW5pbmdWYWx1ZXMpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ0NIQU9USUMnOlxuICAgICAgICBhZGRWYWx1ZXMgPSByZW1haW5pbmdWYWx1ZXMubWFwKCgpID0+IHRoaXMucmFuZG9tRGlnaXQoKSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgZGVmYXVsdDpcbiAgICAgICAgcmV0dXJuIGdyaWQ7XG4gICAgfVxuXG4gICAgY29uc3QgYWRkaXRpb25zID0gYWRkVmFsdWVzLm1hcCgodmFsdWUpID0+ICh7XG4gICAgICBpZDogMCxcbiAgICAgIHZhbHVlLFxuICAgICAgc2VsZWN0ZWQ6IGZhbHNlLFxuICAgICAgYWN0aXZlOiB0cnVlLFxuICAgIH0pKTtcblxuICAgIGNvbnN0IGNvbWJpbmVkID0gZ3JpZC5jb25jYXQoYWRkaXRpb25zKTtcbiAgICBjb25zdCBsaW1pdGVkID0gY29tYmluZWQuc2xpY2UoMCwgTUFYX0NFTExTKTtcblxuICAgIGNvbnN0IG5ld0dyaWQgPSBsaW1pdGVkLm1hcCgoY2VsbCwgaSkgPT4gKHtcbiAgICAgIC4uLmNlbGwsXG4gICAgICBpZDogaSxcbiAgICB9KSk7XG5cbiAgICByZXR1cm4gbmV3R3JpZDtcbiAgfVxuXG4gIHNodWZmbGUoYXJyKSB7XG4gICAgcmV0dXJuIGFyci5zbGljZSgpLnNvcnQoKCkgPT4gTWF0aC5yYW5kb20oKSAtIDAuNSk7XG4gIH1cblxuICByYW5kb21EaWdpdCgpIHtcbiAgICByZXR1cm4gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogOSkgKyAxO1xuICB9XG5cbiAgaGFuZGxlVXBkYXRlQWRkTnVtc0xpbWl0ID0gKF8sIHsgZnJvbSB9KSA9PiB7XG4gICAgaWYgKGZyb20gIT09ICdBZGQnKSByZXR1cm47XG4gICAgY29uc3QgY291bnQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzWzBdLnNldENvbnRlbnQoY291bnQpO1xuXG4gICAgaWYgKGNvdW50ID09PSAwKSB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICBlbHNlIHRoaXMucmVtb3ZlQ2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQtNC+0YfQtdGA0L3QuNC1INC60L7QvNC/0L7QvdC10L3RgtGLXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0J7RgtC/0LjRgdC60LAg0L7RgiBzdG9yZVxuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcblxuICAgIC8vINCj0LTQsNC70Y/QtdC8INGB0LvRg9GI0LDRgtC10LvQuCDQutC70LjQutCwXG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJhZGRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtQWRkLWFkZFwiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtQWRkLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9Bc3Npc3RQYW5lbC5tb2R1bGUnO1xuaW1wb3J0IEFkZE51bWJlcnMgZnJvbSAnLi9BZGQvQWRkJztcbmltcG9ydCBFcmFzZXIgZnJvbSAnLi9FcmFzZXIvRXJhc2VyJztcbmltcG9ydCBIaW50cyBmcm9tICcuL0hpbnRzL0hpbnRzJztcbmltcG9ydCBSZXZlcnRzIGZyb20gJy4vUmV2ZXJ0cy9SZXZlcnRzJztcbmltcG9ydCBTaHVmZmxlIGZyb20gJy4vU2h1ZmZsZS9TaHVmZmxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXNzaXN0UGFuZWwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnBhbmVsXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107IC8vINC00LvRjyDRg9C00L7QsdC90L7Qs9C+INGF0YDQsNC90LXQvdC40Y8g0LTQvtGH0LXRgNC90LjRhSDQutC+0LzQv9C+0L3QtdC90YLQvtCyXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICAvLyDQodC90LDRh9Cw0LvQsCDRg9C00LDQu9GP0LXQvCDQv9GA0LXQtNGL0LTRg9GJ0LjRhSDQtNC10YLQtdC5LCDQtdGB0LvQuCDQtdGB0YLRjFxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIGNvbnN0IGFkZE51bWJlcnMgPSBuZXcgQWRkTnVtYmVycyh7IHBhcmVudDogdGhpcyB9KTtcbiAgICBjb25zdCBlcmFzZXIgPSBuZXcgRXJhc2VyKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgIGNvbnN0IGhpbnRzID0gbmV3IEhpbnRzKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgIGNvbnN0IHJldmVydHMgPSBuZXcgUmV2ZXJ0cyh7IHBhcmVudDogdGhpcyB9KTtcbiAgICBjb25zdCBzaHVmZmxlID0gbmV3IFNodWZmbGUoeyBwYXJlbnQ6IHRoaXMgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKGFkZE51bWJlcnMsIGVyYXNlciwgaGludHMsIHJldmVydHMsIHNodWZmbGUpO1xuXG4gICAgLy8g0JjRgdC/0L7Qu9GM0LfRg9C10Lwg0LzQtdGC0L7QtCBzZXRDaGlsZHJlbiDQsdCw0LfQvtCy0L7Qs9C+INC60LvQsNGB0YHQsFxuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIC8vINCj0LTQsNC70Y/QtdC8INCy0YHQtdGFINC00LXRgtC10Lkg0L/RgNC4INGA0LDQt9C80L7QvdGC0LjRgNC+0LLQsNC90LjQuFxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJwYW5lbFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1wYW5lbFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vRXJhc2VyLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBFcmFzZXIgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmVyYXNlcl0sXG4gICAgICBjb250ZW50OiAnRXJhc2VyJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQlNC+0YfQtdGA0L3QuNC5INC60L7QvNC/0L7QvdC10L3RgiDQtNC70Y8g0YHRh9C10YLRh9C40LrQsFxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjb250ZW50OiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlckxpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJVc2VkLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgcGFyZW50OiB0aGlzLFxuICAgIH0pO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2goY291bnRDb21wb25lbnQpO1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuXG4gICAgY29uc3QgY291bnQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyVXNlZDtcbiAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuXG4gICAgLy8g0J/QvtC00L/QuNGB0LrQsCDQvdCwIHN0b3JlXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlVXBkYXRlRXJhc2VDb3VudF0pO1xuXG4gICAgLy8g0J3QsNCy0LXRiNC40LLQsNC10Lwg0LrQu9C40Log0L7QtNC40L0g0YDQsNC3XG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoeyBjbGljazogKCkgPT4gdGhpcy50cnlBY3RpdmF0ZUVyYXNlcigpIH0pO1xuICB9XG5cbiAgdHJ5QWN0aXZhdGVFcmFzZXIoKSB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuXG4gICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuXG4gICAgaWYgKHN0YXRlLmVyYXNlclVzZWQgPj0gc3RhdGUuZXJhc2VyTGltaXQpIHtcbiAgICAgIGNvbnNvbGUud2Fybign0JvQsNGB0YLQuNC6INCx0L7Qu9GM0YjQtSDQvdC1INC00L7RgdGC0YPQv9C10L0nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmFjdGl2YXRlRXJhc2VyKCk7XG4gIH1cblxuICBhY3RpdmF0ZUVyYXNlcigpIHtcbiAgICBpZiAoIXRoaXMucm9vdCkgcmV0dXJuO1xuXG4gICAgdGhpcy5yb290LnRvZ2dsZUNsYXNzZXMoJ2VyYXNlci1tb2RlLW5vbmUnKTtcbiAgICB0aGlzLnRvZ2dsZUNsYXNzZXMoJ3NlbGVjdGVkLWhpbnQnKTtcbiAgICB0aGlzLnRvZ2dsZUNsYXNzZXMoJ2VyYXNlci1tb2RlLWFsbCcpO1xuXG4gICAgY29uc3QgZ3JpZCA9IHRoaXMucm9vdC5maW5kQ2hpbGQoJ0dhbWVHcmlkJyk7XG4gICAgaWYgKGdyaWQpIHtcbiAgICAgIGdyaWQuY2hpbGRyZW4uZm9yRWFjaCgoZSkgPT4gZS50b2dnbGVDbGFzc2VzKCdlcmFzZXItbW9kZS1hbGwnKSk7XG4gICAgfVxuXG4gICAgZGlzcGF0Y2goeyB0eXBlOiAnZXJhc2VyX1RPR0dMRScsIGZyb206ICdFcmFzZXInIH0pO1xuICB9XG5cbiAgaGFuZGxlVXBkYXRlRXJhc2VDb3VudCA9IChzdGF0ZSwgeyBhY3Rpb24gfSkgPT4ge1xuICAgIGlmIChhY3Rpb24gIT09ICdVcGRhdGVFcmFzZUNvdW50JykgcmV0dXJuO1xuXG4gICAgaWYgKCF0aGlzLnJvb3QpIHJldHVybjtcblxuICAgIC8vINCe0LHQvdC+0LLQu9GP0LXQvCDRgdGH0LXRgtGH0LjQulxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gdGhpcy5jaGlsZHJlbkNvbXBvbmVudHNbMF07XG4gICAgaWYgKGNvdW50Q29tcG9uZW50KSB7XG4gICAgICBjb25zdCBjb3VudCA9XG4gICAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlclVzZWQ7XG4gICAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICAgICAgZWxzZSB0aGlzLnJlbW92ZUNsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcblxuICAgICAgY291bnRDb21wb25lbnQuc2V0Q29udGVudChjb3VudCk7XG4gICAgfVxuXG4gICAgLy8g0JzQvtC20L3QviDQstC60LvRjtGH0LjRgtGML9Cy0YvQutC70Y7Rh9C40YLRjCDQstC40LfRg9Cw0LvRjNC90L5cbiAgICBpZiAoc3RhdGUuZXJhc2VyID09PSAnT04nKSB0aGlzLmFjdGl2YXRlRXJhc2VyKCk7XG4gICAgZWxzZSB0aGlzLmRlYWN0aXZhdGVFcmFzZXI/LigpO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQtNC+0YfQtdGA0L3QuNC1INC60L7QvNC/0L7QvdC10L3RgtGLXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0J7RgtC/0LjRgdC60LAg0L7RgiBzdG9yZVxuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcblxuICAgIC8vINCj0LTQsNC70Y/QtdC8INGB0LvRg9GI0LDRgtC10LvQuCDQutC70LjQutCwXG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJlcmFzZXJcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtRXJhc2VyLWVyYXNlclwiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtRXJhc2VyLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCB7IGNvdW50UGFpcnMgfSBmcm9tICdAL3V0aWxzL2NvdW50UGFpcnMnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vSGludHMubW9kdWxlJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEhpbnRzIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5oaW50c10sXG4gICAgICBjb250ZW50OiAnSGludHMnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgICAgY2xpY2s6IHRoaXMuaGFuZGxlQ2xpY2ssXG4gICAgfSk7XG5cbiAgICAvLyDQlNC+0YfQtdGA0L3QuNC5INC60L7QvNC/0L7QvdC10L3RgiDQtNC70Y8g0YHRh9C10YLRh9C40LrQsFxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjb250ZW50OiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmhpbnRzLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgcGFyZW50OiB0aGlzLFxuICAgIH0pO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2goY291bnRDb21wb25lbnQpO1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuXG4gICAgLy8g0J/QvtC00L/QuNGB0LrQsCDQvdCwIHN0b3JlXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlVXBkYXRlSGludHNDb3VudF0pO1xuICB9XG5cbiAgaGFuZGxlQ2xpY2soKSB7XG4gICAgdGhpcy5yb290LnNldENsYXNzZXMoJ2Jsb2NrZWQnKTtcblxuICAgIGNvbnN0IHBhaXJzID0gY291bnRQYWlycyhhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQpO1xuICAgIGNvbnN0IGdyaWQgPSB0aGlzLnJvb3QuZmluZENoaWxkKCdHYW1lR3JpZCcpLmNoaWxkcmVuO1xuXG4gICAgY29uc3QgaW50ZXJ2YWwgPSA2MDA7XG5cbiAgICBwYWlycy5mb3JFYWNoKChwYWlyLCBpbmRleCkgPT4ge1xuICAgICAgY29uc3QgW2EsIGJdID0gcGFpcjtcblxuICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgICAgICBjbGljay5wbGF5KCk7XG4gICAgICAgIH1cbiAgICAgICAgZ3JpZFthXS5zZXRDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgICBncmlkW2JdLnNldENsYXNzZXMoJ3NlbGVjdGVkJyk7XG4gICAgICB9LCBpbmRleCAqIGludGVydmFsKTtcblxuICAgICAgc2V0VGltZW91dChcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgIGdyaWRbYV0ucmVtb3ZlQ2xhc3Nlcygnc2VsZWN0ZWQnKTtcbiAgICAgICAgICBncmlkW2JdLnJlbW92ZUNsYXNzZXMoJ3NlbGVjdGVkJyk7XG4gICAgICAgIH0sXG4gICAgICAgIGluZGV4ICogaW50ZXJ2YWwgKyBpbnRlcnZhbCAqIDAuOFxuICAgICAgKTtcbiAgICB9KTtcblxuICAgIC8vIC0tLS0tLS0tLS0tINCh0J3QmNCc0JDQldCcINCR0JvQntCaINCf0J7QodCb0JUg0J/QntCh0JvQldCU0J3QldCZINCf0JDQoNCrIC0tLS0tLS0tLS0tLS0tLS1cbiAgICBjb25zdCB0b3RhbFRpbWUgPSAocGFpcnMubGVuZ3RoIC0gMSkgKiBpbnRlcnZhbCArIGludGVydmFsICogMC44O1xuXG4gICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnJvb3QucmVtb3ZlQ2xhc3NlcygnYmxvY2tlZCcpO1xuICAgIH0sIHRvdGFsVGltZSk7XG4gIH1cblxuICBoYW5kbGVVcGRhdGVIaW50c0NvdW50ID0gKF8sIHsgYWN0aW9uLCBmcm9tIH0pID0+IHtcbiAgICBpZiAoXG4gICAgICBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFNodWZmbGUnIHx8XG4gICAgICBhY3Rpb24gPT09ICdVcGRhdGVHcmlkJyB8fFxuICAgICAgYWN0aW9uID09PSAnVXBkYXRlRXJhc2VDb3VudCcgfHxcbiAgICAgIGFjdGlvbiA9PT0gJ09uZVVwZGF0ZUdyaWQnIHx8XG4gICAgICBmcm9tID09PSAnQWRkJyB8fFxuICAgICAgZnJvbSA9PT0gJ1JldmVydCdcbiAgICApIHtcbiAgICAgIGNvbnN0IGdyaWQgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQ7XG4gICAgICBjb25zdCBwYWlycyA9IGNvdW50UGFpcnMoZ3JpZCk7XG4gICAgICBpZiAoIXBhaXJzKSByZXR1cm47XG5cbiAgICAgIGNvbnN0IGhpbnRzID0gcGFpcnMubGVuZ3RoID4gNSA/ICc1KycgOiBwYWlycy5sZW5ndGg7XG4gICAgICBjb25zdCBjb3VudENvbXBvbmVudCA9IHRoaXMuY2hpbGRyZW5Db21wb25lbnRzWzBdO1xuICAgICAgY291bnRDb21wb25lbnQ/LnNldENvbnRlbnQoaGludHMpO1xuICAgIH1cbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINC+0YIgc3RvcmVcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG5cbiAgICAvLyDQo9C00LDQu9GP0LXQvCDRgdC70YPRiNCw0YLQtdC70LgsINC10YHQu9C4INC+0L3QuCDQsdGL0LvQuFxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiaGludHNcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtSGludHMtaGludHNcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUhpbnRzLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9SZXZlcnRzLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnQC9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnQC9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHNvdW5kUGFuZWxDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmV2ZXJ0cyBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMucmV2ZXJ0c10sXG4gICAgICBjb250ZW50OiAnUmV2ZXJ0JyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIC8vINCR0LjQvdC00LjQvCDQvtC00LjQvSDRgNCw0LdcbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgICAgY2xpY2s6IHRoaXMuaGFuZGxlQ2xpY2ssXG4gICAgfSk7XG5cbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgICh0aGlzLmNvdW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5yZXZlcnRDb3VudCxcbiAgICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICB9KSksXG4gICAgXSk7XG5cbiAgICBjb25zdCBzdGF0ZSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgaWYgKCFzdGF0ZS5yZXZlcnRHcmlkLmxlbmd0aCB8fCAhc3RhdGUucmV2ZXJ0Q291bnQpXG4gICAgICB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZUNoZWNrUmV2ZXJ0XSk7XG4gIH1cblxuICBoYW5kbGVDbGljaygpIHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgdGhpcy5jbGlja1JldmVydCgpO1xuICB9XG5cbiAgY2xpY2tSZXZlcnQoKSB7XG4gICAgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiAncmV2ZXJ0X1VTRScsIGZyb206ICdSZXZlcnQnLCBhY3Rpb246ICdVc2VSZXZlcnQnIH0pO1xuICAgIHRoaXMuY291bnQuc2V0Q29udGVudCgwKTtcbiAgfVxuXG4gIGhhbmRsZUNoZWNrUmV2ZXJ0ID0gKF8sIHsgYWN0aW9uIH0pID0+IHtcbiAgICBpZiAoXG4gICAgICBhY3Rpb24gPT09ICdVcGRhdGVHcmlkJyB8fFxuICAgICAgYWN0aW9uID09PSAnT25lVXBkYXRlR3JpZCcgfHxcbiAgICAgIGFjdGlvbiA9PT0gJ1VzZVJldmVydCdcbiAgICApIHtcbiAgICAgIGNvbnN0IHN0YXRlID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcbiAgICAgIGlmIChcbiAgICAgICAgc3RhdGUucmV2ZXJ0R3JpZC5sZW5ndGggJiZcbiAgICAgICAgc3RhdGUucmV2ZXJ0Q291bnQgJiZcbiAgICAgICAgc3RhdGUuc2NvcmUgPj0gc3RhdGUucmV2ZXJ0U2NvcmVcbiAgICAgICkge1xuICAgICAgICB0aGlzLnJlbW92ZUNsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICAgICAgdGhpcy5jb3VudC5zZXRDb250ZW50KDEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5jb3VudC5zZXRDb250ZW50KDApO1xuICAgICAgICB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJyZXZlcnRzXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLVJldmVydHMtcmV2ZXJ0c1wiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtUmV2ZXJ0cy1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2h1ZmZsZS5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNodWZmbGUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNodWZmbGVdLFxuICAgICAgY29udGVudDogJ1NodWZmbGUnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgLy8g0J3QsNCy0LXRiNC40LLQsNC10Lwg0YHQu9GD0YjQsNGC0LXQu9GMINC10LTQuNC90L7QttC00YtcbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcblxuICAgIC8vINCa0L7QvNC/0L7QvdC10L3RgiDRgdGH0ZHRgtGH0LjQutCwXG4gICAgdGhpcy5jb3VudCA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5zaHVmZmxlQ291bnQsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY291bnQsXG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKHRoaXMuY291bnQpO1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuXG4gICAgLy8g0LXRgdC70Lgg0YHRh9C10YLRh9C40LogMCDigJQg0L/QvtC80LXRh9Cw0LXQvCDQvdC10LDQutGC0LjQstC90YvQvFxuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNodWZmbGVDb3VudCA9PT0gMCkge1xuICAgICAgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gICAgfVxuICB9XG5cbiAgaGFuZGxlQ2xpY2soKSB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuICAgIC8vINC30LDRidC40YLQsCDQvtGCINC80L3QvtCz0L7QutC70LjQutC+0LJcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zaHVmZmxlQ291bnQgPT09IDApIHJldHVybjtcblxuICAgIC8vINGB0L3QsNGH0LDQu9CwINC00LjRgdC/0LDRgtGH0LjQvCDQtNC10LnRgdGC0LLQuNC1LCDRh9GC0L7QsdGLIHN0b3JlINC+0LHQvdC+0LLQuNC70YHRj1xuICAgIGRpc3BhdGNoKHsgdHlwZTogJ3NodWZmbGVfVVNFJywgZnJvbTogJ1NodWZmbGUnLCBhY3Rpb246ICdVc2VTaHVmZmxlJyB9KTtcblxuICAgIC8vINC30LDRgtC10Lwg0YfQuNGC0LDQtdC8INGC0LXQutGD0YnQtdC1INGB0L7RgdGC0L7Rj9C90LjQtSDQuCDQvtCx0L3QvtCy0LvRj9C10Lwg0LvQvtC60LDQu9GM0L3Ri9C5IFVJINGB0YfRkdGC0YfQuNC60LBcbiAgICBjb25zdCBjb3VudCA9IGFwcFN0b3JlLmdldFN0YXRlKCkuc2h1ZmZsZUNvdW50O1xuICAgIHRoaXMuY291bnQuc2V0Q29udGVudChjb3VudCk7XG5cbiAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIC8vINCj0LTQsNC70Y/QtdC8INC00L7Rh9C10YDQvdC40LUg0LrQvtC80L/QvtC90LXQvdGC0YtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQntGC0L/QuNGB0LrQsCDRgdC70YPRiNCw0YLQtdC70LXQuVxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2h1ZmZsZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1TaHVmZmxlLXNodWZmbGVcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLVNodWZmbGUtY291bnRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0NvbnRpbnVlLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbnRpbnVlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5jb250aW51ZV0sXG4gICAgICBjb250ZW50OiAnQ29udGludWUnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImNvbnRpbnVlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUNvbnRyb2xQYW5lbC1Db250aW51ZS1jb250aW51ZVwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQ29udHJvbFBhbmVsLm1vZHVsZSc7XG5pbXBvcnQgU2V0dGluZ3MgZnJvbSAnLi9TZXR0aW5ncy9TZXR0aW5ncyc7XG5pbXBvcnQgQ29udGludWUgZnJvbSAnLi9Db250aW51ZS9Db250aW51ZSc7XG5pbXBvcnQgUmVzZXQgZnJvbSAnLi9SZXNldC9SZXNldCc7XG5pbXBvcnQgU2F2ZUdhbWUgZnJvbSAnLi9TYXZlR2FtZS9TYXZlR2FtZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbnRyb2xQYW5lbCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMucGFuZWxdLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBTZXR0aW5ncyh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBDb250aW51ZSh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBSZXNldCh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBTYXZlR2FtZSh7IHBhcmVudDogdGhpcyB9KSxcbiAgICBdKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJwYW5lbFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtcGFuZWxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1Jlc2V0Lm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlc2V0IGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5yZXNldF0sXG4gICAgICBjb250ZW50OiAnUmVzZXQnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInJlc2V0XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUNvbnRyb2xQYW5lbC1SZXNldC1yZXNldFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2F2ZUdhbWUubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2F2ZUdhbWUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNhdmVdLFxuICAgICAgY29udGVudDogJ1NhdmUgZ2FtZScsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2F2ZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtU2F2ZUdhbWUtc2F2ZVwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2V0dGluZ3MubW9kdWxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNldHRpbmdzIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zZXR0aW5nc10sXG4gICAgICBjb250ZW50OiAnU2V0dGluZ3MnLFxuICAgICAgYXR0cmlidXRlczogeyAnZGF0YS1idG4nOiAnYmFjay1idG4nIH0sXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4ge1xuICAgICAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICAgICAgY2xpY2sucGxheSgpO1xuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9TRVRUSU5HU2AsIGZyb206ICdJbmdhbWVTZXR0aW5ncycsIGV2ZW50IH0pO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzZXR0aW5nc1wiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtU2V0dGluZ3Mtc2V0dGluZ3NcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0NlbGwubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ2VsbCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuY2VsbF0sXG4gICAgICBjb250ZW50OiAnMCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiY2VsbFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1HYW1lR3JpZC1DZWxsLWNlbGxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0dhbWVHcmlkLm1vZHVsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgQ2VsbCBmcm9tICcuL0NlbGwvQ2VsbCc7XG5pbXBvcnQgY3JlYXRlR3JpZCBmcm9tICcuLi8uLi8uLi91dGlscy9jcmVhdGVHcmlkJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCBnYW1lTG9naWMgZnJvbSAnLi4vLi4vLi4vdXRpbHMvZ2FtZUxvZ2ljJztcbmltcG9ydCBlcmFzZVNvdW5kIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9kZXNlbGVjdC5tcDMnO1xuaW1wb3J0IHNodWZmbGVHcmlkVmFsdWVzIGZyb20gJy4uLy4uLy4uL3V0aWxzL3NodWZmbGVHcmlkVmFsdWVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgR2FtZUdyaWQgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmdyaWRdLFxuICAgICAgcGFyZW50LFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXIgPT09ICdPRkYnKSB7XG4gICAgICAgICAgICBjb25zdCBuZXdTdGF0ZSA9IHRoaXMuY2hlY2tVc2VyQ2xpY2soZXZlbnQpO1xuICAgICAgICAgICAgZGlzcGF0Y2goe1xuICAgICAgICAgICAgICB0eXBlOiAndXBkYXRlX0dBTUVTVEFURScsXG4gICAgICAgICAgICAgIGZyb206ICdHcmlkJyxcbiAgICAgICAgICAgICAgYWN0aW9uOiAnVXBkYXRlR3JpZCcsXG4gICAgICAgICAgICAgIG5ld1N0YXRlLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhhcHBTdG9yZS5nZXRTdGF0ZSgpKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5oYW5kbGVFcmFzZXJDbGljayhldmVudCk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFtcbiAgICAgIHRoaXMuaGFuZGxlQ2VsbENsaWNrLFxuICAgICAgdGhpcy5oYW5kbGVBZGRDZWxsc0luR3JpZCxcbiAgICAgIHRoaXMuaGFuZGxlVXNlUmV2ZXJ0LFxuICAgICAgdGhpcy5oYW5kbGVVc2VTaHVmZmxlLFxuICAgIF0pO1xuXG4gICAgdGhpcy5nZXRHcmlkKCk7XG4gIH1cblxuICBoYW5kbGVVc2VTaHVmZmxlID0gKHN0YXRlLCB7IGFjdGlvbiB9KSA9PiB7XG4gICAgaWYgKGFjdGlvbiA9PT0gJ1VzZVNodWZmbGUnKSB7XG4gICAgICBjb25zb2xlLmxvZygnaGFuZGxlVXNlU2h1ZmZsZScpO1xuICAgICAgWy4uLnRoaXMuY2hpbGRyZW5dLmZvckVhY2goKGUpID0+IGUucmVtb3ZlKCkpO1xuICAgICAgY29uc3QgZ3JpZCA9IHNodWZmbGVHcmlkVmFsdWVzKHN0YXRlLmdyaWQpO1xuICAgICAgZ3JpZC5mb3JFYWNoKChjKSA9PiAoYy5zZWxlY3RlZCA9IGZhbHNlKSk7XG4gICAgICBkaXNwYXRjaCh7XG4gICAgICAgIHR5cGU6ICdncmlkX1VQREFURScsXG4gICAgICAgIGZyb206ICdHcmlkJyxcbiAgICAgICAgYWN0aW9uOiAnR3JpZFVwZGF0ZVdpdGhTaHVmZmxlJyxcbiAgICAgICAgZ3JpZCxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgY2hpbGRyZW4gPSB0aGlzPy5jaGlsZHJlbjtcbiAgICAgIGNoaWxkcmVuLmZvckVhY2goKGMsIGkpID0+IHtcbiAgICAgICAgaWYgKCFncmlkW2ldLmFjdGl2ZSkgYy5zZXRDbGFzc2VzKCdpbmFjdGl2ZScpO1xuICAgICAgfSk7XG4gICAgfVxuICB9O1xuXG4gIGhhbmRsZVVzZVJldmVydCA9IChzdGF0ZSwgeyBhY3Rpb24gfSkgPT4ge1xuICAgIGlmIChhY3Rpb24gPT09ICdVc2VSZXZlcnQnKSB7XG4gICAgICBjb25zb2xlLmxvZygnaGFuZGxlVXNlUmV2ZXJ0Jyk7XG4gICAgICBbLi4udGhpcy5jaGlsZHJlbl0uZm9yRWFjaCgoZSkgPT4gZS5yZW1vdmUoKSk7XG4gICAgICBjb25zdCBncmlkID0gc3RhdGUuZ3JpZDtcbiAgICAgIGdyaWQuZm9yRWFjaCgoYykgPT4gKGMuc2VsZWN0ZWQgPSBmYWxzZSkpO1xuICAgICAgZGlzcGF0Y2goe1xuICAgICAgICB0eXBlOiAnZ3JpZF9VUERBVEUnLFxuICAgICAgICBmcm9tOiAnR3JpZCcsXG4gICAgICAgIGFjdGlvbjogJ0dyaWRVcGRhdGVXaXRoUmV2ZXJ0JyxcbiAgICAgICAgZ3JpZCxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgY2hpbGRyZW4gPSB0aGlzPy5jaGlsZHJlbjtcbiAgICAgIGNoaWxkcmVuLmZvckVhY2goKGMsIGkpID0+IHtcbiAgICAgICAgaWYgKCFncmlkW2ldLmFjdGl2ZSkgYy5zZXRDbGFzc2VzKCdpbmFjdGl2ZScpO1xuICAgICAgfSk7XG4gICAgfVxuICB9O1xuXG4gIGdldEdyaWQoKSB7XG4gICAgLy8gY29uc3QgZ3JpZCA9IGFwcFN0b3JlLmdldFN0YXRlKCkuZ3JpZDtcbiAgICAvLyBpZiAoZ3JpZC5sZW5ndGgpXG4gICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgIGNvbnNvbGUubG9nKCdPbmVVcGRhdGVHcmlkJyk7XG4gICAgY29uc3QgZ3JpZCA9IHN0YXRlLmdyaWQubGVuZ3RoID8gYXBwU3RvcmUuZ2V0U3RhdGUoKS5ncmlkIDogY3JlYXRlR3JpZCgpO1xuICAgIHRoaXMucmVuZGVyR3JpZChncmlkKTtcbiAgICBkaXNwYXRjaCh7XG4gICAgICB0eXBlOiAnZ3JpZF9DUkVBVEUnLFxuICAgICAgZnJvbTogJ0dyaWQnLFxuICAgICAgYWN0aW9uOiAnT25lVXBkYXRlR3JpZCcsXG4gICAgICBncmlkLFxuICAgIH0pO1xuICB9XG5cbiAgcmVuZGVyR3JpZChncmlkKSB7XG4gICAgdGhpcy5zZXRDaGlsZHJlbihcbiAgICAgIGdyaWQubWFwKCh7IHZhbHVlLCBpZCwgc2VsZWN0ZWQgfSkgPT4ge1xuICAgICAgICBjb25zdCBjZWxsID0gbmV3IENlbGwoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgICAgIGlmIChzZWxlY3RlZCkgY2VsbC5zZXRDbGFzc2VzKFsnc2VsZWN0ZWQnXSk7XG4gICAgICAgIGNlbGwuc2V0Q29udGVudCh2YWx1ZSk7XG4gICAgICAgIGNlbGwuc2V0SWQoaWQpO1xuICAgICAgICBjZWxsLmVsZW1lbnQuZGF0YXNldC5pZCA9IGlkO1xuICAgICAgICByZXR1cm4gY2VsbDtcbiAgICAgIH0pXG4gICAgKTtcbiAgICAvLyBkaXNwYXRjaCh7IHR5cGU6ICdncmlkX1VQREFURScsIGZyb206ICdHcmlkJywgZ3JpZCB9KTtcbiAgfVxuXG4gIGNoZWNrVXNlckNsaWNrKGV2ZW50KSB7XG4gICAgY29uc3QgY2VsbEVsZW1lbnQgPSBldmVudC50YXJnZXQuY2xvc2VzdCgnW2RhdGEtaWRdJyk7XG4gICAgaWYgKCFjZWxsRWxlbWVudCkgcmV0dXJuO1xuICAgIHJldHVybiBnYW1lTG9naWMoZXZlbnQsIGFwcFN0b3JlLmdldFN0YXRlKCkpO1xuICB9XG5cbiAgaGFuZGxlQ2VsbENsaWNrID0gKHN0YXRlLCB7IGZyb20gfSkgPT4ge1xuICAgIC8vIGNvbnN0IHRlc3QgPSB7Li4uc3RydWN0dXJlZENsb25lKHN0YXRlKX1cbiAgICAvLyBjb25zb2xlLmxvZyh0ZXN0KTtcblxuICAgIGlmIChmcm9tICE9PSAnR3JpZCcpIHJldHVybjtcblxuICAgIGNvbnN0IHsgZ3JpZCB9ID0gc3RhdGU7XG4gICAgaWYgKCFncmlkIHx8IGdyaWQubGVuZ3RoID09PSAwKSByZXR1cm47IC8vIDwtLS0g0LfQsNGJ0LjRgtCwINC+0YIg0L/Rg9GB0YLQvtCz0L4g0LPRgNC40LTQsFxuXG4gICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjZWxsLCBpKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gZ3JpZFtpXTtcbiAgICAgIGlmICghZGF0YSkgcmV0dXJuOyAvLyA8LS0tINC30LDRidC40YLQsFxuICAgICAgY2VsbC5zZXRDb250ZW50KGdyaWRbaV0udmFsdWUpO1xuXG4gICAgICBpZiAoIWdyaWRbaV0uYWN0aXZlKSB7XG4gICAgICAgIGNlbGwuc2V0Q2xhc3NlcygnaW5hY3RpdmUnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNlbGwucmVtb3ZlQ2xhc3NlcygnaW5hY3RpdmUnKTtcbiAgICAgIH1cblxuICAgICAgaWYgKGdyaWRbaV0uc2VsZWN0ZWQpIHtcbiAgICAgICAgY2VsbC5zZXRDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2VsbC5yZW1vdmVDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgfVxuICAgIH0pO1xuICB9O1xuXG4gIGhhbmRsZUFkZENlbGxzSW5HcmlkID0gKF8sIHsgZnJvbSwgYWN0aW9uLCBncmlkIH0pID0+IHtcbiAgICBpZiAoXG4gICAgICBmcm9tID09PSAnQWRkJyB8fFxuICAgICAgYWN0aW9uID09PSAnR3JpZFVwZGF0ZVdpdGhSZXZlcnQnIHx8XG4gICAgICBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFNodWZmbGUnXG4gICAgKSB7XG4gICAgICB0aGlzLnJvb3Quc2V0Q2xhc3NlcygnYmxvY2tlZCcpO1xuICAgICAgY29uc3QgbmV3SW5kZXhlcyA9IGdyaWRcbiAgICAgICAgLm1hcCgoZSwgaSkgPT4gKCF0aGlzLmNoaWxkcmVuW2ldID8gaSA6IG51bGwpKVxuICAgICAgICAuZmlsdGVyKChpKSA9PiBpICE9PSBudWxsKTtcblxuICAgICAgaWYgKG5ld0luZGV4ZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYWRkTmV4dCA9ICgpID0+IHtcbiAgICAgICAgY29uc3QgaSA9IG5ld0luZGV4ZXMuc2hpZnQoKTtcbiAgICAgICAgaWYgKGkgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZGF0YSA9IGdyaWRbaV07XG4gICAgICAgIGlmICghZGF0YSkge1xuICAgICAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGNlbGwgPSBuZXcgQ2VsbCh7IHBhcmVudDogdGhpcyB9KTtcbiAgICAgICAgY2VsbC5zZXRDb250ZW50KGRhdGEudmFsdWUpO1xuICAgICAgICBjZWxsLnNldElkKGRhdGEuaWQpO1xuICAgICAgICBjZWxsLmVsZW1lbnQuZGF0YXNldC5pZCA9IGRhdGEuaWQ7XG5cbiAgICAgICAgdGhpcy5zZXRDaGlsZHJlbihbY2VsbF0pO1xuXG4gICAgICAgIGlmIChcbiAgICAgICAgICBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFJldmVydCcgfHxcbiAgICAgICAgICBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFNodWZmbGUnXG4gICAgICAgICkge1xuICAgICAgICAgIGFkZE5leHQoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzZXRUaW1lb3V0KGFkZE5leHQsIDEwKTtcbiAgICAgICAgfVxuICAgICAgfTtcblxuICAgICAgYWRkTmV4dCgpO1xuICAgIH1cbiAgfTtcblxuICBoYW5kbGVFcmFzZXJDbGljayA9IChldmVudCkgPT4ge1xuICAgIGNvbnN0IGNlbGxFbGVtZW50ID0gZXZlbnQudGFyZ2V0LmNsb3Nlc3QoJ1tkYXRhLWlkXScpO1xuICAgIGlmICghY2VsbEVsZW1lbnQpIHJldHVybjsgLy8g0LfQsNGJ0LjRgtCwXG5cbiAgICBjb25zdCBjZWxsSWQgPSBjZWxsRWxlbWVudC5kYXRhc2V0LmlkO1xuICAgIGNvbnN0IGdyaWQgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQ7XG4gICAgY29uc3QgY2VsbEluR3JpZCA9IGdyaWQuZmluZCgoYykgPT4gU3RyaW5nKGMuaWQpID09PSBTdHJpbmcoY2VsbElkKSk7XG4gICAgaWYgKCFjZWxsSW5HcmlkKSByZXR1cm47IC8vINC30LDRidC40YLQsCDQvtGCIG51bGxcblxuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpbyhlcmFzZVNvdW5kKTtcbiAgICAgIGF1ZGlvLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuXG4gICAgY2VsbEluR3JpZC52YWx1ZSA9ICcnO1xuICAgIGNlbGxJbkdyaWQuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgICBjZWxsSW5HcmlkLmFjdGl2ZSA9IGZhbHNlO1xuXG4gICAgZGlzcGF0Y2goe1xuICAgICAgdHlwZTogJ0VSQVNFUl9VU0UnLFxuICAgICAgZnJvbTogJ0VyYXNlcicsXG4gICAgfSk7XG5cbiAgICBkaXNwYXRjaCh7XG4gICAgICB0eXBlOiAnZ3JpZF9VUERBVEUnLFxuICAgICAgZnJvbTogJ0dyaWQnLFxuICAgICAgYWN0aW9uOiAnVXBkYXRlRXJhc2VDb3VudCcsXG4gICAgICBncmlkLFxuICAgIH0pO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiZ3JpZFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1HYW1lR3JpZC1ncmlkXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9HYW1lU2NyZWVuLm1vZHVsZSc7XG5pbXBvcnQgQXNzaXN0UGFuZWwgZnJvbSAnLi9Bc3Npc3RQYW5lbC9Bc3Npc3RQYW5lbCc7XG5pbXBvcnQgQ29udHJvbFBhbmVsIGZyb20gJy4vQ29udHJvbFBhbmVsL0NvbnRyb2xQYW5lbCc7XG5pbXBvcnQgSW5mb1BhbmVsIGZyb20gJy4vSW5mb1BhbmVsL0luZm9QYW5lbCc7XG5pbXBvcnQgR2FtZUdyaWQgZnJvbSAnLi9HYW1lR3JpZC9HYW1lR3JpZCc7XG5pbXBvcnQgQmFjayBmcm9tICcuLi9CYWNrL0JhY2snO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBHYW1lU2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW4ubGVuZ3RoID0gMDtcblxuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgbmV3IEluZm9QYW5lbCh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBDb250cm9sUGFuZWwoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgQXNzaXN0UGFuZWwoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgR2FtZUdyaWQoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgQmFjayh7IHBhcmVudDogdGhpcyB9KSxcbiAgICBdKTtcbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLXNjcmVlblwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vSW5mb1BhbmVsLm1vZHVsZSc7XG5pbXBvcnQgTW9kZSBmcm9tICcuL01vZGUvTW9kZSc7XG5pbXBvcnQgUG9pbnRzIGZyb20gJy4vU2NvcmUvU2NvcmUnO1xuaW1wb3J0IFRpbWVyIGZyb20gJy4vVGltZXIvVGltZXInO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBJbmZvUGFuZWwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnBhbmVsXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBuZXcgTW9kZSh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBQb2ludHMoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgVGltZXIoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicGFuZWxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tSW5mb1BhbmVsLXBhbmVsXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9Nb2RlLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE1vZGUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLm1vZGVdLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5nYW1lTW9kZSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJtb2RlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1Nb2RlLW1vZGVcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1Njb3JlLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNjb3JlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY29yZV0sXG4gICAgICBjb250ZW50OiBgJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnNjb3JlfS8xMDBgLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlQ2hlY2tTY29yZV0pO1xuICB9XG5cbiAgaGFuZGxlQ2hlY2tTY29yZSA9IChzdGF0ZSwgeyBmcm9tIH0pID0+IHtcbiAgICBpZiAoZnJvbSAhPT0gJ0dyaWQnKSByZXR1cm47XG4gICAgdGhpcy5zZXRDb250ZW50KGAke2FwcFN0b3JlLmdldFN0YXRlKCkuc2NvcmV9LzEwMGApO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJwb2ludHNcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tSW5mb1BhbmVsLVNjb3JlLXBvaW50c1wifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vVGltZXIubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGltZXIgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnRpbWVyXSxcbiAgICAgIGNvbnRlbnQ6ICcwMDowMCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVTdG9yZVVwZGF0ZV0pO1xuXG4gICAgY29uc3QgeyB0aW1lID0gMCwgc2NyZWVuIH0gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgIHRoaXMudXBkYXRlRGlzcGxheSh0aW1lKTtcbiAgICBpZiAoc2NyZWVuID09PSAnR0FNRScpIHRoaXMuc3RhcnRUaW1lcigpO1xuICB9XG5cbiAgaGFuZGxlU3RvcmVVcGRhdGUgPSAoc3RhdGUpID0+IHtcbiAgICBjb25zdCB7IHNjcmVlbiwgdGltZSA9IDAgfSA9IHN0YXRlO1xuICAgIHRoaXMudXBkYXRlRGlzcGxheSh0aW1lKTtcbiAgICBpZiAoc2NyZWVuID09PSAnR0FNRScpIHtcbiAgICAgIGlmICghdGhpcy50aW1lcikgdGhpcy5zdGFydFRpbWVyKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICh0aGlzLnRpbWVyKSB0aGlzLnN0b3BUaW1lcigpO1xuICAgIH1cbiAgfTtcblxuICB1cGRhdGVEaXNwbGF5KHNlY29uZHMgPSAwKSB7XG4gICAgaWYgKCF0aGlzLmVsZW1lbnQpIHJldHVybjsgLy8g0Y3Qu9C10LzQtdC90YIg0YPQttC1INGD0LTQsNC70ZHQvSwg0L/RgNC+0YHRgtC+INCy0YvRhdC+0LTQuNC8XG4gICAgY29uc3QgbSA9IFN0cmluZyhNYXRoLmZsb29yKHNlY29uZHMgLyA2MCkpLnBhZFN0YXJ0KDIsICcwJyk7XG4gICAgY29uc3QgcyA9IFN0cmluZyhzZWNvbmRzICUgNjApLnBhZFN0YXJ0KDIsICcwJyk7XG4gICAgdGhpcy5zZXRDb250ZW50KGAke219OiR7c31gKTtcbiAgfVxuXG4gIHN0YXJ0VGltZXIoKSB7XG4gICAgdGhpcy5zdG9wVGltZXIoKTtcbiAgICB0aGlzLnRpbWVyID0gc2V0SW50ZXJ2YWwoKGV2ZW50KSA9PiB7XG4gICAgICBkaXNwYXRjaCh7IHR5cGU6ICd0aW1lcl9USUNLJywgZnJvbTogJ1RpbWVyJywgZXZlbnQgfSk7XG4gICAgfSwgMTAwMCk7XG4gIH1cblxuICBzdG9wVGltZXIoKSB7XG4gICAgaWYgKHRoaXMudGltZXIpIHtcbiAgICAgIGNsZWFySW50ZXJ2YWwodGhpcy50aW1lcik7XG4gICAgICB0aGlzLnRpbWVyID0gbnVsbDtcbiAgICB9XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkodGhpcy51bnN1YnNjcmliZXMpKSB7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcy5mb3JFYWNoKCh1KSA9PiB0eXBlb2YgdSA9PT0gJ2Z1bmN0aW9uJyAmJiB1KCkpO1xuICAgIH0gZWxzZSBpZiAodHlwZW9mIHRoaXMudW5zdWJzY3JpYmVzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcygpO1xuICAgIH1cbiAgICB0aGlzLnN0b3BUaW1lcigpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInRpbWVyXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1UaW1lci10aW1lclwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vUmVzdWx0c1NjcmVlbi5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZXN1bHRzU2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIC8vIHRoaXMuc2V0Q2hpbGRyZW4oW25ldyBTdGFydFNjcmVlbih7IHBhcmVudDogdGhpcyB9KV0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNjcmVlblwiOlwic3JjLWNvbXBvbmVudHMtUmVzdWx0c1NjcmVlbi1zY3JlZW5cIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IFRpdGxlIGZyb20gJy4uL1RpdGxlL1RpdGxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TZXR0aW5nc1NjcmVlbi5tb2R1bGUnO1xuaW1wb3J0IEJhY2sgZnJvbSAnLi4vQmFjay9CYWNrJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi9jb3JlL2FwcFN0b3JlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2V0dGluZ3NTY3JlZW4gZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW1xuICAgICAgdGhpcy5oYW5kbGVDaGFuZ2VTb3VuZCxcbiAgICAgIHRoaXMuaGFuZGxlQ2hhbmdlVGhlbWUsXG4gICAgXSk7XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnN0IHNvdW5kID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgU09VTkQ6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZH1gLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT5cbiAgICAgICAgICBkaXNwYXRjaCh7XG4gICAgICAgICAgICB0eXBlOiBgc291bmRfVE9HR0xFYCxcbiAgICAgICAgICAgIGZyb206ICdTZXR0aW5nc1NvdW5kJyxcbiAgICAgICAgICAgIGV2ZW50LFxuICAgICAgICAgIH0pLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IHRoZW1lID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgVEhFTUU6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS50aGVtZX1gLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT5cbiAgICAgICAgICBkaXNwYXRjaCh7XG4gICAgICAgICAgICB0eXBlOiBgdGhlbWVfVE9HR0xFYCxcbiAgICAgICAgICAgIGZyb206ICdTZXR0aW5nc1RoZW1lJyxcbiAgICAgICAgICAgIGV2ZW50LFxuICAgICAgICAgIH0pLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgY29udGFpbmVyLnNldENoaWxkcmVuKFtzb3VuZCwgdGhlbWVdKSxcbiAgICAgIG5ldyBCYWNrKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgIF0pO1xuICB9XG5cbiAgaGFuZGxlQ2hhbmdlU291bmQoXywgeyBmcm9tLCBldmVudCB9ID0ge30pIHtcbiAgICBpZiAoZnJvbSA9PT0gJ1NldHRpbmdzU291bmQnKSB7XG4gICAgICBldmVudC50YXJnZXQudGV4dENvbnRlbnQgPSBgU09VTkQ6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZH1gO1xuICAgIH1cbiAgfVxuXG4gIGhhbmRsZUNoYW5nZVRoZW1lKF8sIHsgZnJvbSwgZXZlbnQgfSA9IHt9KSB7XG4gICAgaWYgKGZyb20gPT09ICdTZXR0aW5nc1RoZW1lJykge1xuICAgICAgZXZlbnQudGFyZ2V0LnRleHRDb250ZW50ID0gYFRIRU1FOiAke2FwcFN0b3JlLmdldFN0YXRlKCkudGhlbWV9YDtcbiAgICAgIGNvbnN0IGN1cnJlbnQgPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuZ2V0QXR0cmlidXRlKCdkYXRhLXRoZW1lJyk7XG4gICAgICBpZiAoY3VycmVudCA9PT0gJ2RhcmsnKSB7XG4gICAgICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zZXRBdHRyaWJ1dGUoJ2RhdGEtdGhlbWUnLCAnbGlnaHQnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zZXRBdHRyaWJ1dGUoJ2RhdGEtdGhlbWUnLCAnZGFyaycpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLVNldHRpbmdzU2NyZWVuLXNjcmVlblwiLFwiY29udGFpbmVyXCI6XCJzcmMtY29tcG9uZW50cy1TZXR0aW5nc1NjcmVlbi1jb250YWluZXJcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IFRpdGxlIGZyb20gJy4uL1RpdGxlL1RpdGxlJztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TdGFydFNjcmVlbi5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHsgY29uc3RhbnRzIH0gZnJvbSAnLi4vLi4vY29uc3RhbnRzL2dhbWVDb25zdGFudHMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTdGFydFNjcmVlbiBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHtcbiAgICAgIC4uLnByb3BzLFxuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgIH0pO1xuXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVDaGFuZ2VHYW1lTW9kZV0pO1xuXG4gICAgY29uc3QgdHJlZSA9IHRoaXMucmVuZGVyKCk7XG4gICAgdGhpcy5zZXRDaGlsZHJlbih0cmVlKTtcbiAgfVxuXG4gIC8vIC0tLSBSRU5ERVIgUk9PVCAtLS1cbiAgcmVuZGVyKCkge1xuICAgIGNvbnN0IHRpdGxlID0gdGhpcy5yZW5kZXJUaXRsZSgpO1xuICAgIGNvbnN0IG1lbnUgPSB0aGlzLnJlbmRlck1lbnUoKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKHRpdGxlLCBtZW51KTtcbiAgICByZXR1cm4gW3RpdGxlLCBtZW51XTtcbiAgfVxuXG4gIC8vIC0tLSBUSVRMRSBTRUNUSU9OIC0tLVxuICByZW5kZXJUaXRsZSgpIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCB0aXRsZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDEnLFxuICAgICAgY29udGVudDogYFBhaXIgJ2VtIFVwYCxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgY29uc3QgbGluayA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdhJyxcbiAgICAgIGhyZWY6ICdodHRwczovL2dpdGh1Yi5jb20vUGVjY29wYScsXG4gICAgICBhdHRyaWJ1dGVzOiB7IHRhcmdldDogJ19ibGFuaycgfSxcbiAgICAgIGNvbnRlbnQ6ICdieSBQZWNjb3BhJyxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgY29udGFpbmVyLnNldENoaWxkcmVuKFt0aXRsZSwgbGlua10pO1xuXG4gICAgcmV0dXJuIGNvbnRhaW5lcjtcbiAgfVxuXG4gIC8vIC0tLSBNRU5VIFNFQ1RJT04gLS0tXG4gIHJlbmRlck1lbnUoKSB7XG4gICAgY29uc3QgY29udGFpbmVyID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgLy8gUkVTVU1FIEdBTUVcbiAgICB0aGlzLnJlc3VtZUdhbWUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBSRVNVTUVgLFxuICAgICAgY2xhc3NlczogYXBwU3RvcmUuZ2V0U3RhdGUoKS50aW1lID8gW10gOiBzdHlsZXMuZGlzYWJsZWQsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IHRoaXMub25SZXN1bWVDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIE5FVyBHQU1FXG4gICAgY29uc3QgbmV3R2FtZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYE5FVyBHQU1FYCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vbk5ld0dhbWVDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIENPTlRJTlVFIEdBTUVcbiAgICBjb25zdCBjb250aW51ZUdhbWUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBDT05USU5VRWAsXG4gICAgICBjbGFzc2VzOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmhhc1NhdmUgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vbkNvbnRpbnVlQ2xpY2ssXG4gICAgICB9LFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICAvLyBHQU1FIFNFVFRJTkdTXG4gICAgY29uc3QgZ2FtZVNldHRpbmdzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgU0VUVElOR1NgLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiB0aGlzLm9uU2V0dGluZ3NDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIEdBTUUgUkVTVUxUU1xuICAgIGNvbnN0IGdhbWVSZXN1bHRzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgUkVTVUxUU2AsXG4gICAgICBjbGFzc2VzOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmhhc1Jlc3VsdHMgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vblJlc3VsdHNDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIEdBTUUgTU9ERSBTV0lUQ0hFUlxuICAgIHRoaXMuZ2FtZU1vZGUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZU1vZGUsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IHRoaXMub25DaGFuZ2VNb2RlQ2xpY2ssXG4gICAgICB9LFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBjaGlsZHJlbiA9IFtcbiAgICAgIHRoaXMucmVzdW1lR2FtZSxcbiAgICAgIG5ld0dhbWUsXG4gICAgICBjb250aW51ZUdhbWUsXG4gICAgICB0aGlzLmdhbWVNb2RlLFxuICAgICAgZ2FtZVNldHRpbmdzLFxuICAgICAgZ2FtZVJlc3VsdHMsXG4gICAgXTtcblxuICAgIGNvbnRhaW5lci5zZXRDaGlsZHJlbihjaGlsZHJlbik7XG5cbiAgICByZXR1cm4gY29udGFpbmVyO1xuICB9XG5cbiAgLy8gLS0tIEhBTkRMRVJTIC0tLVxuICBvblJlc3VtZUNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnUmVzdW1lR2FtZUJ0bicsIGV2ZW50IH0pO1xuICB9O1xuXG4gIG9uTmV3R2FtZUNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2h1ZmZsZV9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHJldmVydF9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYGdyaWRfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0blJlc2V0JywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NvcmVfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHRpbWVyX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG4nLCBldmVudCB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBlcmFzZXJfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgYWRkTnVtc19SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuJywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICB9O1xuXG4gIG9uQ29udGludWVDbGljayA9IChldmVudCkgPT4ge1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9HQU1FYCwgZnJvbTogJ0NvbnRpbnVlQnRuJywgZXZlbnQgfSk7XG4gIH07XG5cbiAgb25TZXR0aW5nc0NsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX1NFVFRJTkdTYCwgZnJvbTogJ1NldHRpbmdzQnRuJywgZXZlbnQgfSk7XG4gIH07XG5cbiAgb25SZXN1bHRzQ2xpY2sgPSAoZXZlbnQpID0+IHtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fUkVTVUxUU2AsIGZyb206ICdSZXN1bHRzQnRuJywgZXZlbnQgfSk7XG4gIH07XG5cbiAgb25DaGFuZ2VNb2RlQ2xpY2sgPSAoZXZlbnQpID0+IHtcbiAgICBjb25zdCBtb2RlcyA9IGNvbnN0YW50cy5tb2RlcztcbiAgICBjb25zdCBjdXJyZW50TW9kZSA9IGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZU1vZGU7XG4gICAgY29uc3QgbmV4dE1vZGUgPSBtb2Rlc1sobW9kZXMuaW5kZXhPZihjdXJyZW50TW9kZSkgKyAxKSAlIG1vZGVzLmxlbmd0aF07XG5cbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBncmlkX1JFU0VUYCwgZnJvbTogJ0dhbWVNb2RlQnRuJywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NvcmVfUkVTRVRgLCBmcm9tOiAnR2FtZU1vZGVCdG4nLCBldmVudCB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGB0aW1lcl9SRVNFVGAsIGZyb206ICdHYW1lTW9kZUJ0bicsIGV2ZW50IH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYGdhbWVNb2RlXyR7bmV4dE1vZGV9YCwgZnJvbTogJ0dhbWVNb2RlQnRuJywgZXZlbnQgfSk7XG4gIH07XG5cbiAgLy8gLS0tIFNUT1JFIENIQU5HRSAtLS1cbiAgaGFuZGxlQ2hhbmdlR2FtZU1vZGUgPSAoeyBnYW1lTW9kZSB9LCB7IGZyb20sIGV2ZW50IH0pID0+IHtcbiAgICBpZiAoZnJvbSAhPT0gJ0dhbWVNb2RlQnRuJyB8fCAhZXZlbnQpIHJldHVybjtcblxuICAgIGlmIChjb25zdGFudHMubW9kZXMuaW5jbHVkZXMoZXZlbnQudGFyZ2V0LnRleHRDb250ZW50KSkge1xuICAgICAgZXZlbnQudGFyZ2V0LnRleHRDb250ZW50ID0gZ2FtZU1vZGU7XG4gICAgfVxuXG4gICAgdGhpcy5yZXN1bWVHYW1lLnNldENsYXNzZXMoYXBwU3RvcmUuZ2V0U3RhdGUoKS50aW1lID8gW10gOiBzdHlsZXMuZGlzYWJsZWQpO1xuICB9O1xuXG4gIC8vIC0tLSBDTEVBTlVQIC0tLVxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuXG4gICAgLy8g0YPQtNCw0LvRj9C10Lwg0LLRgdC10YUg0LTQtdGC0LXQuVxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGMpID0+IGMucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1zY3JlZW5cIixcImNvbnRhaW5lclwiOlwic3JjLWNvbXBvbmVudHMtU3RhcnRTY3JlZW4tY29udGFpbmVyXCIsXCJkaXNhYmxlZFwiOlwic3JjLWNvbXBvbmVudHMtU3RhcnRTY3JlZW4tZGlzYWJsZWRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlIGZyb20gJy4vVGl0bGUubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGl0bGUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcih7XG4gICAgICBjbGFzc2VzOiBzdHlsZVtwcm9wcy5lbGVtZW50XSxcbiAgICAgIC4uLnByb3BzLFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImgxXCI6XCJzcmMtY29tcG9uZW50cy1UaXRsZS1oMVwiLFwiaDJcIjpcInNyYy1jb21wb25lbnRzLVRpdGxlLWgyXCJ9OyIsImV4cG9ydCBjb25zdCBjb25zdGFudHMgPSB7XG4gIG1vZGVzOiBbJ0NMQVNTSUMnLCAnUkFORE9NJywgJ0NIQU9USUMnXSxcbiAgY2xhc3NpY0dyaWQ6IFtcbiAgICAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5LCAxLCAxLCAxLCAyLCAxLCAzLCAxLCA0LCAxLCA1LCAxLCA2LCAxLCA3LCAxLCA4LFxuICAgIDEsIDksXG4gIF0sXG59O1xuIiwiZXhwb3J0IGRlZmF1bHQgY2xhc3MgQmFzZUNvbXBvbmVudCB7XG4gICNlbGVtZW50ID0gbnVsbDtcbiAgI2NoaWxkcmVuID0gW107XG4gICNwYXJlbnQgPSBudWxsO1xuICAjbGlzdGVuZXJzID0gW107XG5cbiAgY29uc3RydWN0b3IoeyBlbGVtZW50LCBuYW1lc3BhY2UsIHBhcmVudCwgLi4ucmVzdCB9KSB7XG4gICAgaWYgKCFlbGVtZW50KSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ1Byb3ZpZGUgYSB2YWxpZCBgZWxlbWVudGAuJyk7XG4gICAgfVxuXG4gICAgdGhpcy5jcmVhdGVFbGVtZW50KGVsZW1lbnQsIG5hbWVzcGFjZSk7XG4gICAgaWYgKHBhcmVudCkgdGhpcy4jcGFyZW50ID0gcGFyZW50O1xuXG4gICAgLy8g0JDQstGC0L7QvNCw0YLQuNGH0LXRgdC60LjQuSDQstGL0LfQvtCyIHNldFgg0LTQu9GPIHByb3BzXG4gICAgT2JqZWN0LmVudHJpZXMocmVzdCkuZm9yRWFjaCgoW2tleSwgdmFsdWVdKSA9PiB7XG4gICAgICBjb25zdCBtZXRob2QgPSBgc2V0JHtrZXlbMF0udG9VcHBlckNhc2UoKX0ke2tleS5zbGljZSgxKX1gO1xuICAgICAgaWYgKHR5cGVvZiB0aGlzW21ldGhvZF0gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgdGhpc1ttZXRob2RdKHZhbHVlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIC8vID09PSBHRVRURVJTID09PVxuICBnZXQgZWxlbWVudCgpIHtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuICBnZXQgY2hpbGRyZW4oKSB7XG4gICAgcmV0dXJuIHRoaXMuI2NoaWxkcmVuO1xuICB9XG4gIGdldCBwYXJlbnQoKSB7XG4gICAgcmV0dXJuIHRoaXMuI3BhcmVudDtcbiAgfVxuICBnZXQgcm9vdCgpIHtcbiAgICByZXR1cm4gdGhpcy4jcGFyZW50ID8gdGhpcy4jcGFyZW50LnJvb3QgOiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENSRUFUSU9OID09PVxuICBjcmVhdGVFbGVtZW50KGVsZW1lbnQsIG5hbWVzcGFjZSkge1xuICAgIHRoaXMuI2VsZW1lbnQgPSBuYW1lc3BhY2VcbiAgICAgID8gZG9jdW1lbnQuY3JlYXRlRWxlbWVudE5TKG5hbWVzcGFjZSwgZWxlbWVudClcbiAgICAgIDogZG9jdW1lbnQuY3JlYXRlRWxlbWVudChlbGVtZW50KTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIC8vID09PSBMSVNURU5FUlMgPT09XG4gIHNldExpc3RlbmVycyhsaXN0ZW5lcnMpIHtcbiAgICBjb25zdCBlbnRyaWVzID0gT2JqZWN0LmVudHJpZXMobGlzdGVuZXJzKTtcbiAgICBlbnRyaWVzLmZvckVhY2goKFtldmVudCwgaGFuZGxlcl0pID0+IHtcbiAgICAgIHRoaXMuI2VsZW1lbnQ/LmFkZEV2ZW50TGlzdGVuZXIoZXZlbnQsIGhhbmRsZXIpO1xuICAgICAgdGhpcy4jbGlzdGVuZXJzLnB1c2goeyBldmVudCwgaGFuZGxlciB9KTtcbiAgICB9KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHJlbW92ZUxpc3RlbmVycygpIHtcbiAgICB0aGlzLiNsaXN0ZW5lcnMuZm9yRWFjaCgoeyBldmVudCwgaGFuZGxlciB9KSA9PlxuICAgICAgdGhpcy4jZWxlbWVudD8ucmVtb3ZlRXZlbnRMaXN0ZW5lcihldmVudCwgaGFuZGxlcilcbiAgICApO1xuICAgIHRoaXMuI2xpc3RlbmVycyA9IFtdO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENMQVNTRVMgPT09XG4gIHNldENsYXNzZXMoY2xhc3Nlcykge1xuICAgIHRoaXMuI2VsZW1lbnQ/LmNsYXNzTGlzdC5hZGQoLi4udGhpcy4jbm9ybWFsaXplQXJyYXkoY2xhc3NlcykpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlQ2xhc3NlcyhjbGFzc2VzKSB7XG4gICAgdGhpcy4jZWxlbWVudD8uY2xhc3NMaXN0LnJlbW92ZSguLi50aGlzLiNub3JtYWxpemVBcnJheShjbGFzc2VzKSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB0b2dnbGVDbGFzc2VzKGNsYXNzZXMpIHtcbiAgICB0aGlzLiNub3JtYWxpemVBcnJheShjbGFzc2VzKS5mb3JFYWNoKChjbHMpID0+IHtcbiAgICAgIHRoaXMuI2VsZW1lbnQ/LmNsYXNzTGlzdC50b2dnbGUoY2xzKTtcbiAgICB9KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBBVFRSSUJVVEVTID09PVxuICBzZXRBdHRyaWJ1dGVzKGF0dHJpYnV0ZXMpIHtcbiAgICBpZiAoIWF0dHJpYnV0ZXMpIHJldHVybiB0aGlzO1xuICAgIE9iamVjdC5lbnRyaWVzKGF0dHJpYnV0ZXMpLmZvckVhY2goKFtrZXksIHZhbHVlXSkgPT4ge1xuICAgICAgaWYgKHZhbHVlID09PSBmYWxzZSB8fCB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIHRoaXMuI2VsZW1lbnQucmVtb3ZlQXR0cmlidXRlKGtleSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLiNlbGVtZW50LnNldEF0dHJpYnV0ZShrZXksIHZhbHVlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBDSElMRFJFTiA9PT1cbiAgc2V0Q2hpbGRyZW4oY2hpbGRyZW4pIHtcbiAgICBjb25zdCBmcmFnbWVudCA9IGRvY3VtZW50LmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKTtcbiAgICBjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4ge1xuICAgICAgZnJhZ21lbnQuYXBwZW5kQ2hpbGQoY2hpbGQuZWxlbWVudCk7XG4gICAgICB0aGlzLiNjaGlsZHJlbi5wdXNoKGNoaWxkKTtcbiAgICAgIGNoaWxkLiNwYXJlbnQgPSB0aGlzO1xuICAgIH0pO1xuICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kQ2hpbGQoZnJhZ21lbnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgc2V0Q2hpbGQoY2hpbGQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmFwcGVuZChjaGlsZC5lbGVtZW50KTtcbiAgICB0aGlzLiNjaGlsZHJlbi5wdXNoKGNoaWxkKTtcbiAgICBjaGlsZC4jcGFyZW50ID0gdGhpcztcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHJlbW92ZUNoaWxkKGNoaWxkKSB7XG4gICAgY29uc3QgaW5kZXggPSB0aGlzLiNjaGlsZHJlbi5pbmRleE9mKGNoaWxkKTtcbiAgICBpZiAoaW5kZXggIT09IC0xKSB7XG4gICAgICBjaGlsZC5yZW1vdmUoKTtcbiAgICAgIHRoaXMuI2NoaWxkcmVuLnNwbGljZShpbmRleCwgMSk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENPTlRFTlQgPT09XG4gIHNldENvbnRlbnQoY29udGVudCkge1xuICAgIGlmICh0eXBlb2YgY29udGVudCA9PT0gJ3N0cmluZycgfHwgdHlwZW9mIGNvbnRlbnQgPT09ICdudW1iZXInKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LnRleHRDb250ZW50ID0gY29udGVudDtcbiAgICB9IGVsc2UgaWYgKGNvbnRlbnQgaW5zdGFuY2VvZiBOb2RlKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LnRleHRDb250ZW50ID0gJyc7XG4gICAgICB0aGlzLiNlbGVtZW50LmFwcGVuZENoaWxkKGNvbnRlbnQpO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBTSE9SVENVVCBTRVRURVJTID09PVxuICBzZXRJZChpZCkge1xuICAgIHRoaXMuI2VsZW1lbnQuaWQgPSBpZDtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRUaXRsZSh0aXRsZSkge1xuICAgIHRoaXMuI2VsZW1lbnQudGl0bGUgPSB0aXRsZTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRTcmMoc3JjKSB7XG4gICAgdGhpcy4jZWxlbWVudC5zcmMgPSBzcmM7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0SHJlZihocmVmKSB7XG4gICAgdGhpcy4jZWxlbWVudC5ocmVmID0gaHJlZjtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRUeXBlKHR5cGUpIHtcbiAgICB0aGlzLiNlbGVtZW50LnR5cGUgPSB0eXBlO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldEFsdChhbHQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmFsdCA9IGFsdDtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXROYW1lKG5hbWUpIHtcbiAgICB0aGlzLiNlbGVtZW50Lm5hbWUgPSBuYW1lO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFBsYWNlaG9sZGVyKHApIHtcbiAgICB0aGlzLiNlbGVtZW50LnBsYWNlaG9sZGVyID0gcDtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBTRUFSQ0ggPT09XG4gIGZpbmRQYXJlbnQoY2xhc3NOYW1lKSB7XG4gICAgbGV0IGN1cnJlbnQgPSB0aGlzLnBhcmVudDtcbiAgICB3aGlsZSAoY3VycmVudCkge1xuICAgICAgaWYgKGN1cnJlbnQuY29uc3RydWN0b3IubmFtZSA9PT0gY2xhc3NOYW1lKSByZXR1cm4gY3VycmVudDtcbiAgICAgIGN1cnJlbnQgPSBjdXJyZW50LnBhcmVudDtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBmaW5kQ2hpbGQoY2xhc3NOYW1lKSB7XG4gICAgZm9yIChjb25zdCBjaGlsZCBvZiB0aGlzLiNjaGlsZHJlbikge1xuICAgICAgaWYgKGNoaWxkLmNvbnN0cnVjdG9yLm5hbWUgPT09IGNsYXNzTmFtZSkgcmV0dXJuIGNoaWxkO1xuICAgICAgY29uc3QgZm91bmQgPSBjaGlsZC5maW5kQ2hpbGQoY2xhc3NOYW1lKTtcbiAgICAgIGlmIChmb3VuZCkgcmV0dXJuIGZvdW5kO1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIC8vID09PSBMSUZFQ1lDTEUgPT09XG4gIG9uTW91bnQoKSB7fVxuICBvblVubW91bnQoKSB7fVxuXG4gIHJlbW92ZSgpIHtcbiAgICAvLyAxLiDQo9C00LDQu9GP0LXQvCDRgdC70YPRiNCw0YLQtdC70LhcbiAgICB0aGlzLnJlbW92ZUxpc3RlbmVycygpO1xuXG4gICAgLy8gMi4g0KHQvdC40LzQsNC10Lwg0L/QvtC00L/QuNGB0LrQuCDQvtGCIFN0b3JlXG4gICAgaWYgKEFycmF5LmlzQXJyYXkodGhpcy51bnN1YnNjcmliZXMpKSB7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcy5mb3JFYWNoKCh1KSA9PiB0eXBlb2YgdSA9PT0gJ2Z1bmN0aW9uJyAmJiB1KCkpO1xuICAgICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuICAgIH1cblxuICAgIC8vIDMuINCj0LTQsNC70Y/QtdC8INC00LXRgtC10Lkg0JTQniDRg9C00LDQu9C10L3QuNGPIERPTVxuICAgIGNvbnN0IGNoaWxkcmVuID0gWy4uLnRoaXMuY2hpbGRyZW5dOyAvLyDRh9C10YDQtdC3INC/0YPQsdC70LjRh9C90YvQuSDQs9C10YLRgtC10YBcbiAgICB0aGlzLiNjaGlsZHJlbiA9IFtdO1xuICAgIGNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG5cbiAgICAvLyA0LiDQldC00LjQvdGB0YLQstC10L3QvdGL0Lkg0LLRi9C30L7QsiBvblVubW91bnQoKVxuICAgIHRoaXMub25Vbm1vdW50Py4oKTtcblxuICAgIC8vIDUuINCj0LTQsNC70Y/QtdC8IERPTVxuICAgIGlmICh0aGlzLiNlbGVtZW50Py5wYXJlbnROb2RlKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQodGhpcy4jZWxlbWVudCk7XG4gICAgfVxuXG4gICAgLy8gNi4g0KPQtNCw0LvRj9C10Lwg0YHQtdCx0Y8g0LjQtyDRgNC+0LTQuNGC0LXQu9GPXG4gICAgaWYgKHRoaXMuI3BhcmVudCkge1xuICAgICAgY29uc3QgaW5kZXggPSB0aGlzLiNwYXJlbnQuY2hpbGRyZW4uaW5kZXhPZih0aGlzKTtcbiAgICAgIGlmIChpbmRleCAhPT0gLTEpIHtcbiAgICAgICAgdGhpcy4jcGFyZW50LmNoaWxkcmVuLnNwbGljZShpbmRleCwgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNy4g0J7QsdC90YPQu9GP0LXQvCDRgdGB0YvQu9C60LhcbiAgICB0aGlzLiNwYXJlbnQgPSBudWxsO1xuICAgIHRoaXMuI2VsZW1lbnQgPSBudWxsO1xuICB9XG5cbiAgLy8gPT09IFZJU0lCSUxJVFkgPT09XG5cbiAgc2hvdygpIHtcbiAgICB0aGlzLnJlbW92ZUNsYXNzZXMoJ2hpZGRlbicpO1xuICAgIHRoaXMuc2V0Q2xhc3NlcygndmlzaWJsZScpO1xuICB9XG5cbiAgaGlkZSgpIHtcbiAgICB0aGlzLnJlbW92ZUNsYXNzZXMoJ3Zpc2libGUnKTtcbiAgICB0aGlzLnNldENsYXNzZXMoJ2hpZGRlbicpO1xuICB9XG5cbiAgdG9nZ2xlKCkge1xuICAgIGlmICh0aGlzLmVsZW1lbnQuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgdGhpcy5zaG93KCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaGlkZSgpO1xuICAgIH1cbiAgfVxuXG4gIC8vID09PSBVVElMUyA9PT1cbiAgI25vcm1hbGl6ZUFycmF5KHZhbHVlKSB7XG4gICAgcmV0dXJuIEFycmF5LmlzQXJyYXkodmFsdWUpID8gdmFsdWUgOiBbdmFsdWVdO1xuICB9XG59XG4iLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBTdG9yZSB7XG4gICNzdGF0ZTtcbiAgI2xpc3RlbmVycyA9IG5ldyBTZXQoKTtcblxuICBjb25zdHJ1Y3Rvcihpbml0aWFsU3RhdGUgPSB7fSkge1xuICAgIHRoaXMuI3N0YXRlID0gc3RydWN0dXJlZENsb25lKGluaXRpYWxTdGF0ZSk7XG4gIH1cblxuICBnZXRTdGF0ZSgpIHtcbiAgICByZXR1cm4gc3RydWN0dXJlZENsb25lKHRoaXMuI3N0YXRlKTtcbiAgfVxuXG4gIHNldFN0YXRlKHBhcnRpYWxTdGF0ZSwgc2lnbmFsID0ge30pIHtcbiAgICB0aGlzLiNzdGF0ZSA9IHsgLi4udGhpcy4jc3RhdGUsIC4uLnN0cnVjdHVyZWRDbG9uZShwYXJ0aWFsU3RhdGUpIH07XG4gICAgdGhpcy4jbm90aWZ5KHNpZ25hbCk7XG4gIH1cblxuICBzdWJzY3JpYmUobGlzdGVuZXJzKSB7XG4gICAgcmV0dXJuIGxpc3RlbmVycy5tYXAoKGxpc3RlbmVyKSA9PiB7XG4gICAgICBjb25zdCBzaWduYWwgPSB7fTtcbiAgICAgIHRoaXMuI2xpc3RlbmVycy5hZGQobGlzdGVuZXIpO1xuICAgICAgbGlzdGVuZXIodGhpcy5nZXRTdGF0ZSgpLCBzaWduYWwpO1xuICAgICAgcmV0dXJuICgpID0+IHRoaXMuI2xpc3RlbmVycy5kZWxldGUobGlzdGVuZXIpO1xuICAgIH0pO1xuICB9XG5cbiAgLy8gI25vdGlmeShzaWduYWwpIHtcbiAgLy8gICBmb3IgKGNvbnN0IGxpc3RlbmVyIG9mIHRoaXMuI2xpc3RlbmVycykge1xuICAvLyAgICAgdHJ5IHtcbiAgLy8gICAgICAgbGlzdGVuZXIodGhpcy5nZXRTdGF0ZSgpLCBzaWduYWwpO1xuICAvLyAgICAgfSBjYXRjaCAoZXJyKSB7XG4gIC8vICAgICAgIHRocm93IG5ldyBFcnJvcihlcnIpO1xuICAvLyAgICAgfVxuICAvLyAgIH1cbiAgLy8gfVxuXG4gICNub3RpZnkoc2lnbmFsKSB7XG4gICAgLy8g0L/RgNC10LLRgNCw0YnQsNC10LwgU2V0INCyINC80LDRgdGB0LjQsiwg0YfRgtC+0LHRiyDQuNC80LXRgtGMINGB0YLQsNCx0LjQu9GM0L3QvmUg0L/QtdGA0LXRh9C40YHQu9C10L3QuNC1XG4gICAgWy4uLnRoaXMuI2xpc3RlbmVyc10uZm9yRWFjaCgobGlzdGVuZXIpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGxpc3RlbmVyKHRoaXMuZ2V0U3RhdGUoKSwgc2lnbmFsKTtcbiAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAvLyDQstGL0LLQvtC00LjQvCDQuNC90YTQvtGA0LzQsNGG0LjRjiDQviDQv9GA0L7QsdC70LXQvNC90L7QvCDRgdC70YPRiNCw0YLQtdC70LVcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBuYW1lID0gbGlzdGVuZXIubmFtZSB8fCBsaXN0ZW5lci50b1N0cmluZygpLnNsaWNlKDAsIDEyMCk7XG4gICAgICAgICAgY29uc29sZS5lcnJvcihcbiAgICAgICAgICAgICdTdG9yZSBsaXN0ZW5lciBlcnJvciBpbjonLFxuICAgICAgICAgICAgbmFtZSxcbiAgICAgICAgICAgICdcXG5zaWduYWw6JyxcbiAgICAgICAgICAgIHNpZ25hbCxcbiAgICAgICAgICAgICdcXG5lcnJvcjonLFxuICAgICAgICAgICAgZXJyXG4gICAgICAgICAgKTtcbiAgICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgY29uc29sZS5lcnJvcihcbiAgICAgICAgICAgICdTdG9yZSBsaXN0ZW5lciBlcnJvciAoY291bGQgbm90IHN0cmluZ2lmeSBsaXN0ZW5lcikuJyxcbiAgICAgICAgICAgIGVyclxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgfVxufVxuIiwiaW1wb3J0IFN0b3JlIGZyb20gJy4vU3RvcmUnO1xuXG5jb25zdCBpbml0aWFsID0ge1xuICBnYW1lTW9kZTogJ0NMQVNTSUMnLFxuICBzY3JlZW46ICdTVEFSVCcsXG4gIHByZXZTY3JlZW46ICdTVEFSVCcsXG4gIGhhc1NhdmU6IGZhbHNlLFxuICB0aW1lOiAwLFxuICBzb3VuZDogJ09OJyxcbiAgdGhlbWU6ICdMSUdIVCcsXG5cbiAgZ3JpZDogW10sXG4gIHNjb3JlOiAwLFxuICBwcmV2U2NvcmU6IDAsXG5cbiAgYWRkTnVtc0xpbWl0OiAxMCxcbiAgYWRkTnVtc1VzZWQ6IDAsXG5cbiAgZXJhc2VyOiAnT0ZGJyxcbiAgZXJhc2VyTGltaXQ6IDk5LFxuICBlcmFzZXJVc2VkOiAwLFxuXG4gIHJldmVydENvdW50OiAxLFxuICByZXZlcnRHcmlkOiBbXSxcbiAgcmV2ZXJ0U2NvcmU6IDAsXG5cbiAgc2h1ZmZsZUNvdW50OiA1LFxufTtcblxuY29uc3QgYXBwU3RvcmUgPSBuZXcgU3RvcmUoaW5pdGlhbCk7XG5leHBvcnQgZGVmYXVsdCBhcHBTdG9yZTtcbiIsImltcG9ydCBhcHBTdG9yZSBmcm9tICcuL2FwcFN0b3JlJztcbmltcG9ydCB7IGFwcFJlZHVjZXIgfSBmcm9tICcuL3JlZHVjZXInO1xuLy8g0LTQvtCx0YDRi9C5INCy0LXRh9C10YAsINGPINC00LjRgdC/0LXRgtGH0LXRgCwg0LTQtdGA0LbQuNGC0LUg0L7QsdGK0LXQutGCINGBINGC0LjQv9C+0Lwg0LTQtdC50YHRgtCy0LjRj1xuZXhwb3J0IGZ1bmN0aW9uIGRpc3BhdGNoKHNpZ25hbCkge1xuICAvLyB7IHR5cGU6ICdTSE9XX0FQUCcgfVxuICBjb25zdCBuZXdTdGF0ZSA9IGFwcFJlZHVjZXIoYXBwU3RvcmUuZ2V0U3RhdGUoKSwgc2lnbmFsKTsgLy8g0LLRi9C30L7QsiDRgNC10LTRjtGB0LXRgNCwINGBINGC0LXQutGD0YnQuNC8INGB0L7RgdGC0L7Rj9C90LjQtdC8INC4INC+0LHRitC10LrRgtC+0Lwg0YLQuNC/0LAg0LTQtdC50YHRgtCy0LjRj1xuICAvLyDRgNC10LTRjtGB0LXRgCDQutC+0LvQtNGD0LXRgiAtPiDRgdC80L7RgNGC0Lgg0YDQtdC00Y7RgdC10YBcblxuICBhcHBTdG9yZS5zZXRTdGF0ZShuZXdTdGF0ZSwgc2lnbmFsKTsgLy8g0L/RgNC40YHQstCw0LjQstCw0LXRgiDQvdC+0LLRi9C5INC+0LHRitC10LrRgiDRgdC+0YHRgtC+0Y/QvdC8XG4gIC8v0LTQsNC70LXQtSDQv9GA0L7QuNGB0YXQvtC00LjRgiDQvtC/0L7QstC10YnQtdC90LjQtSDQv9C+0LTQv9C40YHQvtGC0YtcbiAgLy8g0YHQu9C+0LbQvdCw0LDQsNCw0LDQsFxufVxuIiwiZXhwb3J0IGZ1bmN0aW9uIGFwcFJlZHVjZXIoc3RhdGUsIHNpZ25hbCkge1xuICBjb25zdCB7IHR5cGUgfSA9IHNpZ25hbDtcblxuICAvLyDQodC80LXQvdCwINGN0LrRgNCw0L3QsFxuICBpZiAodHlwZS5zdGFydHNXaXRoKCdzY3JlZW5fJykpIHtcbiAgICBjb25zdCBuZXdTdGF0ZSA9IHtcbiAgICAgIC4uLnN0YXRlLFxuICAgICAgcHJldlNjcmVlbjogc3RhdGUuc2NyZWVuLFxuICAgICAgc2NyZWVuOiB0eXBlLnNwbGl0KCdfJykuYXQoLTEpLFxuICAgIH07XG5cbiAgICByZXR1cm4gbmV3U3RhdGU7XG4gIH1cblxuICBzd2l0Y2ggKHR5cGUpIHtcbiAgICAvLyDQodC80LXQvdCwINGA0LXQttC40LzQsCDQuNCz0YDRiyDigJQg0YLQtdC/0LXRgNGMINGC0LDQutC20LUg0L7QsdC90YPQu9GP0LXQvCDQs9GA0LjQtFxuICAgIGNhc2UgJ2dhbWVNb2RlX0NMQVNTSUMnOlxuICAgIGNhc2UgJ2dhbWVNb2RlX1JBTkRPTSc6XG4gICAgY2FzZSAnZ2FtZU1vZGVfQ0hBT1RJQyc6XG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgZ2FtZU1vZGU6IHR5cGUuc3BsaXQoJ18nKVsxXSwgLy8gJ0NMQVNTSUMnLCAnUkFORE9NJywgJ0NIQU9USUMnXG4gICAgICAgIGdyaWQ6IFtdLCAvLyDRgdCx0YDQvtGBINCz0YDQuNC00LAg0L/RgNC4INGB0LzQtdC90LUg0YDQtdC20LjQvNCwXG4gICAgICB9O1xuXG4gICAgY2FzZSAndGltZXJfVElDSyc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgdGltZTogc3RhdGUudGltZSArIDEgfTtcbiAgICBjYXNlICd0aW1lcl9SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgdGltZTogMCB9O1xuICAgIGNhc2UgJ3JldmVydF9SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgcmV2ZXJ0Q291bnQ6IDEsIHJldmVydEdyaWQ6IFtdLCByZXZlcnRTY29yZTogMCB9O1xuICAgIGNhc2UgJ3Njb3JlX1JFU0VUJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBzY29yZTogMCB9O1xuICAgIGNhc2UgJ2FkZE51bXNfUkVTRVQnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIGFkZE51bXNVc2VkOiAwIH07XG4gICAgY2FzZSAnZXJhc2VyX1JFU0VUJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBlcmFzZXJVc2VkOiAwIH07XG4gICAgY2FzZSAnc2h1ZmZsZV9SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgc2h1ZmZsZUNvdW50OiA1IH07XG4gICAgY2FzZSAnZ3JpZF9SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgZ3JpZDogW10gfTtcbiAgICBjYXNlICdzb3VuZF9UT0dHTEUnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHNvdW5kOiBzdGF0ZS5zb3VuZCA9PT0gJ09OJyA/ICdPRkYnIDogJ09OJyB9O1xuICAgIGNhc2UgJ2VyYXNlcl9UT0dHTEUnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIGVyYXNlcjogc3RhdGUuZXJhc2VyID09PSAnT04nID8gJ09GRicgOiAnT04nIH07XG4gICAgY2FzZSAndGhlbWVfVE9HR0xFJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCB0aGVtZTogc3RhdGUudGhlbWUgPT09ICdMSUdIVCcgPyAnREFSSycgOiAnTElHSFQnIH07XG4gICAgY2FzZSAnZ3JpZF9DUkVBVEUnOlxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIC8vIHJldmVydEdyaWQ6IFsuLi5zaWduYWwuZ3JpZF0sXG4gICAgICAgIGdyaWQ6IFsuLi5zaWduYWwuZ3JpZF0sXG4gICAgICAgIGFkZE51bXNVc2VkOiBzaWduYWwuYWRkTnVtc1VzZWQgPz8gc3RhdGUuYWRkTnVtc1VzZWQsXG4gICAgICB9O1xuICAgIGNhc2UgJ2dyaWRfVVBEQVRFJzpcbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICBncmlkOiBbLi4uc2lnbmFsLmdyaWRdLFxuICAgICAgICBhZGROdW1zVXNlZDogc2lnbmFsLmFkZE51bXNVc2VkID8/IHN0YXRlLmFkZE51bXNVc2VkLFxuICAgICAgICByZXZlcnRDb3VudDogMSxcbiAgICAgIH07XG4gICAgY2FzZSAndXBkYXRlX0dBTUVTVEFURSc6IHtcbiAgICAgIGNvbnN0IHByZXZTY29yZSA9IHN0YXRlPy5zY29yZSA/PyAwO1xuICAgICAgY29uc3QgbmV3U2NvcmUgPSBzaWduYWw/Lm5ld1N0YXRlPy5zY29yZSA/PyAwO1xuXG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5zdHJ1Y3R1cmVkQ2xvbmUoc2lnbmFsLm5ld1N0YXRlKSxcbiAgICAgICAgcmV2ZXJ0R3JpZDpcbiAgICAgICAgICBwcmV2U2NvcmUgPCBuZXdTY29yZVxuICAgICAgICAgICAgPyBbLi4uc3RhdGUuZ3JpZF1cbiAgICAgICAgICAgIDogWy4uLihzdGF0ZS5yZXZlcnRHcmlkIHx8IFtdKV0sXG4gICAgICAgIHJldmVydFNjb3JlOiBwcmV2U2NvcmUsXG4gICAgICB9O1xuICAgIH1cblxuICAgIGNhc2UgJ0VSQVNFUl9VU0UnOlxuICAgICAgaWYgKHN0YXRlLmVyYXNlclVzZWQgPj0gc3RhdGUuZXJhc2VyTGltaXQpIHJldHVybiBzdGF0ZTsgLy8g0LvQuNC80LjRgiDQtNC+0YHRgtC40LPQvdGD0YJcbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICBlcmFzZXJVc2VkOiBzdGF0ZS5lcmFzZXJVc2VkICsgMSxcbiAgICAgIH07XG4gICAgY2FzZSAncmV2ZXJ0X1VTRSc6XG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgcmV2ZXJ0Q291bnQ6IDAsXG4gICAgICAgIGdyaWQ6IFsuLi5zdGF0ZS5yZXZlcnRHcmlkXSxcbiAgICAgICAgc2NvcmU6IHN0YXRlLnJldmVydFNjb3JlLFxuICAgICAgfTtcbiAgICBjYXNlICdzaHVmZmxlX1VTRSc6XG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgc2h1ZmZsZUNvdW50OiBzdGF0ZS5zaHVmZmxlQ291bnQgLSAxLFxuICAgICAgfTtcblxuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gc3RhdGU7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IHt9OyIsImNvbnN0IENPTFMgPSA5O1xuXG5leHBvcnQgZnVuY3Rpb24gY291bnRQYWlycyhncmlkKSB7XG4gIGNvbnN0IHBhaXJzID0gW107XG5cbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBncmlkLmxlbmd0aDsgaSsrKSB7XG4gICAgY29uc3QgZmlyc3QgPSBncmlkW2ldO1xuICAgIGlmICghZmlyc3QuYWN0aXZlIHx8IGZpcnN0LnZhbHVlID09PSAnJykgY29udGludWU7XG5cbiAgICBmb3IgKGxldCBqID0gaSArIDE7IGogPCBncmlkLmxlbmd0aDsgaisrKSB7XG4gICAgICBjb25zdCBzZWNvbmQgPSBncmlkW2pdO1xuICAgICAgaWYgKCFzZWNvbmQuYWN0aXZlIHx8IHNlY29uZC52YWx1ZSA9PT0gJycpIGNvbnRpbnVlO1xuXG4gICAgICBpZiAoIWlzUGF0aENsZWFyKGdyaWQsIGksIGopKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgaXNQYWlyID1cbiAgICAgICAgZmlyc3QudmFsdWUgPT09IHNlY29uZC52YWx1ZSB8fFxuICAgICAgICBmaXJzdC52YWx1ZSArIHNlY29uZC52YWx1ZSA9PT0gMTAgfHxcbiAgICAgICAgKGZpcnN0LnZhbHVlID09PSA1ICYmIHNlY29uZC52YWx1ZSA9PT0gNSk7XG5cbiAgICAgIGlmIChpc1BhaXIpIHBhaXJzLnB1c2goW2ksIGpdKTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gcGFpcnM7XG59XG5cbi8vINC/0YDQvtCy0LXRgNC60LAg0L/RgNGP0LzQvtCz0L4g0L/Rg9GC0Lgg0LzQtdC20LTRgyDQuNC90LTQtdC60YHQsNC80LhcbmZ1bmN0aW9uIGlzUGF0aENsZWFyKGdyaWQsIGlkeEEsIGlkeEIpIHtcbiAgY29uc3QgbWluSWR4ID0gTWF0aC5taW4oaWR4QSwgaWR4Qik7XG4gIGNvbnN0IG1heElkeCA9IE1hdGgubWF4KGlkeEEsIGlkeEIpO1xuXG4gIGNvbnN0IGNvbEEgPSBpZHhBICUgQ09MUztcbiAgY29uc3QgY29sQiA9IGlkeEIgJSBDT0xTO1xuXG4gIC8vINCT0L7RgNC40LfQvtC90YLQsNC70Yw6INC40L3QtNC10LrRgdGLINC80LXQttC00YMgbWluINC4IG1heFxuICBpZiAoY29sQSAhPT0gY29sQikge1xuICAgIGZvciAobGV0IGkgPSBtaW5JZHggKyAxOyBpIDwgbWF4SWR4OyBpKyspIHtcbiAgICAgIGlmIChncmlkW2ldPy52YWx1ZSAhPT0gJycpIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICAvLyDQktC10YDRgtC40LrQsNC70Yw6INGN0LvQtdC80LXQvdGC0Ysg0LIg0LrQvtC70L7QvdC60LVcbiAgaWYgKGNvbEEgPT09IGNvbEIpIHtcbiAgICBmb3IgKGxldCBpID0gbWluSWR4ICsgQ09MUzsgaSA8IG1heElkeDsgaSArPSBDT0xTKSB7XG4gICAgICBpZiAoZ3JpZFtpXT8udmFsdWUgIT09ICcnKSByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcmV0dXJuIGZhbHNlO1xufVxuIiwiaW1wb3J0IHsgY29uc3RhbnRzIH0gZnJvbSAnQC9jb25zdGFudHMvZ2FtZUNvbnN0YW50cyc7XG5pbXBvcnQgZ2V0UmFuZG9tSW50IGZyb20gJ0AvdXRpbHMvZ2V0UmFuZG9tSW50JztcbmltcG9ydCBzaHVmZmxlQXJyYXkgZnJvbSAnQC91dGlscy9zaHVmZmxlQXJyYXknO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGNyZWF0ZUdyaWQoKSB7XG4gIGNvbnN0IHsgZ2FtZU1vZGUgfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gIGNvbnN0IGJhc2UgPSBjb25zdGFudHMuY2xhc3NpY0dyaWQ7XG4gIGNvbnN0IGFyciA9IHtcbiAgICBDTEFTU0lDOiBiYXNlLFxuICAgIFJBTkRPTTogc2h1ZmZsZUFycmF5KGJhc2UpLFxuICAgIENIQU9USUM6IEFycmF5LmZyb20oeyBsZW5ndGg6IDI3IH0sICgpID0+IGdldFJhbmRvbUludCgxLCA5KSksXG4gIH1bZ2FtZU1vZGVdO1xuXG4gIHJldHVybiBhcnIubWFwKCh2YWx1ZSwgaWQpID0+ICh7IGlkLCB2YWx1ZSwgc2VsZWN0ZWQ6IGZhbHNlLCBhY3RpdmU6IHRydWUgfSkpO1xufVxuIiwiaW1wb3J0IHNlbGVjdFNvdW5kIGZyb20gJy4uL2Fzc2V0cy9zb3VuZHMvc2VsZWN0Lm1wMyc7XG5pbXBvcnQgZGVzZWxlY3RTb3VuZCBmcm9tICcuLi9hc3NldHMvc291bmRzL2Rlc2VsZWN0Lm1wMyc7XG5pbXBvcnQgc3VjY2Vzc1NvdW5kIGZyb20gJy4uL2Fzc2V0cy9zb3VuZHMvc3VjY2Vzcy5tcDMnO1xuXG5jb25zdCBDT0xTID0gOTsgLy8g0YjQuNGA0LjQvdCwINCz0YDQuNC00LAg0LTQu9GPINCy0LXRgNGC0LjQutCw0LvRjNC90L7QuSDQv9GA0L7QstC10YDQutC4XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGdhbWVMb2dpYyhldmVudCwgc3RhdGUpIHtcbiAgY29uc3QgY2VsbEVsID0gZXZlbnQudGFyZ2V0O1xuICBjb25zdCBjZWxsSWQgPSBjZWxsRWw/LmRhdGFzZXQ/LmlkO1xuICBpZiAoY2VsbElkID09IG51bGwpIHJldHVybiBzdGF0ZTtcblxuICBjb25zdCBjZWxsID0gc3RhdGUuZ3JpZC5maW5kKChjKSA9PiBTdHJpbmcoYy5pZCkgPT09IFN0cmluZyhjZWxsSWQpKTtcbiAgaWYgKCFjZWxsIHx8ICFjZWxsLmFjdGl2ZSkgcmV0dXJuIHN0YXRlO1xuXG4gIGhhbmRsZVNlbGVjdGlvbihzdGF0ZSwgY2VsbCk7XG4gIHJldHVybiBzdGF0ZTtcbn1cblxuZnVuY3Rpb24gaGFuZGxlU2VsZWN0aW9uKHN0YXRlLCBjZWxsKSB7XG4gIGNvbnN0IGZpcnN0U2VsZWN0ZWQgPSBzdGF0ZS5ncmlkLmZpbmQoKGMpID0+IGMuc2VsZWN0ZWQgJiYgYyAhPT0gY2VsbCk7XG5cbiAgaWYgKCFmaXJzdFNlbGVjdGVkIHx8IGNlbGwuc2VsZWN0ZWQpIHtcbiAgICBjZWxsLnNlbGVjdGVkID8gZGVzZWxlY3RDZWxsKHN0YXRlLCBjZWxsKSA6IHNlbGVjdENlbGwoc3RhdGUsIGNlbGwpO1xuICB9IGVsc2Uge1xuICAgIGNoZWNrUGFpcihzdGF0ZSwgZmlyc3RTZWxlY3RlZCwgY2VsbCwgc3RhdGUpO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNlbGVjdENlbGwoc3RhdGUsIGNlbGwpIHtcbiAgY2VsbC5zZWxlY3RlZCA9IHRydWU7XG4gIHBsYXlTb3VuZChzdGF0ZSwgc2VsZWN0U291bmQpO1xufVxuXG5mdW5jdGlvbiBkZXNlbGVjdENlbGwoc3RhdGUsIGNlbGwpIHtcbiAgY2VsbC5zZWxlY3RlZCA9IGZhbHNlO1xuICBwbGF5U291bmQoc3RhdGUsIGRlc2VsZWN0U291bmQpO1xufVxuXG5mdW5jdGlvbiBwbGF5U291bmQoc3RhdGUsIHNvdW5kRmlsZSkge1xuICBpZiAoc3RhdGUuc291bmQgPT09ICdPTicpIHtcbiAgICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpbyhzb3VuZEZpbGUpO1xuICAgIGF1ZGlvLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gY2hlY2tQYWlyKHN0YXRlLCBmaXJzdCwgc2Vjb25kKSB7XG4gIGNvbnN0IGZpcnN0SWR4ID0gc3RhdGUuZ3JpZC5pbmRleE9mKGZpcnN0KTtcbiAgY29uc3Qgc2Vjb25kSWR4ID0gc3RhdGUuZ3JpZC5pbmRleE9mKHNlY29uZCk7XG5cbiAgaWYgKCFpc1BhdGhDbGVhcihzdGF0ZS5ncmlkLCBmaXJzdElkeCwgc2Vjb25kSWR4KSkge1xuICAgIFtmaXJzdCwgc2Vjb25kXS5mb3JFYWNoKChjKSA9PiAoYy5zZWxlY3RlZCA9IGZhbHNlKSk7XG4gICAgcGxheVNvdW5kKHN0YXRlLCBkZXNlbGVjdFNvdW5kKTtcbiAgICByZXR1cm47XG4gIH1cblxuICBjb25zdCBpc1BhaXIgPVxuICAgIGZpcnN0LnZhbHVlID09PSBzZWNvbmQudmFsdWUgfHxcbiAgICBmaXJzdC52YWx1ZSArIHNlY29uZC52YWx1ZSA9PT0gMTAgfHxcbiAgICAoZmlyc3QudmFsdWUgPT09IDUgJiYgc2Vjb25kLnZhbHVlID09PSA1KTtcblxuICBpZiAoaXNQYWlyKSB7XG4gICAgW2ZpcnN0LCBzZWNvbmRdLmZvckVhY2goKGMpID0+IHtcbiAgICAgIGMudmFsdWUgPSAnJztcbiAgICAgIGMuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgICAgIGMuYWN0aXZlID0gZmFsc2U7XG4gICAgfSk7XG5cbiAgICBpZiAoZmlyc3QudmFsdWUgPT09IDUgJiYgc2Vjb25kLnZhbHVlID09PSA1KSBzdGF0ZS5zY29yZSArPSAzO1xuICAgIGVsc2UgaWYgKGZpcnN0LnZhbHVlICsgc2Vjb25kLnZhbHVlID09PSAxMCkgc3RhdGUuc2NvcmUgKz0gMjtcbiAgICBlbHNlIHN0YXRlLnNjb3JlICs9IDE7XG5cbiAgICBwbGF5U291bmQoc3RhdGUsIHN1Y2Nlc3NTb3VuZCk7XG4gIH0gZWxzZSB7XG4gICAgW2ZpcnN0LCBzZWNvbmRdLmZvckVhY2goKGMpID0+IChjLnNlbGVjdGVkID0gZmFsc2UpKTtcbiAgICBwbGF5U291bmQoc3RhdGUsIGRlc2VsZWN0U291bmQpO1xuICB9XG59XG5cbi8vINC/0YDQvtCy0LXRgNC60LAg0L/RgNGP0LzQvtCz0L4g0L/Rg9GC0Lgg0LzQtdC20LTRgyDQuNC90LTQtdC60YHQsNC80LhcbmZ1bmN0aW9uIGlzUGF0aENsZWFyKGdyaWQsIGlkeEEsIGlkeEIpIHtcbiAgY29uc3QgbWluSWR4ID0gTWF0aC5taW4oaWR4QSwgaWR4Qik7XG4gIGNvbnN0IG1heElkeCA9IE1hdGgubWF4KGlkeEEsIGlkeEIpO1xuXG4gIGNvbnN0IGNvbEEgPSBpZHhBICUgQ09MUztcbiAgY29uc3QgY29sQiA9IGlkeEIgJSBDT0xTO1xuXG4gIC8vINCT0L7RgNC40LfQvtC90YLQsNC70Yw6INC70Y7QsdC+0Lkg0LjQvdC00LXQutGBINC80LXQttC00YMgbWluINC4IG1heFxuICBpZiAoY29sQSAhPT0gY29sQikge1xuICAgIGZvciAobGV0IGkgPSBtaW5JZHggKyAxOyBpIDwgbWF4SWR4OyBpKyspIHtcbiAgICAgIGlmIChncmlkW2ldPy52YWx1ZSAhPT0gJycpIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICAvLyDQktC10YDRgtC40LrQsNC70Yw6INGC0LUg0LbQtSDQuNC90LTQtdC60YHRiyDQv9C+INC60L7Qu9C+0L3QutC1XG4gIGlmIChjb2xBID09PSBjb2xCKSB7XG4gICAgZm9yIChsZXQgaSA9IG1pbklkeCArIENPTFM7IGkgPCBtYXhJZHg7IGkgKz0gQ09MUykge1xuICAgICAgaWYgKGdyaWRbaV0/LnZhbHVlICE9PSAnJykgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHJldHVybiBmYWxzZTsgLy8g0LTQuNCw0LPQvtC90LDQu9C4INC90LUg0YHRh9C40YLQsNC10Lxcbn1cbiIsIi8qKlxuICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YHQu9GD0YfQsNC50L3QvtC1INGG0LXQu9C+0LUg0YfQuNGB0LvQviDQsiDQtNC40LDQv9Cw0LfQvtC90LUgW21pbiwgbWF4XSDQstC60LvRjtGH0LjRgtC10LvRjNC90L4uXG4gKiBAcGFyYW0ge251bWJlcn0gbWluIC0g0J3QuNC20L3Rj9GPINCz0YDQsNC90LjRhtCwICjQstC60LvRjtGH0LjRgtC10LvRjNC90L4pXG4gKiBAcGFyYW0ge251bWJlcn0gbWF4IC0g0JLQtdGA0YXQvdGP0Y8g0LPRgNCw0L3QuNGG0LAgKNCy0LrQu9GO0YfQuNGC0LXQu9GM0L3QvilcbiAqIEByZXR1cm5zIHtudW1iZXJ9INCh0LvRg9GH0LDQudC90L7QtSDRhtC10LvQvtC1INGH0LjRgdC70L5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gZ2V0UmFuZG9tSW50KG1pbiwgbWF4KSB7XG4gIGNvbnN0IGxvd2VyID0gTWF0aC5jZWlsKG1pbik7XG4gIGNvbnN0IHVwcGVyID0gTWF0aC5mbG9vcihtYXgpO1xuICByZXR1cm4gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogKHVwcGVyIC0gbG93ZXIgKyAxKSkgKyBsb3dlcjtcbn1cbiIsIi8qKlxuICog0J/QtdGA0LXQvNC10YjQuNCy0LDQtdGCINC80LDRgdGB0LjQsiDQv9C+INCw0LvQs9C+0YDQuNGC0LzRgyDQpNC40YjQtdGA0LDigJPQmdC10YLRgdCwLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBzaHVmZmxlQXJyYXkoYXJyYXkpIHtcbiAgY29uc3QgcmVzdWx0ID0gWy4uLmFycmF5XTtcbiAgZm9yIChsZXQgaSA9IHJlc3VsdC5sZW5ndGggLSAxOyBpID4gMDsgaS0tKSB7XG4gICAgY29uc3QgaiA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIChpICsgMSkpO1xuICAgIFtyZXN1bHRbaV0sIHJlc3VsdFtqXV0gPSBbcmVzdWx0W2pdLCByZXN1bHRbaV1dO1xuICB9XG4gIHJldHVybiByZXN1bHQ7XG59XG4iLCJleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBzaHVmZmxlR3JpZFZhbHVlcyhncmlkKSB7XG4gIC8vINCR0LXRgNGR0Lwg0YLQvtC70YzQutC+INC30L3QsNGH0LXQvdC40Y8sINC60L7RgtC+0YDRi9C1INCd0JUg0L/Rg9GB0YLRi9C1XG4gIGNvbnN0IHZhbHVlcyA9IGdyaWQubWFwKChjZWxsKSA9PiBjZWxsLnZhbHVlKS5maWx0ZXIoKHYpID0+IHYgIT09ICcnKTtcblxuICAvLyDQn9C10YDQtdC80LXRiNC40LLQsNC10Lwg0Y3RgtC4INC30L3QsNGH0LXQvdC40Y9cbiAgZm9yIChsZXQgaSA9IHZhbHVlcy5sZW5ndGggLSAxOyBpID4gMDsgaS0tKSB7XG4gICAgY29uc3QgaiA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIChpICsgMSkpO1xuICAgIFt2YWx1ZXNbaV0sIHZhbHVlc1tqXV0gPSBbdmFsdWVzW2pdLCB2YWx1ZXNbaV1dO1xuICB9XG5cbiAgLy8g0KHQvtCx0LjRgNCw0LXQvCDQvdC+0LLRi9C5IGdyaWQsXG4gIC8vINCy0L7Qt9Cy0YDQsNGJ0LDRjyDQv9GD0YHRgtGL0LUg0YHRgtGA0L7QutC4INC90LAg0YHRgtCw0YDRi9C1INC80LXRgdGC0LBcbiAgLy8g0LAg0LLRgdC1INC+0YHRgtCw0LvRjNC90YvQtSDigJQg0LfQsNC80LXQvdGP0Y8g0L/QtdGA0LXQvNC10YjQsNC90L3Ri9C80Lgg0LfQvdCw0YfQtdC90LjRj9C80LhcbiAgbGV0IGluZGV4ID0gMDtcbiAgY29uc3QgcmVzdWx0ID0gZ3JpZC5tYXAoKGNlbGwpID0+IHtcbiAgICBpZiAoY2VsbC52YWx1ZSA9PT0gJycpIHtcbiAgICAgIHJldHVybiB7IC4uLmNlbGwgfTsgLy8g0L/Rg9GB0YLQvtC5IOKAlCDQvtGB0YLQsNCy0LvRj9C10Lwg0LrQsNC6INC10YHRgtGMXG4gICAgfVxuXG4gICAgY29uc3QgbmV3VmFsdWUgPSB2YWx1ZXNbaW5kZXhdO1xuICAgIGluZGV4ICs9IDE7XG5cbiAgICByZXR1cm4ge1xuICAgICAgLi4uY2VsbCxcbiAgICAgIHZhbHVlOiBuZXdWYWx1ZSxcbiAgICB9O1xuICB9KTtcblxuICByZXR1cm4gcmVzdWx0O1xufVxuIiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18uZyA9IChmdW5jdGlvbigpIHtcblx0aWYgKHR5cGVvZiBnbG9iYWxUaGlzID09PSAnb2JqZWN0JykgcmV0dXJuIGdsb2JhbFRoaXM7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIHRoaXMgfHwgbmV3IEZ1bmN0aW9uKCdyZXR1cm4gdGhpcycpKCk7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHRpZiAodHlwZW9mIHdpbmRvdyA9PT0gJ29iamVjdCcpIHJldHVybiB3aW5kb3c7XG5cdH1cbn0pKCk7IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsInZhciBzY3JpcHRVcmw7XG5pZiAoX193ZWJwYWNrX3JlcXVpcmVfXy5nLmltcG9ydFNjcmlwdHMpIHNjcmlwdFVybCA9IF9fd2VicGFja19yZXF1aXJlX18uZy5sb2NhdGlvbiArIFwiXCI7XG52YXIgZG9jdW1lbnQgPSBfX3dlYnBhY2tfcmVxdWlyZV9fLmcuZG9jdW1lbnQ7XG5pZiAoIXNjcmlwdFVybCAmJiBkb2N1bWVudCkge1xuXHRpZiAoZG9jdW1lbnQuY3VycmVudFNjcmlwdCAmJiBkb2N1bWVudC5jdXJyZW50U2NyaXB0LnRhZ05hbWUudG9VcHBlckNhc2UoKSA9PT0gJ1NDUklQVCcpXG5cdFx0c2NyaXB0VXJsID0gZG9jdW1lbnQuY3VycmVudFNjcmlwdC5zcmM7XG5cdGlmICghc2NyaXB0VXJsKSB7XG5cdFx0dmFyIHNjcmlwdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZShcInNjcmlwdFwiKTtcblx0XHRpZihzY3JpcHRzLmxlbmd0aCkge1xuXHRcdFx0dmFyIGkgPSBzY3JpcHRzLmxlbmd0aCAtIDE7XG5cdFx0XHR3aGlsZSAoaSA+IC0xICYmICghc2NyaXB0VXJsIHx8ICEvXmh0dHAocz8pOi8udGVzdChzY3JpcHRVcmwpKSkgc2NyaXB0VXJsID0gc2NyaXB0c1tpLS1dLnNyYztcblx0XHR9XG5cdH1cbn1cbi8vIFdoZW4gc3VwcG9ydGluZyBicm93c2VycyB3aGVyZSBhbiBhdXRvbWF0aWMgcHVibGljUGF0aCBpcyBub3Qgc3VwcG9ydGVkIHlvdSBtdXN0IHNwZWNpZnkgYW4gb3V0cHV0LnB1YmxpY1BhdGggbWFudWFsbHkgdmlhIGNvbmZpZ3VyYXRpb25cbi8vIG9yIHBhc3MgYW4gZW1wdHkgc3RyaW5nIChcIlwiKSBhbmQgc2V0IHRoZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB2YXJpYWJsZSBmcm9tIHlvdXIgY29kZSB0byB1c2UgeW91ciBvd24gbG9naWMuXG5pZiAoIXNjcmlwdFVybCkgdGhyb3cgbmV3IEVycm9yKFwiQXV0b21hdGljIHB1YmxpY1BhdGggaXMgbm90IHN1cHBvcnRlZCBpbiB0aGlzIGJyb3dzZXJcIik7XG5zY3JpcHRVcmwgPSBzY3JpcHRVcmwucmVwbGFjZSgvXmJsb2I6LywgXCJcIikucmVwbGFjZSgvIy4qJC8sIFwiXCIpLnJlcGxhY2UoL1xcPy4qJC8sIFwiXCIpLnJlcGxhY2UoL1xcL1teXFwvXSskLywgXCIvXCIpO1xuX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gc2NyaXB0VXJsOyIsImltcG9ydCBBcHAgZnJvbSAnQC9jb21wb25lbnRzL0FwcC9BcHAnO1xuXG5jb25zdCBhcHAgPSBuZXcgQXBwKCk7XG5kb2N1bWVudC5ib2R5LmFwcGVuZChhcHAuZWxlbWVudCk7XG5cbndpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdsb2FkJywgKCkgPT4ge1xuICBhcHAuc2hvdygpO1xufSk7XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=