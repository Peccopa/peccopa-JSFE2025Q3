/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/assets/sounds/bell.mp3":
/*!************************************!*\
  !*** ./src/assets/sounds/bell.mp3 ***!
  \************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "assets/sounds/bell.401f07a2..mp3";

/***/ }),

/***/ "./src/assets/sounds/deselect.mp3":
/*!****************************************!*\
  !*** ./src/assets/sounds/deselect.mp3 ***!
  \****************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "assets/sounds/deselect.04d55a1f..mp3";

/***/ }),

/***/ "./src/assets/sounds/lose.mp3":
/*!************************************!*\
  !*** ./src/assets/sounds/lose.mp3 ***!
  \************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "assets/sounds/lose.53e868b2..mp3";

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
    const newScreen = new ScreenClass(this);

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
      'Reset',
      'SaveGame',
      'ContinueIngame',
      'ContinueMenu',
      'Score',
      'Modal',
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
    const currentScreen = _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().screen;
    let route = 'screen_';

    if (prevScreen === 'GAME' && currentScreen === 'SETTINGS') {
      route += 'GAME';
    } else if (prevScreen === 'GAME' && currentScreen === 'RESULTS') {
      route += 'START';
    } else {
      route += 'START';
    }

    // console.log('prevScreen - ',prevScreen);

    // const screens = {
    //   GAME: 'START',
    //   START: 'START',
    //   RESULTS: 'START',
    //   SETTINGS: prevScreen === 'GAME' ? 'GAME' : 'START',
    //   // SETTINGS: 'GAME',
    // };
    // console.log('route - ', screens[prevScreen]);

    // let screenType = `screen_${screens[prevScreen]}`;

    // ${prevScreen === 'GAME' ? 'GAME' : 'START'}`,
    // console.log(screenType);
    // console.log(appStore.getState());

    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
      // type: `screen_${prevScreen === 'GAME' ? 'GAME' : 'START'}`,
      // type: `screen_SETTINGS`,
      type: route,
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
      id: 'assist',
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
      classes:
        _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().hints === 0
          ? [_Hints_module__WEBPACK_IMPORTED_MODULE_3__["default"].hints, 'inactive-dark']
          : [_Hints_module__WEBPACK_IMPORTED_MODULE_3__["default"].hints],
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
      if (hints === 0) {
        this.setClasses('inactive-dark');
      } else {
        this.removeClasses('inactive-dark');
      }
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
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/dispatcher */ "./src/core/dispatcher.js");
/* harmony import */ var _assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/assets/sounds/panel-click.mp3 */ "./src/assets/sounds/panel-click.mp3");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/appStore */ "./src/core/appStore.js");






class Continue extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes:
        Object.keys(_core_appStore__WEBPACK_IMPORTED_MODULE_4__["default"].getState().saveGame).length === 0
          ? ['inactive-dark', _Continue_module__WEBPACK_IMPORTED_MODULE_1__["default"].continue]
          : [_Continue_module__WEBPACK_IMPORTED_MODULE_1__["default"].continue],
      content: 'Continue',
      parent,
    });

    this.handleClick = this.handleClick.bind(this);

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_4__["default"].subscribe([this.handleChangeView]);

    this.setListeners({
      click: this.handleClick,
    });
  }

  handleClick() {
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_4__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_3__);
      click.play();
      this.parent.parent.hide();
    }
    setTimeout(() => {
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `continue_GAME`, from: 'ContinueIngame' });
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `screen_GAME`, from: 'ResumeGameBtn' });
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
        type: 'prevScreen_RESET',
        from: 'Reset',
        prevScreen: 'START',
      });
      this.parent.parent.show();
    }, 300);
  }

  handleChangeView = (state, { action }) => {
    if (action === 'SaveGame') this.removeClasses('inactive-dark');
  };

  onUnmount() {
    this.children.forEach((child) => child.remove());
    this.children.length = 0;
    this.removeListeners();
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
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
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/dispatcher */ "./src/core/dispatcher.js");
/* harmony import */ var _assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/assets/sounds/panel-click.mp3 */ "./src/assets/sounds/panel-click.mp3");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/appStore */ "./src/core/appStore.js");






class Reset extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Reset_module__WEBPACK_IMPORTED_MODULE_1__["default"].reset],
      content: 'Reset',
      parent,
    });

    this.handleClick = this.handleClick.bind(this);

    this.childrenComponents = [];

    this.setListeners({
      click: this.handleClick,
    });
  }

  handleClick = () => {
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_4__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_3__);
      click.play();
    }
    this.parent.parent.hide();
    setTimeout(() => {
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `steps_RESET`, from: 'NewGameBtnReset' });
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `gameStatus_RESET`, from: 'NewGameBtnReset' });
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `shuffle_RESET`, from: 'Reset' });
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `addNums_RESET`, from: 'Reset' });
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `revert_RESET`, from: 'Reset' });
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `score_RESET`, from: 'Reset' });
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `timer_RESET`, from: 'Reset' });
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `eraser_RESET`, from: 'Reset' });
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `grid_RESET`, from: 'Reset' });
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `screen_GAME`, from: 'NewGameBtn' });
      (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
        type: 'prevScreen_RESET',
        from: 'Reset',
        prevScreen: 'START',
      });
      this.parent.parent.show();
    }, 300);
  };

  onUnmount() {
    // Удаляем дочерние компоненты
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    // Отписка слушателей
    this.removeListeners();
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
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/dispatcher */ "./src/core/dispatcher.js");
/* harmony import */ var _assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/assets/sounds/panel-click.mp3 */ "./src/assets/sounds/panel-click.mp3");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/appStore */ "./src/core/appStore.js");






class SaveGame extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_SaveGame_module__WEBPACK_IMPORTED_MODULE_1__["default"].save],
      content: 'Save game',
      parent,
    });

    this.handleClick = this.handleClick.bind(this);

    this.childrenComponents = [];

    this.setListeners({
      click: this.handleClick,
    });
  }

  handleClick() {
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_4__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_3__);
      click.play();
    }

    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: 'save_GAME', from: 'SaveGame', action: 'SaveGame' });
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
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/appStore */ "./src/core/appStore.js");






class Settings extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Settings_module__WEBPACK_IMPORTED_MODULE_1__["default"].settings],
      content: 'Settings',
      attributes: { 'data-btn': 'back-btn' },
      parent,
    });

    this.handleClick = this.handleClick.bind(this);

    this.childrenComponents = [];

    this.setListeners({
      click: this.handleClick,
    });
  }

  handleClick(event) {
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_4__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_3__);
      click.play();
    }
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `screen_SETTINGS`, from: 'IngameSettings', event });
    console.log(_core_appStore__WEBPACK_IMPORTED_MODULE_4__["default"].getState());
    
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
            const cellElement = event.target.closest('[data-id]');
            if (!cellElement) return; // защита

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
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../core/appStore */ "./src/core/appStore.js");
/* harmony import */ var _Overlay_Overlay__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../Overlay/Overlay */ "./src/components/Overlay/Overlay.js");
/* harmony import */ var _Modal_Modal__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../Modal/Modal */ "./src/components/Modal/Modal.js");
/* harmony import */ var _assets_sounds_bell_mp3__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/assets/sounds/bell.mp3 */ "./src/assets/sounds/bell.mp3");
/* harmony import */ var _assets_sounds_lose_mp3__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @/assets/sounds/lose.mp3 */ "./src/assets/sounds/lose.mp3");













class GameScreen extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_GameScreen_module__WEBPACK_IMPORTED_MODULE_1__["default"].screen, 'hidden'],
      parent,
    });

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_7__["default"].subscribe([
      this.handleShowOverlay,
      this.handleShowModal,
    ]);

    this.render();
  }

  render() {
    this.children.forEach((child) => child.remove());
    this.children.length = 0;

    ((this.AssistPanel = new _AssistPanel_AssistPanel__WEBPACK_IMPORTED_MODULE_2__["default"](this)),
      this.setChildren([
        new _InfoPanel_InfoPanel__WEBPACK_IMPORTED_MODULE_4__["default"](this),
        new _ControlPanel_ControlPanel__WEBPACK_IMPORTED_MODULE_3__["default"]({ parent: this }),
        this.AssistPanel,
        new _GameGrid_GameGrid__WEBPACK_IMPORTED_MODULE_5__["default"]({ parent: this }),
        new _Back_Back__WEBPACK_IMPORTED_MODULE_6__["default"]({ parent: this }),
      ]));
  }

  handleShowOverlay = (state, { action }) => {
    if (action === 'GameWin' || action === 'GameLose') {
      const overlay = new _Overlay_Overlay__WEBPACK_IMPORTED_MODULE_8__["default"]({ parent: this });
      this.setChildren([overlay]);
      setTimeout(() => {
        overlay.show();
      }, 0);
    }
  };

  handleShowModal = (state, { action }) => {
    if (action === 'GameWin' || action === 'GameLose') {
      if (_core_appStore__WEBPACK_IMPORTED_MODULE_7__["default"].getState().sound === 'ON') {
        const click =
          action === 'GameWin'
            ? new Audio(_assets_sounds_bell_mp3__WEBPACK_IMPORTED_MODULE_10__)
            : new Audio(_assets_sounds_lose_mp3__WEBPACK_IMPORTED_MODULE_11__);
        click.play().catch((err) => {
          console.log('Audio blocked:', err);
        });
      }

      const modal = new _Modal_Modal__WEBPACK_IMPORTED_MODULE_9__["default"]({ parent: this });
      this.setChildren([modal]);
      setTimeout(() => {
        modal.show();
      }, 0);
    }
  };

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
      new _Score_Score__WEBPACK_IMPORTED_MODULE_3__["default"](this),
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
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../core/dispatcher */ "./src/core/dispatcher.js");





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
    if (
      from === 'Grid' ||
      from === 'Add' ||
      from === 'Eraser' ||
      from === 'Revert' ||
      from === 'Shuffle'
    ) {
      const { score, grid } = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState();
      const isAllCellsEmpty = grid.every((c) => c.value === '');
      const isGridLength50 = grid.length >= 50 * 9;

      this.setContent(`${score}/100`);

      // условия победы
      if (score >= 100 || isAllCellsEmpty) {
        (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_3__.dispatch)({ type: 'gameStatus_WIN', from: 'Score', action: 'GameWin' });
      }

      // условия поражения
      if (isGridLength50) {
        (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_3__.dispatch)({
          type: 'gameStatus_LOSE',
          from: 'Score',
          action: 'GameLose',
        });
      }

      const ap = this.parent.parent.AssistPanel.children;
      const arr = [ap[0], ap[1], ap[2], ap[4]];
      const isEmpty = arr.every((e) => {
        return parseInt(e.children[0].element.textContent) === 0;
      });

      if (isEmpty) {
        (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_3__.dispatch)({
          type: 'gameStatus_LOSE',
          from: 'Score',
          action: 'GameLose',
        });
      }
    }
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
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"score":"src-components-GameScreen-InfoPanel-Score-score"});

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

  handleStoreUpdate = (state, { action }) => {
    if (
      action === 'GameWin' ||
      action === 'GameLose' ||
      _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().score >= 100
    ) {
      this.stopTimer();
      return;
    }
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

/***/ "./src/components/Modal/Modal.js":
/*!***************************************!*\
  !*** ./src/components/Modal/Modal.js ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Modal)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Title_Title__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Title/Title */ "./src/components/Title/Title.js");
/* harmony import */ var _Modal_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Modal.module */ "./src/components/Modal/Modal.module.scss");
/* harmony import */ var _Stats_Stats__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Stats/Stats */ "./src/components/Stats/Stats.js");
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../core/dispatcher */ "./src/core/dispatcher.js");
/* harmony import */ var _assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/assets/sounds/panel-click.mp3 */ "./src/assets/sounds/panel-click.mp3");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/appStore */ "./src/core/appStore.js");








class Modal extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Modal_module__WEBPACK_IMPORTED_MODULE_2__["default"].modal, 'hidden'],
      parent,
    });

    this.handleClick = this.handleClick.bind(this);

    this.setListeners({
      click: this.handleClick,
    });

    this.render();
  }

  render() {
    const container = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      classes: _Modal_module__WEBPACK_IMPORTED_MODULE_2__["default"].container,
      parent: this,
    });

    this.setChildren([container]);

    const title = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content:
        _core_appStore__WEBPACK_IMPORTED_MODULE_6__["default"].getState().gameStatus === 'WIN'
          ? 'Congrats! You won!'
          : 'Ooops... You lost!',
      parent: container,
    });

    const stats = new _Stats_Stats__WEBPACK_IMPORTED_MODULE_3__["default"]({ parent: container });

    const menu = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'div',
      classes: _Modal_module__WEBPACK_IMPORTED_MODULE_2__["default"].menu,
      parent: container,
    });

    container.setChildren([title, stats, menu]);

    const toPlay = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h3',
      content: 'Play Again',
      parent: container,
      listeners: {
        click: () => {
          if (_core_appStore__WEBPACK_IMPORTED_MODULE_6__["default"].getState().sound === 'ON') {
            const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_5__);
            click.play();
          }
          this.parent.hide();
          setTimeout(() => {
            (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `steps_RESET`, from: 'NewGameBtnReset' });
            (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `gameStatus_RESET`, from: 'NewGameBtnReset' });
            (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `shuffle_RESET`, from: 'Reset' });
            (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `addNums_RESET`, from: 'Reset' });
            (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `revert_RESET`, from: 'Reset' });
            (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `score_RESET`, from: 'Reset' });
            (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `timer_RESET`, from: 'Reset' });
            (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `eraser_RESET`, from: 'Reset' });
            (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `grid_RESET`, from: 'Reset' });
            (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_GAME`, from: 'NewGameBtn' });
            (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({
              type: 'prevScreen_RESET',
              from: 'Reset',
              prevScreen: 'START',
            });
          }, 300);
        },
      },
    });

    const toResults = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h3',
      content: 'To Results',
      parent: container,
      listeners: {
        click: () => {
          if (_core_appStore__WEBPACK_IMPORTED_MODULE_6__["default"].getState().sound === 'ON') {
            const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_5__);
            click.play();
          }
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `timer_RESET`, from: 'Modal' });
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({
            type: `screen_RESULTS`,
            from: 'Modal',
          });
          console.log(_core_appStore__WEBPACK_IMPORTED_MODULE_6__["default"].getState());
          // dispatch({
          //   type: 'prevScreen_RESET',
          //   from: 'Modal',
          //   prevScreen: 'RESULTS',
          // });
          console.log(_core_appStore__WEBPACK_IMPORTED_MODULE_6__["default"].getState());
        },
      },
    });

    const toMenu = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h3',
      content: 'To Menu',
      parent: container,
      listeners: {
        click: () => {
          if (_core_appStore__WEBPACK_IMPORTED_MODULE_6__["default"].getState().sound === 'ON') {
            const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_5__);
            click.play();
          }
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `timer_RESET`, from: 'Modal' });
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({
            type: `screen_START`,
            from: 'Modal',
          });
        },
      },
    });

    menu.setChildren([toPlay, toResults, toMenu]);
  }

  handleClick() {}

  onUnmount() {
    this.children.forEach((child) => child.remove());
    this.children.length = 0;
    this.removeListeners();
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }
}


/***/ }),

/***/ "./src/components/Modal/Modal.module.scss":
/*!************************************************!*\
  !*** ./src/components/Modal/Modal.module.scss ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"modal":"src-components-Modal-modal","container":"src-components-Modal-container","menu":"src-components-Modal-menu"});

/***/ }),

/***/ "./src/components/Overlay/Overlay.js":
/*!*******************************************!*\
  !*** ./src/components/Overlay/Overlay.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Overlay)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Overlay_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Overlay.module */ "./src/components/Overlay/Overlay.module.scss");



class Overlay extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Overlay_module__WEBPACK_IMPORTED_MODULE_1__["default"].overlay, 'hidden'],
      parent,
    });

    // this.handleClick = this.handleClick.bind(this);

    this.childrenComponents = [];

    // this.setListeners({
    //   click: this.handleClick,
    // });
  }

  // handleClick() {
  // this.remove();
  // }

  onUnmount() {
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];
    this.removeListeners();
  }
}


/***/ }),

/***/ "./src/components/Overlay/Overlay.module.scss":
/*!****************************************************!*\
  !*** ./src/components/Overlay/Overlay.module.scss ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"overlay":"src-components-Overlay-overlay"});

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
/* harmony import */ var _Back_Back__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Back/Back */ "./src/components/Back/Back.js");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/appStore */ "./src/core/appStore.js");


// import Title from '../Title/Title';
// import { dispatch } from '../../core/dispatcher';


// import soundMenuClick from '@/assets/sounds/panel-click.mp3';

class ResultsScreen extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_ResultsScreen_module__WEBPACK_IMPORTED_MODULE_1__["default"].screen, 'hidden'],
      parent,
    });

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].subscribe([]);

    this.render();
  }

  render() {
    const container = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      parent: this,
      element: 'div',
      classes: _ResultsScreen_module__WEBPACK_IMPORTED_MODULE_1__["default"].container,
    });

    this.setChildren([container.setChildren([]), new _Back_Back__WEBPACK_IMPORTED_MODULE_2__["default"](this)]);
  }

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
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
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"screen":"src-components-ResultsScreen-screen","container":"src-components-ResultsScreen-container"});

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
/* harmony import */ var _assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/assets/sounds/panel-click.mp3 */ "./src/assets/sounds/panel-click.mp3");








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
        click: (event) => {
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
            type: `sound_TOGGLE`,
            from: 'SettingsSound',
            event,
          });
          if (_core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState().sound === 'ON') {
            const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_6__);
            click.play();
          }
        },
      },
    });

    const theme = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `THEME: ${_core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState().theme}`,
      parent: container,
      listeners: {
        click: (event) => {
          if (_core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState().sound === 'ON') {
            const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_6__);
            click.play();
          }
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
            type: `theme_TOGGLE`,
            from: 'SettingsTheme',
            event,
          });
        },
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
      if (current === 'DARK') {
        document.documentElement.setAttribute('data-theme', 'LIGHT');
      } else {
        document.documentElement.setAttribute('data-theme', 'DARK');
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
/* harmony import */ var _assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/assets/sounds/panel-click.mp3 */ "./src/assets/sounds/panel-click.mp3");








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
      classes:
        Object.keys(_core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().saveGame).length === 0
          ? _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].disabled
          : [],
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
      classes: _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().results.length === 0 ? _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].disabled : [],
      listeners: {
        click: this.onResultsClick,
      },
      parent: container,
    });
    console.log(_core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().results);
    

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
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_6__);
      click.play();
    }
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_GAME`, from: 'ResumeGameBtn', event });
  };

  onNewGameClick = (event) => {
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_6__);
      click.play();
    }
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `steps_RESET`, from: 'NewGameBtnReset' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `gameStatus_RESET`, from: 'NewGameBtnReset' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `shuffle_RESET`, from: 'NewGameBtnReset' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `revert_RESET`, from: 'NewGameBtnReset' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `grid_RESET`, from: 'NewGameBtnReset', event });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `score_RESET`, from: 'NewGameBtn', event });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `timer_RESET`, from: 'NewGameBtn', event });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `eraser_RESET`, from: 'NewGameBtn' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `addNums_RESET`, from: 'NewGameBtn', event });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_GAME`, from: 'NewGameBtn', event });
  };

  onContinueClick = () => {
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_6__);
      click.play();
    }
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `continue_GAME`, from: 'ContinueIngame' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_GAME`, from: 'ResumeGameBtn' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: 'prevScreen_RESET', from: 'Reset', prevScreen: 'START' });
  };

  onSettingsClick = (event) => {
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_6__);
      click.play();
    }
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_SETTINGS`, from: 'SettingsBtn', event });
  };

  onResultsClick = (event) => {
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_6__);
      click.play();
    }
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_RESULTS`, from: 'ResultsBtn', event });
  };

  onChangeModeClick = (event) => {
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_6__);
      click.play();
    }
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

/***/ "./src/components/Stats/Stats.js":
/*!***************************************!*\
  !*** ./src/components/Stats/Stats.js ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Stats)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../core/appStore */ "./src/core/appStore.js");
/* harmony import */ var _Stats_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Stats.module */ "./src/components/Stats/Stats.module.scss");




class Stats extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(props) {
    super({
      element: 'div',
      classes: [_Stats_module__WEBPACK_IMPORTED_MODULE_2__["default"].stats],
      ...props,
    });

    this.handleClick = this.handleClick.bind(this);

    this.setListeners({
      click: this.handleClick,
    });

    this.render();
  }

  render() {
    const mode = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'p',
      content: `mode: ${_core_appStore__WEBPACK_IMPORTED_MODULE_1__["default"].getState().gameMode}`,
      parent: this,
    });

    const score = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'p',
      content: `score: ${_core_appStore__WEBPACK_IMPORTED_MODULE_1__["default"].getState().score}`,
      parent: this,
    });

    const status = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'p',
      content: `status: ${_core_appStore__WEBPACK_IMPORTED_MODULE_1__["default"].getState().gameStatus === 'WIN' ? '🏆' : '❌'}`,
      parent: this,
    });

    function getTime() {
      const seconds = _core_appStore__WEBPACK_IMPORTED_MODULE_1__["default"].getState().time;
      const m = String(Math.floor(seconds / 60)).padStart(2, '0');
      const s = String(seconds % 60).padStart(2, '0');
      return `${m}:${s}`;
    }

    const time = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'p',
      content: `time: ${getTime()}`,
      parent: this,
    });

    const steps = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
      element: 'p',
      content: `steps: ${Math.floor(_core_appStore__WEBPACK_IMPORTED_MODULE_1__["default"].getState().steps)}`,
      parent: this,
    });

    this.setChildren([mode, score, status, time, steps]);
  }

  handleClick() {}

  onUnmount() {
    this.children.forEach((child) => child.remove());
    this.children.length = 0;
    this.removeListeners();
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }
}


/***/ }),

/***/ "./src/components/Stats/Stats.module.scss":
/*!************************************************!*\
  !*** ./src/components/Stats/Stats.module.scss ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"stats":"src-components-Stats-stats"});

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
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"h1":"src-components-Title-h1","h2":"src-components-Title-h2","h3":"src-components-Title-h3"});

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

  constructor({ element = 'div', namespace, parent, ...rest }) {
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
  saveGame: {},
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

  hints: 0,

  revertCount: 1,
  revertGrid: [],
  revertScore: 0,

  shuffleCount: 5,

  gameStatus: 'INGAME',

  steps: 0,

  results: [{}],
};

// --- Пытаемся загрузить сохранение ---
function loadFromLocalStorage() {
  try {
    const raw = localStorage.getItem('appStore');
    if (!raw) return null;

    const data = JSON.parse(raw);
    if (typeof data !== 'object' || data === null) return null;

    return data;
  } catch (err) {
    console.warn('Не удалось загрузить localStorage', err);
    return null;
  }
}

// --- Выбираем initial ---
const saved = loadFromLocalStorage();
const appStore = new _Store__WEBPACK_IMPORTED_MODULE_0__["default"](saved || initial);

// --- Выбор цветовой темы для всего приложения ---
document.documentElement.setAttribute('data-theme', appStore.getState().theme);

// --- Первичная запись ---
if (!saved) {
  localStorage.setItem('appStore', JSON.stringify(appStore.getState()));
}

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
  const save = (s) => {
    try {
      localStorage.setItem('appStore', JSON.stringify(s));
    } catch (e) {
      console.warn('LS SAVE ERROR:', e);
    }
    return s;
  };

  const { type } = signal;

  // --- Навигация по экранам ---
  if (type.startsWith('screen_')) {
    return save({
      ...state,
      prevScreen: state.screen,
      screen: type.split('_').at(-1),
    });
  }

  // --- Смена режима ---
  if (type.startsWith('gameMode_')) {
    return save({
      ...state,
      gameMode: type.split('_')[1],
      grid: [],
    });
  }

  switch (type) {
    // --- Таймер ---
    case 'timer_TICK':
      return save({ ...state, time: state.time + 1 });

    case 'timer_RESET':
      return save({ ...state, time: 0 });

    // --- Сбросы ---
    case 'prevScreen_RESET':
      return save({ ...state, prevScreen: signal.prevScreen });

    case 'steps_RESET':
      return save({ ...state, steps: 0 });

    case 'revert_RESET':
      return save({ revertCount: 1, revertGrid: [], revertScore: 0, ...state });

    case 'score_RESET':
      return save({ ...state, score: 0 });

    case 'gameStatus_RESET':
      return save({ ...state, gameStatus: 'INGAME' });

    case 'addNums_RESET':
      return save({ ...state, addNumsUsed: 0 });

    case 'eraser_RESET':
      return save({ ...state, eraserUsed: 0 });

    case 'shuffle_RESET':
      return save({ ...state, shuffleCount: 5 });

    case 'grid_RESET':
      return save({ ...state, grid: [] });

    // --- Тогглы ---
    case 'sound_TOGGLE':
      return save({ ...state, sound: state.sound === 'ON' ? 'OFF' : 'ON' });

    case 'eraser_TOGGLE':
      return save({ ...state, eraser: state.eraser === 'ON' ? 'OFF' : 'ON' });

    case 'theme_TOGGLE':
      return save({
        ...state,
        theme: state.theme === 'LIGHT' ? 'DARK' : 'LIGHT',
      });

    // --- Работа с гридом ---
    case 'grid_CREATE':
    case 'grid_UPDATE': {
      return save({
        ...state,
        grid: [...signal.grid],
        addNumsUsed: signal.addNumsUsed ?? state.addNumsUsed,
        revertCount: type === 'grid_UPDATE' ? 1 : state.revertCount,
      });
    }

    // --- Основная логика игры ---
    case 'update_GAMESTATE': {
      const prevScore = state.score;
      const newScore = signal.newState.score;

      return save({
        ...structuredClone(signal.newState),
        revertGrid:
          newScore > prevScore
            ? [...state.grid]
            : [...(state.revertGrid || [])],
        revertScore: prevScore,
        steps: (state.steps += 0.5),
      });
    }
    // --- Условия победы и поражения ---

    case 'gameStatus_WIN':
      return save({
        ...state,
        gameStatus: 'WIN',
      });

    case 'gameStatus_LOSE':
      return save({
        ...state,
        gameStatus: 'LOSE',
      });

    // --- Инструменты ---
    case 'ERASER_USE':
      if (state.eraserUsed >= state.eraserLimit) return state;
      return save({ ...state, eraserUsed: state.eraserUsed + 1 });

    case 'revert_USE':
      return save({
        ...state,
        revertCount: 0,
        grid: [...state.revertGrid],
        score: state.revertScore,
      });

    case 'shuffle_USE':
      return save({ ...state, shuffleCount: state.shuffleCount - 1 });

    // --- Сохранение игры вручную ---
    case 'save_GAME':
      return save({
        ...state,
        saveGame: structuredClone(state),
      });

    case 'continue_GAME':
      return save({
        ...structuredClone(state.saveGame),
        saveGame: structuredClone(state.saveGame),
        sound: state.sound,
        theme: state.theme,
      });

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
    else state.score += 1; //1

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

/***/ "./src/utils/showIntroModal.js":
/*!*************************************!*\
  !*** ./src/utils/showIntroModal.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   showIntroModal: () => (/* binding */ showIntroModal)
/* harmony export */ });
function showIntroModal() {
  if (localStorage.getItem('introModalAccepted') === 'YES') return;

  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = 0;
  overlay.style.left = 0;
  overlay.style.width = '100vw';
  overlay.style.height = '100vh';
  overlay.style.background = 'rgba(0, 0, 0, 0.35)';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.zIndex = 9999;
  overlay.style.opacity = '0';
  overlay.style.transition = 'opacity 0.25s ease';

  const modal = document.createElement('div');
  modal.style.fontFamily = `'Cinzel', 'Roboto', Verdana, sans-serif`;
  modal.style.background = '#fff';
  modal.style.color = '#000';
  modal.style.padding = '28px 32px';
  modal.style.border = '1px solid black';

  modal.style.maxWidth = '420px';
  modal.style.width = '90%';
  modal.style.transform = 'scale(0.9)';
  modal.style.transition = 'transform 0.25s ease';

  modal.innerHTML = `
    <h2 style="
      margin: 0 0 14px 0;
      font-size: 22px;
      text-align: center;
      font-weight: 600;
    ">Упс...</h2>

    <p style="margin: 0 0 14px 0; font-size: 16px; line-height: 1.45;">
      Если вы это читаете, то, скорей всего, я не успел реализовать:
    </p>

    <ul style="
      margin: 0 0 16px 18px;
      padding: 0;
      font-size: 16px;
      line-height: 1.45;
    ">
      <li> - Условия победы ✔</li>
      <li> - Условия поражения ✔</li>
      <li> - Таблица рекордов ❌</li>
    </ul>

    <p style="margin: 0 0 22px 0; font-size: 16px; line-height: 1.45;">
      Буду признателен, если дадите мне ещё пару дней. Спасибо!
    </p>

    <button id="modal-ok-btn" style="
      width: 100%;
      padding: 12px 0;
      border: none;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;

      background: #000;     /* тёмная кнопка */
      color: #fff;          /* светлый текст */


      transition: transform 0.15s ease, opacity 0.2s ease;
    ">Я подумаю...</button>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  requestAnimationFrame(() => {
    overlay.style.opacity = '1';
    modal.style.transform = 'scale(1)';
  });

  modal.querySelector('#modal-ok-btn').addEventListener('click', () => {
    localStorage.setItem('introModalAccepted', 'YES');

    modal.style.transform = 'scale(0.85)';
    overlay.style.opacity = '0';

    setTimeout(() => overlay.remove(), 230);
  });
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
/* harmony import */ var _utils_showIntroModal__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils/showIntroModal */ "./src/utils/showIntroModal.js");

 // убрать

const app = new _components_App_App__WEBPACK_IMPORTED_MODULE_0__["default"]();
document.body.append(app.element);

window.addEventListener('load', () => {
  (0,_utils_showIntroModal__WEBPACK_IMPORTED_MODULE_1__.showIntroModal)(); // убрать
  app.show();
});

})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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O0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDZCQUE2QixnQkFBZ0I7QUFDN0MsS0FBSztBQUNMO0FBQ0E7O0FBRUE7QUFDQSwrQkFBK0IsZ0JBQWdCO0FBQy9DO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxRQUFRO0FBQ1I7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLE1BQU07QUFDTjtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQSx5Q0FBeUM7QUFDekM7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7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Q0FBa0MsT0FBTztBQUN6QztBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUNWZTtBQUNmO0FBQ0E7O0FBRUE7QUFDQSxrQ0FBa0MsT0FBTztBQUN6QztBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsZUFBZSxXQUFXO0FBQzFCOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHOztBQUVIO0FBQ0E7Ozs7Ozs7VUM3QkE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7Ozs7V0N0QkE7V0FDQTtXQUNBO1dBQ0E7V0FDQSx5Q0FBeUMsd0NBQXdDO1dBQ2pGO1dBQ0E7V0FDQSxFOzs7OztXQ1BBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EsR0FBRztXQUNIO1dBQ0E7V0FDQSxDQUFDLEk7Ozs7O1dDUEQsd0Y7Ozs7O1dDQUE7V0FDQTtXQUNBO1dBQ0EsdURBQXVELGlCQUFpQjtXQUN4RTtXQUNBLGdEQUFnRCxhQUFhO1dBQzdELEU7Ozs7O1dDTkE7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0Esa0M7Ozs7Ozs7Ozs7Ozs7QUNsQnVDO0FBQ2lCLENBQUM7O0FBRXpELGdCQUFnQiwyREFBRztBQUNuQjs7QUFFQTtBQUNBLEVBQUUscUVBQWMsSUFBSTtBQUNwQjtBQUNBLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9BcHAvQXBwLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0FwcC9BcHAubW9kdWxlLnNjc3M/NmYyYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9CYWNrL0JhY2suanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvQmFjay9CYWNrLm1vZHVsZS5zY3NzP2RhYTYiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9BZGQvQWRkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvQWRkL0FkZC5tb2R1bGUuc2Nzcz9lYTIzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvQXNzaXN0UGFuZWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9Bc3Npc3RQYW5lbC5tb2R1bGUuc2Nzcz83NjA1Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvRXJhc2VyL0VyYXNlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0VyYXNlci9FcmFzZXIubW9kdWxlLnNjc3M/MDJmNSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0hpbnRzL0hpbnRzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvSGludHMvSGludHMubW9kdWxlLnNjc3M/OTJjYyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL1JldmVydHMvUmV2ZXJ0cy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL1JldmVydHMvUmV2ZXJ0cy5tb2R1bGUuc2Nzcz9mMDY5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvU2h1ZmZsZS9TaHVmZmxlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvU2h1ZmZsZS9TaHVmZmxlLm1vZHVsZS5zY3NzPzZhMTEiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udGludWUvQ29udGludWUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udGludWUvQ29udGludWUubW9kdWxlLnNjc3M/YzEyZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9Db250cm9sUGFuZWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udHJvbFBhbmVsLm1vZHVsZS5zY3NzP2JjZDEiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvUmVzZXQvUmVzZXQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvUmVzZXQvUmVzZXQubW9kdWxlLnNjc3M/MzcxOCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9TYXZlR2FtZS9TYXZlR2FtZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9TYXZlR2FtZS9TYXZlR2FtZS5tb2R1bGUuc2Nzcz8wODk0Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NldHRpbmdzL1NldHRpbmdzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NldHRpbmdzL1NldHRpbmdzLm1vZHVsZS5zY3NzPzQwNWQiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9DZWxsL0NlbGwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9DZWxsL0NlbGwubW9kdWxlLnNjc3M/OTcxYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVHcmlkL0dhbWVHcmlkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vR2FtZUdyaWQvR2FtZUdyaWQubW9kdWxlLnNjc3M/YTY1MiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lU2NyZWVuLm1vZHVsZS5zY3NzPzA1NTciLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvSW5mb1BhbmVsLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL0luZm9QYW5lbC5tb2R1bGUuc2Nzcz8xMzQ2Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL01vZGUvTW9kZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9Nb2RlL01vZGUubW9kdWxlLnNjc3M/NzRmNSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9TY29yZS9TY29yZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9TY29yZS9TY29yZS5tb2R1bGUuc2Nzcz9mMGFmIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1RpbWVyL1RpbWVyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1RpbWVyL1RpbWVyLm1vZHVsZS5zY3NzPzk4NDkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvTW9kYWwvTW9kYWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvTW9kYWwvTW9kYWwubW9kdWxlLnNjc3M/OTE2ZSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9PdmVybGF5L092ZXJsYXkuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvT3ZlcmxheS9PdmVybGF5Lm1vZHVsZS5zY3NzPzY4MjgiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvUmVzdWx0c1NjcmVlbi9SZXN1bHRzU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1Jlc3VsdHNTY3JlZW4vUmVzdWx0c1NjcmVlbi5tb2R1bGUuc2Nzcz9hZDE5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuLm1vZHVsZS5zY3NzP2I5ZjgiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4ubW9kdWxlLnNjc3M/MTlkZSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9TdGF0cy9TdGF0cy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9TdGF0cy9TdGF0cy5tb2R1bGUuc2Nzcz9jYjliIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1RpdGxlL1RpdGxlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1RpdGxlL1RpdGxlLm1vZHVsZS5zY3NzPzcxZjkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbnN0YW50cy9nYW1lQ29uc3RhbnRzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL0Jhc2VDb21wb25lbnQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvU3RvcmUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvYXBwU3RvcmUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvZGlzcGF0Y2hlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9yZWR1Y2VyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9zdHlsZXMvZ2xvYmFsLnNjc3M/ODEzMiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvY291bnRQYWlycy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvY3JlYXRlR3JpZC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvZ2FtZUxvZ2ljLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy91dGlscy9nZXRSYW5kb21JbnQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL3Nob3dJbnRyb01vZGFsLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy91dGlscy9zaHVmZmxlQXJyYXkuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL3NodWZmbGVHcmlkVmFsdWVzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvZ2xvYmFsIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcblxuaW1wb3J0IFN0YXJ0U2NyZWVuIGZyb20gJ0AvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbic7XG5pbXBvcnQgR2FtZVNjcmVlbiBmcm9tICcuLi9HYW1lU2NyZWVuL0dhbWVTY3JlZW4nO1xuaW1wb3J0IFNldHRpbmdzU2NyZWVuIGZyb20gJy4uL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuJztcbmltcG9ydCBSZXN1bHRzU2NyZWVuIGZyb20gJy4uL1Jlc3VsdHNTY3JlZW4vUmVzdWx0c1NjcmVlbic7XG5cbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9BcHAubW9kdWxlJztcbmltcG9ydCAnQC9zdHlsZXMvZ2xvYmFsJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXBwIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgLi4ucHJvcHMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuYXBwLCAnaGlkZGVuJ10sXG4gICAgfSk7XG5cbiAgICB0aGlzLmFjdGl2ZVNjcmVlbiA9IG51bGw7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbXG4gICAgICB0aGlzLmhhbmRsZVNob3dTdGFydFNjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd0dhbWVTY3JlZW4sXG4gICAgICB0aGlzLmhhbmRsZVNob3dTZXR0aW5nc1NjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd1Jlc3VsdHNTY3JlZW4sXG4gICAgXSk7XG4gIH1cblxuICBvbk1vdW50KCkge1xuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgdGhpcy5oYW5kbGVLZXlQcmVzcyk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigna2V5dXAnLCB0aGlzLmhhbmRsZUtleVByZXNzKTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgfVxuXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgLy8gRVNDIEtFWSBIQU5ETEVSXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgaGFuZGxlS2V5UHJlc3MgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoZXZlbnQua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgY29uc3QgeyBzY3JlZW4gfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgICBpZiAoc2NyZWVuICE9PSAnU1RBUlQnKSB7XG4gICAgICAgIGRpc3BhdGNoKHsgdHlwZTogJ3NjcmVlbl9TVEFSVCcsIGZyb206ICdFc2NhcGUnLCBldmVudCB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAvLyBTQ1JFRU4gU1dJVENIIExPR0lDXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgc2hvd1NjcmVlbihTY3JlZW5DbGFzcykge1xuICAgIGNvbnN0IG5ld1NjcmVlbiA9IG5ldyBTY3JlZW5DbGFzcyh0aGlzKTtcblxuICAgIGlmICghdGhpcy5hY3RpdmVTY3JlZW4pIHtcbiAgICAgIHRoaXMuc2V0Q2hpbGRyZW4oW25ld1NjcmVlbl0pO1xuICAgICAgdGhpcy5hY3RpdmVTY3JlZW4gPSBuZXdTY3JlZW47XG4gICAgICBuZXdTY3JlZW4uc2hvdygpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG9sZFNjcmVlbiA9IHRoaXMuYWN0aXZlU2NyZWVuO1xuICAgIHRoaXMuYWN0aXZlU2NyZWVuID0gbmV3U2NyZWVuO1xuXG4gICAgb2xkU2NyZWVuLmhpZGUoKTtcblxuICAgIGNvbnN0IGVsZW1lbnQgPSBvbGRTY3JlZW4uZWxlbWVudDtcbiAgICBjb25zdCBvbkVuZCA9IChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IGVsZW1lbnQgJiYgZS5wcm9wZXJ0eU5hbWUgPT09ICdvcGFjaXR5Jykge1xuICAgICAgICBlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RyYW5zaXRpb25lbmQnLCBvbkVuZCk7XG4gICAgICAgIG9sZFNjcmVlbi5yZW1vdmUoKTtcbiAgICAgICAgdGhpcy5zZXRDaGlsZHJlbihbbmV3U2NyZWVuXSk7XG4gICAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiBuZXdTY3JlZW4uc2hvdygpKTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKCd0cmFuc2l0aW9uZW5kJywgb25FbmQpO1xuICB9XG5cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAvLyBTVEFURSBXQVRDSEVSU1xuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgaGFuZGxlU2hvd1N0YXJ0U2NyZWVuID0gKHsgc2NyZWVuIH0sIHsgZnJvbSB9ID0ge30pID0+IHtcbiAgICBjb25zdCBibG9ja2VkID0gW1xuICAgICAgJ1RpbWVyJyxcbiAgICAgICdHcmlkJyxcbiAgICAgICdHYW1lTW9kZUJ0bicsXG4gICAgICAnTmV3R2FtZUJ0bicsXG4gICAgICAnTmV3R2FtZUJ0blJlc2V0JyxcbiAgICBdO1xuICAgIGlmIChzY3JlZW4gIT09ICdTVEFSVCcgfHwgYmxvY2tlZC5pbmNsdWRlcyhmcm9tKSkgcmV0dXJuO1xuXG4gICAgdGhpcy5zaG93U2NyZWVuKFN0YXJ0U2NyZWVuKTtcbiAgfTtcblxuICBoYW5kbGVTaG93R2FtZVNjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgY29uc3QgYmxvY2tlZCA9IFtcbiAgICAgICdUaW1lcicsXG4gICAgICAnR3JpZCcsXG4gICAgICAnTmV3R2FtZUJ0blJlc2V0JyxcbiAgICAgICdBZGQnLFxuICAgICAgJ0VyYXNlcicsXG4gICAgICAnUmV2ZXJ0JyxcbiAgICAgICdTaHVmZmxlJyxcbiAgICAgICdSZXNldCcsXG4gICAgICAnU2F2ZUdhbWUnLFxuICAgICAgJ0NvbnRpbnVlSW5nYW1lJyxcbiAgICAgICdDb250aW51ZU1lbnUnLFxuICAgICAgJ1Njb3JlJyxcbiAgICAgICdNb2RhbCcsXG4gICAgXTtcbiAgICBpZiAoc2NyZWVuICE9PSAnR0FNRScgfHwgYmxvY2tlZC5pbmNsdWRlcyhmcm9tKSkgcmV0dXJuO1xuXG4gICAgdGhpcy5zaG93U2NyZWVuKEdhbWVTY3JlZW4pO1xuICB9O1xuXG4gIGhhbmRsZVNob3dTZXR0aW5nc1NjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgY29uc3QgYmxvY2tlZCA9IFsnVGltZXInLCAnU2V0dGluZ3NTb3VuZCcsICdTZXR0aW5nc1RoZW1lJ107XG4gICAgaWYgKHNjcmVlbiAhPT0gJ1NFVFRJTkdTJyB8fCBibG9ja2VkLmluY2x1ZGVzKGZyb20pKSByZXR1cm47XG5cbiAgICB0aGlzLnNob3dTY3JlZW4oU2V0dGluZ3NTY3JlZW4pO1xuICB9O1xuXG4gIGhhbmRsZVNob3dSZXN1bHRzU2NyZWVuID0gKHsgc2NyZWVuIH0sIHsgZnJvbSB9ID0ge30pID0+IHtcbiAgICBpZiAoc2NyZWVuICE9PSAnUkVTVUxUUycgfHwgZnJvbSA9PT0gJ1RpbWVyJykgcmV0dXJuO1xuXG4gICAgdGhpcy5zaG93U2NyZWVuKFJlc3VsdHNTY3JlZW4pO1xuICB9O1xufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJhcHBcIjpcInNyYy1jb21wb25lbnRzLUFwcC1hcHBcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0JhY2subW9kdWxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEJhY2sgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmJhY2tdLFxuICAgICAgY29udGVudDogJzwtIEJhY2sgdG8gLi4uJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHsgJ2RhdGEtYnRuJzogJ2JhY2stYnRuJyB9LFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcblxuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuICB9XG5cbiAgaGFuZGxlQ2xpY2soZXZlbnQpIHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG5cbiAgICBjb25zdCBwcmV2U2NyZWVuID0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5wcmV2U2NyZWVuO1xuICAgIGNvbnN0IGN1cnJlbnRTY3JlZW4gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLnNjcmVlbjtcbiAgICBsZXQgcm91dGUgPSAnc2NyZWVuXyc7XG5cbiAgICBpZiAocHJldlNjcmVlbiA9PT0gJ0dBTUUnICYmIGN1cnJlbnRTY3JlZW4gPT09ICdTRVRUSU5HUycpIHtcbiAgICAgIHJvdXRlICs9ICdHQU1FJztcbiAgICB9IGVsc2UgaWYgKHByZXZTY3JlZW4gPT09ICdHQU1FJyAmJiBjdXJyZW50U2NyZWVuID09PSAnUkVTVUxUUycpIHtcbiAgICAgIHJvdXRlICs9ICdTVEFSVCc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJvdXRlICs9ICdTVEFSVCc7XG4gICAgfVxuXG4gICAgLy8gY29uc29sZS5sb2coJ3ByZXZTY3JlZW4gLSAnLHByZXZTY3JlZW4pO1xuXG4gICAgLy8gY29uc3Qgc2NyZWVucyA9IHtcbiAgICAvLyAgIEdBTUU6ICdTVEFSVCcsXG4gICAgLy8gICBTVEFSVDogJ1NUQVJUJyxcbiAgICAvLyAgIFJFU1VMVFM6ICdTVEFSVCcsXG4gICAgLy8gICBTRVRUSU5HUzogcHJldlNjcmVlbiA9PT0gJ0dBTUUnID8gJ0dBTUUnIDogJ1NUQVJUJyxcbiAgICAvLyAgIC8vIFNFVFRJTkdTOiAnR0FNRScsXG4gICAgLy8gfTtcbiAgICAvLyBjb25zb2xlLmxvZygncm91dGUgLSAnLCBzY3JlZW5zW3ByZXZTY3JlZW5dKTtcblxuICAgIC8vIGxldCBzY3JlZW5UeXBlID0gYHNjcmVlbl8ke3NjcmVlbnNbcHJldlNjcmVlbl19YDtcblxuICAgIC8vICR7cHJldlNjcmVlbiA9PT0gJ0dBTUUnID8gJ0dBTUUnIDogJ1NUQVJUJ31gLFxuICAgIC8vIGNvbnNvbGUubG9nKHNjcmVlblR5cGUpO1xuICAgIC8vIGNvbnNvbGUubG9nKGFwcFN0b3JlLmdldFN0YXRlKCkpO1xuXG4gICAgZGlzcGF0Y2goe1xuICAgICAgLy8gdHlwZTogYHNjcmVlbl8ke3ByZXZTY3JlZW4gPT09ICdHQU1FJyA/ICdHQU1FJyA6ICdTVEFSVCd9YCxcbiAgICAgIC8vIHR5cGU6IGBzY3JlZW5fU0VUVElOR1NgLFxuICAgICAgdHlwZTogcm91dGUsXG4gICAgICBmcm9tOiAnQmFjaycsXG4gICAgICBldmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJiYWNrXCI6XCJzcmMtY29tcG9uZW50cy1CYWNrLWJhY2tcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0FkZC5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHNvdW5kUGFuZWxDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQWRkIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5hZGRdLFxuICAgICAgY29udGVudDogJ0FkZCcsXG4gICAgICBwYXJlbnQsXG4gICAgICBpZDogJ2FkZCcsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0KHQvtC30LTQsNC10Lwg0LTQvtGH0LXRgNC90LjQuSDRjdC70LXQvNC10L3RgiDQtNC70Y8g0L7RgtC+0LHRgNCw0LbQtdC90LjRjyDQutC+0LvQuNGH0LXRgdGC0LLQsFxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjb250ZW50OlxuICAgICAgICBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWQsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY291bnQsXG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKGNvdW50Q29tcG9uZW50KTtcblxuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuXG4gICAgLy8g0KHQvtGB0YLQvtGP0L3QuNC1IFwi0L3QtdCw0LrRgtC40LLQvdC+XCIsINC10YHQu9C4INC70LjQvNC40YIg0LjRgdGH0LXRgNC/0LDQvVxuICAgIGNvbnN0IGNvdW50ID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZDtcbiAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuXG4gICAgLy8g0J/QvtC00L/QuNGB0LrQsCDQvdCwINC+0LHQvdC+0LLQu9C10L3QuNGPIHN0b3JlXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlVXBkYXRlQWRkTnVtc0xpbWl0XSk7XG5cbiAgICAvLyDQndCw0LLQtdGI0LjQstCw0LXQvCDQutC70LjQuiDQvtC00LjQvSDRgNCw0LdcbiAgICB0aGlzLnNldExpc3RlbmVycyh7IGNsaWNrOiAoKSA9PiB0aGlzLnJlbmV3R3JpZCgpIH0pO1xuICB9XG5cbiAgcmVuZXdHcmlkKCkge1xuICAgIGNvbnN0IGdyaWQgPSB0aGlzLmFkZE51bWJlcnMoKTtcblxuICAgIGNvbnN0IGFkZE51bXNVc2VkID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZCA+IDBcbiAgICAgICAgPyBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkICsgMVxuICAgICAgICA6IGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWQ7XG5cbiAgICBkaXNwYXRjaCh7IHR5cGU6ICdncmlkX1VQREFURScsIGZyb206ICdBZGQnLCBncmlkLCBhZGROdW1zVXNlZCB9KTtcblxuICAgIGNvbnN0IGNvdW50ID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZDtcbiAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuXG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuXG4gICAgLy8g0J7QsdC90L7QstC70Y/QtdC8INC+0YLQvtCx0YDQsNC20LXQvdC40LUg0YHRh9C10YLRh9C40LrQsFxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzWzBdLnNldENvbnRlbnQoY291bnQpO1xuICB9XG5cbiAgYWRkTnVtYmVycygpIHtcbiAgICBjb25zdCB7IGdhbWVNb2RlLCBncmlkIH0gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuXG4gICAgY29uc3QgTUFYX1JPV1MgPSA1MDtcbiAgICBjb25zdCBST1dfU0laRSA9IDk7XG4gICAgY29uc3QgTUFYX0NFTExTID0gTUFYX1JPV1MgKiBST1dfU0laRTtcblxuICAgIGNvbnN0IHJlbWFpbmluZ1ZhbHVlcyA9IGdyaWQuZmlsdGVyKChjKSA9PiBjLnZhbHVlKS5tYXAoKGMpID0+IGMudmFsdWUpO1xuXG4gICAgbGV0IGFkZFZhbHVlcztcblxuICAgIHN3aXRjaCAoZ2FtZU1vZGUpIHtcbiAgICAgIGNhc2UgJ0NMQVNTSUMnOlxuICAgICAgICBhZGRWYWx1ZXMgPSByZW1haW5pbmdWYWx1ZXMuc2xpY2UoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdSQU5ET00nOlxuICAgICAgICBhZGRWYWx1ZXMgPSB0aGlzLnNodWZmbGUocmVtYWluaW5nVmFsdWVzKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdDSEFPVElDJzpcbiAgICAgICAgYWRkVmFsdWVzID0gcmVtYWluaW5nVmFsdWVzLm1hcCgoKSA9PiB0aGlzLnJhbmRvbURpZ2l0KCkpO1xuICAgICAgICBicmVhaztcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIHJldHVybiBncmlkO1xuICAgIH1cblxuICAgIGNvbnN0IGFkZGl0aW9ucyA9IGFkZFZhbHVlcy5tYXAoKHZhbHVlKSA9PiAoe1xuICAgICAgaWQ6IDAsXG4gICAgICB2YWx1ZSxcbiAgICAgIHNlbGVjdGVkOiBmYWxzZSxcbiAgICAgIGFjdGl2ZTogdHJ1ZSxcbiAgICB9KSk7XG5cbiAgICBjb25zdCBjb21iaW5lZCA9IGdyaWQuY29uY2F0KGFkZGl0aW9ucyk7XG4gICAgY29uc3QgbGltaXRlZCA9IGNvbWJpbmVkLnNsaWNlKDAsIE1BWF9DRUxMUyk7XG5cbiAgICBjb25zdCBuZXdHcmlkID0gbGltaXRlZC5tYXAoKGNlbGwsIGkpID0+ICh7XG4gICAgICAuLi5jZWxsLFxuICAgICAgaWQ6IGksXG4gICAgfSkpO1xuXG4gICAgcmV0dXJuIG5ld0dyaWQ7XG4gIH1cblxuICBzaHVmZmxlKGFycikge1xuICAgIHJldHVybiBhcnIuc2xpY2UoKS5zb3J0KCgpID0+IE1hdGgucmFuZG9tKCkgLSAwLjUpO1xuICB9XG5cbiAgcmFuZG9tRGlnaXQoKSB7XG4gICAgcmV0dXJuIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDkpICsgMTtcbiAgfVxuXG4gIGhhbmRsZVVwZGF0ZUFkZE51bXNMaW1pdCA9IChfLCB7IGZyb20gfSkgPT4ge1xuICAgIGlmIChmcm9tICE9PSAnQWRkJykgcmV0dXJuO1xuICAgIGNvbnN0IGNvdW50ID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZDtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50c1swXS5zZXRDb250ZW50KGNvdW50KTtcblxuICAgIGlmIChjb3VudCA9PT0gMCkgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gICAgZWxzZSB0aGlzLnJlbW92ZUNsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINC+0YIgc3RvcmVcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG5cbiAgICAvLyDQo9C00LDQu9GP0LXQvCDRgdC70YPRiNCw0YLQtdC70Lgg0LrQu9C40LrQsFxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiYWRkXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUFkZC1hZGRcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUFkZC1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQXNzaXN0UGFuZWwubW9kdWxlJztcbmltcG9ydCBBZGROdW1iZXJzIGZyb20gJy4vQWRkL0FkZCc7XG5pbXBvcnQgRXJhc2VyIGZyb20gJy4vRXJhc2VyL0VyYXNlcic7XG5pbXBvcnQgSGludHMgZnJvbSAnLi9IaW50cy9IaW50cyc7XG5pbXBvcnQgUmV2ZXJ0cyBmcm9tICcuL1JldmVydHMvUmV2ZXJ0cyc7XG5pbXBvcnQgU2h1ZmZsZSBmcm9tICcuL1NodWZmbGUvU2h1ZmZsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEFzc2lzdFBhbmVsIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5wYW5lbF0sXG4gICAgICBpZDogJ2Fzc2lzdCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdOyAvLyDQtNC70Y8g0YPQtNC+0LHQvdC+0LPQviDRhdGA0LDQvdC10L3QuNGPINC00L7Rh9C10YDQvdC40YUg0LrQvtC80L/QvtC90LXQvdGC0L7QslxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgLy8g0KHQvdCw0YfQsNC70LAg0YPQtNCw0LvRj9C10Lwg0L/RgNC10LTRi9C00YPRidC40YUg0LTQtdGC0LXQuSwg0LXRgdC70Lgg0LXRgdGC0YxcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICBjb25zdCBhZGROdW1iZXJzID0gbmV3IEFkZE51bWJlcnMoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgY29uc3QgZXJhc2VyID0gbmV3IEVyYXNlcih7IHBhcmVudDogdGhpcyB9KTtcbiAgICBjb25zdCBoaW50cyA9IG5ldyBIaW50cyh7IHBhcmVudDogdGhpcyB9KTtcbiAgICBjb25zdCByZXZlcnRzID0gbmV3IFJldmVydHMoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgY29uc3Qgc2h1ZmZsZSA9IG5ldyBTaHVmZmxlKHsgcGFyZW50OiB0aGlzIH0pO1xuXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMucHVzaChhZGROdW1iZXJzLCBlcmFzZXIsIGhpbnRzLCByZXZlcnRzLCBzaHVmZmxlKTtcblxuICAgIC8vINCY0YHQv9C+0LvRjNC30YPQtdC8INC80LXRgtC+0LQgc2V0Q2hpbGRyZW4g0LHQsNC30L7QstC+0LPQviDQutC70LDRgdGB0LBcbiAgICB0aGlzLnNldENoaWxkcmVuKHRoaXMuY2hpbGRyZW5Db21wb25lbnRzKTtcbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQstGB0LXRhSDQtNC10YLQtdC5INC/0YDQuCDRgNCw0LfQvNC+0L3RgtC40YDQvtCy0LDQvdC40LhcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicGFuZWxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtcGFuZWxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0VyYXNlci5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHNvdW5kUGFuZWxDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRXJhc2VyIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5lcmFzZXJdLFxuICAgICAgY29udGVudDogJ0VyYXNlcicsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0JTQvtGH0LXRgNC90LjQuSDQutC+0LzQv9C+0L3QtdC90YIg0LTQu9GPINGB0YfQtdGC0YfQuNC60LBcbiAgICBjb25zdCBjb3VudENvbXBvbmVudCA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyVXNlZCxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKGNvdW50Q29tcG9uZW50KTtcbiAgICB0aGlzLnNldENoaWxkcmVuKHRoaXMuY2hpbGRyZW5Db21wb25lbnRzKTtcblxuICAgIGNvbnN0IGNvdW50ID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlclVzZWQ7XG4gICAgaWYgKGNvdW50ID09PSAwKSB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcblxuICAgIC8vINCf0L7QtNC/0LjRgdC60LAg0L3QsCBzdG9yZVxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZVVwZGF0ZUVyYXNlQ291bnRdKTtcblxuICAgIC8vINCd0LDQstC10YjQuNCy0LDQtdC8INC60LvQuNC6INC+0LTQuNC9INGA0LDQt1xuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHsgY2xpY2s6ICgpID0+IHRoaXMudHJ5QWN0aXZhdGVFcmFzZXIoKSB9KTtcbiAgfVxuXG4gIHRyeUFjdGl2YXRlRXJhc2VyKCkge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZFBhbmVsQ2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cblxuICAgIGNvbnN0IHN0YXRlID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcblxuICAgIGlmIChzdGF0ZS5lcmFzZXJVc2VkID49IHN0YXRlLmVyYXNlckxpbWl0KSB7XG4gICAgICBjb25zb2xlLndhcm4oJ9Cb0LDRgdGC0LjQuiDQsdC+0LvRjNGI0LUg0L3QtSDQtNC+0YHRgtGD0L/QtdC9Jyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5hY3RpdmF0ZUVyYXNlcigpO1xuICB9XG5cbiAgYWN0aXZhdGVFcmFzZXIoKSB7XG4gICAgaWYgKCF0aGlzLnJvb3QpIHJldHVybjtcblxuICAgIHRoaXMucm9vdC50b2dnbGVDbGFzc2VzKCdlcmFzZXItbW9kZS1ub25lJyk7XG4gICAgdGhpcy50b2dnbGVDbGFzc2VzKCdzZWxlY3RlZC1oaW50Jyk7XG4gICAgdGhpcy50b2dnbGVDbGFzc2VzKCdlcmFzZXItbW9kZS1hbGwnKTtcblxuICAgIGNvbnN0IGdyaWQgPSB0aGlzLnJvb3QuZmluZENoaWxkKCdHYW1lR3JpZCcpO1xuICAgIGlmIChncmlkKSB7XG4gICAgICBncmlkLmNoaWxkcmVuLmZvckVhY2goKGUpID0+IGUudG9nZ2xlQ2xhc3NlcygnZXJhc2VyLW1vZGUtYWxsJykpO1xuICAgIH1cblxuICAgIGRpc3BhdGNoKHsgdHlwZTogJ2VyYXNlcl9UT0dHTEUnLCBmcm9tOiAnRXJhc2VyJyB9KTtcbiAgfVxuXG4gIGhhbmRsZVVwZGF0ZUVyYXNlQ291bnQgPSAoc3RhdGUsIHsgYWN0aW9uIH0pID0+IHtcbiAgICBpZiAoYWN0aW9uICE9PSAnVXBkYXRlRXJhc2VDb3VudCcpIHJldHVybjtcblxuICAgIGlmICghdGhpcy5yb290KSByZXR1cm47XG5cbiAgICAvLyDQntCx0L3QvtCy0LvRj9C10Lwg0YHRh9C10YLRh9C40LpcbiAgICBjb25zdCBjb3VudENvbXBvbmVudCA9IHRoaXMuY2hpbGRyZW5Db21wb25lbnRzWzBdO1xuICAgIGlmIChjb3VudENvbXBvbmVudCkge1xuICAgICAgY29uc3QgY291bnQgPVxuICAgICAgICBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlckxpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJVc2VkO1xuICAgICAgaWYgKGNvdW50ID09PSAwKSB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICAgIGVsc2UgdGhpcy5yZW1vdmVDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG5cbiAgICAgIGNvdW50Q29tcG9uZW50LnNldENvbnRlbnQoY291bnQpO1xuICAgIH1cblxuICAgIC8vINCc0L7QttC90L4g0LLQutC70Y7Rh9C40YLRjC/QstGL0LrQu9GO0YfQuNGC0Ywg0LLQuNC30YPQsNC70YzQvdC+XG4gICAgaWYgKHN0YXRlLmVyYXNlciA9PT0gJ09OJykgdGhpcy5hY3RpdmF0ZUVyYXNlcigpO1xuICAgIGVsc2UgdGhpcy5kZWFjdGl2YXRlRXJhc2VyPy4oKTtcbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINC+0YIgc3RvcmVcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG5cbiAgICAvLyDQo9C00LDQu9GP0LXQvCDRgdC70YPRiNCw0YLQtdC70Lgg0LrQu9C40LrQsFxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiZXJhc2VyXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUVyYXNlci1lcmFzZXJcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUVyYXNlci1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgeyBjb3VudFBhaXJzIH0gZnJvbSAnQC91dGlscy9jb3VudFBhaXJzJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0hpbnRzLm1vZHVsZSc7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBIaW50cyBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6XG4gICAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuaGludHMgPT09IDBcbiAgICAgICAgICA/IFtzdHlsZXMuaGludHMsICdpbmFjdGl2ZS1kYXJrJ11cbiAgICAgICAgICA6IFtzdHlsZXMuaGludHNdLFxuICAgICAgY29udGVudDogJ0hpbnRzJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuaGFuZGxlQ2xpY2sgPSB0aGlzLmhhbmRsZUNsaWNrLmJpbmQodGhpcyk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuXG4gICAgLy8g0JTQvtGH0LXRgNC90LjQuSDQutC+0LzQv9C+0L3QtdC90YIg0LTQu9GPINGB0YfQtdGC0YfQuNC60LBcbiAgICBjb25zdCBjb3VudENvbXBvbmVudCA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5oaW50cyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKGNvdW50Q29tcG9uZW50KTtcbiAgICB0aGlzLnNldENoaWxkcmVuKHRoaXMuY2hpbGRyZW5Db21wb25lbnRzKTtcblxuICAgIC8vINCf0L7QtNC/0LjRgdC60LAg0L3QsCBzdG9yZVxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZVVwZGF0ZUhpbnRzQ291bnRdKTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrKCkge1xuICAgIHRoaXMucm9vdC5zZXRDbGFzc2VzKCdibG9ja2VkJyk7XG5cbiAgICBjb25zdCBwYWlycyA9IGNvdW50UGFpcnMoYXBwU3RvcmUuZ2V0U3RhdGUoKS5ncmlkKTtcbiAgICBjb25zdCBncmlkID0gdGhpcy5yb290LmZpbmRDaGlsZCgnR2FtZUdyaWQnKS5jaGlsZHJlbjtcblxuICAgIGNvbnN0IGludGVydmFsID0gNjAwO1xuXG4gICAgcGFpcnMuZm9yRWFjaCgocGFpciwgaW5kZXgpID0+IHtcbiAgICAgIGNvbnN0IFthLCBiXSA9IHBhaXI7XG5cbiAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICAgICAgY2xpY2sucGxheSgpO1xuICAgICAgICB9XG4gICAgICAgIGdyaWRbYV0uc2V0Q2xhc3Nlcygnc2VsZWN0ZWQnKTtcbiAgICAgICAgZ3JpZFtiXS5zZXRDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgfSwgaW5kZXggKiBpbnRlcnZhbCk7XG5cbiAgICAgIHNldFRpbWVvdXQoXG4gICAgICAgICgpID0+IHtcbiAgICAgICAgICBncmlkW2FdLnJlbW92ZUNsYXNzZXMoJ3NlbGVjdGVkJyk7XG4gICAgICAgICAgZ3JpZFtiXS5yZW1vdmVDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgICB9LFxuICAgICAgICBpbmRleCAqIGludGVydmFsICsgaW50ZXJ2YWwgKiAwLjhcbiAgICAgICk7XG4gICAgfSk7XG5cbiAgICAvLyAtLS0tLS0tLS0tLSDQodCd0JjQnNCQ0JXQnCDQkdCb0J7QmiDQn9Ce0KHQm9CVINCf0J7QodCb0JXQlNCd0JXQmSDQn9CQ0KDQqyAtLS0tLS0tLS0tLS0tLS0tXG4gICAgY29uc3QgdG90YWxUaW1lID0gKHBhaXJzLmxlbmd0aCAtIDEpICogaW50ZXJ2YWwgKyBpbnRlcnZhbCAqIDAuODtcblxuICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5yb290LnJlbW92ZUNsYXNzZXMoJ2Jsb2NrZWQnKTtcbiAgICB9LCB0b3RhbFRpbWUpO1xuICB9XG5cbiAgaGFuZGxlVXBkYXRlSGludHNDb3VudCA9IChfLCB7IGFjdGlvbiwgZnJvbSB9KSA9PiB7XG4gICAgaWYgKFxuICAgICAgYWN0aW9uID09PSAnR3JpZFVwZGF0ZVdpdGhTaHVmZmxlJyB8fFxuICAgICAgYWN0aW9uID09PSAnVXBkYXRlR3JpZCcgfHxcbiAgICAgIGFjdGlvbiA9PT0gJ1VwZGF0ZUVyYXNlQ291bnQnIHx8XG4gICAgICBhY3Rpb24gPT09ICdPbmVVcGRhdGVHcmlkJyB8fFxuICAgICAgZnJvbSA9PT0gJ0FkZCcgfHxcbiAgICAgIGZyb20gPT09ICdSZXZlcnQnXG4gICAgKSB7XG4gICAgICBjb25zdCBncmlkID0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5ncmlkO1xuICAgICAgY29uc3QgcGFpcnMgPSBjb3VudFBhaXJzKGdyaWQpO1xuICAgICAgaWYgKCFwYWlycykgcmV0dXJuO1xuXG4gICAgICBjb25zdCBoaW50cyA9IHBhaXJzLmxlbmd0aCA+IDUgPyAnNSsnIDogcGFpcnMubGVuZ3RoO1xuICAgICAgY29uc3QgY291bnRDb21wb25lbnQgPSB0aGlzLmNoaWxkcmVuQ29tcG9uZW50c1swXTtcbiAgICAgIGlmIChoaW50cyA9PT0gMCkge1xuICAgICAgICB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMucmVtb3ZlQ2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICAgICAgfVxuICAgICAgY291bnRDb21wb25lbnQ/LnNldENvbnRlbnQoaGludHMpO1xuICAgIH1cbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINC+0YIgc3RvcmVcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG5cbiAgICAvLyDQo9C00LDQu9GP0LXQvCDRgdC70YPRiNCw0YLQtdC70LgsINC10YHQu9C4INC+0L3QuCDQsdGL0LvQuFxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiaGludHNcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtSGludHMtaGludHNcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUhpbnRzLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9SZXZlcnRzLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnQC9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnQC9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHNvdW5kUGFuZWxDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmV2ZXJ0cyBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMucmV2ZXJ0c10sXG4gICAgICBjb250ZW50OiAnUmV2ZXJ0JyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIC8vINCR0LjQvdC00LjQvCDQvtC00LjQvSDRgNCw0LdcbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgICAgY2xpY2s6IHRoaXMuaGFuZGxlQ2xpY2ssXG4gICAgfSk7XG5cbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgICh0aGlzLmNvdW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5yZXZlcnRDb3VudCxcbiAgICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICB9KSksXG4gICAgXSk7XG5cbiAgICBjb25zdCBzdGF0ZSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgaWYgKCFzdGF0ZS5yZXZlcnRHcmlkLmxlbmd0aCB8fCAhc3RhdGUucmV2ZXJ0Q291bnQpXG4gICAgICB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZUNoZWNrUmV2ZXJ0XSk7XG4gIH1cblxuICBoYW5kbGVDbGljaygpIHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgdGhpcy5jbGlja1JldmVydCgpO1xuICB9XG5cbiAgY2xpY2tSZXZlcnQoKSB7XG4gICAgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiAncmV2ZXJ0X1VTRScsIGZyb206ICdSZXZlcnQnLCBhY3Rpb246ICdVc2VSZXZlcnQnIH0pO1xuICAgIHRoaXMuY291bnQuc2V0Q29udGVudCgwKTtcbiAgfVxuXG4gIGhhbmRsZUNoZWNrUmV2ZXJ0ID0gKF8sIHsgYWN0aW9uIH0pID0+IHtcbiAgICBpZiAoXG4gICAgICBhY3Rpb24gPT09ICdVcGRhdGVHcmlkJyB8fFxuICAgICAgYWN0aW9uID09PSAnT25lVXBkYXRlR3JpZCcgfHxcbiAgICAgIGFjdGlvbiA9PT0gJ1VzZVJldmVydCdcbiAgICApIHtcbiAgICAgIGNvbnN0IHN0YXRlID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcbiAgICAgIGlmIChcbiAgICAgICAgc3RhdGUucmV2ZXJ0R3JpZC5sZW5ndGggJiZcbiAgICAgICAgc3RhdGUucmV2ZXJ0Q291bnQgJiZcbiAgICAgICAgc3RhdGUuc2NvcmUgPj0gc3RhdGUucmV2ZXJ0U2NvcmVcbiAgICAgICkge1xuICAgICAgICB0aGlzLnJlbW92ZUNsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICAgICAgdGhpcy5jb3VudC5zZXRDb250ZW50KDEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5jb3VudC5zZXRDb250ZW50KDApO1xuICAgICAgICB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJyZXZlcnRzXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLVJldmVydHMtcmV2ZXJ0c1wiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtUmV2ZXJ0cy1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2h1ZmZsZS5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNodWZmbGUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNodWZmbGVdLFxuICAgICAgY29udGVudDogJ1NodWZmbGUnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgLy8g0J3QsNCy0LXRiNC40LLQsNC10Lwg0YHQu9GD0YjQsNGC0LXQu9GMINC10LTQuNC90L7QttC00YtcbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcblxuICAgIC8vINCa0L7QvNC/0L7QvdC10L3RgiDRgdGH0ZHRgtGH0LjQutCwXG4gICAgdGhpcy5jb3VudCA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5zaHVmZmxlQ291bnQsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY291bnQsXG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKHRoaXMuY291bnQpO1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuXG4gICAgLy8g0LXRgdC70Lgg0YHRh9C10YLRh9C40LogMCDigJQg0L/QvtC80LXRh9Cw0LXQvCDQvdC10LDQutGC0LjQstC90YvQvFxuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNodWZmbGVDb3VudCA9PT0gMCkge1xuICAgICAgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gICAgfVxuICB9XG5cbiAgaGFuZGxlQ2xpY2soKSB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuICAgIC8vINC30LDRidC40YLQsCDQvtGCINC80L3QvtCz0L7QutC70LjQutC+0LJcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zaHVmZmxlQ291bnQgPT09IDApIHJldHVybjtcblxuICAgIC8vINGB0L3QsNGH0LDQu9CwINC00LjRgdC/0LDRgtGH0LjQvCDQtNC10LnRgdGC0LLQuNC1LCDRh9GC0L7QsdGLIHN0b3JlINC+0LHQvdC+0LLQuNC70YHRj1xuICAgIGRpc3BhdGNoKHsgdHlwZTogJ3NodWZmbGVfVVNFJywgZnJvbTogJ1NodWZmbGUnLCBhY3Rpb246ICdVc2VTaHVmZmxlJyB9KTtcblxuICAgIC8vINC30LDRgtC10Lwg0YfQuNGC0LDQtdC8INGC0LXQutGD0YnQtdC1INGB0L7RgdGC0L7Rj9C90LjQtSDQuCDQvtCx0L3QvtCy0LvRj9C10Lwg0LvQvtC60LDQu9GM0L3Ri9C5IFVJINGB0YfRkdGC0YfQuNC60LBcbiAgICBjb25zdCBjb3VudCA9IGFwcFN0b3JlLmdldFN0YXRlKCkuc2h1ZmZsZUNvdW50O1xuICAgIHRoaXMuY291bnQuc2V0Q29udGVudChjb3VudCk7XG5cbiAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIC8vINCj0LTQsNC70Y/QtdC8INC00L7Rh9C10YDQvdC40LUg0LrQvtC80L/QvtC90LXQvdGC0YtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQntGC0L/QuNGB0LrQsCDRgdC70YPRiNCw0YLQtdC70LXQuVxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2h1ZmZsZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1TaHVmZmxlLXNodWZmbGVcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLVNodWZmbGUtY291bnRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0NvbnRpbnVlLm1vZHVsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnQC9jb3JlL2FwcFN0b3JlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ29udGludWUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOlxuICAgICAgICBPYmplY3Qua2V5cyhhcHBTdG9yZS5nZXRTdGF0ZSgpLnNhdmVHYW1lKS5sZW5ndGggPT09IDBcbiAgICAgICAgICA/IFsnaW5hY3RpdmUtZGFyaycsIHN0eWxlcy5jb250aW51ZV1cbiAgICAgICAgICA6IFtzdHlsZXMuY29udGludWVdLFxuICAgICAgY29udGVudDogJ0NvbnRpbnVlJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuaGFuZGxlQ2xpY2sgPSB0aGlzLmhhbmRsZUNsaWNrLmJpbmQodGhpcyk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVDaGFuZ2VWaWV3XSk7XG5cbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrKCkge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZFBhbmVsQ2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgICAgdGhpcy5wYXJlbnQucGFyZW50LmhpZGUoKTtcbiAgICB9XG4gICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBkaXNwYXRjaCh7IHR5cGU6IGBjb250aW51ZV9HQU1FYCwgZnJvbTogJ0NvbnRpbnVlSW5nYW1lJyB9KTtcbiAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9HQU1FYCwgZnJvbTogJ1Jlc3VtZUdhbWVCdG4nIH0pO1xuICAgICAgZGlzcGF0Y2goe1xuICAgICAgICB0eXBlOiAncHJldlNjcmVlbl9SRVNFVCcsXG4gICAgICAgIGZyb206ICdSZXNldCcsXG4gICAgICAgIHByZXZTY3JlZW46ICdTVEFSVCcsXG4gICAgICB9KTtcbiAgICAgIHRoaXMucGFyZW50LnBhcmVudC5zaG93KCk7XG4gICAgfSwgMzAwKTtcbiAgfVxuXG4gIGhhbmRsZUNoYW5nZVZpZXcgPSAoc3RhdGUsIHsgYWN0aW9uIH0pID0+IHtcbiAgICBpZiAoYWN0aW9uID09PSAnU2F2ZUdhbWUnKSB0aGlzLnJlbW92ZUNsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW4ubGVuZ3RoID0gMDtcbiAgICB0aGlzLnJlbW92ZUxpc3RlbmVycygpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJjb250aW51ZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtQ29udGludWUtY29udGludWVcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0NvbnRyb2xQYW5lbC5tb2R1bGUnO1xuaW1wb3J0IFNldHRpbmdzIGZyb20gJy4vU2V0dGluZ3MvU2V0dGluZ3MnO1xuaW1wb3J0IENvbnRpbnVlIGZyb20gJy4vQ29udGludWUvQ29udGludWUnO1xuaW1wb3J0IFJlc2V0IGZyb20gJy4vUmVzZXQvUmVzZXQnO1xuaW1wb3J0IFNhdmVHYW1lIGZyb20gJy4vU2F2ZUdhbWUvU2F2ZUdhbWUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDb250cm9sUGFuZWwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnBhbmVsXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBuZXcgU2V0dGluZ3MoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgQ29udGludWUoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgUmVzZXQoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgU2F2ZUdhbWUoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicGFuZWxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQ29udHJvbFBhbmVsLXBhbmVsXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9SZXNldC5tb2R1bGUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICdAL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlc2V0IGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5yZXNldF0sXG4gICAgICBjb250ZW50OiAnUmVzZXQnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrID0gKCkgPT4ge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZFBhbmVsQ2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cbiAgICB0aGlzLnBhcmVudC5wYXJlbnQuaGlkZSgpO1xuICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc3RlcHNfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0blJlc2V0JyB9KTtcbiAgICAgIGRpc3BhdGNoKHsgdHlwZTogYGdhbWVTdGF0dXNfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0blJlc2V0JyB9KTtcbiAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNodWZmbGVfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgYWRkTnVtc19SRVNFVGAsIGZyb206ICdSZXNldCcgfSk7XG4gICAgICBkaXNwYXRjaCh7IHR5cGU6IGByZXZlcnRfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NvcmVfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgdGltZXJfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgZXJhc2VyX1JFU0VUYCwgZnJvbTogJ1Jlc2V0JyB9KTtcbiAgICAgIGRpc3BhdGNoKHsgdHlwZTogYGdyaWRfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnTmV3R2FtZUJ0bicgfSk7XG4gICAgICBkaXNwYXRjaCh7XG4gICAgICAgIHR5cGU6ICdwcmV2U2NyZWVuX1JFU0VUJyxcbiAgICAgICAgZnJvbTogJ1Jlc2V0JyxcbiAgICAgICAgcHJldlNjcmVlbjogJ1NUQVJUJyxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5wYXJlbnQucGFyZW50LnNob3coKTtcbiAgICB9LCAzMDApO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQtNC+0YfQtdGA0L3QuNC1INC60L7QvNC/0L7QvdC10L3RgtGLXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0J7RgtC/0LjRgdC60LAg0YHQu9GD0YjQsNGC0LXQu9C10LlcbiAgICB0aGlzLnJlbW92ZUxpc3RlbmVycygpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInJlc2V0XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUNvbnRyb2xQYW5lbC1SZXNldC1yZXNldFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2F2ZUdhbWUubW9kdWxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnQC9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHNvdW5kUGFuZWxDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTYXZlR2FtZSBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2F2ZV0sXG4gICAgICBjb250ZW50OiAnU2F2ZSBnYW1lJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuaGFuZGxlQ2xpY2sgPSB0aGlzLmhhbmRsZUNsaWNrLmJpbmQodGhpcyk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgICAgY2xpY2s6IHRoaXMuaGFuZGxlQ2xpY2ssXG4gICAgfSk7XG4gIH1cblxuICBoYW5kbGVDbGljaygpIHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG5cbiAgICBkaXNwYXRjaCh7IHR5cGU6ICdzYXZlX0dBTUUnLCBmcm9tOiAnU2F2ZUdhbWUnLCBhY3Rpb246ICdTYXZlR2FtZScgfSk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINGB0LvRg9GI0LDRgtC10LvQtdC5XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzYXZlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUNvbnRyb2xQYW5lbC1TYXZlR2FtZS1zYXZlXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TZXR0aW5ncy5tb2R1bGUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHNvdW5kUGFuZWxDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTZXR0aW5ncyBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2V0dGluZ3NdLFxuICAgICAgY29udGVudDogJ1NldHRpbmdzJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHsgJ2RhdGEtYnRuJzogJ2JhY2stYnRuJyB9LFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrKGV2ZW50KSB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9TRVRUSU5HU2AsIGZyb206ICdJbmdhbWVTZXR0aW5ncycsIGV2ZW50IH0pO1xuICAgIGNvbnNvbGUubG9nKGFwcFN0b3JlLmdldFN0YXRlKCkpO1xuICAgIFxuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIC8vINCj0LTQsNC70Y/QtdC8INC00L7Rh9C10YDQvdC40LUg0LrQvtC80L/QvtC90LXQvdGC0YtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQntGC0L/QuNGB0LrQsCDRgdC70YPRiNCw0YLQtdC70LXQuVxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2V0dGluZ3NcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQ29udHJvbFBhbmVsLVNldHRpbmdzLXNldHRpbmdzXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9DZWxsLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENlbGwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmNlbGxdLFxuICAgICAgY29udGVudDogJzAnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImNlbGxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tR2FtZUdyaWQtQ2VsbC1jZWxsXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9HYW1lR3JpZC5tb2R1bGUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IENlbGwgZnJvbSAnLi9DZWxsL0NlbGwnO1xuaW1wb3J0IGNyZWF0ZUdyaWQgZnJvbSAnLi4vLi4vLi4vdXRpbHMvY3JlYXRlR3JpZCc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgZ2FtZUxvZ2ljIGZyb20gJy4uLy4uLy4uL3V0aWxzL2dhbWVMb2dpYyc7XG5pbXBvcnQgZXJhc2VTb3VuZCBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvZGVzZWxlY3QubXAzJztcbmltcG9ydCBzaHVmZmxlR3JpZFZhbHVlcyBmcm9tICcuLi8uLi8uLi91dGlscy9zaHVmZmxlR3JpZFZhbHVlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEdhbWVHcmlkIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5ncmlkXSxcbiAgICAgIHBhcmVudCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PiB7XG4gICAgICAgICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyID09PSAnT0ZGJykge1xuICAgICAgICAgICAgY29uc3QgY2VsbEVsZW1lbnQgPSBldmVudC50YXJnZXQuY2xvc2VzdCgnW2RhdGEtaWRdJyk7XG4gICAgICAgICAgICBpZiAoIWNlbGxFbGVtZW50KSByZXR1cm47IC8vINC30LDRidC40YLQsFxuXG4gICAgICAgICAgICBjb25zdCBuZXdTdGF0ZSA9IHRoaXMuY2hlY2tVc2VyQ2xpY2soZXZlbnQpO1xuICAgICAgICAgICAgZGlzcGF0Y2goe1xuICAgICAgICAgICAgICB0eXBlOiAndXBkYXRlX0dBTUVTVEFURScsXG4gICAgICAgICAgICAgIGZyb206ICdHcmlkJyxcbiAgICAgICAgICAgICAgYWN0aW9uOiAnVXBkYXRlR3JpZCcsXG4gICAgICAgICAgICAgIG5ld1N0YXRlLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhhcHBTdG9yZS5nZXRTdGF0ZSgpKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5oYW5kbGVFcmFzZXJDbGljayhldmVudCk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFtcbiAgICAgIHRoaXMuaGFuZGxlQ2VsbENsaWNrLFxuICAgICAgdGhpcy5oYW5kbGVBZGRDZWxsc0luR3JpZCxcbiAgICAgIHRoaXMuaGFuZGxlVXNlUmV2ZXJ0LFxuICAgICAgdGhpcy5oYW5kbGVVc2VTaHVmZmxlLFxuICAgIF0pO1xuXG4gICAgdGhpcy5nZXRHcmlkKCk7XG4gIH1cblxuICBoYW5kbGVVc2VTaHVmZmxlID0gKHN0YXRlLCB7IGFjdGlvbiB9KSA9PiB7XG4gICAgaWYgKGFjdGlvbiA9PT0gJ1VzZVNodWZmbGUnKSB7XG4gICAgICBjb25zb2xlLmxvZygnaGFuZGxlVXNlU2h1ZmZsZScpO1xuICAgICAgWy4uLnRoaXMuY2hpbGRyZW5dLmZvckVhY2goKGUpID0+IGUucmVtb3ZlKCkpO1xuICAgICAgY29uc3QgZ3JpZCA9IHNodWZmbGVHcmlkVmFsdWVzKHN0YXRlLmdyaWQpO1xuICAgICAgZ3JpZC5mb3JFYWNoKChjKSA9PiAoYy5zZWxlY3RlZCA9IGZhbHNlKSk7XG4gICAgICBkaXNwYXRjaCh7XG4gICAgICAgIHR5cGU6ICdncmlkX1VQREFURScsXG4gICAgICAgIGZyb206ICdHcmlkJyxcbiAgICAgICAgYWN0aW9uOiAnR3JpZFVwZGF0ZVdpdGhTaHVmZmxlJyxcbiAgICAgICAgZ3JpZCxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgY2hpbGRyZW4gPSB0aGlzPy5jaGlsZHJlbjtcbiAgICAgIGNoaWxkcmVuLmZvckVhY2goKGMsIGkpID0+IHtcbiAgICAgICAgaWYgKCFncmlkW2ldLmFjdGl2ZSkgYy5zZXRDbGFzc2VzKCdpbmFjdGl2ZScpO1xuICAgICAgfSk7XG4gICAgfVxuICB9O1xuXG4gIGhhbmRsZVVzZVJldmVydCA9IChzdGF0ZSwgeyBhY3Rpb24gfSkgPT4ge1xuICAgIGlmIChhY3Rpb24gPT09ICdVc2VSZXZlcnQnKSB7XG4gICAgICBjb25zb2xlLmxvZygnaGFuZGxlVXNlUmV2ZXJ0Jyk7XG4gICAgICBbLi4udGhpcy5jaGlsZHJlbl0uZm9yRWFjaCgoZSkgPT4gZS5yZW1vdmUoKSk7XG4gICAgICBjb25zdCBncmlkID0gc3RhdGUuZ3JpZDtcbiAgICAgIGdyaWQuZm9yRWFjaCgoYykgPT4gKGMuc2VsZWN0ZWQgPSBmYWxzZSkpO1xuICAgICAgZGlzcGF0Y2goe1xuICAgICAgICB0eXBlOiAnZ3JpZF9VUERBVEUnLFxuICAgICAgICBmcm9tOiAnR3JpZCcsXG4gICAgICAgIGFjdGlvbjogJ0dyaWRVcGRhdGVXaXRoUmV2ZXJ0JyxcbiAgICAgICAgZ3JpZCxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgY2hpbGRyZW4gPSB0aGlzPy5jaGlsZHJlbjtcbiAgICAgIGNoaWxkcmVuLmZvckVhY2goKGMsIGkpID0+IHtcbiAgICAgICAgaWYgKCFncmlkW2ldLmFjdGl2ZSkgYy5zZXRDbGFzc2VzKCdpbmFjdGl2ZScpO1xuICAgICAgfSk7XG4gICAgfVxuICB9O1xuXG4gIGdldEdyaWQoKSB7XG4gICAgLy8gY29uc3QgZ3JpZCA9IGFwcFN0b3JlLmdldFN0YXRlKCkuZ3JpZDtcbiAgICAvLyBpZiAoZ3JpZC5sZW5ndGgpXG4gICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgIGNvbnNvbGUubG9nKCdPbmVVcGRhdGVHcmlkJyk7XG4gICAgY29uc3QgZ3JpZCA9IHN0YXRlLmdyaWQubGVuZ3RoID8gYXBwU3RvcmUuZ2V0U3RhdGUoKS5ncmlkIDogY3JlYXRlR3JpZCgpO1xuICAgIHRoaXMucmVuZGVyR3JpZChncmlkKTtcbiAgICBkaXNwYXRjaCh7XG4gICAgICB0eXBlOiAnZ3JpZF9DUkVBVEUnLFxuICAgICAgZnJvbTogJ0dyaWQnLFxuICAgICAgYWN0aW9uOiAnT25lVXBkYXRlR3JpZCcsXG4gICAgICBncmlkLFxuICAgIH0pO1xuICB9XG5cbiAgcmVuZGVyR3JpZChncmlkKSB7XG4gICAgdGhpcy5zZXRDaGlsZHJlbihcbiAgICAgIGdyaWQubWFwKCh7IHZhbHVlLCBpZCwgc2VsZWN0ZWQgfSkgPT4ge1xuICAgICAgICBjb25zdCBjZWxsID0gbmV3IENlbGwoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgICAgIGlmIChzZWxlY3RlZCkgY2VsbC5zZXRDbGFzc2VzKFsnc2VsZWN0ZWQnXSk7XG4gICAgICAgIGNlbGwuc2V0Q29udGVudCh2YWx1ZSk7XG4gICAgICAgIGNlbGwuc2V0SWQoaWQpO1xuICAgICAgICBjZWxsLmVsZW1lbnQuZGF0YXNldC5pZCA9IGlkO1xuICAgICAgICByZXR1cm4gY2VsbDtcbiAgICAgIH0pXG4gICAgKTtcbiAgICAvLyBkaXNwYXRjaCh7IHR5cGU6ICdncmlkX1VQREFURScsIGZyb206ICdHcmlkJywgZ3JpZCB9KTtcbiAgfVxuXG4gIGNoZWNrVXNlckNsaWNrKGV2ZW50KSB7XG4gICAgY29uc3QgY2VsbEVsZW1lbnQgPSBldmVudC50YXJnZXQuY2xvc2VzdCgnW2RhdGEtaWRdJyk7XG4gICAgaWYgKCFjZWxsRWxlbWVudCkgcmV0dXJuO1xuICAgIHJldHVybiBnYW1lTG9naWMoZXZlbnQsIGFwcFN0b3JlLmdldFN0YXRlKCkpO1xuICB9XG5cbiAgaGFuZGxlQ2VsbENsaWNrID0gKHN0YXRlLCB7IGZyb20gfSkgPT4ge1xuICAgIC8vIGNvbnN0IHRlc3QgPSB7Li4uc3RydWN0dXJlZENsb25lKHN0YXRlKX1cbiAgICAvLyBjb25zb2xlLmxvZyh0ZXN0KTtcblxuICAgIGlmIChmcm9tICE9PSAnR3JpZCcpIHJldHVybjtcblxuICAgIGNvbnN0IHsgZ3JpZCB9ID0gc3RhdGU7XG4gICAgaWYgKCFncmlkIHx8IGdyaWQubGVuZ3RoID09PSAwKSByZXR1cm47IC8vIDwtLS0g0LfQsNGJ0LjRgtCwINC+0YIg0L/Rg9GB0YLQvtCz0L4g0LPRgNC40LTQsFxuXG4gICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjZWxsLCBpKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gZ3JpZFtpXTtcbiAgICAgIGlmICghZGF0YSkgcmV0dXJuOyAvLyA8LS0tINC30LDRidC40YLQsFxuICAgICAgY2VsbC5zZXRDb250ZW50KGdyaWRbaV0udmFsdWUpO1xuXG4gICAgICBpZiAoIWdyaWRbaV0uYWN0aXZlKSB7XG4gICAgICAgIGNlbGwuc2V0Q2xhc3NlcygnaW5hY3RpdmUnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNlbGwucmVtb3ZlQ2xhc3NlcygnaW5hY3RpdmUnKTtcbiAgICAgIH1cblxuICAgICAgaWYgKGdyaWRbaV0uc2VsZWN0ZWQpIHtcbiAgICAgICAgY2VsbC5zZXRDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2VsbC5yZW1vdmVDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgfVxuICAgIH0pO1xuICB9O1xuXG4gIGhhbmRsZUFkZENlbGxzSW5HcmlkID0gKF8sIHsgZnJvbSwgYWN0aW9uLCBncmlkIH0pID0+IHtcbiAgICBpZiAoXG4gICAgICBmcm9tID09PSAnQWRkJyB8fFxuICAgICAgYWN0aW9uID09PSAnR3JpZFVwZGF0ZVdpdGhSZXZlcnQnIHx8XG4gICAgICBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFNodWZmbGUnXG4gICAgKSB7XG4gICAgICB0aGlzLnJvb3Quc2V0Q2xhc3NlcygnYmxvY2tlZCcpO1xuICAgICAgY29uc3QgbmV3SW5kZXhlcyA9IGdyaWRcbiAgICAgICAgLm1hcCgoZSwgaSkgPT4gKCF0aGlzLmNoaWxkcmVuW2ldID8gaSA6IG51bGwpKVxuICAgICAgICAuZmlsdGVyKChpKSA9PiBpICE9PSBudWxsKTtcblxuICAgICAgaWYgKG5ld0luZGV4ZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYWRkTmV4dCA9ICgpID0+IHtcbiAgICAgICAgY29uc3QgaSA9IG5ld0luZGV4ZXMuc2hpZnQoKTtcbiAgICAgICAgaWYgKGkgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZGF0YSA9IGdyaWRbaV07XG4gICAgICAgIGlmICghZGF0YSkge1xuICAgICAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGNlbGwgPSBuZXcgQ2VsbCh7IHBhcmVudDogdGhpcyB9KTtcbiAgICAgICAgY2VsbC5zZXRDb250ZW50KGRhdGEudmFsdWUpO1xuICAgICAgICBjZWxsLnNldElkKGRhdGEuaWQpO1xuICAgICAgICBjZWxsLmVsZW1lbnQuZGF0YXNldC5pZCA9IGRhdGEuaWQ7XG5cbiAgICAgICAgdGhpcy5zZXRDaGlsZHJlbihbY2VsbF0pO1xuXG4gICAgICAgIGlmIChcbiAgICAgICAgICBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFJldmVydCcgfHxcbiAgICAgICAgICBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFNodWZmbGUnXG4gICAgICAgICkge1xuICAgICAgICAgIGFkZE5leHQoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzZXRUaW1lb3V0KGFkZE5leHQsIDEwKTtcbiAgICAgICAgfVxuICAgICAgfTtcblxuICAgICAgYWRkTmV4dCgpO1xuICAgIH1cbiAgfTtcblxuICBoYW5kbGVFcmFzZXJDbGljayA9IChldmVudCkgPT4ge1xuICAgIGNvbnN0IGNlbGxFbGVtZW50ID0gZXZlbnQudGFyZ2V0LmNsb3Nlc3QoJ1tkYXRhLWlkXScpO1xuICAgIGlmICghY2VsbEVsZW1lbnQpIHJldHVybjsgLy8g0LfQsNGJ0LjRgtCwXG5cbiAgICBjb25zdCBjZWxsSWQgPSBjZWxsRWxlbWVudC5kYXRhc2V0LmlkO1xuICAgIGNvbnN0IGdyaWQgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQ7XG4gICAgY29uc3QgY2VsbEluR3JpZCA9IGdyaWQuZmluZCgoYykgPT4gU3RyaW5nKGMuaWQpID09PSBTdHJpbmcoY2VsbElkKSk7XG4gICAgaWYgKCFjZWxsSW5HcmlkKSByZXR1cm47IC8vINC30LDRidC40YLQsCDQvtGCIG51bGxcblxuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpbyhlcmFzZVNvdW5kKTtcbiAgICAgIGF1ZGlvLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuXG4gICAgY2VsbEluR3JpZC52YWx1ZSA9ICcnO1xuICAgIGNlbGxJbkdyaWQuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgICBjZWxsSW5HcmlkLmFjdGl2ZSA9IGZhbHNlO1xuXG4gICAgZGlzcGF0Y2goe1xuICAgICAgdHlwZTogJ0VSQVNFUl9VU0UnLFxuICAgICAgZnJvbTogJ0VyYXNlcicsXG4gICAgfSk7XG5cbiAgICBkaXNwYXRjaCh7XG4gICAgICB0eXBlOiAnZ3JpZF9VUERBVEUnLFxuICAgICAgZnJvbTogJ0dyaWQnLFxuICAgICAgYWN0aW9uOiAnVXBkYXRlRXJhc2VDb3VudCcsXG4gICAgICBncmlkLFxuICAgIH0pO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiZ3JpZFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1HYW1lR3JpZC1ncmlkXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9HYW1lU2NyZWVuLm1vZHVsZSc7XG5pbXBvcnQgQXNzaXN0UGFuZWwgZnJvbSAnLi9Bc3Npc3RQYW5lbC9Bc3Npc3RQYW5lbCc7XG5pbXBvcnQgQ29udHJvbFBhbmVsIGZyb20gJy4vQ29udHJvbFBhbmVsL0NvbnRyb2xQYW5lbCc7XG5pbXBvcnQgSW5mb1BhbmVsIGZyb20gJy4vSW5mb1BhbmVsL0luZm9QYW5lbCc7XG5pbXBvcnQgR2FtZUdyaWQgZnJvbSAnLi9HYW1lR3JpZC9HYW1lR3JpZCc7XG5pbXBvcnQgQmFjayBmcm9tICcuLi9CYWNrL0JhY2snO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IE92ZXJsYXkgZnJvbSAnLi4vT3ZlcmxheS9PdmVybGF5JztcbmltcG9ydCBNb2RhbCBmcm9tICcuLi9Nb2RhbC9Nb2RhbCc7XG5pbXBvcnQgc291bmRHYW1lV2luIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9iZWxsLm1wMyc7XG5pbXBvcnQgc291bmRHYW1lTG9zZSBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvbG9zZS5tcDMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBHYW1lU2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFtcbiAgICAgIHRoaXMuaGFuZGxlU2hvd092ZXJsYXksXG4gICAgICB0aGlzLmhhbmRsZVNob3dNb2RhbCxcbiAgICBdKTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW4ubGVuZ3RoID0gMDtcblxuICAgICgodGhpcy5Bc3Npc3RQYW5lbCA9IG5ldyBBc3Npc3RQYW5lbCh0aGlzKSksXG4gICAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgICAgbmV3IEluZm9QYW5lbCh0aGlzKSxcbiAgICAgICAgbmV3IENvbnRyb2xQYW5lbCh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgICAgdGhpcy5Bc3Npc3RQYW5lbCxcbiAgICAgICAgbmV3IEdhbWVHcmlkKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgICBuZXcgQmFjayh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIF0pKTtcbiAgfVxuXG4gIGhhbmRsZVNob3dPdmVybGF5ID0gKHN0YXRlLCB7IGFjdGlvbiB9KSA9PiB7XG4gICAgaWYgKGFjdGlvbiA9PT0gJ0dhbWVXaW4nIHx8IGFjdGlvbiA9PT0gJ0dhbWVMb3NlJykge1xuICAgICAgY29uc3Qgb3ZlcmxheSA9IG5ldyBPdmVybGF5KHsgcGFyZW50OiB0aGlzIH0pO1xuICAgICAgdGhpcy5zZXRDaGlsZHJlbihbb3ZlcmxheV0pO1xuICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIG92ZXJsYXkuc2hvdygpO1xuICAgICAgfSwgMCk7XG4gICAgfVxuICB9O1xuXG4gIGhhbmRsZVNob3dNb2RhbCA9IChzdGF0ZSwgeyBhY3Rpb24gfSkgPT4ge1xuICAgIGlmIChhY3Rpb24gPT09ICdHYW1lV2luJyB8fCBhY3Rpb24gPT09ICdHYW1lTG9zZScpIHtcbiAgICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICAgIGNvbnN0IGNsaWNrID1cbiAgICAgICAgICBhY3Rpb24gPT09ICdHYW1lV2luJ1xuICAgICAgICAgICAgPyBuZXcgQXVkaW8oc291bmRHYW1lV2luKVxuICAgICAgICAgICAgOiBuZXcgQXVkaW8oc291bmRHYW1lTG9zZSk7XG4gICAgICAgIGNsaWNrLnBsYXkoKS5jYXRjaCgoZXJyKSA9PiB7XG4gICAgICAgICAgY29uc29sZS5sb2coJ0F1ZGlvIGJsb2NrZWQ6JywgZXJyKTtcbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IG1vZGFsID0gbmV3IE1vZGFsKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgICAgdGhpcy5zZXRDaGlsZHJlbihbbW9kYWxdKTtcbiAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICBtb2RhbC5zaG93KCk7XG4gICAgICB9LCAwKTtcbiAgICB9XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tc2NyZWVuXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9JbmZvUGFuZWwubW9kdWxlJztcbmltcG9ydCBNb2RlIGZyb20gJy4vTW9kZS9Nb2RlJztcbmltcG9ydCBTY29yZSBmcm9tICcuL1Njb3JlL1Njb3JlJztcbmltcG9ydCBUaW1lciBmcm9tICcuL1RpbWVyL1RpbWVyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgSW5mb1BhbmVsIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5wYW5lbF0sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgbmV3IE1vZGUoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgU2NvcmUodGhpcyksXG4gICAgICBuZXcgVGltZXIoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicGFuZWxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tSW5mb1BhbmVsLXBhbmVsXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9Nb2RlLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE1vZGUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLm1vZGVdLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5nYW1lTW9kZSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJtb2RlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1Nb2RlLW1vZGVcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1Njb3JlLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNjb3JlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY29yZV0sXG4gICAgICBjb250ZW50OiBgJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnNjb3JlfS8xMDBgLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlQ2hlY2tTY29yZV0pO1xuICB9XG5cbiAgaGFuZGxlQ2hlY2tTY29yZSA9IChzdGF0ZSwgeyBmcm9tIH0pID0+IHtcbiAgICBpZiAoXG4gICAgICBmcm9tID09PSAnR3JpZCcgfHxcbiAgICAgIGZyb20gPT09ICdBZGQnIHx8XG4gICAgICBmcm9tID09PSAnRXJhc2VyJyB8fFxuICAgICAgZnJvbSA9PT0gJ1JldmVydCcgfHxcbiAgICAgIGZyb20gPT09ICdTaHVmZmxlJ1xuICAgICkge1xuICAgICAgY29uc3QgeyBzY29yZSwgZ3JpZCB9ID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcbiAgICAgIGNvbnN0IGlzQWxsQ2VsbHNFbXB0eSA9IGdyaWQuZXZlcnkoKGMpID0+IGMudmFsdWUgPT09ICcnKTtcbiAgICAgIGNvbnN0IGlzR3JpZExlbmd0aDUwID0gZ3JpZC5sZW5ndGggPj0gNTAgKiA5O1xuXG4gICAgICB0aGlzLnNldENvbnRlbnQoYCR7c2NvcmV9LzEwMGApO1xuXG4gICAgICAvLyDRg9GB0LvQvtCy0LjRjyDQv9C+0LHQtdC00YtcbiAgICAgIGlmIChzY29yZSA+PSAxMDAgfHwgaXNBbGxDZWxsc0VtcHR5KSB7XG4gICAgICAgIGRpc3BhdGNoKHsgdHlwZTogJ2dhbWVTdGF0dXNfV0lOJywgZnJvbTogJ1Njb3JlJywgYWN0aW9uOiAnR2FtZVdpbicgfSk7XG4gICAgICB9XG5cbiAgICAgIC8vINGD0YHQu9C+0LLQuNGPINC/0L7RgNCw0LbQtdC90LjRj1xuICAgICAgaWYgKGlzR3JpZExlbmd0aDUwKSB7XG4gICAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgICB0eXBlOiAnZ2FtZVN0YXR1c19MT1NFJyxcbiAgICAgICAgICBmcm9tOiAnU2NvcmUnLFxuICAgICAgICAgIGFjdGlvbjogJ0dhbWVMb3NlJyxcbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGFwID0gdGhpcy5wYXJlbnQucGFyZW50LkFzc2lzdFBhbmVsLmNoaWxkcmVuO1xuICAgICAgY29uc3QgYXJyID0gW2FwWzBdLCBhcFsxXSwgYXBbMl0sIGFwWzRdXTtcbiAgICAgIGNvbnN0IGlzRW1wdHkgPSBhcnIuZXZlcnkoKGUpID0+IHtcbiAgICAgICAgcmV0dXJuIHBhcnNlSW50KGUuY2hpbGRyZW5bMF0uZWxlbWVudC50ZXh0Q29udGVudCkgPT09IDA7XG4gICAgICB9KTtcblxuICAgICAgaWYgKGlzRW1wdHkpIHtcbiAgICAgICAgZGlzcGF0Y2goe1xuICAgICAgICAgIHR5cGU6ICdnYW1lU3RhdHVzX0xPU0UnLFxuICAgICAgICAgIGZyb206ICdTY29yZScsXG4gICAgICAgICAgYWN0aW9uOiAnR2FtZUxvc2UnLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNjb3JlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1TY29yZS1zY29yZVwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vVGltZXIubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGltZXIgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnRpbWVyXSxcbiAgICAgIGNvbnRlbnQ6ICcwMDowMCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVTdG9yZVVwZGF0ZV0pO1xuXG4gICAgY29uc3QgeyB0aW1lID0gMCwgc2NyZWVuIH0gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgIHRoaXMudXBkYXRlRGlzcGxheSh0aW1lKTtcbiAgICBpZiAoc2NyZWVuID09PSAnR0FNRScpIHRoaXMuc3RhcnRUaW1lcigpO1xuICB9XG5cbiAgaGFuZGxlU3RvcmVVcGRhdGUgPSAoc3RhdGUsIHsgYWN0aW9uIH0pID0+IHtcbiAgICBpZiAoXG4gICAgICBhY3Rpb24gPT09ICdHYW1lV2luJyB8fFxuICAgICAgYWN0aW9uID09PSAnR2FtZUxvc2UnIHx8XG4gICAgICBhcHBTdG9yZS5nZXRTdGF0ZSgpLnNjb3JlID49IDEwMFxuICAgICkge1xuICAgICAgdGhpcy5zdG9wVGltZXIoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgeyBzY3JlZW4sIHRpbWUgPSAwIH0gPSBzdGF0ZTtcbiAgICB0aGlzLnVwZGF0ZURpc3BsYXkodGltZSk7XG4gICAgaWYgKHNjcmVlbiA9PT0gJ0dBTUUnKSB7XG4gICAgICBpZiAoIXRoaXMudGltZXIpIHRoaXMuc3RhcnRUaW1lcigpO1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAodGhpcy50aW1lcikgdGhpcy5zdG9wVGltZXIoKTtcbiAgICB9XG4gIH07XG5cbiAgdXBkYXRlRGlzcGxheShzZWNvbmRzID0gMCkge1xuICAgIGlmICghdGhpcy5lbGVtZW50KSByZXR1cm47IC8vINGN0LvQtdC80LXQvdGCINGD0LbQtSDRg9C00LDQu9GR0L0sINC/0YDQvtGB0YLQviDQstGL0YXQvtC00LjQvFxuICAgIGNvbnN0IG0gPSBTdHJpbmcoTWF0aC5mbG9vcihzZWNvbmRzIC8gNjApKS5wYWRTdGFydCgyLCAnMCcpO1xuICAgIGNvbnN0IHMgPSBTdHJpbmcoc2Vjb25kcyAlIDYwKS5wYWRTdGFydCgyLCAnMCcpO1xuICAgIHRoaXMuc2V0Q29udGVudChgJHttfToke3N9YCk7XG4gIH1cblxuICBzdGFydFRpbWVyKCkge1xuICAgIHRoaXMuc3RvcFRpbWVyKCk7XG4gICAgdGhpcy50aW1lciA9IHNldEludGVydmFsKChldmVudCkgPT4ge1xuICAgICAgZGlzcGF0Y2goeyB0eXBlOiAndGltZXJfVElDSycsIGZyb206ICdUaW1lcicsIGV2ZW50IH0pO1xuICAgIH0sIDEwMDApO1xuICB9XG5cbiAgc3RvcFRpbWVyKCkge1xuICAgIGlmICh0aGlzLnRpbWVyKSB7XG4gICAgICBjbGVhckludGVydmFsKHRoaXMudGltZXIpO1xuICAgICAgdGhpcy50aW1lciA9IG51bGw7XG4gICAgfVxuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIGlmIChBcnJheS5pc0FycmF5KHRoaXMudW5zdWJzY3JpYmVzKSkge1xuICAgICAgdGhpcy51bnN1YnNjcmliZXMuZm9yRWFjaCgodSkgPT4gdHlwZW9mIHUgPT09ICdmdW5jdGlvbicgJiYgdSgpKTtcbiAgICB9IGVsc2UgaWYgKHR5cGVvZiB0aGlzLnVuc3Vic2NyaWJlcyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgdGhpcy51bnN1YnNjcmliZXMoKTtcbiAgICB9XG4gICAgdGhpcy5zdG9wVGltZXIoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJ0aW1lclwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1JbmZvUGFuZWwtVGltZXItdGltZXJcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IFRpdGxlIGZyb20gJy4uL1RpdGxlL1RpdGxlJztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9Nb2RhbC5tb2R1bGUnO1xuaW1wb3J0IFN0YXRzIGZyb20gJy4uL1N0YXRzL1N0YXRzJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBzb3VuZE1lbnVDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBNb2RhbCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMubW9kYWwsICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuaGFuZGxlQ2xpY2sgPSB0aGlzLmhhbmRsZUNsaWNrLmJpbmQodGhpcyk7XG5cbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgY29uc3QgY29udGFpbmVyID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY29udGFpbmVyLFxuICAgICAgcGFyZW50OiB0aGlzLFxuICAgIH0pO1xuXG4gICAgdGhpcy5zZXRDaGlsZHJlbihbY29udGFpbmVyXSk7XG5cbiAgICBjb25zdCB0aXRsZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDpcbiAgICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5nYW1lU3RhdHVzID09PSAnV0lOJ1xuICAgICAgICAgID8gJ0NvbmdyYXRzISBZb3Ugd29uISdcbiAgICAgICAgICA6ICdPb29wcy4uLiBZb3UgbG9zdCEnLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBzdGF0cyA9IG5ldyBTdGF0cyh7IHBhcmVudDogY29udGFpbmVyIH0pO1xuXG4gICAgY29uc3QgbWVudSA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLm1lbnUsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnRhaW5lci5zZXRDaGlsZHJlbihbdGl0bGUsIHN0YXRzLCBtZW51XSk7XG5cbiAgICBjb25zdCB0b1BsYXkgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gzJyxcbiAgICAgIGNvbnRlbnQ6ICdQbGF5IEFnYWluJyxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoKSA9PiB7XG4gICAgICAgICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgICAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kTWVudUNsaWNrKTtcbiAgICAgICAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5wYXJlbnQuaGlkZSgpO1xuICAgICAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc3RlcHNfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0blJlc2V0JyB9KTtcbiAgICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYGdhbWVTdGF0dXNfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0blJlc2V0JyB9KTtcbiAgICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNodWZmbGVfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgYWRkTnVtc19SRVNFVGAsIGZyb206ICdSZXNldCcgfSk7XG4gICAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGByZXZlcnRfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NvcmVfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgdGltZXJfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgZXJhc2VyX1JFU0VUYCwgZnJvbTogJ1Jlc2V0JyB9KTtcbiAgICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYGdyaWRfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnTmV3R2FtZUJ0bicgfSk7XG4gICAgICAgICAgICBkaXNwYXRjaCh7XG4gICAgICAgICAgICAgIHR5cGU6ICdwcmV2U2NyZWVuX1JFU0VUJyxcbiAgICAgICAgICAgICAgZnJvbTogJ1Jlc2V0JyxcbiAgICAgICAgICAgICAgcHJldlNjcmVlbjogJ1NUQVJUJyxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH0sIDMwMCk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgY29uc3QgdG9SZXN1bHRzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMycsXG4gICAgICBjb250ZW50OiAnVG8gUmVzdWx0cycsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKCkgPT4ge1xuICAgICAgICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICAgICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICAgICAgICBjbGljay5wbGF5KCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHRpbWVyX1JFU0VUYCwgZnJvbTogJ01vZGFsJyB9KTtcbiAgICAgICAgICBkaXNwYXRjaCh7XG4gICAgICAgICAgICB0eXBlOiBgc2NyZWVuX1JFU1VMVFNgLFxuICAgICAgICAgICAgZnJvbTogJ01vZGFsJyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgICBjb25zb2xlLmxvZyhhcHBTdG9yZS5nZXRTdGF0ZSgpKTtcbiAgICAgICAgICAvLyBkaXNwYXRjaCh7XG4gICAgICAgICAgLy8gICB0eXBlOiAncHJldlNjcmVlbl9SRVNFVCcsXG4gICAgICAgICAgLy8gICBmcm9tOiAnTW9kYWwnLFxuICAgICAgICAgIC8vICAgcHJldlNjcmVlbjogJ1JFU1VMVFMnLFxuICAgICAgICAgIC8vIH0pO1xuICAgICAgICAgIGNvbnNvbGUubG9nKGFwcFN0b3JlLmdldFN0YXRlKCkpO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IHRvTWVudSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDMnLFxuICAgICAgY29udGVudDogJ1RvIE1lbnUnLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6ICgpID0+IHtcbiAgICAgICAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRNZW51Q2xpY2spO1xuICAgICAgICAgICAgY2xpY2sucGxheSgpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGB0aW1lcl9SRVNFVGAsIGZyb206ICdNb2RhbCcgfSk7XG4gICAgICAgICAgZGlzcGF0Y2goe1xuICAgICAgICAgICAgdHlwZTogYHNjcmVlbl9TVEFSVGAsXG4gICAgICAgICAgICBmcm9tOiAnTW9kYWwnLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIG1lbnUuc2V0Q2hpbGRyZW4oW3RvUGxheSwgdG9SZXN1bHRzLCB0b01lbnVdKTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrKCkge31cblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW4ubGVuZ3RoID0gMDtcbiAgICB0aGlzLnJlbW92ZUxpc3RlbmVycygpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJtb2RhbFwiOlwic3JjLWNvbXBvbmVudHMtTW9kYWwtbW9kYWxcIixcImNvbnRhaW5lclwiOlwic3JjLWNvbXBvbmVudHMtTW9kYWwtY29udGFpbmVyXCIsXCJtZW51XCI6XCJzcmMtY29tcG9uZW50cy1Nb2RhbC1tZW51XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9PdmVybGF5Lm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE92ZXJsYXkgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLm92ZXJsYXksICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIC8vIHRoaXMuaGFuZGxlQ2xpY2sgPSB0aGlzLmhhbmRsZUNsaWNrLmJpbmQodGhpcyk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8gdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgIC8vICAgY2xpY2s6IHRoaXMuaGFuZGxlQ2xpY2ssXG4gICAgLy8gfSk7XG4gIH1cblxuICAvLyBoYW5kbGVDbGljaygpIHtcbiAgLy8gdGhpcy5yZW1vdmUoKTtcbiAgLy8gfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJvdmVybGF5XCI6XCJzcmMtY29tcG9uZW50cy1PdmVybGF5LW92ZXJsYXlcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1Jlc3VsdHNTY3JlZW4ubW9kdWxlJztcbi8vIGltcG9ydCBUaXRsZSBmcm9tICcuLi9UaXRsZS9UaXRsZSc7XG4vLyBpbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgQmFjayBmcm9tICcuLi9CYWNrL0JhY2snO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuLy8gaW1wb3J0IHNvdW5kTWVudUNsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZXN1bHRzU2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFtdKTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgY29uc3QgY29udGFpbmVyID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgcGFyZW50OiB0aGlzLFxuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgdGhpcy5zZXRDaGlsZHJlbihbY29udGFpbmVyLnNldENoaWxkcmVuKFtdKSwgbmV3IEJhY2sodGhpcyldKTtcbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLVJlc3VsdHNTY3JlZW4tc2NyZWVuXCIsXCJjb250YWluZXJcIjpcInNyYy1jb21wb25lbnRzLVJlc3VsdHNTY3JlZW4tY29udGFpbmVyXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBUaXRsZSBmcm9tICcuLi9UaXRsZS9UaXRsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2V0dGluZ3NTY3JlZW4ubW9kdWxlJztcbmltcG9ydCBCYWNrIGZyb20gJy4uL0JhY2svQmFjayc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgc291bmRNZW51Q2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNldHRpbmdzU2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFtcbiAgICAgIHRoaXMuaGFuZGxlQ2hhbmdlU291bmQsXG4gICAgICB0aGlzLmhhbmRsZUNoYW5nZVRoZW1lLFxuICAgIF0pO1xuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBzb3VuZCA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYFNPVU5EOiAke2FwcFN0b3JlLmdldFN0YXRlKCkuc291bmR9YCxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBkaXNwYXRjaCh7XG4gICAgICAgICAgICB0eXBlOiBgc291bmRfVE9HR0xFYCxcbiAgICAgICAgICAgIGZyb206ICdTZXR0aW5nc1NvdW5kJyxcbiAgICAgICAgICAgIGV2ZW50LFxuICAgICAgICAgIH0pO1xuICAgICAgICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICAgICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICAgICAgICBjbGljay5wbGF5KCk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IHRoZW1lID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgVEhFTUU6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS50aGVtZX1gLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4ge1xuICAgICAgICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICAgICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICAgICAgICBjbGljay5wbGF5KCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgICAgIHR5cGU6IGB0aGVtZV9UT0dHTEVgLFxuICAgICAgICAgICAgZnJvbTogJ1NldHRpbmdzVGhlbWUnLFxuICAgICAgICAgICAgZXZlbnQsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBjb250YWluZXIuc2V0Q2hpbGRyZW4oW3NvdW5kLCB0aGVtZV0pLFxuICAgICAgbmV3IEJhY2soeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cblxuICBoYW5kbGVDaGFuZ2VTb3VuZChfLCB7IGZyb20sIGV2ZW50IH0gPSB7fSkge1xuICAgIGlmIChmcm9tID09PSAnU2V0dGluZ3NTb3VuZCcpIHtcbiAgICAgIGV2ZW50LnRhcmdldC50ZXh0Q29udGVudCA9IGBTT1VORDogJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kfWA7XG4gICAgfVxuICB9XG5cbiAgaGFuZGxlQ2hhbmdlVGhlbWUoXywgeyBmcm9tLCBldmVudCB9ID0ge30pIHtcbiAgICBpZiAoZnJvbSA9PT0gJ1NldHRpbmdzVGhlbWUnKSB7XG4gICAgICBldmVudC50YXJnZXQudGV4dENvbnRlbnQgPSBgVEhFTUU6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS50aGVtZX1gO1xuICAgICAgY29uc3QgY3VycmVudCA9IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5nZXRBdHRyaWJ1dGUoJ2RhdGEtdGhlbWUnKTtcbiAgICAgIGlmIChjdXJyZW50ID09PSAnREFSSycpIHtcbiAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnNldEF0dHJpYnV0ZSgnZGF0YS10aGVtZScsICdMSUdIVCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnNldEF0dHJpYnV0ZSgnZGF0YS10aGVtZScsICdEQVJLJyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNjcmVlblwiOlwic3JjLWNvbXBvbmVudHMtU2V0dGluZ3NTY3JlZW4tc2NyZWVuXCIsXCJjb250YWluZXJcIjpcInNyYy1jb21wb25lbnRzLVNldHRpbmdzU2NyZWVuLWNvbnRhaW5lclwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnLi4vVGl0bGUvVGl0bGUnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1N0YXJ0U2NyZWVuLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgeyBjb25zdGFudHMgfSBmcm9tICcuLi8uLi9jb25zdGFudHMvZ2FtZUNvbnN0YW50cyc7XG5pbXBvcnQgc291bmRNZW51Q2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFN0YXJ0U2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgLi4ucHJvcHMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NyZWVuLCAnaGlkZGVuJ10sXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZUNoYW5nZUdhbWVNb2RlXSk7XG5cbiAgICBjb25zdCB0cmVlID0gdGhpcy5yZW5kZXIoKTtcbiAgICB0aGlzLnNldENoaWxkcmVuKHRyZWUpO1xuICB9XG5cbiAgLy8gLS0tIFJFTkRFUiBST09UIC0tLVxuICByZW5kZXIoKSB7XG4gICAgY29uc3QgdGl0bGUgPSB0aGlzLnJlbmRlclRpdGxlKCk7XG4gICAgY29uc3QgbWVudSA9IHRoaXMucmVuZGVyTWVudSgpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2godGl0bGUsIG1lbnUpO1xuICAgIHJldHVybiBbdGl0bGUsIG1lbnVdO1xuICB9XG5cbiAgLy8gLS0tIFRJVExFIFNFQ1RJT04gLS0tXG4gIHJlbmRlclRpdGxlKCkge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnN0IHRpdGxlID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMScsXG4gICAgICBjb250ZW50OiBgUGFpciAnZW0gVXBgLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBsaW5rID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2EnLFxuICAgICAgaHJlZjogJ2h0dHBzOi8vZ2l0aHViLmNvbS9QZWNjb3BhJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHsgdGFyZ2V0OiAnX2JsYW5rJyB9LFxuICAgICAgY29udGVudDogJ2J5IFBlY2NvcGEnLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb250YWluZXIuc2V0Q2hpbGRyZW4oW3RpdGxlLCBsaW5rXSk7XG5cbiAgICByZXR1cm4gY29udGFpbmVyO1xuICB9XG5cbiAgLy8gLS0tIE1FTlUgU0VDVElPTiAtLS1cbiAgcmVuZGVyTWVudSgpIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb250YWluZXIsXG4gICAgfSk7XG5cbiAgICAvLyBSRVNVTUUgR0FNRVxuICAgIHRoaXMucmVzdW1lR2FtZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYFJFU1VNRWAsXG4gICAgICBjbGFzc2VzOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLnRpbWUgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vblJlc3VtZUNsaWNrLFxuICAgICAgfSxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgLy8gTkVXIEdBTUVcbiAgICBjb25zdCBuZXdHYW1lID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgTkVXIEdBTUVgLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiB0aGlzLm9uTmV3R2FtZUNsaWNrLFxuICAgICAgfSxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgLy8gQ09OVElOVUUgR0FNRVxuICAgIGNvbnN0IGNvbnRpbnVlR2FtZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYENPTlRJTlVFYCxcbiAgICAgIGNsYXNzZXM6XG4gICAgICAgIE9iamVjdC5rZXlzKGFwcFN0b3JlLmdldFN0YXRlKCkuc2F2ZUdhbWUpLmxlbmd0aCA9PT0gMFxuICAgICAgICAgID8gc3R5bGVzLmRpc2FibGVkXG4gICAgICAgICAgOiBbXSxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vbkNvbnRpbnVlQ2xpY2ssXG4gICAgICB9LFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICAvLyBHQU1FIFNFVFRJTkdTXG4gICAgY29uc3QgZ2FtZVNldHRpbmdzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgU0VUVElOR1NgLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiB0aGlzLm9uU2V0dGluZ3NDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIEdBTUUgUkVTVUxUU1xuICAgIGNvbnN0IGdhbWVSZXN1bHRzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgUkVTVUxUU2AsXG4gICAgICBjbGFzc2VzOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLnJlc3VsdHMubGVuZ3RoID09PSAwID8gc3R5bGVzLmRpc2FibGVkIDogW10sXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IHRoaXMub25SZXN1bHRzQ2xpY2ssXG4gICAgICB9LFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG4gICAgY29uc29sZS5sb2coYXBwU3RvcmUuZ2V0U3RhdGUoKS5yZXN1bHRzKTtcbiAgICBcblxuICAgIC8vIEdBTUUgTU9ERSBTV0lUQ0hFUlxuICAgIHRoaXMuZ2FtZU1vZGUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZU1vZGUsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IHRoaXMub25DaGFuZ2VNb2RlQ2xpY2ssXG4gICAgICB9LFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBjaGlsZHJlbiA9IFtcbiAgICAgIHRoaXMucmVzdW1lR2FtZSxcbiAgICAgIG5ld0dhbWUsXG4gICAgICBjb250aW51ZUdhbWUsXG4gICAgICB0aGlzLmdhbWVNb2RlLFxuICAgICAgZ2FtZVNldHRpbmdzLFxuICAgICAgZ2FtZVJlc3VsdHMsXG4gICAgXTtcblxuICAgIGNvbnRhaW5lci5zZXRDaGlsZHJlbihjaGlsZHJlbik7XG5cbiAgICByZXR1cm4gY29udGFpbmVyO1xuICB9XG5cbiAgLy8gLS0tIEhBTkRMRVJTIC0tLVxuICBvblJlc3VtZUNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kTWVudUNsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnUmVzdW1lR2FtZUJ0bicsIGV2ZW50IH0pO1xuICB9O1xuXG4gIG9uTmV3R2FtZUNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kTWVudUNsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc3RlcHNfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0blJlc2V0JyB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBnYW1lU3RhdHVzX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG5SZXNldCcgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2h1ZmZsZV9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHJldmVydF9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYGdyaWRfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0blJlc2V0JywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NvcmVfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHRpbWVyX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG4nLCBldmVudCB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBlcmFzZXJfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgYWRkTnVtc19SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuJywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICB9O1xuXG4gIG9uQ29udGludWVDbGljayA9ICgpID0+IHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRNZW51Q2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBjb250aW51ZV9HQU1FYCwgZnJvbTogJ0NvbnRpbnVlSW5nYW1lJyB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fR0FNRWAsIGZyb206ICdSZXN1bWVHYW1lQnRuJyB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6ICdwcmV2U2NyZWVuX1JFU0VUJywgZnJvbTogJ1Jlc2V0JywgcHJldlNjcmVlbjogJ1NUQVJUJyB9KTtcbiAgfTtcblxuICBvblNldHRpbmdzQ2xpY2sgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRNZW51Q2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fU0VUVElOR1NgLCBmcm9tOiAnU2V0dGluZ3NCdG4nLCBldmVudCB9KTtcbiAgfTtcblxuICBvblJlc3VsdHNDbGljayA9IChldmVudCkgPT4ge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9SRVNVTFRTYCwgZnJvbTogJ1Jlc3VsdHNCdG4nLCBldmVudCB9KTtcbiAgfTtcblxuICBvbkNoYW5nZU1vZGVDbGljayA9IChldmVudCkgPT4ge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuICAgIGNvbnN0IG1vZGVzID0gY29uc3RhbnRzLm1vZGVzO1xuICAgIGNvbnN0IGN1cnJlbnRNb2RlID0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5nYW1lTW9kZTtcbiAgICBjb25zdCBuZXh0TW9kZSA9IG1vZGVzWyhtb2Rlcy5pbmRleE9mKGN1cnJlbnRNb2RlKSArIDEpICUgbW9kZXMubGVuZ3RoXTtcblxuICAgIGRpc3BhdGNoKHsgdHlwZTogYGdyaWRfUkVTRVRgLCBmcm9tOiAnR2FtZU1vZGVCdG4nLCBldmVudCB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY29yZV9SRVNFVGAsIGZyb206ICdHYW1lTW9kZUJ0bicsIGV2ZW50IH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHRpbWVyX1JFU0VUYCwgZnJvbTogJ0dhbWVNb2RlQnRuJywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgZ2FtZU1vZGVfJHtuZXh0TW9kZX1gLCBmcm9tOiAnR2FtZU1vZGVCdG4nLCBldmVudCB9KTtcbiAgfTtcblxuICAvLyAtLS0gU1RPUkUgQ0hBTkdFIC0tLVxuICBoYW5kbGVDaGFuZ2VHYW1lTW9kZSA9ICh7IGdhbWVNb2RlIH0sIHsgZnJvbSwgZXZlbnQgfSkgPT4ge1xuICAgIGlmIChmcm9tICE9PSAnR2FtZU1vZGVCdG4nIHx8ICFldmVudCkgcmV0dXJuO1xuXG4gICAgaWYgKGNvbnN0YW50cy5tb2Rlcy5pbmNsdWRlcyhldmVudC50YXJnZXQudGV4dENvbnRlbnQpKSB7XG4gICAgICBldmVudC50YXJnZXQudGV4dENvbnRlbnQgPSBnYW1lTW9kZTtcbiAgICB9XG5cbiAgICB0aGlzLnJlc3VtZUdhbWUuc2V0Q2xhc3NlcyhhcHBTdG9yZS5nZXRTdGF0ZSgpLnRpbWUgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZCk7XG4gIH07XG5cbiAgLy8gLS0tIENMRUFOVVAgLS0tXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG5cbiAgICAvLyDRg9C00LDQu9GP0LXQvCDQstGB0LXRhSDQtNC10YLQtdC5XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoYykgPT4gYy5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLVN0YXJ0U2NyZWVuLXNjcmVlblwiLFwiY29udGFpbmVyXCI6XCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1jb250YWluZXJcIixcImRpc2FibGVkXCI6XCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1kaXNhYmxlZFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU3RhdHMubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU3RhdHMgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc3RhdHNdLFxuICAgICAgLi4ucHJvcHMsXG4gICAgfSk7XG5cbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgICAgY2xpY2s6IHRoaXMuaGFuZGxlQ2xpY2ssXG4gICAgfSk7XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIGNvbnN0IG1vZGUgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAncCcsXG4gICAgICBjb250ZW50OiBgbW9kZTogJHthcHBTdG9yZS5nZXRTdGF0ZSgpLmdhbWVNb2RlfWAsXG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgfSk7XG5cbiAgICBjb25zdCBzY29yZSA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdwJyxcbiAgICAgIGNvbnRlbnQ6IGBzY29yZTogJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnNjb3JlfWAsXG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgfSk7XG5cbiAgICBjb25zdCBzdGF0dXMgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAncCcsXG4gICAgICBjb250ZW50OiBgc3RhdHVzOiAke2FwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZVN0YXR1cyA9PT0gJ1dJTicgPyAn8J+PhicgOiAn4p2MJ31gLFxuICAgICAgcGFyZW50OiB0aGlzLFxuICAgIH0pO1xuXG4gICAgZnVuY3Rpb24gZ2V0VGltZSgpIHtcbiAgICAgIGNvbnN0IHNlY29uZHMgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLnRpbWU7XG4gICAgICBjb25zdCBtID0gU3RyaW5nKE1hdGguZmxvb3Ioc2Vjb25kcyAvIDYwKSkucGFkU3RhcnQoMiwgJzAnKTtcbiAgICAgIGNvbnN0IHMgPSBTdHJpbmcoc2Vjb25kcyAlIDYwKS5wYWRTdGFydCgyLCAnMCcpO1xuICAgICAgcmV0dXJuIGAke219OiR7c31gO1xuICAgIH1cblxuICAgIGNvbnN0IHRpbWUgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAncCcsXG4gICAgICBjb250ZW50OiBgdGltZTogJHtnZXRUaW1lKCl9YCxcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcblxuICAgIGNvbnN0IHN0ZXBzID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ3AnLFxuICAgICAgY29udGVudDogYHN0ZXBzOiAke01hdGguZmxvb3IoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zdGVwcyl9YCxcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcblxuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW21vZGUsIHNjb3JlLCBzdGF0dXMsIHRpbWUsIHN0ZXBzXSk7XG4gIH1cblxuICBoYW5kbGVDbGljaygpIHt9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMuY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuLmxlbmd0aCA9IDA7XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic3RhdHNcIjpcInNyYy1jb21wb25lbnRzLVN0YXRzLXN0YXRzXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZSBmcm9tICcuL1RpdGxlLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRpdGxlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgY2xhc3Nlczogc3R5bGVbcHJvcHMuZWxlbWVudF0sXG4gICAgICAuLi5wcm9wcyxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJoMVwiOlwic3JjLWNvbXBvbmVudHMtVGl0bGUtaDFcIixcImgyXCI6XCJzcmMtY29tcG9uZW50cy1UaXRsZS1oMlwiLFwiaDNcIjpcInNyYy1jb21wb25lbnRzLVRpdGxlLWgzXCJ9OyIsImV4cG9ydCBjb25zdCBjb25zdGFudHMgPSB7XG4gIG1vZGVzOiBbJ0NMQVNTSUMnLCAnUkFORE9NJywgJ0NIQU9USUMnXSxcbiAgY2xhc3NpY0dyaWQ6IFtcbiAgICAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5LCAxLCAxLCAxLCAyLCAxLCAzLCAxLCA0LCAxLCA1LCAxLCA2LCAxLCA3LCAxLCA4LFxuICAgIDEsIDksXG4gIF0sXG59O1xuIiwiZXhwb3J0IGRlZmF1bHQgY2xhc3MgQmFzZUNvbXBvbmVudCB7XG4gICNlbGVtZW50ID0gbnVsbDtcbiAgI2NoaWxkcmVuID0gW107XG4gICNwYXJlbnQgPSBudWxsO1xuICAjbGlzdGVuZXJzID0gW107XG5cbiAgY29uc3RydWN0b3IoeyBlbGVtZW50ID0gJ2RpdicsIG5hbWVzcGFjZSwgcGFyZW50LCAuLi5yZXN0IH0pIHtcbiAgICBpZiAoIWVsZW1lbnQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignUHJvdmlkZSBhIHZhbGlkIGBlbGVtZW50YC4nKTtcbiAgICB9XG5cbiAgICB0aGlzLmNyZWF0ZUVsZW1lbnQoZWxlbWVudCwgbmFtZXNwYWNlKTtcbiAgICBpZiAocGFyZW50KSB0aGlzLiNwYXJlbnQgPSBwYXJlbnQ7XG5cbiAgICAvLyDQkNCy0YLQvtC80LDRgtC40YfQtdGB0LrQuNC5INCy0YvQt9C+0LIgc2V0WCDQtNC70Y8gcHJvcHNcbiAgICBPYmplY3QuZW50cmllcyhyZXN0KS5mb3JFYWNoKChba2V5LCB2YWx1ZV0pID0+IHtcbiAgICAgIGNvbnN0IG1ldGhvZCA9IGBzZXQke2tleVswXS50b1VwcGVyQ2FzZSgpfSR7a2V5LnNsaWNlKDEpfWA7XG4gICAgICBpZiAodHlwZW9mIHRoaXNbbWV0aG9kXSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICB0aGlzW21ldGhvZF0odmFsdWUpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgLy8gPT09IEdFVFRFUlMgPT09XG4gIGdldCBlbGVtZW50KCkge1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG4gIGdldCBjaGlsZHJlbigpIHtcbiAgICByZXR1cm4gdGhpcy4jY2hpbGRyZW47XG4gIH1cbiAgZ2V0IHBhcmVudCgpIHtcbiAgICByZXR1cm4gdGhpcy4jcGFyZW50O1xuICB9XG4gIGdldCByb290KCkge1xuICAgIHJldHVybiB0aGlzLiNwYXJlbnQgPyB0aGlzLiNwYXJlbnQucm9vdCA6IHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ1JFQVRJT04gPT09XG4gIGNyZWF0ZUVsZW1lbnQoZWxlbWVudCwgbmFtZXNwYWNlKSB7XG4gICAgdGhpcy4jZWxlbWVudCA9IG5hbWVzcGFjZVxuICAgICAgPyBkb2N1bWVudC5jcmVhdGVFbGVtZW50TlMobmFtZXNwYWNlLCBlbGVtZW50KVxuICAgICAgOiBkb2N1bWVudC5jcmVhdGVFbGVtZW50KGVsZW1lbnQpO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgLy8gPT09IExJU1RFTkVSUyA9PT1cbiAgc2V0TGlzdGVuZXJzKGxpc3RlbmVycykge1xuICAgIGNvbnN0IGVudHJpZXMgPSBPYmplY3QuZW50cmllcyhsaXN0ZW5lcnMpO1xuICAgIGVudHJpZXMuZm9yRWFjaCgoW2V2ZW50LCBoYW5kbGVyXSkgPT4ge1xuICAgICAgdGhpcy4jZWxlbWVudD8uYWRkRXZlbnRMaXN0ZW5lcihldmVudCwgaGFuZGxlcik7XG4gICAgICB0aGlzLiNsaXN0ZW5lcnMucHVzaCh7IGV2ZW50LCBoYW5kbGVyIH0pO1xuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlTGlzdGVuZXJzKCkge1xuICAgIHRoaXMuI2xpc3RlbmVycy5mb3JFYWNoKCh7IGV2ZW50LCBoYW5kbGVyIH0pID0+XG4gICAgICB0aGlzLiNlbGVtZW50Py5yZW1vdmVFdmVudExpc3RlbmVyKGV2ZW50LCBoYW5kbGVyKVxuICAgICk7XG4gICAgdGhpcy4jbGlzdGVuZXJzID0gW107XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ0xBU1NFUyA9PT1cbiAgc2V0Q2xhc3NlcyhjbGFzc2VzKSB7XG4gICAgdGhpcy4jZWxlbWVudD8uY2xhc3NMaXN0LmFkZCguLi50aGlzLiNub3JtYWxpemVBcnJheShjbGFzc2VzKSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZW1vdmVDbGFzc2VzKGNsYXNzZXMpIHtcbiAgICB0aGlzLiNlbGVtZW50Py5jbGFzc0xpc3QucmVtb3ZlKC4uLnRoaXMuI25vcm1hbGl6ZUFycmF5KGNsYXNzZXMpKTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHRvZ2dsZUNsYXNzZXMoY2xhc3Nlcykge1xuICAgIHRoaXMuI25vcm1hbGl6ZUFycmF5KGNsYXNzZXMpLmZvckVhY2goKGNscykgPT4ge1xuICAgICAgdGhpcy4jZWxlbWVudD8uY2xhc3NMaXN0LnRvZ2dsZShjbHMpO1xuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IEFUVFJJQlVURVMgPT09XG4gIHNldEF0dHJpYnV0ZXMoYXR0cmlidXRlcykge1xuICAgIGlmICghYXR0cmlidXRlcykgcmV0dXJuIHRoaXM7XG4gICAgT2JqZWN0LmVudHJpZXMoYXR0cmlidXRlcykuZm9yRWFjaCgoW2tleSwgdmFsdWVdKSA9PiB7XG4gICAgICBpZiAodmFsdWUgPT09IGZhbHNlIHx8IHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgdGhpcy4jZWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUoa2V5KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuI2VsZW1lbnQuc2V0QXR0cmlidXRlKGtleSwgdmFsdWUpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENISUxEUkVOID09PVxuICBzZXRDaGlsZHJlbihjaGlsZHJlbikge1xuICAgIGNvbnN0IGZyYWdtZW50ID0gZG9jdW1lbnQuY3JlYXRlRG9jdW1lbnRGcmFnbWVudCgpO1xuICAgIGNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiB7XG4gICAgICBmcmFnbWVudC5hcHBlbmRDaGlsZChjaGlsZC5lbGVtZW50KTtcbiAgICAgIHRoaXMuI2NoaWxkcmVuLnB1c2goY2hpbGQpO1xuICAgICAgY2hpbGQuI3BhcmVudCA9IHRoaXM7XG4gICAgfSk7XG4gICAgdGhpcy4jZWxlbWVudC5hcHBlbmRDaGlsZChmcmFnbWVudCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICBzZXRDaGlsZChjaGlsZCkge1xuICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kKGNoaWxkLmVsZW1lbnQpO1xuICAgIHRoaXMuI2NoaWxkcmVuLnB1c2goY2hpbGQpO1xuICAgIGNoaWxkLiNwYXJlbnQgPSB0aGlzO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlQ2hpbGQoY2hpbGQpIHtcbiAgICBjb25zdCBpbmRleCA9IHRoaXMuI2NoaWxkcmVuLmluZGV4T2YoY2hpbGQpO1xuICAgIGlmIChpbmRleCAhPT0gLTEpIHtcbiAgICAgIGNoaWxkLnJlbW92ZSgpO1xuICAgICAgdGhpcy4jY2hpbGRyZW4uc3BsaWNlKGluZGV4LCAxKTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ09OVEVOVCA9PT1cbiAgc2V0Q29udGVudChjb250ZW50KSB7XG4gICAgaWYgKHR5cGVvZiBjb250ZW50ID09PSAnc3RyaW5nJyB8fCB0eXBlb2YgY29udGVudCA9PT0gJ251bWJlcicpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQudGV4dENvbnRlbnQgPSBjb250ZW50O1xuICAgIH0gZWxzZSBpZiAoY29udGVudCBpbnN0YW5jZW9mIE5vZGUpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQudGV4dENvbnRlbnQgPSAnJztcbiAgICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kQ2hpbGQoY29udGVudCk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IFNIT1JUQ1VUIFNFVFRFUlMgPT09XG4gIHNldElkKGlkKSB7XG4gICAgdGhpcy4jZWxlbWVudC5pZCA9IGlkO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFRpdGxlKHRpdGxlKSB7XG4gICAgdGhpcy4jZWxlbWVudC50aXRsZSA9IHRpdGxlO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFNyYyhzcmMpIHtcbiAgICB0aGlzLiNlbGVtZW50LnNyYyA9IHNyYztcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRIcmVmKGhyZWYpIHtcbiAgICB0aGlzLiNlbGVtZW50LmhyZWYgPSBocmVmO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFR5cGUodHlwZSkge1xuICAgIHRoaXMuI2VsZW1lbnQudHlwZSA9IHR5cGU7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0QWx0KGFsdCkge1xuICAgIHRoaXMuI2VsZW1lbnQuYWx0ID0gYWx0O1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldE5hbWUobmFtZSkge1xuICAgIHRoaXMuI2VsZW1lbnQubmFtZSA9IG5hbWU7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0UGxhY2Vob2xkZXIocCkge1xuICAgIHRoaXMuI2VsZW1lbnQucGxhY2Vob2xkZXIgPSBwO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IFNFQVJDSCA9PT1cbiAgZmluZFBhcmVudChjbGFzc05hbWUpIHtcbiAgICBsZXQgY3VycmVudCA9IHRoaXMucGFyZW50O1xuICAgIHdoaWxlIChjdXJyZW50KSB7XG4gICAgICBpZiAoY3VycmVudC5jb25zdHJ1Y3Rvci5uYW1lID09PSBjbGFzc05hbWUpIHJldHVybiBjdXJyZW50O1xuICAgICAgY3VycmVudCA9IGN1cnJlbnQucGFyZW50O1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIGZpbmRDaGlsZChjbGFzc05hbWUpIHtcbiAgICBmb3IgKGNvbnN0IGNoaWxkIG9mIHRoaXMuI2NoaWxkcmVuKSB7XG4gICAgICBpZiAoY2hpbGQuY29uc3RydWN0b3IubmFtZSA9PT0gY2xhc3NOYW1lKSByZXR1cm4gY2hpbGQ7XG4gICAgICBjb25zdCBmb3VuZCA9IGNoaWxkLmZpbmRDaGlsZChjbGFzc05hbWUpO1xuICAgICAgaWYgKGZvdW5kKSByZXR1cm4gZm91bmQ7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgLy8gPT09IExJRkVDWUNMRSA9PT1cbiAgb25Nb3VudCgpIHt9XG4gIG9uVW5tb3VudCgpIHt9XG5cbiAgcmVtb3ZlKCkge1xuICAgIC8vIDEuINCj0LTQsNC70Y/QtdC8INGB0LvRg9GI0LDRgtC10LvQuFxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG5cbiAgICAvLyAyLiDQodC90LjQvNCw0LXQvCDQv9C+0LTQv9C40YHQutC4INC+0YIgU3RvcmVcbiAgICBpZiAoQXJyYXkuaXNBcnJheSh0aGlzLnVuc3Vic2NyaWJlcykpIHtcbiAgICAgIHRoaXMudW5zdWJzY3JpYmVzLmZvckVhY2goKHUpID0+IHR5cGVvZiB1ID09PSAnZnVuY3Rpb24nICYmIHUoKSk7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gICAgfVxuXG4gICAgLy8gMy4g0KPQtNCw0LvRj9C10Lwg0LTQtdGC0LXQuSDQlNCeINGD0LTQsNC70LXQvdC40Y8gRE9NXG4gICAgY29uc3QgY2hpbGRyZW4gPSBbLi4udGhpcy5jaGlsZHJlbl07IC8vINGH0LXRgNC10Lcg0L/Rg9Cx0LvQuNGH0L3Ri9C5INCz0LXRgtGC0LXRgFxuICAgIHRoaXMuI2NoaWxkcmVuID0gW107XG4gICAgY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcblxuICAgIC8vIDQuINCV0LTQuNC90YHRgtCy0LXQvdC90YvQuSDQstGL0LfQvtCyIG9uVW5tb3VudCgpXG4gICAgdGhpcy5vblVubW91bnQ/LigpO1xuXG4gICAgLy8gNS4g0KPQtNCw0LvRj9C10LwgRE9NXG4gICAgaWYgKHRoaXMuI2VsZW1lbnQ/LnBhcmVudE5vZGUpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQucGFyZW50Tm9kZS5yZW1vdmVDaGlsZCh0aGlzLiNlbGVtZW50KTtcbiAgICB9XG5cbiAgICAvLyA2LiDQo9C00LDQu9GP0LXQvCDRgdC10LHRjyDQuNC3INGA0L7QtNC40YLQtdC70Y9cbiAgICBpZiAodGhpcy4jcGFyZW50KSB7XG4gICAgICBjb25zdCBpbmRleCA9IHRoaXMuI3BhcmVudC5jaGlsZHJlbi5pbmRleE9mKHRoaXMpO1xuICAgICAgaWYgKGluZGV4ICE9PSAtMSkge1xuICAgICAgICB0aGlzLiNwYXJlbnQuY2hpbGRyZW4uc3BsaWNlKGluZGV4LCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA3LiDQntCx0L3Rg9C70Y/QtdC8INGB0YHRi9C70LrQuFxuICAgIHRoaXMuI3BhcmVudCA9IG51bGw7XG4gICAgdGhpcy4jZWxlbWVudCA9IG51bGw7XG4gIH1cblxuICAvLyA9PT0gVklTSUJJTElUWSA9PT1cblxuICBzaG93KCkge1xuICAgIHRoaXMucmVtb3ZlQ2xhc3NlcygnaGlkZGVuJyk7XG4gICAgdGhpcy5zZXRDbGFzc2VzKCd2aXNpYmxlJyk7XG4gIH1cblxuICBoaWRlKCkge1xuICAgIHRoaXMucmVtb3ZlQ2xhc3NlcygndmlzaWJsZScpO1xuICAgIHRoaXMuc2V0Q2xhc3NlcygnaGlkZGVuJyk7XG4gIH1cblxuICB0b2dnbGUoKSB7XG4gICAgaWYgKHRoaXMuZWxlbWVudC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICB0aGlzLnNob3coKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5oaWRlKCk7XG4gICAgfVxuICB9XG5cbiAgLy8gPT09IFVUSUxTID09PVxuICAjbm9ybWFsaXplQXJyYXkodmFsdWUpIHtcbiAgICByZXR1cm4gQXJyYXkuaXNBcnJheSh2YWx1ZSkgPyB2YWx1ZSA6IFt2YWx1ZV07XG4gIH1cbn1cbiIsImV4cG9ydCBkZWZhdWx0IGNsYXNzIFN0b3JlIHtcbiAgI3N0YXRlO1xuICAjbGlzdGVuZXJzID0gbmV3IFNldCgpO1xuXG4gIGNvbnN0cnVjdG9yKGluaXRpYWxTdGF0ZSA9IHt9KSB7XG4gICAgdGhpcy4jc3RhdGUgPSBzdHJ1Y3R1cmVkQ2xvbmUoaW5pdGlhbFN0YXRlKTtcbiAgfVxuXG4gIGdldFN0YXRlKCkge1xuICAgIHJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUodGhpcy4jc3RhdGUpO1xuICB9XG5cbiAgc2V0U3RhdGUocGFydGlhbFN0YXRlLCBzaWduYWwgPSB7fSkge1xuICAgIHRoaXMuI3N0YXRlID0geyAuLi50aGlzLiNzdGF0ZSwgLi4uc3RydWN0dXJlZENsb25lKHBhcnRpYWxTdGF0ZSkgfTtcbiAgICB0aGlzLiNub3RpZnkoc2lnbmFsKTtcbiAgfVxuXG4gIHN1YnNjcmliZShsaXN0ZW5lcnMpIHtcbiAgICByZXR1cm4gbGlzdGVuZXJzLm1hcCgobGlzdGVuZXIpID0+IHtcbiAgICAgIGNvbnN0IHNpZ25hbCA9IHt9O1xuICAgICAgdGhpcy4jbGlzdGVuZXJzLmFkZChsaXN0ZW5lcik7XG4gICAgICBsaXN0ZW5lcih0aGlzLmdldFN0YXRlKCksIHNpZ25hbCk7XG4gICAgICByZXR1cm4gKCkgPT4gdGhpcy4jbGlzdGVuZXJzLmRlbGV0ZShsaXN0ZW5lcik7XG4gICAgfSk7XG4gIH1cblxuICAvLyAjbm90aWZ5KHNpZ25hbCkge1xuICAvLyAgIGZvciAoY29uc3QgbGlzdGVuZXIgb2YgdGhpcy4jbGlzdGVuZXJzKSB7XG4gIC8vICAgICB0cnkge1xuICAvLyAgICAgICBsaXN0ZW5lcih0aGlzLmdldFN0YXRlKCksIHNpZ25hbCk7XG4gIC8vICAgICB9IGNhdGNoIChlcnIpIHtcbiAgLy8gICAgICAgdGhyb3cgbmV3IEVycm9yKGVycik7XG4gIC8vICAgICB9XG4gIC8vICAgfVxuICAvLyB9XG5cbiAgI25vdGlmeShzaWduYWwpIHtcbiAgICAvLyDQv9GA0LXQstGA0LDRidCw0LXQvCBTZXQg0LIg0LzQsNGB0YHQuNCyLCDRh9GC0L7QsdGLINC40LzQtdGC0Ywg0YHRgtCw0LHQuNC70YzQvdC+ZSDQv9C10YDQtdGH0LjRgdC70LXQvdC40LVcbiAgICBbLi4udGhpcy4jbGlzdGVuZXJzXS5mb3JFYWNoKChsaXN0ZW5lcikgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgbGlzdGVuZXIodGhpcy5nZXRTdGF0ZSgpLCBzaWduYWwpO1xuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIC8vINCy0YvQstC+0LTQuNC8INC40L3RhNC+0YDQvNCw0YbQuNGOINC+INC/0YDQvtCx0LvQtdC80L3QvtC8INGB0LvRg9GI0LDRgtC10LvQtVxuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IG5hbWUgPSBsaXN0ZW5lci5uYW1lIHx8IGxpc3RlbmVyLnRvU3RyaW5nKCkuc2xpY2UoMCwgMTIwKTtcbiAgICAgICAgICBjb25zb2xlLmVycm9yKFxuICAgICAgICAgICAgJ1N0b3JlIGxpc3RlbmVyIGVycm9yIGluOicsXG4gICAgICAgICAgICBuYW1lLFxuICAgICAgICAgICAgJ1xcbnNpZ25hbDonLFxuICAgICAgICAgICAgc2lnbmFsLFxuICAgICAgICAgICAgJ1xcbmVycm9yOicsXG4gICAgICAgICAgICBlcnJcbiAgICAgICAgICApO1xuICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICBjb25zb2xlLmVycm9yKFxuICAgICAgICAgICAgJ1N0b3JlIGxpc3RlbmVyIGVycm9yIChjb3VsZCBub3Qgc3RyaW5naWZ5IGxpc3RlbmVyKS4nLFxuICAgICAgICAgICAgZXJyXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuICB9XG59XG4iLCJpbXBvcnQgU3RvcmUgZnJvbSAnLi9TdG9yZSc7XG5cbmNvbnN0IGluaXRpYWwgPSB7XG4gIGdhbWVNb2RlOiAnQ0xBU1NJQycsXG4gIHNjcmVlbjogJ1NUQVJUJyxcbiAgcHJldlNjcmVlbjogJ1NUQVJUJyxcbiAgc2F2ZUdhbWU6IHt9LFxuICB0aW1lOiAwLFxuICBzb3VuZDogJ09OJyxcbiAgdGhlbWU6ICdMSUdIVCcsXG5cbiAgZ3JpZDogW10sXG4gIHNjb3JlOiAwLFxuICBwcmV2U2NvcmU6IDAsXG5cbiAgYWRkTnVtc0xpbWl0OiAxMCxcbiAgYWRkTnVtc1VzZWQ6IDAsXG5cbiAgZXJhc2VyOiAnT0ZGJyxcbiAgZXJhc2VyTGltaXQ6IDUsXG4gIGVyYXNlclVzZWQ6IDAsXG5cbiAgaGludHM6IDAsXG5cbiAgcmV2ZXJ0Q291bnQ6IDEsXG4gIHJldmVydEdyaWQ6IFtdLFxuICByZXZlcnRTY29yZTogMCxcblxuICBzaHVmZmxlQ291bnQ6IDUsXG5cbiAgZ2FtZVN0YXR1czogJ0lOR0FNRScsXG5cbiAgc3RlcHM6IDAsXG5cbiAgcmVzdWx0czogW3t9XSxcbn07XG5cbi8vIC0tLSDQn9GL0YLQsNC10LzRgdGPINC30LDQs9GA0YPQt9C40YLRjCDRgdC+0YXRgNCw0L3QtdC90LjQtSAtLS1cbmZ1bmN0aW9uIGxvYWRGcm9tTG9jYWxTdG9yYWdlKCkge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKCdhcHBTdG9yZScpO1xuICAgIGlmICghcmF3KSByZXR1cm4gbnVsbDtcblxuICAgIGNvbnN0IGRhdGEgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgaWYgKHR5cGVvZiBkYXRhICE9PSAnb2JqZWN0JyB8fCBkYXRhID09PSBudWxsKSByZXR1cm4gbnVsbDtcblxuICAgIHJldHVybiBkYXRhO1xuICB9IGNhdGNoIChlcnIpIHtcbiAgICBjb25zb2xlLndhcm4oJ9Cd0LUg0YPQtNCw0LvQvtGB0Ywg0LfQsNCz0YDRg9C30LjRgtGMIGxvY2FsU3RvcmFnZScsIGVycik7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbn1cblxuLy8gLS0tINCS0YvQsdC40YDQsNC10LwgaW5pdGlhbCAtLS1cbmNvbnN0IHNhdmVkID0gbG9hZEZyb21Mb2NhbFN0b3JhZ2UoKTtcbmNvbnN0IGFwcFN0b3JlID0gbmV3IFN0b3JlKHNhdmVkIHx8IGluaXRpYWwpO1xuXG4vLyAtLS0g0JLRi9Cx0L7RgCDRhtCy0LXRgtC+0LLQvtC5INGC0LXQvNGLINC00LvRjyDQstGB0LXQs9C+INC/0YDQuNC70L7QttC10L3QuNGPIC0tLVxuZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnNldEF0dHJpYnV0ZSgnZGF0YS10aGVtZScsIGFwcFN0b3JlLmdldFN0YXRlKCkudGhlbWUpO1xuXG4vLyAtLS0g0J/QtdGA0LLQuNGH0L3QsNGPINC30LDQv9C40YHRjCAtLS1cbmlmICghc2F2ZWQpIHtcbiAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oJ2FwcFN0b3JlJywgSlNPTi5zdHJpbmdpZnkoYXBwU3RvcmUuZ2V0U3RhdGUoKSkpO1xufVxuXG5leHBvcnQgZGVmYXVsdCBhcHBTdG9yZTtcbiIsImltcG9ydCBhcHBTdG9yZSBmcm9tICcuL2FwcFN0b3JlJztcbmltcG9ydCB7IGFwcFJlZHVjZXIgfSBmcm9tICcuL3JlZHVjZXInO1xuLy8g0LTQvtCx0YDRi9C5INCy0LXRh9C10YAsINGPINC00LjRgdC/0LXRgtGH0LXRgCwg0LTQtdGA0LbQuNGC0LUg0L7QsdGK0LXQutGCINGBINGC0LjQv9C+0Lwg0LTQtdC50YHRgtCy0LjRj1xuZXhwb3J0IGZ1bmN0aW9uIGRpc3BhdGNoKHNpZ25hbCkge1xuICAvLyB7IHR5cGU6ICdTSE9XX0FQUCcgfVxuICBjb25zdCBuZXdTdGF0ZSA9IGFwcFJlZHVjZXIoYXBwU3RvcmUuZ2V0U3RhdGUoKSwgc2lnbmFsKTsgLy8g0LLRi9C30L7QsiDRgNC10LTRjtGB0LXRgNCwINGBINGC0LXQutGD0YnQuNC8INGB0L7RgdGC0L7Rj9C90LjQtdC8INC4INC+0LHRitC10LrRgtC+0Lwg0YLQuNC/0LAg0LTQtdC50YHRgtCy0LjRj1xuICAvLyDRgNC10LTRjtGB0LXRgCDQutC+0LvQtNGD0LXRgiAtPiDRgdC80L7RgNGC0Lgg0YDQtdC00Y7RgdC10YBcblxuICBhcHBTdG9yZS5zZXRTdGF0ZShuZXdTdGF0ZSwgc2lnbmFsKTsgLy8g0L/RgNC40YHQstCw0LjQstCw0LXRgiDQvdC+0LLRi9C5INC+0LHRitC10LrRgiDRgdC+0YHRgtC+0Y/QvdC8XG4gIC8v0LTQsNC70LXQtSDQv9GA0L7QuNGB0YXQvtC00LjRgiDQvtC/0L7QstC10YnQtdC90LjQtSDQv9C+0LTQv9C40YHQvtGC0YtcbiAgLy8g0YHQu9C+0LbQvdCw0LDQsNCw0LDQsFxufVxuIiwiZXhwb3J0IGZ1bmN0aW9uIGFwcFJlZHVjZXIoc3RhdGUsIHNpZ25hbCkge1xuICBjb25zdCBzYXZlID0gKHMpID0+IHtcbiAgICB0cnkge1xuICAgICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oJ2FwcFN0b3JlJywgSlNPTi5zdHJpbmdpZnkocykpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGNvbnNvbGUud2FybignTFMgU0FWRSBFUlJPUjonLCBlKTtcbiAgICB9XG4gICAgcmV0dXJuIHM7XG4gIH07XG5cbiAgY29uc3QgeyB0eXBlIH0gPSBzaWduYWw7XG5cbiAgLy8gLS0tINCd0LDQstC40LPQsNGG0LjRjyDQv9C+INGN0LrRgNCw0L3QsNC8IC0tLVxuICBpZiAodHlwZS5zdGFydHNXaXRoKCdzY3JlZW5fJykpIHtcbiAgICByZXR1cm4gc2F2ZSh7XG4gICAgICAuLi5zdGF0ZSxcbiAgICAgIHByZXZTY3JlZW46IHN0YXRlLnNjcmVlbixcbiAgICAgIHNjcmVlbjogdHlwZS5zcGxpdCgnXycpLmF0KC0xKSxcbiAgICB9KTtcbiAgfVxuXG4gIC8vIC0tLSDQodC80LXQvdCwINGA0LXQttC40LzQsCAtLS1cbiAgaWYgKHR5cGUuc3RhcnRzV2l0aCgnZ2FtZU1vZGVfJykpIHtcbiAgICByZXR1cm4gc2F2ZSh7XG4gICAgICAuLi5zdGF0ZSxcbiAgICAgIGdhbWVNb2RlOiB0eXBlLnNwbGl0KCdfJylbMV0sXG4gICAgICBncmlkOiBbXSxcbiAgICB9KTtcbiAgfVxuXG4gIHN3aXRjaCAodHlwZSkge1xuICAgIC8vIC0tLSDQotCw0LnQvNC10YAgLS0tXG4gICAgY2FzZSAndGltZXJfVElDSyc6XG4gICAgICByZXR1cm4gc2F2ZSh7IC4uLnN0YXRlLCB0aW1lOiBzdGF0ZS50aW1lICsgMSB9KTtcblxuICAgIGNhc2UgJ3RpbWVyX1JFU0VUJzpcbiAgICAgIHJldHVybiBzYXZlKHsgLi4uc3RhdGUsIHRpbWU6IDAgfSk7XG5cbiAgICAvLyAtLS0g0KHQsdGA0L7RgdGLIC0tLVxuICAgIGNhc2UgJ3ByZXZTY3JlZW5fUkVTRVQnOlxuICAgICAgcmV0dXJuIHNhdmUoeyAuLi5zdGF0ZSwgcHJldlNjcmVlbjogc2lnbmFsLnByZXZTY3JlZW4gfSk7XG5cbiAgICBjYXNlICdzdGVwc19SRVNFVCc6XG4gICAgICByZXR1cm4gc2F2ZSh7IC4uLnN0YXRlLCBzdGVwczogMCB9KTtcblxuICAgIGNhc2UgJ3JldmVydF9SRVNFVCc6XG4gICAgICByZXR1cm4gc2F2ZSh7IHJldmVydENvdW50OiAxLCByZXZlcnRHcmlkOiBbXSwgcmV2ZXJ0U2NvcmU6IDAsIC4uLnN0YXRlIH0pO1xuXG4gICAgY2FzZSAnc2NvcmVfUkVTRVQnOlxuICAgICAgcmV0dXJuIHNhdmUoeyAuLi5zdGF0ZSwgc2NvcmU6IDAgfSk7XG5cbiAgICBjYXNlICdnYW1lU3RhdHVzX1JFU0VUJzpcbiAgICAgIHJldHVybiBzYXZlKHsgLi4uc3RhdGUsIGdhbWVTdGF0dXM6ICdJTkdBTUUnIH0pO1xuXG4gICAgY2FzZSAnYWRkTnVtc19SRVNFVCc6XG4gICAgICByZXR1cm4gc2F2ZSh7IC4uLnN0YXRlLCBhZGROdW1zVXNlZDogMCB9KTtcblxuICAgIGNhc2UgJ2VyYXNlcl9SRVNFVCc6XG4gICAgICByZXR1cm4gc2F2ZSh7IC4uLnN0YXRlLCBlcmFzZXJVc2VkOiAwIH0pO1xuXG4gICAgY2FzZSAnc2h1ZmZsZV9SRVNFVCc6XG4gICAgICByZXR1cm4gc2F2ZSh7IC4uLnN0YXRlLCBzaHVmZmxlQ291bnQ6IDUgfSk7XG5cbiAgICBjYXNlICdncmlkX1JFU0VUJzpcbiAgICAgIHJldHVybiBzYXZlKHsgLi4uc3RhdGUsIGdyaWQ6IFtdIH0pO1xuXG4gICAgLy8gLS0tINCi0L7Qs9Cz0LvRiyAtLS1cbiAgICBjYXNlICdzb3VuZF9UT0dHTEUnOlxuICAgICAgcmV0dXJuIHNhdmUoeyAuLi5zdGF0ZSwgc291bmQ6IHN0YXRlLnNvdW5kID09PSAnT04nID8gJ09GRicgOiAnT04nIH0pO1xuXG4gICAgY2FzZSAnZXJhc2VyX1RPR0dMRSc6XG4gICAgICByZXR1cm4gc2F2ZSh7IC4uLnN0YXRlLCBlcmFzZXI6IHN0YXRlLmVyYXNlciA9PT0gJ09OJyA/ICdPRkYnIDogJ09OJyB9KTtcblxuICAgIGNhc2UgJ3RoZW1lX1RPR0dMRSc6XG4gICAgICByZXR1cm4gc2F2ZSh7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICB0aGVtZTogc3RhdGUudGhlbWUgPT09ICdMSUdIVCcgPyAnREFSSycgOiAnTElHSFQnLFxuICAgICAgfSk7XG5cbiAgICAvLyAtLS0g0KDQsNCx0L7RgtCwINGBINCz0YDQuNC00L7QvCAtLS1cbiAgICBjYXNlICdncmlkX0NSRUFURSc6XG4gICAgY2FzZSAnZ3JpZF9VUERBVEUnOiB7XG4gICAgICByZXR1cm4gc2F2ZSh7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICBncmlkOiBbLi4uc2lnbmFsLmdyaWRdLFxuICAgICAgICBhZGROdW1zVXNlZDogc2lnbmFsLmFkZE51bXNVc2VkID8/IHN0YXRlLmFkZE51bXNVc2VkLFxuICAgICAgICByZXZlcnRDb3VudDogdHlwZSA9PT0gJ2dyaWRfVVBEQVRFJyA/IDEgOiBzdGF0ZS5yZXZlcnRDb3VudCxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIC0tLSDQntGB0L3QvtCy0L3QsNGPINC70L7Qs9C40LrQsCDQuNCz0YDRiyAtLS1cbiAgICBjYXNlICd1cGRhdGVfR0FNRVNUQVRFJzoge1xuICAgICAgY29uc3QgcHJldlNjb3JlID0gc3RhdGUuc2NvcmU7XG4gICAgICBjb25zdCBuZXdTY29yZSA9IHNpZ25hbC5uZXdTdGF0ZS5zY29yZTtcblxuICAgICAgcmV0dXJuIHNhdmUoe1xuICAgICAgICAuLi5zdHJ1Y3R1cmVkQ2xvbmUoc2lnbmFsLm5ld1N0YXRlKSxcbiAgICAgICAgcmV2ZXJ0R3JpZDpcbiAgICAgICAgICBuZXdTY29yZSA+IHByZXZTY29yZVxuICAgICAgICAgICAgPyBbLi4uc3RhdGUuZ3JpZF1cbiAgICAgICAgICAgIDogWy4uLihzdGF0ZS5yZXZlcnRHcmlkIHx8IFtdKV0sXG4gICAgICAgIHJldmVydFNjb3JlOiBwcmV2U2NvcmUsXG4gICAgICAgIHN0ZXBzOiAoc3RhdGUuc3RlcHMgKz0gMC41KSxcbiAgICAgIH0pO1xuICAgIH1cbiAgICAvLyAtLS0g0KPRgdC70L7QstC40Y8g0L/QvtCx0LXQtNGLINC4INC/0L7RgNCw0LbQtdC90LjRjyAtLS1cblxuICAgIGNhc2UgJ2dhbWVTdGF0dXNfV0lOJzpcbiAgICAgIHJldHVybiBzYXZlKHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIGdhbWVTdGF0dXM6ICdXSU4nLFxuICAgICAgfSk7XG5cbiAgICBjYXNlICdnYW1lU3RhdHVzX0xPU0UnOlxuICAgICAgcmV0dXJuIHNhdmUoe1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgZ2FtZVN0YXR1czogJ0xPU0UnLFxuICAgICAgfSk7XG5cbiAgICAvLyAtLS0g0JjQvdGB0YLRgNGD0LzQtdC90YLRiyAtLS1cbiAgICBjYXNlICdFUkFTRVJfVVNFJzpcbiAgICAgIGlmIChzdGF0ZS5lcmFzZXJVc2VkID49IHN0YXRlLmVyYXNlckxpbWl0KSByZXR1cm4gc3RhdGU7XG4gICAgICByZXR1cm4gc2F2ZSh7IC4uLnN0YXRlLCBlcmFzZXJVc2VkOiBzdGF0ZS5lcmFzZXJVc2VkICsgMSB9KTtcblxuICAgIGNhc2UgJ3JldmVydF9VU0UnOlxuICAgICAgcmV0dXJuIHNhdmUoe1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgcmV2ZXJ0Q291bnQ6IDAsXG4gICAgICAgIGdyaWQ6IFsuLi5zdGF0ZS5yZXZlcnRHcmlkXSxcbiAgICAgICAgc2NvcmU6IHN0YXRlLnJldmVydFNjb3JlLFxuICAgICAgfSk7XG5cbiAgICBjYXNlICdzaHVmZmxlX1VTRSc6XG4gICAgICByZXR1cm4gc2F2ZSh7IC4uLnN0YXRlLCBzaHVmZmxlQ291bnQ6IHN0YXRlLnNodWZmbGVDb3VudCAtIDEgfSk7XG5cbiAgICAvLyAtLS0g0KHQvtGF0YDQsNC90LXQvdC40LUg0LjQs9GA0Ysg0LLRgNGD0YfQvdGD0Y4gLS0tXG4gICAgY2FzZSAnc2F2ZV9HQU1FJzpcbiAgICAgIHJldHVybiBzYXZlKHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIHNhdmVHYW1lOiBzdHJ1Y3R1cmVkQ2xvbmUoc3RhdGUpLFxuICAgICAgfSk7XG5cbiAgICBjYXNlICdjb250aW51ZV9HQU1FJzpcbiAgICAgIHJldHVybiBzYXZlKHtcbiAgICAgICAgLi4uc3RydWN0dXJlZENsb25lKHN0YXRlLnNhdmVHYW1lKSxcbiAgICAgICAgc2F2ZUdhbWU6IHN0cnVjdHVyZWRDbG9uZShzdGF0ZS5zYXZlR2FtZSksXG4gICAgICAgIHNvdW5kOiBzdGF0ZS5zb3VuZCxcbiAgICAgICAgdGhlbWU6IHN0YXRlLnRoZW1lLFxuICAgICAgfSk7XG5cbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuIHN0YXRlO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCB7fTsiLCJjb25zdCBDT0xTID0gOTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNvdW50UGFpcnMoZ3JpZCkge1xuICBjb25zdCBwYWlycyA9IFtdO1xuXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgZ3JpZC5sZW5ndGg7IGkrKykge1xuICAgIGNvbnN0IGZpcnN0ID0gZ3JpZFtpXTtcbiAgICBpZiAoIWZpcnN0LmFjdGl2ZSB8fCBmaXJzdC52YWx1ZSA9PT0gJycpIGNvbnRpbnVlO1xuXG4gICAgZm9yIChsZXQgaiA9IGkgKyAxOyBqIDwgZ3JpZC5sZW5ndGg7IGorKykge1xuICAgICAgY29uc3Qgc2Vjb25kID0gZ3JpZFtqXTtcbiAgICAgIGlmICghc2Vjb25kLmFjdGl2ZSB8fCBzZWNvbmQudmFsdWUgPT09ICcnKSBjb250aW51ZTtcblxuICAgICAgaWYgKCFpc1BhdGhDbGVhcihncmlkLCBpLCBqKSkgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGlzUGFpciA9XG4gICAgICAgIGZpcnN0LnZhbHVlID09PSBzZWNvbmQudmFsdWUgfHxcbiAgICAgICAgZmlyc3QudmFsdWUgKyBzZWNvbmQudmFsdWUgPT09IDEwIHx8XG4gICAgICAgIChmaXJzdC52YWx1ZSA9PT0gNSAmJiBzZWNvbmQudmFsdWUgPT09IDUpO1xuXG4gICAgICBpZiAoaXNQYWlyKSBwYWlycy5wdXNoKFtpLCBqXSk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHBhaXJzO1xufVxuXG4vLyDQv9GA0L7QstC10YDQutCwINC/0YDRj9C80L7Qs9C+INC/0YPRgtC4INC80LXQttC00YMg0LjQvdC00LXQutGB0LDQvNC4XG5mdW5jdGlvbiBpc1BhdGhDbGVhcihncmlkLCBpZHhBLCBpZHhCKSB7XG4gIGNvbnN0IG1pbklkeCA9IE1hdGgubWluKGlkeEEsIGlkeEIpO1xuICBjb25zdCBtYXhJZHggPSBNYXRoLm1heChpZHhBLCBpZHhCKTtcblxuICBjb25zdCBjb2xBID0gaWR4QSAlIENPTFM7XG4gIGNvbnN0IGNvbEIgPSBpZHhCICUgQ09MUztcblxuICAvLyDQk9C+0YDQuNC30L7QvdGC0LDQu9GMOiDQuNC90LTQtdC60YHRiyDQvNC10LbQtNGDIG1pbiDQuCBtYXhcbiAgaWYgKGNvbEEgIT09IGNvbEIpIHtcbiAgICBmb3IgKGxldCBpID0gbWluSWR4ICsgMTsgaSA8IG1heElkeDsgaSsrKSB7XG4gICAgICBpZiAoZ3JpZFtpXT8udmFsdWUgIT09ICcnKSByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgLy8g0JLQtdGA0YLQuNC60LDQu9GMOiDRjdC70LXQvNC10L3RgtGLINCyINC60L7Qu9C+0L3QutC1XG4gIGlmIChjb2xBID09PSBjb2xCKSB7XG4gICAgZm9yIChsZXQgaSA9IG1pbklkeCArIENPTFM7IGkgPCBtYXhJZHg7IGkgKz0gQ09MUykge1xuICAgICAgaWYgKGdyaWRbaV0/LnZhbHVlICE9PSAnJykgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHJldHVybiBmYWxzZTtcbn1cbiIsImltcG9ydCB7IGNvbnN0YW50cyB9IGZyb20gJ0AvY29uc3RhbnRzL2dhbWVDb25zdGFudHMnO1xuaW1wb3J0IGdldFJhbmRvbUludCBmcm9tICdAL3V0aWxzL2dldFJhbmRvbUludCc7XG5pbXBvcnQgc2h1ZmZsZUFycmF5IGZyb20gJ0AvdXRpbHMvc2h1ZmZsZUFycmF5JztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBjcmVhdGVHcmlkKCkge1xuICBjb25zdCB7IGdhbWVNb2RlIH0gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICBjb25zdCBiYXNlID0gY29uc3RhbnRzLmNsYXNzaWNHcmlkO1xuICBjb25zdCBhcnIgPSB7XG4gICAgQ0xBU1NJQzogYmFzZSxcbiAgICBSQU5ET006IHNodWZmbGVBcnJheShiYXNlKSxcbiAgICBDSEFPVElDOiBBcnJheS5mcm9tKHsgbGVuZ3RoOiAyNyB9LCAoKSA9PiBnZXRSYW5kb21JbnQoMSwgOSkpLFxuICB9W2dhbWVNb2RlXTtcblxuICByZXR1cm4gYXJyLm1hcCgodmFsdWUsIGlkKSA9PiAoeyBpZCwgdmFsdWUsIHNlbGVjdGVkOiBmYWxzZSwgYWN0aXZlOiB0cnVlIH0pKTtcbn1cbiIsImltcG9ydCBzZWxlY3RTb3VuZCBmcm9tICcuLi9hc3NldHMvc291bmRzL3NlbGVjdC5tcDMnO1xuaW1wb3J0IGRlc2VsZWN0U291bmQgZnJvbSAnLi4vYXNzZXRzL3NvdW5kcy9kZXNlbGVjdC5tcDMnO1xuaW1wb3J0IHN1Y2Nlc3NTb3VuZCBmcm9tICcuLi9hc3NldHMvc291bmRzL3N1Y2Nlc3MubXAzJztcblxuY29uc3QgQ09MUyA9IDk7IC8vINGI0LjRgNC40L3QsCDQs9GA0LjQtNCwINC00LvRjyDQstC10YDRgtC40LrQsNC70YzQvdC+0Lkg0L/RgNC+0LLQtdGA0LrQuFxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBnYW1lTG9naWMoZXZlbnQsIHN0YXRlKSB7XG4gIGNvbnN0IGNlbGxFbCA9IGV2ZW50LnRhcmdldDtcbiAgY29uc3QgY2VsbElkID0gY2VsbEVsPy5kYXRhc2V0Py5pZDtcbiAgaWYgKGNlbGxJZCA9PSBudWxsKSByZXR1cm4gc3RhdGU7XG5cbiAgY29uc3QgY2VsbCA9IHN0YXRlLmdyaWQuZmluZCgoYykgPT4gU3RyaW5nKGMuaWQpID09PSBTdHJpbmcoY2VsbElkKSk7XG4gIGlmICghY2VsbCB8fCAhY2VsbC5hY3RpdmUpIHJldHVybiBzdGF0ZTtcblxuICBoYW5kbGVTZWxlY3Rpb24oc3RhdGUsIGNlbGwpO1xuICByZXR1cm4gc3RhdGU7XG59XG5cbmZ1bmN0aW9uIGhhbmRsZVNlbGVjdGlvbihzdGF0ZSwgY2VsbCkge1xuICBjb25zdCBmaXJzdFNlbGVjdGVkID0gc3RhdGUuZ3JpZC5maW5kKChjKSA9PiBjLnNlbGVjdGVkICYmIGMgIT09IGNlbGwpO1xuXG4gIGlmICghZmlyc3RTZWxlY3RlZCB8fCBjZWxsLnNlbGVjdGVkKSB7XG4gICAgY2VsbC5zZWxlY3RlZCA/IGRlc2VsZWN0Q2VsbChzdGF0ZSwgY2VsbCkgOiBzZWxlY3RDZWxsKHN0YXRlLCBjZWxsKTtcbiAgfSBlbHNlIHtcbiAgICBjaGVja1BhaXIoc3RhdGUsIGZpcnN0U2VsZWN0ZWQsIGNlbGwsIHN0YXRlKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBzZWxlY3RDZWxsKHN0YXRlLCBjZWxsKSB7XG4gIGNlbGwuc2VsZWN0ZWQgPSB0cnVlO1xuICBwbGF5U291bmQoc3RhdGUsIHNlbGVjdFNvdW5kKTtcbn1cblxuZnVuY3Rpb24gZGVzZWxlY3RDZWxsKHN0YXRlLCBjZWxsKSB7XG4gIGNlbGwuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgcGxheVNvdW5kKHN0YXRlLCBkZXNlbGVjdFNvdW5kKTtcbn1cblxuZnVuY3Rpb24gcGxheVNvdW5kKHN0YXRlLCBzb3VuZEZpbGUpIHtcbiAgaWYgKHN0YXRlLnNvdW5kID09PSAnT04nKSB7XG4gICAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW8oc291bmRGaWxlKTtcbiAgICBhdWRpby5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICB9XG59XG5cbmZ1bmN0aW9uIGNoZWNrUGFpcihzdGF0ZSwgZmlyc3QsIHNlY29uZCkge1xuICBjb25zdCBmaXJzdElkeCA9IHN0YXRlLmdyaWQuaW5kZXhPZihmaXJzdCk7XG4gIGNvbnN0IHNlY29uZElkeCA9IHN0YXRlLmdyaWQuaW5kZXhPZihzZWNvbmQpO1xuXG4gIGlmICghaXNQYXRoQ2xlYXIoc3RhdGUuZ3JpZCwgZmlyc3RJZHgsIHNlY29uZElkeCkpIHtcbiAgICBbZmlyc3QsIHNlY29uZF0uZm9yRWFjaCgoYykgPT4gKGMuc2VsZWN0ZWQgPSBmYWxzZSkpO1xuICAgIHBsYXlTb3VuZChzdGF0ZSwgZGVzZWxlY3RTb3VuZCk7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgY29uc3QgaXNQYWlyID1cbiAgICBmaXJzdC52YWx1ZSA9PT0gc2Vjb25kLnZhbHVlIHx8XG4gICAgZmlyc3QudmFsdWUgKyBzZWNvbmQudmFsdWUgPT09IDEwIHx8XG4gICAgKGZpcnN0LnZhbHVlID09PSA1ICYmIHNlY29uZC52YWx1ZSA9PT0gNSk7XG5cbiAgaWYgKGlzUGFpcikge1xuICAgIFtmaXJzdCwgc2Vjb25kXS5mb3JFYWNoKChjKSA9PiB7XG4gICAgICBjLnZhbHVlID0gJyc7XG4gICAgICBjLnNlbGVjdGVkID0gZmFsc2U7XG4gICAgICBjLmFjdGl2ZSA9IGZhbHNlO1xuICAgIH0pO1xuXG4gICAgaWYgKGZpcnN0LnZhbHVlID09PSA1ICYmIHNlY29uZC52YWx1ZSA9PT0gNSkgc3RhdGUuc2NvcmUgKz0gMztcbiAgICBlbHNlIGlmIChmaXJzdC52YWx1ZSArIHNlY29uZC52YWx1ZSA9PT0gMTApIHN0YXRlLnNjb3JlICs9IDI7XG4gICAgZWxzZSBzdGF0ZS5zY29yZSArPSAxOyAvLzFcblxuICAgIHBsYXlTb3VuZChzdGF0ZSwgc3VjY2Vzc1NvdW5kKTtcbiAgfSBlbHNlIHtcbiAgICBbZmlyc3QsIHNlY29uZF0uZm9yRWFjaCgoYykgPT4gKGMuc2VsZWN0ZWQgPSBmYWxzZSkpO1xuICAgIHBsYXlTb3VuZChzdGF0ZSwgZGVzZWxlY3RTb3VuZCk7XG4gIH1cbn1cblxuLy8g0L/RgNC+0LLQtdGA0LrQsCDQv9GA0Y/QvNC+0LPQviDQv9GD0YLQuCDQvNC10LbQtNGDINC40L3QtNC10LrRgdCw0LzQuFxuZnVuY3Rpb24gaXNQYXRoQ2xlYXIoZ3JpZCwgaWR4QSwgaWR4Qikge1xuICBjb25zdCBtaW5JZHggPSBNYXRoLm1pbihpZHhBLCBpZHhCKTtcbiAgY29uc3QgbWF4SWR4ID0gTWF0aC5tYXgoaWR4QSwgaWR4Qik7XG5cbiAgY29uc3QgY29sQSA9IGlkeEEgJSBDT0xTO1xuICBjb25zdCBjb2xCID0gaWR4QiAlIENPTFM7XG5cbiAgLy8g0JPQvtGA0LjQt9C+0L3RgtCw0LvRjDog0LvRjtCx0L7QuSDQuNC90LTQtdC60YEg0LzQtdC20LTRgyBtaW4g0LggbWF4XG4gIGlmIChjb2xBICE9PSBjb2xCKSB7XG4gICAgZm9yIChsZXQgaSA9IG1pbklkeCArIDE7IGkgPCBtYXhJZHg7IGkrKykge1xuICAgICAgaWYgKGdyaWRbaV0/LnZhbHVlICE9PSAnJykgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIC8vINCS0LXRgNGC0LjQutCw0LvRjDog0YLQtSDQttC1INC40L3QtNC10LrRgdGLINC/0L4g0LrQvtC70L7QvdC60LVcbiAgaWYgKGNvbEEgPT09IGNvbEIpIHtcbiAgICBmb3IgKGxldCBpID0gbWluSWR4ICsgQ09MUzsgaSA8IG1heElkeDsgaSArPSBDT0xTKSB7XG4gICAgICBpZiAoZ3JpZFtpXT8udmFsdWUgIT09ICcnKSByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcmV0dXJuIGZhbHNlOyAvLyDQtNC40LDQs9C+0L3QsNC70Lgg0L3QtSDRgdGH0LjRgtCw0LXQvFxufVxuIiwiLyoqXG4gKiDQktC+0LfQstGA0LDRidCw0LXRgiDRgdC70YPRh9Cw0LnQvdC+0LUg0YbQtdC70L7QtSDRh9C40YHQu9C+INCyINC00LjQsNC/0LDQt9C+0L3QtSBbbWluLCBtYXhdINCy0LrQu9GO0YfQuNGC0LXQu9GM0L3Qvi5cbiAqIEBwYXJhbSB7bnVtYmVyfSBtaW4gLSDQndC40LbQvdGP0Y8g0LPRgNCw0L3QuNGG0LAgKNCy0LrQu9GO0YfQuNGC0LXQu9GM0L3QvilcbiAqIEBwYXJhbSB7bnVtYmVyfSBtYXggLSDQktC10YDRhdC90Y/RjyDQs9GA0LDQvdC40YbQsCAo0LLQutC70Y7Rh9C40YLQtdC70YzQvdC+KVxuICogQHJldHVybnMge251bWJlcn0g0KHQu9GD0YfQsNC50L3QvtC1INGG0LXQu9C+0LUg0YfQuNGB0LvQvlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBnZXRSYW5kb21JbnQobWluLCBtYXgpIHtcbiAgY29uc3QgbG93ZXIgPSBNYXRoLmNlaWwobWluKTtcbiAgY29uc3QgdXBwZXIgPSBNYXRoLmZsb29yKG1heCk7XG4gIHJldHVybiBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAodXBwZXIgLSBsb3dlciArIDEpKSArIGxvd2VyO1xufVxuIiwiZXhwb3J0IGZ1bmN0aW9uIHNob3dJbnRyb01vZGFsKCkge1xuICBpZiAobG9jYWxTdG9yYWdlLmdldEl0ZW0oJ2ludHJvTW9kYWxBY2NlcHRlZCcpID09PSAnWUVTJykgcmV0dXJuO1xuXG4gIGNvbnN0IG92ZXJsYXkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgb3ZlcmxheS5zdHlsZS5wb3NpdGlvbiA9ICdmaXhlZCc7XG4gIG92ZXJsYXkuc3R5bGUudG9wID0gMDtcbiAgb3ZlcmxheS5zdHlsZS5sZWZ0ID0gMDtcbiAgb3ZlcmxheS5zdHlsZS53aWR0aCA9ICcxMDB2dyc7XG4gIG92ZXJsYXkuc3R5bGUuaGVpZ2h0ID0gJzEwMHZoJztcbiAgb3ZlcmxheS5zdHlsZS5iYWNrZ3JvdW5kID0gJ3JnYmEoMCwgMCwgMCwgMC4zNSknO1xuICBvdmVybGF5LnN0eWxlLmRpc3BsYXkgPSAnZmxleCc7XG4gIG92ZXJsYXkuc3R5bGUuYWxpZ25JdGVtcyA9ICdjZW50ZXInO1xuICBvdmVybGF5LnN0eWxlLmp1c3RpZnlDb250ZW50ID0gJ2NlbnRlcic7XG4gIG92ZXJsYXkuc3R5bGUuekluZGV4ID0gOTk5OTtcbiAgb3ZlcmxheS5zdHlsZS5vcGFjaXR5ID0gJzAnO1xuICBvdmVybGF5LnN0eWxlLnRyYW5zaXRpb24gPSAnb3BhY2l0eSAwLjI1cyBlYXNlJztcblxuICBjb25zdCBtb2RhbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICBtb2RhbC5zdHlsZS5mb250RmFtaWx5ID0gYCdDaW56ZWwnLCAnUm9ib3RvJywgVmVyZGFuYSwgc2Fucy1zZXJpZmA7XG4gIG1vZGFsLnN0eWxlLmJhY2tncm91bmQgPSAnI2ZmZic7XG4gIG1vZGFsLnN0eWxlLmNvbG9yID0gJyMwMDAnO1xuICBtb2RhbC5zdHlsZS5wYWRkaW5nID0gJzI4cHggMzJweCc7XG4gIG1vZGFsLnN0eWxlLmJvcmRlciA9ICcxcHggc29saWQgYmxhY2snO1xuXG4gIG1vZGFsLnN0eWxlLm1heFdpZHRoID0gJzQyMHB4JztcbiAgbW9kYWwuc3R5bGUud2lkdGggPSAnOTAlJztcbiAgbW9kYWwuc3R5bGUudHJhbnNmb3JtID0gJ3NjYWxlKDAuOSknO1xuICBtb2RhbC5zdHlsZS50cmFuc2l0aW9uID0gJ3RyYW5zZm9ybSAwLjI1cyBlYXNlJztcblxuICBtb2RhbC5pbm5lckhUTUwgPSBgXG4gICAgPGgyIHN0eWxlPVwiXG4gICAgICBtYXJnaW46IDAgMCAxNHB4IDA7XG4gICAgICBmb250LXNpemU6IDIycHg7XG4gICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgIFwiPtCj0L/RgS4uLjwvaDI+XG5cbiAgICA8cCBzdHlsZT1cIm1hcmdpbjogMCAwIDE0cHggMDsgZm9udC1zaXplOiAxNnB4OyBsaW5lLWhlaWdodDogMS40NTtcIj5cbiAgICAgINCV0YHQu9C4INCy0Ysg0Y3RgtC+INGH0LjRgtCw0LXRgtC1LCDRgtC+LCDRgdC60L7RgNC10Lkg0LLRgdC10LPQviwg0Y8g0L3QtSDRg9GB0L/QtdC7INGA0LXQsNC70LjQt9C+0LLQsNGC0Yw6XG4gICAgPC9wPlxuXG4gICAgPHVsIHN0eWxlPVwiXG4gICAgICBtYXJnaW46IDAgMCAxNnB4IDE4cHg7XG4gICAgICBwYWRkaW5nOiAwO1xuICAgICAgZm9udC1zaXplOiAxNnB4O1xuICAgICAgbGluZS1oZWlnaHQ6IDEuNDU7XG4gICAgXCI+XG4gICAgICA8bGk+IC0g0KPRgdC70L7QstC40Y8g0L/QvtCx0LXQtNGLIOKclDwvbGk+XG4gICAgICA8bGk+IC0g0KPRgdC70L7QstC40Y8g0L/QvtGA0LDQttC10L3QuNGPIOKclDwvbGk+XG4gICAgICA8bGk+IC0g0KLQsNCx0LvQuNGG0LAg0YDQtdC60L7RgNC00L7QsiDinYw8L2xpPlxuICAgIDwvdWw+XG5cbiAgICA8cCBzdHlsZT1cIm1hcmdpbjogMCAwIDIycHggMDsgZm9udC1zaXplOiAxNnB4OyBsaW5lLWhlaWdodDogMS40NTtcIj5cbiAgICAgINCR0YPQtNGDINC/0YDQuNC30L3QsNGC0LXQu9C10L0sINC10YHQu9C4INC00LDQtNC40YLQtSDQvNC90LUg0LXRidGRINC/0LDRgNGDINC00L3QtdC5LiDQodC/0LDRgdC40LHQviFcbiAgICA8L3A+XG5cbiAgICA8YnV0dG9uIGlkPVwibW9kYWwtb2stYnRuXCIgc3R5bGU9XCJcbiAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgcGFkZGluZzogMTJweCAwO1xuICAgICAgYm9yZGVyOiBub25lO1xuICAgICAgZm9udC1zaXplOiAxNnB4O1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICAgIGN1cnNvcjogcG9pbnRlcjtcblxuICAgICAgYmFja2dyb3VuZDogIzAwMDsgICAgIC8qINGC0ZHQvNC90LDRjyDQutC90L7Qv9C60LAgKi9cbiAgICAgIGNvbG9yOiAjZmZmOyAgICAgICAgICAvKiDRgdCy0LXRgtC70YvQuSDRgtC10LrRgdGCICovXG5cblxuICAgICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDAuMTVzIGVhc2UsIG9wYWNpdHkgMC4ycyBlYXNlO1xuICAgIFwiPtCvINC/0L7QtNGD0LzQsNGOLi4uPC9idXR0b24+XG4gIGA7XG5cbiAgb3ZlcmxheS5hcHBlbmRDaGlsZChtb2RhbCk7XG4gIGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQob3ZlcmxheSk7XG5cbiAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHtcbiAgICBvdmVybGF5LnN0eWxlLm9wYWNpdHkgPSAnMSc7XG4gICAgbW9kYWwuc3R5bGUudHJhbnNmb3JtID0gJ3NjYWxlKDEpJztcbiAgfSk7XG5cbiAgbW9kYWwucXVlcnlTZWxlY3RvcignI21vZGFsLW9rLWJ0bicpLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKCdpbnRyb01vZGFsQWNjZXB0ZWQnLCAnWUVTJyk7XG5cbiAgICBtb2RhbC5zdHlsZS50cmFuc2Zvcm0gPSAnc2NhbGUoMC44NSknO1xuICAgIG92ZXJsYXkuc3R5bGUub3BhY2l0eSA9ICcwJztcblxuICAgIHNldFRpbWVvdXQoKCkgPT4gb3ZlcmxheS5yZW1vdmUoKSwgMjMwKTtcbiAgfSk7XG59XG4iLCIvKipcbiAqINCf0LXRgNC10LzQtdGI0LjQstCw0LXRgiDQvNCw0YHRgdC40LIg0L/QviDQsNC70LPQvtGA0LjRgtC80YMg0KTQuNGI0LXRgNCw4oCT0JnQtdGC0YHQsC5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gc2h1ZmZsZUFycmF5KGFycmF5KSB7XG4gIGNvbnN0IHJlc3VsdCA9IFsuLi5hcnJheV07XG4gIGZvciAobGV0IGkgPSByZXN1bHQubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuICAgIGNvbnN0IGogPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAoaSArIDEpKTtcbiAgICBbcmVzdWx0W2ldLCByZXN1bHRbal1dID0gW3Jlc3VsdFtqXSwgcmVzdWx0W2ldXTtcbiAgfVxuICByZXR1cm4gcmVzdWx0O1xufVxuIiwiZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gc2h1ZmZsZUdyaWRWYWx1ZXMoZ3JpZCkge1xuICAvLyDQkdC10YDRkdC8INGC0L7Qu9GM0LrQviDQt9C90LDRh9C10L3QuNGPLCDQutC+0YLQvtGA0YvQtSDQndCVINC/0YPRgdGC0YvQtVxuICBjb25zdCB2YWx1ZXMgPSBncmlkLm1hcCgoY2VsbCkgPT4gY2VsbC52YWx1ZSkuZmlsdGVyKCh2KSA9PiB2ICE9PSAnJyk7XG5cbiAgLy8g0J/QtdGA0LXQvNC10YjQuNCy0LDQtdC8INGN0YLQuCDQt9C90LDRh9C10L3QuNGPXG4gIGZvciAobGV0IGkgPSB2YWx1ZXMubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuICAgIGNvbnN0IGogPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAoaSArIDEpKTtcbiAgICBbdmFsdWVzW2ldLCB2YWx1ZXNbal1dID0gW3ZhbHVlc1tqXSwgdmFsdWVzW2ldXTtcbiAgfVxuXG4gIC8vINCh0L7QsdC40YDQsNC10Lwg0L3QvtCy0YvQuSBncmlkLFxuICAvLyDQstC+0LfQstGA0LDRidCw0Y8g0L/Rg9GB0YLRi9C1INGB0YLRgNC+0LrQuCDQvdCwINGB0YLQsNGA0YvQtSDQvNC10YHRgtCwXG4gIC8vINCwINCy0YHQtSDQvtGB0YLQsNC70YzQvdGL0LUg4oCUINC30LDQvNC10L3Rj9GPINC/0LXRgNC10LzQtdGI0LDQvdC90YvQvNC4INC30L3QsNGH0LXQvdC40Y/QvNC4XG4gIGxldCBpbmRleCA9IDA7XG4gIGNvbnN0IHJlc3VsdCA9IGdyaWQubWFwKChjZWxsKSA9PiB7XG4gICAgaWYgKGNlbGwudmFsdWUgPT09ICcnKSB7XG4gICAgICByZXR1cm4geyAuLi5jZWxsIH07IC8vINC/0YPRgdGC0L7QuSDigJQg0L7RgdGC0LDQstC70Y/QtdC8INC60LDQuiDQtdGB0YLRjFxuICAgIH1cblxuICAgIGNvbnN0IG5ld1ZhbHVlID0gdmFsdWVzW2luZGV4XTtcbiAgICBpbmRleCArPSAxO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIC4uLmNlbGwsXG4gICAgICB2YWx1ZTogbmV3VmFsdWUsXG4gICAgfTtcbiAgfSk7XG5cbiAgcmV0dXJuIHJlc3VsdDtcbn1cbiIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLmcgPSAoZnVuY3Rpb24oKSB7XG5cdGlmICh0eXBlb2YgZ2xvYmFsVGhpcyA9PT0gJ29iamVjdCcpIHJldHVybiBnbG9iYWxUaGlzO1xuXHR0cnkge1xuXHRcdHJldHVybiB0aGlzIHx8IG5ldyBGdW5jdGlvbigncmV0dXJuIHRoaXMnKSgpO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0aWYgKHR5cGVvZiB3aW5kb3cgPT09ICdvYmplY3QnKSByZXR1cm4gd2luZG93O1xuXHR9XG59KSgpOyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJ2YXIgc2NyaXB0VXJsO1xuaWYgKF9fd2VicGFja19yZXF1aXJlX18uZy5pbXBvcnRTY3JpcHRzKSBzY3JpcHRVcmwgPSBfX3dlYnBhY2tfcmVxdWlyZV9fLmcubG9jYXRpb24gKyBcIlwiO1xudmFyIGRvY3VtZW50ID0gX193ZWJwYWNrX3JlcXVpcmVfXy5nLmRvY3VtZW50O1xuaWYgKCFzY3JpcHRVcmwgJiYgZG9jdW1lbnQpIHtcblx0aWYgKGRvY3VtZW50LmN1cnJlbnRTY3JpcHQgJiYgZG9jdW1lbnQuY3VycmVudFNjcmlwdC50YWdOYW1lLnRvVXBwZXJDYXNlKCkgPT09ICdTQ1JJUFQnKVxuXHRcdHNjcmlwdFVybCA9IGRvY3VtZW50LmN1cnJlbnRTY3JpcHQuc3JjO1xuXHRpZiAoIXNjcmlwdFVybCkge1xuXHRcdHZhciBzY3JpcHRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUoXCJzY3JpcHRcIik7XG5cdFx0aWYoc2NyaXB0cy5sZW5ndGgpIHtcblx0XHRcdHZhciBpID0gc2NyaXB0cy5sZW5ndGggLSAxO1xuXHRcdFx0d2hpbGUgKGkgPiAtMSAmJiAoIXNjcmlwdFVybCB8fCAhL15odHRwKHM/KTovLnRlc3Qoc2NyaXB0VXJsKSkpIHNjcmlwdFVybCA9IHNjcmlwdHNbaS0tXS5zcmM7XG5cdFx0fVxuXHR9XG59XG4vLyBXaGVuIHN1cHBvcnRpbmcgYnJvd3NlcnMgd2hlcmUgYW4gYXV0b21hdGljIHB1YmxpY1BhdGggaXMgbm90IHN1cHBvcnRlZCB5b3UgbXVzdCBzcGVjaWZ5IGFuIG91dHB1dC5wdWJsaWNQYXRoIG1hbnVhbGx5IHZpYSBjb25maWd1cmF0aW9uXG4vLyBvciBwYXNzIGFuIGVtcHR5IHN0cmluZyAoXCJcIikgYW5kIHNldCB0aGUgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gdmFyaWFibGUgZnJvbSB5b3VyIGNvZGUgdG8gdXNlIHlvdXIgb3duIGxvZ2ljLlxuaWYgKCFzY3JpcHRVcmwpIHRocm93IG5ldyBFcnJvcihcIkF1dG9tYXRpYyBwdWJsaWNQYXRoIGlzIG5vdCBzdXBwb3J0ZWQgaW4gdGhpcyBicm93c2VyXCIpO1xuc2NyaXB0VXJsID0gc2NyaXB0VXJsLnJlcGxhY2UoL15ibG9iOi8sIFwiXCIpLnJlcGxhY2UoLyMuKiQvLCBcIlwiKS5yZXBsYWNlKC9cXD8uKiQvLCBcIlwiKS5yZXBsYWNlKC9cXC9bXlxcL10rJC8sIFwiL1wiKTtcbl9fd2VicGFja19yZXF1aXJlX18ucCA9IHNjcmlwdFVybDsiLCJpbXBvcnQgQXBwIGZyb20gJ0AvY29tcG9uZW50cy9BcHAvQXBwJztcbmltcG9ydCB7IHNob3dJbnRyb01vZGFsIH0gZnJvbSAnLi91dGlscy9zaG93SW50cm9Nb2RhbCc7IC8vINGD0LHRgNCw0YLRjFxuXG5jb25zdCBhcHAgPSBuZXcgQXBwKCk7XG5kb2N1bWVudC5ib2R5LmFwcGVuZChhcHAuZWxlbWVudCk7XG5cbndpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdsb2FkJywgKCkgPT4ge1xuICBzaG93SW50cm9Nb2RhbCgpOyAvLyDRg9Cx0YDQsNGC0YxcbiAgYXBwLnNob3coKTtcbn0pO1xuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9