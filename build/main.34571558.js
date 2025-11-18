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
          setTimeout(() => {
            this?.parent.children.forEach((c) => c.remove());
          }, 300);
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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Q0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0Esa0M7Ozs7Ozs7Ozs7Ozs7QUNsQnVDO0FBQ2lCLENBQUM7O0FBRXpELGdCQUFnQiwyREFBRztBQUNuQjs7QUFFQTtBQUNBLEVBQUUscUVBQWMsSUFBSTtBQUNwQjtBQUNBLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9BcHAvQXBwLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0FwcC9BcHAubW9kdWxlLnNjc3M/NmYyYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9CYWNrL0JhY2suanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvQmFjay9CYWNrLm1vZHVsZS5zY3NzP2RhYTYiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9BZGQvQWRkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvQWRkL0FkZC5tb2R1bGUuc2Nzcz9lYTIzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvQXNzaXN0UGFuZWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9Bc3Npc3RQYW5lbC5tb2R1bGUuc2Nzcz83NjA1Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvRXJhc2VyL0VyYXNlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0VyYXNlci9FcmFzZXIubW9kdWxlLnNjc3M/MDJmNSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0hpbnRzL0hpbnRzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvSGludHMvSGludHMubW9kdWxlLnNjc3M/OTJjYyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL1JldmVydHMvUmV2ZXJ0cy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL1JldmVydHMvUmV2ZXJ0cy5tb2R1bGUuc2Nzcz9mMDY5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvU2h1ZmZsZS9TaHVmZmxlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvU2h1ZmZsZS9TaHVmZmxlLm1vZHVsZS5zY3NzPzZhMTEiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udGludWUvQ29udGludWUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udGludWUvQ29udGludWUubW9kdWxlLnNjc3M/YzEyZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9Db250cm9sUGFuZWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udHJvbFBhbmVsLm1vZHVsZS5zY3NzP2JjZDEiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvUmVzZXQvUmVzZXQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvUmVzZXQvUmVzZXQubW9kdWxlLnNjc3M/MzcxOCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9TYXZlR2FtZS9TYXZlR2FtZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9TYXZlR2FtZS9TYXZlR2FtZS5tb2R1bGUuc2Nzcz8wODk0Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NldHRpbmdzL1NldHRpbmdzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NldHRpbmdzL1NldHRpbmdzLm1vZHVsZS5zY3NzPzQwNWQiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9DZWxsL0NlbGwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9DZWxsL0NlbGwubW9kdWxlLnNjc3M/OTcxYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVHcmlkL0dhbWVHcmlkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vR2FtZUdyaWQvR2FtZUdyaWQubW9kdWxlLnNjc3M/YTY1MiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lU2NyZWVuLm1vZHVsZS5zY3NzPzA1NTciLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvSW5mb1BhbmVsLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL0luZm9QYW5lbC5tb2R1bGUuc2Nzcz8xMzQ2Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL01vZGUvTW9kZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9Nb2RlL01vZGUubW9kdWxlLnNjc3M/NzRmNSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9TY29yZS9TY29yZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9TY29yZS9TY29yZS5tb2R1bGUuc2Nzcz9mMGFmIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1RpbWVyL1RpbWVyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1RpbWVyL1RpbWVyLm1vZHVsZS5zY3NzPzk4NDkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvTW9kYWwvTW9kYWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvTW9kYWwvTW9kYWwubW9kdWxlLnNjc3M/OTE2ZSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9PdmVybGF5L092ZXJsYXkuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvT3ZlcmxheS9PdmVybGF5Lm1vZHVsZS5zY3NzPzY4MjgiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvUmVzdWx0c1NjcmVlbi9SZXN1bHRzU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1Jlc3VsdHNTY3JlZW4vUmVzdWx0c1NjcmVlbi5tb2R1bGUuc2Nzcz9hZDE5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuLm1vZHVsZS5zY3NzP2I5ZjgiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4ubW9kdWxlLnNjc3M/MTlkZSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9TdGF0cy9TdGF0cy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9TdGF0cy9TdGF0cy5tb2R1bGUuc2Nzcz9jYjliIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1RpdGxlL1RpdGxlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1RpdGxlL1RpdGxlLm1vZHVsZS5zY3NzPzcxZjkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbnN0YW50cy9nYW1lQ29uc3RhbnRzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL0Jhc2VDb21wb25lbnQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvU3RvcmUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvYXBwU3RvcmUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvZGlzcGF0Y2hlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9yZWR1Y2VyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9zdHlsZXMvZ2xvYmFsLnNjc3M/ODEzMiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvY291bnRQYWlycy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvY3JlYXRlR3JpZC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvZ2FtZUxvZ2ljLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy91dGlscy9nZXRSYW5kb21JbnQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL3Nob3dJbnRyb01vZGFsLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy91dGlscy9zaHVmZmxlQXJyYXkuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL3NodWZmbGVHcmlkVmFsdWVzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvZ2xvYmFsIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcblxuaW1wb3J0IFN0YXJ0U2NyZWVuIGZyb20gJ0AvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbic7XG5pbXBvcnQgR2FtZVNjcmVlbiBmcm9tICcuLi9HYW1lU2NyZWVuL0dhbWVTY3JlZW4nO1xuaW1wb3J0IFNldHRpbmdzU2NyZWVuIGZyb20gJy4uL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuJztcbmltcG9ydCBSZXN1bHRzU2NyZWVuIGZyb20gJy4uL1Jlc3VsdHNTY3JlZW4vUmVzdWx0c1NjcmVlbic7XG5cbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9BcHAubW9kdWxlJztcbmltcG9ydCAnQC9zdHlsZXMvZ2xvYmFsJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXBwIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgLi4ucHJvcHMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuYXBwLCAnaGlkZGVuJ10sXG4gICAgfSk7XG5cbiAgICB0aGlzLmFjdGl2ZVNjcmVlbiA9IG51bGw7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbXG4gICAgICB0aGlzLmhhbmRsZVNob3dTdGFydFNjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd0dhbWVTY3JlZW4sXG4gICAgICB0aGlzLmhhbmRsZVNob3dTZXR0aW5nc1NjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd1Jlc3VsdHNTY3JlZW4sXG4gICAgXSk7XG4gIH1cblxuICBvbk1vdW50KCkge1xuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgdGhpcy5oYW5kbGVLZXlQcmVzcyk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigna2V5dXAnLCB0aGlzLmhhbmRsZUtleVByZXNzKTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgfVxuXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgLy8gRVNDIEtFWSBIQU5ETEVSXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgaGFuZGxlS2V5UHJlc3MgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoZXZlbnQua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgY29uc3QgeyBzY3JlZW4gfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgICBpZiAoc2NyZWVuICE9PSAnU1RBUlQnKSB7XG4gICAgICAgIGRpc3BhdGNoKHsgdHlwZTogJ3NjcmVlbl9TVEFSVCcsIGZyb206ICdFc2NhcGUnLCBldmVudCB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAvLyBTQ1JFRU4gU1dJVENIIExPR0lDXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgc2hvd1NjcmVlbihTY3JlZW5DbGFzcykge1xuICAgIGNvbnN0IG5ld1NjcmVlbiA9IG5ldyBTY3JlZW5DbGFzcyh0aGlzKTtcblxuICAgIGlmICghdGhpcy5hY3RpdmVTY3JlZW4pIHtcbiAgICAgIHRoaXMuc2V0Q2hpbGRyZW4oW25ld1NjcmVlbl0pO1xuICAgICAgdGhpcy5hY3RpdmVTY3JlZW4gPSBuZXdTY3JlZW47XG4gICAgICBuZXdTY3JlZW4uc2hvdygpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG9sZFNjcmVlbiA9IHRoaXMuYWN0aXZlU2NyZWVuO1xuICAgIHRoaXMuYWN0aXZlU2NyZWVuID0gbmV3U2NyZWVuO1xuXG4gICAgb2xkU2NyZWVuLmhpZGUoKTtcblxuICAgIGNvbnN0IGVsZW1lbnQgPSBvbGRTY3JlZW4uZWxlbWVudDtcbiAgICBjb25zdCBvbkVuZCA9IChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IGVsZW1lbnQgJiYgZS5wcm9wZXJ0eU5hbWUgPT09ICdvcGFjaXR5Jykge1xuICAgICAgICBlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RyYW5zaXRpb25lbmQnLCBvbkVuZCk7XG4gICAgICAgIG9sZFNjcmVlbi5yZW1vdmUoKTtcbiAgICAgICAgdGhpcy5zZXRDaGlsZHJlbihbbmV3U2NyZWVuXSk7XG4gICAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiBuZXdTY3JlZW4uc2hvdygpKTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKCd0cmFuc2l0aW9uZW5kJywgb25FbmQpO1xuICB9XG5cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAvLyBTVEFURSBXQVRDSEVSU1xuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgaGFuZGxlU2hvd1N0YXJ0U2NyZWVuID0gKHsgc2NyZWVuIH0sIHsgZnJvbSB9ID0ge30pID0+IHtcbiAgICBjb25zdCBibG9ja2VkID0gW1xuICAgICAgJ1RpbWVyJyxcbiAgICAgICdHcmlkJyxcbiAgICAgICdHYW1lTW9kZUJ0bicsXG4gICAgICAnTmV3R2FtZUJ0bicsXG4gICAgICAnTmV3R2FtZUJ0blJlc2V0JyxcbiAgICBdO1xuICAgIGlmIChzY3JlZW4gIT09ICdTVEFSVCcgfHwgYmxvY2tlZC5pbmNsdWRlcyhmcm9tKSkgcmV0dXJuO1xuXG4gICAgdGhpcy5zaG93U2NyZWVuKFN0YXJ0U2NyZWVuKTtcbiAgfTtcblxuICBoYW5kbGVTaG93R2FtZVNjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgY29uc3QgYmxvY2tlZCA9IFtcbiAgICAgICdUaW1lcicsXG4gICAgICAnR3JpZCcsXG4gICAgICAnTmV3R2FtZUJ0blJlc2V0JyxcbiAgICAgICdBZGQnLFxuICAgICAgJ0VyYXNlcicsXG4gICAgICAnUmV2ZXJ0JyxcbiAgICAgICdTaHVmZmxlJyxcbiAgICAgICdSZXNldCcsXG4gICAgICAnU2F2ZUdhbWUnLFxuICAgICAgJ0NvbnRpbnVlSW5nYW1lJyxcbiAgICAgICdDb250aW51ZU1lbnUnLFxuICAgICAgJ1Njb3JlJyxcbiAgICAgICdNb2RhbCcsXG4gICAgXTtcbiAgICBpZiAoc2NyZWVuICE9PSAnR0FNRScgfHwgYmxvY2tlZC5pbmNsdWRlcyhmcm9tKSkgcmV0dXJuO1xuXG4gICAgdGhpcy5zaG93U2NyZWVuKEdhbWVTY3JlZW4pO1xuICB9O1xuXG4gIGhhbmRsZVNob3dTZXR0aW5nc1NjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgY29uc3QgYmxvY2tlZCA9IFsnVGltZXInLCAnU2V0dGluZ3NTb3VuZCcsICdTZXR0aW5nc1RoZW1lJ107XG4gICAgaWYgKHNjcmVlbiAhPT0gJ1NFVFRJTkdTJyB8fCBibG9ja2VkLmluY2x1ZGVzKGZyb20pKSByZXR1cm47XG5cbiAgICB0aGlzLnNob3dTY3JlZW4oU2V0dGluZ3NTY3JlZW4pO1xuICB9O1xuXG4gIGhhbmRsZVNob3dSZXN1bHRzU2NyZWVuID0gKHsgc2NyZWVuIH0sIHsgZnJvbSB9ID0ge30pID0+IHtcbiAgICBpZiAoc2NyZWVuICE9PSAnUkVTVUxUUycgfHwgZnJvbSA9PT0gJ1RpbWVyJykgcmV0dXJuO1xuXG4gICAgdGhpcy5zaG93U2NyZWVuKFJlc3VsdHNTY3JlZW4pO1xuICB9O1xufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJhcHBcIjpcInNyYy1jb21wb25lbnRzLUFwcC1hcHBcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0JhY2subW9kdWxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEJhY2sgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmJhY2tdLFxuICAgICAgY29udGVudDogJzwtIEJhY2sgdG8gLi4uJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHsgJ2RhdGEtYnRuJzogJ2JhY2stYnRuJyB9LFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcblxuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuICB9XG5cbiAgaGFuZGxlQ2xpY2soZXZlbnQpIHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG5cbiAgICBjb25zdCBwcmV2U2NyZWVuID0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5wcmV2U2NyZWVuO1xuXG4gICAgZGlzcGF0Y2goe1xuICAgICAgdHlwZTogYHNjcmVlbl8ke3ByZXZTY3JlZW4gPT09ICdHQU1FJyA/ICdHQU1FJyA6ICdTVEFSVCd9YCxcbiAgICAgIGZyb206ICdCYWNrJyxcbiAgICAgIGV2ZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImJhY2tcIjpcInNyYy1jb21wb25lbnRzLUJhY2stYmFja1wifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQWRkLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBZGQgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmFkZF0sXG4gICAgICBjb250ZW50OiAnQWRkJyxcbiAgICAgIHBhcmVudCxcbiAgICAgIGlkOiAnYWRkJyxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQodC+0LfQtNCw0LXQvCDQtNC+0YfQtdGA0L3QuNC5INGN0LvQtdC80LXQvdGCINC00LvRjyDQvtGC0L7QsdGA0LDQttC10L3QuNGPINC60L7Qu9C40YfQtdGB0YLQstCwXG4gICAgY29uc3QgY291bnRDb21wb25lbnQgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNvbnRlbnQ6XG4gICAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZCxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2goY291bnRDb21wb25lbnQpO1xuXG4gICAgdGhpcy5zZXRDaGlsZHJlbih0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyk7XG5cbiAgICAvLyDQodC+0YHRgtC+0Y/QvdC40LUgXCLQvdC10LDQutGC0LjQstC90L5cIiwg0LXRgdC70Lgg0LvQuNC80LjRgiDQuNGB0YfQtdGA0L/QsNC9XG4gICAgY29uc3QgY291bnQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkO1xuICAgIGlmIChjb3VudCA9PT0gMCkgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG5cbiAgICAvLyDQn9C+0LTQv9C40YHQutCwINC90LAg0L7QsdC90L7QstC70LXQvdC40Y8gc3RvcmVcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVVcGRhdGVBZGROdW1zTGltaXRdKTtcblxuICAgIC8vINCd0LDQstC10YjQuNCy0LDQtdC8INC60LvQuNC6INC+0LTQuNC9INGA0LDQt1xuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHsgY2xpY2s6ICgpID0+IHRoaXMucmVuZXdHcmlkKCkgfSk7XG4gIH1cblxuICByZW5ld0dyaWQoKSB7XG4gICAgY29uc3QgZ3JpZCA9IHRoaXMuYWRkTnVtYmVycygpO1xuXG4gICAgY29uc3QgYWRkTnVtc1VzZWQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkID4gMFxuICAgICAgICA/IGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWQgKyAxXG4gICAgICAgIDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZDtcblxuICAgIGRpc3BhdGNoKHsgdHlwZTogJ2dyaWRfVVBEQVRFJywgZnJvbTogJ0FkZCcsIGdyaWQsIGFkZE51bXNVc2VkIH0pO1xuXG4gICAgY29uc3QgY291bnQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkO1xuICAgIGlmIChjb3VudCA9PT0gMCkgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG5cbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG5cbiAgICAvLyDQntCx0L3QvtCy0LvRj9C10Lwg0L7RgtC+0LHRgNCw0LbQtdC90LjQtSDRgdGH0LXRgtGH0LjQutCwXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHNbMF0uc2V0Q29udGVudChjb3VudCk7XG4gIH1cblxuICBhZGROdW1iZXJzKCkge1xuICAgIGNvbnN0IHsgZ2FtZU1vZGUsIGdyaWQgfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG5cbiAgICBjb25zdCBNQVhfUk9XUyA9IDUwO1xuICAgIGNvbnN0IFJPV19TSVpFID0gOTtcbiAgICBjb25zdCBNQVhfQ0VMTFMgPSBNQVhfUk9XUyAqIFJPV19TSVpFO1xuXG4gICAgY29uc3QgcmVtYWluaW5nVmFsdWVzID0gZ3JpZC5maWx0ZXIoKGMpID0+IGMudmFsdWUpLm1hcCgoYykgPT4gYy52YWx1ZSk7XG5cbiAgICBsZXQgYWRkVmFsdWVzO1xuXG4gICAgc3dpdGNoIChnYW1lTW9kZSkge1xuICAgICAgY2FzZSAnQ0xBU1NJQyc6XG4gICAgICAgIGFkZFZhbHVlcyA9IHJlbWFpbmluZ1ZhbHVlcy5zbGljZSgpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ1JBTkRPTSc6XG4gICAgICAgIGFkZFZhbHVlcyA9IHRoaXMuc2h1ZmZsZShyZW1haW5pbmdWYWx1ZXMpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ0NIQU9USUMnOlxuICAgICAgICBhZGRWYWx1ZXMgPSByZW1haW5pbmdWYWx1ZXMubWFwKCgpID0+IHRoaXMucmFuZG9tRGlnaXQoKSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgZGVmYXVsdDpcbiAgICAgICAgcmV0dXJuIGdyaWQ7XG4gICAgfVxuXG4gICAgY29uc3QgYWRkaXRpb25zID0gYWRkVmFsdWVzLm1hcCgodmFsdWUpID0+ICh7XG4gICAgICBpZDogMCxcbiAgICAgIHZhbHVlLFxuICAgICAgc2VsZWN0ZWQ6IGZhbHNlLFxuICAgICAgYWN0aXZlOiB0cnVlLFxuICAgIH0pKTtcblxuICAgIGNvbnN0IGNvbWJpbmVkID0gZ3JpZC5jb25jYXQoYWRkaXRpb25zKTtcbiAgICBjb25zdCBsaW1pdGVkID0gY29tYmluZWQuc2xpY2UoMCwgTUFYX0NFTExTKTtcblxuICAgIGNvbnN0IG5ld0dyaWQgPSBsaW1pdGVkLm1hcCgoY2VsbCwgaSkgPT4gKHtcbiAgICAgIC4uLmNlbGwsXG4gICAgICBpZDogaSxcbiAgICB9KSk7XG5cbiAgICByZXR1cm4gbmV3R3JpZDtcbiAgfVxuXG4gIHNodWZmbGUoYXJyKSB7XG4gICAgcmV0dXJuIGFyci5zbGljZSgpLnNvcnQoKCkgPT4gTWF0aC5yYW5kb20oKSAtIDAuNSk7XG4gIH1cblxuICByYW5kb21EaWdpdCgpIHtcbiAgICByZXR1cm4gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogOSkgKyAxO1xuICB9XG5cbiAgaGFuZGxlVXBkYXRlQWRkTnVtc0xpbWl0ID0gKF8sIHsgZnJvbSB9KSA9PiB7XG4gICAgaWYgKGZyb20gIT09ICdBZGQnKSByZXR1cm47XG4gICAgY29uc3QgY291bnQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzWzBdLnNldENvbnRlbnQoY291bnQpO1xuXG4gICAgaWYgKGNvdW50ID09PSAwKSB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICBlbHNlIHRoaXMucmVtb3ZlQ2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQtNC+0YfQtdGA0L3QuNC1INC60L7QvNC/0L7QvdC10L3RgtGLXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0J7RgtC/0LjRgdC60LAg0L7RgiBzdG9yZVxuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcblxuICAgIC8vINCj0LTQsNC70Y/QtdC8INGB0LvRg9GI0LDRgtC10LvQuCDQutC70LjQutCwXG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJhZGRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtQWRkLWFkZFwiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtQWRkLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9Bc3Npc3RQYW5lbC5tb2R1bGUnO1xuaW1wb3J0IEFkZE51bWJlcnMgZnJvbSAnLi9BZGQvQWRkJztcbmltcG9ydCBFcmFzZXIgZnJvbSAnLi9FcmFzZXIvRXJhc2VyJztcbmltcG9ydCBIaW50cyBmcm9tICcuL0hpbnRzL0hpbnRzJztcbmltcG9ydCBSZXZlcnRzIGZyb20gJy4vUmV2ZXJ0cy9SZXZlcnRzJztcbmltcG9ydCBTaHVmZmxlIGZyb20gJy4vU2h1ZmZsZS9TaHVmZmxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXNzaXN0UGFuZWwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnBhbmVsXSxcbiAgICAgIGlkOiAnYXNzaXN0JyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107IC8vINC00LvRjyDRg9C00L7QsdC90L7Qs9C+INGF0YDQsNC90LXQvdC40Y8g0LTQvtGH0LXRgNC90LjRhSDQutC+0LzQv9C+0L3QtdC90YLQvtCyXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICAvLyDQodC90LDRh9Cw0LvQsCDRg9C00LDQu9GP0LXQvCDQv9GA0LXQtNGL0LTRg9GJ0LjRhSDQtNC10YLQtdC5LCDQtdGB0LvQuCDQtdGB0YLRjFxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIGNvbnN0IGFkZE51bWJlcnMgPSBuZXcgQWRkTnVtYmVycyh7IHBhcmVudDogdGhpcyB9KTtcbiAgICBjb25zdCBlcmFzZXIgPSBuZXcgRXJhc2VyKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgIGNvbnN0IGhpbnRzID0gbmV3IEhpbnRzKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgIGNvbnN0IHJldmVydHMgPSBuZXcgUmV2ZXJ0cyh7IHBhcmVudDogdGhpcyB9KTtcbiAgICBjb25zdCBzaHVmZmxlID0gbmV3IFNodWZmbGUoeyBwYXJlbnQ6IHRoaXMgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKGFkZE51bWJlcnMsIGVyYXNlciwgaGludHMsIHJldmVydHMsIHNodWZmbGUpO1xuXG4gICAgLy8g0JjRgdC/0L7Qu9GM0LfRg9C10Lwg0LzQtdGC0L7QtCBzZXRDaGlsZHJlbiDQsdCw0LfQvtCy0L7Qs9C+INC60LvQsNGB0YHQsFxuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIC8vINCj0LTQsNC70Y/QtdC8INCy0YHQtdGFINC00LXRgtC10Lkg0L/RgNC4INGA0LDQt9C80L7QvdGC0LjRgNC+0LLQsNC90LjQuFxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJwYW5lbFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1wYW5lbFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vRXJhc2VyLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBFcmFzZXIgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmVyYXNlcl0sXG4gICAgICBjb250ZW50OiAnRXJhc2VyJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQlNC+0YfQtdGA0L3QuNC5INC60L7QvNC/0L7QvdC10L3RgiDQtNC70Y8g0YHRh9C10YLRh9C40LrQsFxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjb250ZW50OiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlckxpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJVc2VkLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgcGFyZW50OiB0aGlzLFxuICAgIH0pO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2goY291bnRDb21wb25lbnQpO1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuXG4gICAgY29uc3QgY291bnQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyVXNlZDtcbiAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuXG4gICAgLy8g0J/QvtC00L/QuNGB0LrQsCDQvdCwIHN0b3JlXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlVXBkYXRlRXJhc2VDb3VudF0pO1xuXG4gICAgLy8g0J3QsNCy0LXRiNC40LLQsNC10Lwg0LrQu9C40Log0L7QtNC40L0g0YDQsNC3XG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoeyBjbGljazogKCkgPT4gdGhpcy50cnlBY3RpdmF0ZUVyYXNlcigpIH0pO1xuICB9XG5cbiAgdHJ5QWN0aXZhdGVFcmFzZXIoKSB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuXG4gICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuXG4gICAgaWYgKHN0YXRlLmVyYXNlclVzZWQgPj0gc3RhdGUuZXJhc2VyTGltaXQpIHtcbiAgICAgIGNvbnNvbGUud2Fybign0JvQsNGB0YLQuNC6INCx0L7Qu9GM0YjQtSDQvdC1INC00L7RgdGC0YPQv9C10L0nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmFjdGl2YXRlRXJhc2VyKCk7XG4gIH1cblxuICBhY3RpdmF0ZUVyYXNlcigpIHtcbiAgICBpZiAoIXRoaXMucm9vdCkgcmV0dXJuO1xuXG4gICAgdGhpcy5yb290LnRvZ2dsZUNsYXNzZXMoJ2VyYXNlci1tb2RlLW5vbmUnKTtcbiAgICB0aGlzLnRvZ2dsZUNsYXNzZXMoJ3NlbGVjdGVkLWhpbnQnKTtcbiAgICB0aGlzLnRvZ2dsZUNsYXNzZXMoJ2VyYXNlci1tb2RlLWFsbCcpO1xuXG4gICAgY29uc3QgZ3JpZCA9IHRoaXMucm9vdC5maW5kQ2hpbGQoJ0dhbWVHcmlkJyk7XG4gICAgaWYgKGdyaWQpIHtcbiAgICAgIGdyaWQuY2hpbGRyZW4uZm9yRWFjaCgoZSkgPT4gZS50b2dnbGVDbGFzc2VzKCdlcmFzZXItbW9kZS1hbGwnKSk7XG4gICAgfVxuXG4gICAgZGlzcGF0Y2goeyB0eXBlOiAnZXJhc2VyX1RPR0dMRScsIGZyb206ICdFcmFzZXInIH0pO1xuICB9XG5cbiAgaGFuZGxlVXBkYXRlRXJhc2VDb3VudCA9IChzdGF0ZSwgeyBhY3Rpb24gfSkgPT4ge1xuICAgIGlmIChhY3Rpb24gIT09ICdVcGRhdGVFcmFzZUNvdW50JykgcmV0dXJuO1xuXG4gICAgaWYgKCF0aGlzLnJvb3QpIHJldHVybjtcblxuICAgIC8vINCe0LHQvdC+0LLQu9GP0LXQvCDRgdGH0LXRgtGH0LjQulxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gdGhpcy5jaGlsZHJlbkNvbXBvbmVudHNbMF07XG4gICAgaWYgKGNvdW50Q29tcG9uZW50KSB7XG4gICAgICBjb25zdCBjb3VudCA9XG4gICAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlclVzZWQ7XG4gICAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICAgICAgZWxzZSB0aGlzLnJlbW92ZUNsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcblxuICAgICAgY291bnRDb21wb25lbnQuc2V0Q29udGVudChjb3VudCk7XG4gICAgfVxuXG4gICAgLy8g0JzQvtC20L3QviDQstC60LvRjtGH0LjRgtGML9Cy0YvQutC70Y7Rh9C40YLRjCDQstC40LfRg9Cw0LvRjNC90L5cbiAgICBpZiAoc3RhdGUuZXJhc2VyID09PSAnT04nKSB0aGlzLmFjdGl2YXRlRXJhc2VyKCk7XG4gICAgZWxzZSB0aGlzLmRlYWN0aXZhdGVFcmFzZXI/LigpO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQtNC+0YfQtdGA0L3QuNC1INC60L7QvNC/0L7QvdC10L3RgtGLXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0J7RgtC/0LjRgdC60LAg0L7RgiBzdG9yZVxuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcblxuICAgIC8vINCj0LTQsNC70Y/QtdC8INGB0LvRg9GI0LDRgtC10LvQuCDQutC70LjQutCwXG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJlcmFzZXJcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtRXJhc2VyLWVyYXNlclwiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtRXJhc2VyLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCB7IGNvdW50UGFpcnMgfSBmcm9tICdAL3V0aWxzL2NvdW50UGFpcnMnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vSGludHMubW9kdWxlJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEhpbnRzIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczpcbiAgICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5oaW50cyA9PT0gMFxuICAgICAgICAgID8gW3N0eWxlcy5oaW50cywgJ2luYWN0aXZlLWRhcmsnXVxuICAgICAgICAgIDogW3N0eWxlcy5oaW50c10sXG4gICAgICBjb250ZW50OiAnSGludHMnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgICAgY2xpY2s6IHRoaXMuaGFuZGxlQ2xpY2ssXG4gICAgfSk7XG5cbiAgICAvLyDQlNC+0YfQtdGA0L3QuNC5INC60L7QvNC/0L7QvdC10L3RgiDQtNC70Y8g0YHRh9C10YLRh9C40LrQsFxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjb250ZW50OiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmhpbnRzLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgcGFyZW50OiB0aGlzLFxuICAgIH0pO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2goY291bnRDb21wb25lbnQpO1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuXG4gICAgLy8g0J/QvtC00L/QuNGB0LrQsCDQvdCwIHN0b3JlXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlVXBkYXRlSGludHNDb3VudF0pO1xuICB9XG5cbiAgaGFuZGxlQ2xpY2soKSB7XG4gICAgdGhpcy5yb290LnNldENsYXNzZXMoJ2Jsb2NrZWQnKTtcblxuICAgIGNvbnN0IHBhaXJzID0gY291bnRQYWlycyhhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQpO1xuICAgIGNvbnN0IGdyaWQgPSB0aGlzLnJvb3QuZmluZENoaWxkKCdHYW1lR3JpZCcpLmNoaWxkcmVuO1xuXG4gICAgY29uc3QgaW50ZXJ2YWwgPSA2MDA7XG5cbiAgICBwYWlycy5mb3JFYWNoKChwYWlyLCBpbmRleCkgPT4ge1xuICAgICAgY29uc3QgW2EsIGJdID0gcGFpcjtcblxuICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgICAgICBjbGljay5wbGF5KCk7XG4gICAgICAgIH1cbiAgICAgICAgZ3JpZFthXS5zZXRDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgICBncmlkW2JdLnNldENsYXNzZXMoJ3NlbGVjdGVkJyk7XG4gICAgICB9LCBpbmRleCAqIGludGVydmFsKTtcblxuICAgICAgc2V0VGltZW91dChcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgIGdyaWRbYV0ucmVtb3ZlQ2xhc3Nlcygnc2VsZWN0ZWQnKTtcbiAgICAgICAgICBncmlkW2JdLnJlbW92ZUNsYXNzZXMoJ3NlbGVjdGVkJyk7XG4gICAgICAgIH0sXG4gICAgICAgIGluZGV4ICogaW50ZXJ2YWwgKyBpbnRlcnZhbCAqIDAuOFxuICAgICAgKTtcbiAgICB9KTtcblxuICAgIC8vIC0tLS0tLS0tLS0tINCh0J3QmNCc0JDQldCcINCR0JvQntCaINCf0J7QodCb0JUg0J/QntCh0JvQldCU0J3QldCZINCf0JDQoNCrIC0tLS0tLS0tLS0tLS0tLS1cbiAgICBjb25zdCB0b3RhbFRpbWUgPSAocGFpcnMubGVuZ3RoIC0gMSkgKiBpbnRlcnZhbCArIGludGVydmFsICogMC44O1xuXG4gICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnJvb3QucmVtb3ZlQ2xhc3NlcygnYmxvY2tlZCcpO1xuICAgIH0sIHRvdGFsVGltZSk7XG4gIH1cblxuICBoYW5kbGVVcGRhdGVIaW50c0NvdW50ID0gKF8sIHsgYWN0aW9uLCBmcm9tIH0pID0+IHtcbiAgICBpZiAoXG4gICAgICBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFNodWZmbGUnIHx8XG4gICAgICBhY3Rpb24gPT09ICdVcGRhdGVHcmlkJyB8fFxuICAgICAgYWN0aW9uID09PSAnVXBkYXRlRXJhc2VDb3VudCcgfHxcbiAgICAgIGFjdGlvbiA9PT0gJ09uZVVwZGF0ZUdyaWQnIHx8XG4gICAgICBmcm9tID09PSAnQWRkJyB8fFxuICAgICAgZnJvbSA9PT0gJ1JldmVydCdcbiAgICApIHtcbiAgICAgIGNvbnN0IGdyaWQgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQ7XG4gICAgICBjb25zdCBwYWlycyA9IGNvdW50UGFpcnMoZ3JpZCk7XG4gICAgICBpZiAoIXBhaXJzKSByZXR1cm47XG5cbiAgICAgIGNvbnN0IGhpbnRzID0gcGFpcnMubGVuZ3RoID4gNSA/ICc1KycgOiBwYWlycy5sZW5ndGg7XG4gICAgICBjb25zdCBjb3VudENvbXBvbmVudCA9IHRoaXMuY2hpbGRyZW5Db21wb25lbnRzWzBdO1xuICAgICAgaWYgKGhpbnRzID09PSAwKSB7XG4gICAgICAgIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5yZW1vdmVDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gICAgICB9XG4gICAgICBjb3VudENvbXBvbmVudD8uc2V0Q29udGVudChoaW50cyk7XG4gICAgfVxuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQtNC+0YfQtdGA0L3QuNC1INC60L7QvNC/0L7QvdC10L3RgtGLXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0J7RgtC/0LjRgdC60LAg0L7RgiBzdG9yZVxuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcblxuICAgIC8vINCj0LTQsNC70Y/QtdC8INGB0LvRg9GI0LDRgtC10LvQuCwg0LXRgdC70Lgg0L7QvdC4INCx0YvQu9C4XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJoaW50c1wiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1IaW50cy1oaW50c1wiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtSGludHMtY291bnRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1JldmVydHMubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICdAL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZXZlcnRzIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5yZXZlcnRzXSxcbiAgICAgIGNvbnRlbnQ6ICdSZXZlcnQnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgLy8g0JHQuNC90LTQuNC8INC+0LTQuNC9INGA0LDQt1xuICAgIHRoaXMuaGFuZGxlQ2xpY2sgPSB0aGlzLmhhbmRsZUNsaWNrLmJpbmQodGhpcyk7XG5cbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcblxuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgKHRoaXMuY291bnQgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICBjb250ZW50OiBhcHBTdG9yZS5nZXRTdGF0ZSgpLnJldmVydENvdW50LFxuICAgICAgICBjbGFzc2VzOiBzdHlsZXMuY291bnQsXG4gICAgICAgIHBhcmVudDogdGhpcyxcbiAgICAgIH0pKSxcbiAgICBdKTtcblxuICAgIGNvbnN0IHN0YXRlID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcbiAgICBpZiAoIXN0YXRlLnJldmVydEdyaWQubGVuZ3RoIHx8ICFzdGF0ZS5yZXZlcnRDb3VudClcbiAgICAgIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlQ2hlY2tSZXZlcnRdKTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrKCkge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZFBhbmVsQ2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cbiAgICB0aGlzLmNsaWNrUmV2ZXJ0KCk7XG4gIH1cblxuICBjbGlja1JldmVydCgpIHtcbiAgICB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6ICdyZXZlcnRfVVNFJywgZnJvbTogJ1JldmVydCcsIGFjdGlvbjogJ1VzZVJldmVydCcgfSk7XG4gICAgdGhpcy5jb3VudC5zZXRDb250ZW50KDApO1xuICB9XG5cbiAgaGFuZGxlQ2hlY2tSZXZlcnQgPSAoXywgeyBhY3Rpb24gfSkgPT4ge1xuICAgIGlmIChcbiAgICAgIGFjdGlvbiA9PT0gJ1VwZGF0ZUdyaWQnIHx8XG4gICAgICBhY3Rpb24gPT09ICdPbmVVcGRhdGVHcmlkJyB8fFxuICAgICAgYWN0aW9uID09PSAnVXNlUmV2ZXJ0J1xuICAgICkge1xuICAgICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgICAgaWYgKFxuICAgICAgICBzdGF0ZS5yZXZlcnRHcmlkLmxlbmd0aCAmJlxuICAgICAgICBzdGF0ZS5yZXZlcnRDb3VudCAmJlxuICAgICAgICBzdGF0ZS5zY29yZSA+PSBzdGF0ZS5yZXZlcnRTY29yZVxuICAgICAgKSB7XG4gICAgICAgIHRoaXMucmVtb3ZlQ2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICAgICAgICB0aGlzLmNvdW50LnNldENvbnRlbnQoMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmNvdW50LnNldENvbnRlbnQoMCk7XG4gICAgICAgIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICAgICAgfVxuICAgIH1cbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInJldmVydHNcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtUmV2ZXJ0cy1yZXZlcnRzXCIsXCJjb3VudFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1SZXZlcnRzLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TaHVmZmxlLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnQC9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnQC9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHNvdW5kUGFuZWxDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2h1ZmZsZSBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2h1ZmZsZV0sXG4gICAgICBjb250ZW50OiAnU2h1ZmZsZScsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuICAgIHRoaXMuaGFuZGxlQ2xpY2sgPSB0aGlzLmhhbmRsZUNsaWNrLmJpbmQodGhpcyk7XG5cbiAgICAvLyDQndCw0LLQtdGI0LjQstCw0LXQvCDRgdC70YPRiNCw0YLQtdC70Ywg0LXQtNC40L3QvtC20LTRi1xuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuXG4gICAgLy8g0JrQvtC80L/QvtC90LXQvdGCINGB0YfRkdGC0YfQuNC60LBcbiAgICB0aGlzLmNvdW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjb250ZW50OiBhcHBTdG9yZS5nZXRTdGF0ZSgpLnNodWZmbGVDb3VudCxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2godGhpcy5jb3VudCk7XG4gICAgdGhpcy5zZXRDaGlsZHJlbih0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyk7XG5cbiAgICAvLyDQtdGB0LvQuCDRgdGH0LXRgtGH0LjQuiAwIOKAlCDQv9C+0LzQtdGH0LDQtdC8INC90LXQsNC60YLQuNCy0L3Ri9C8XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc2h1ZmZsZUNvdW50ID09PSAwKSB7XG4gICAgICB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICB9XG4gIH1cblxuICBoYW5kbGVDbGljaygpIHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgLy8g0LfQsNGJ0LjRgtCwINC+0YIg0LzQvdC+0LPQvtC60LvQuNC60L7QslxuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNodWZmbGVDb3VudCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgLy8g0YHQvdCw0YfQsNC70LAg0LTQuNGB0L/QsNGC0YfQuNC8INC00LXQudGB0YLQstC40LUsINGH0YLQvtCx0Ysgc3RvcmUg0L7QsdC90L7QstC40LvRgdGPXG4gICAgZGlzcGF0Y2goeyB0eXBlOiAnc2h1ZmZsZV9VU0UnLCBmcm9tOiAnU2h1ZmZsZScsIGFjdGlvbjogJ1VzZVNodWZmbGUnIH0pO1xuXG4gICAgLy8g0LfQsNGC0LXQvCDRh9C40YLQsNC10Lwg0YLQtdC60YPRidC10LUg0YHQvtGB0YLQvtGP0L3QuNC1INC4INC+0LHQvdC+0LLQu9GP0LXQvCDQu9C+0LrQsNC70YzQvdGL0LkgVUkg0YHRh9GR0YLRh9C40LrQsFxuICAgIGNvbnN0IGNvdW50ID0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5zaHVmZmxlQ291bnQ7XG4gICAgdGhpcy5jb3VudC5zZXRDb250ZW50KGNvdW50KTtcblxuICAgIGlmIChjb3VudCA9PT0gMCkgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINGB0LvRg9GI0LDRgtC10LvQtdC5XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzaHVmZmxlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLVNodWZmbGUtc2h1ZmZsZVwiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtU2h1ZmZsZS1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQ29udGludWUubW9kdWxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnQC9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHNvdW5kUGFuZWxDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDb250aW51ZSBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6XG4gICAgICAgIE9iamVjdC5rZXlzKGFwcFN0b3JlLmdldFN0YXRlKCkuc2F2ZUdhbWUpLmxlbmd0aCA9PT0gMFxuICAgICAgICAgID8gWydpbmFjdGl2ZS1kYXJrJywgc3R5bGVzLmNvbnRpbnVlXVxuICAgICAgICAgIDogW3N0eWxlcy5jb250aW51ZV0sXG4gICAgICBjb250ZW50OiAnQ29udGludWUnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZUNoYW5nZVZpZXddKTtcblxuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuICB9XG5cbiAgaGFuZGxlQ2xpY2soKSB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgICB0aGlzLnBhcmVudC5wYXJlbnQuaGlkZSgpO1xuICAgIH1cbiAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGRpc3BhdGNoKHsgdHlwZTogYGNvbnRpbnVlX0dBTUVgLCBmcm9tOiAnQ29udGludWVJbmdhbWUnIH0pO1xuICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnUmVzdW1lR2FtZUJ0bicgfSk7XG4gICAgICBkaXNwYXRjaCh7XG4gICAgICAgIHR5cGU6ICdwcmV2U2NyZWVuX1JFU0VUJyxcbiAgICAgICAgZnJvbTogJ1Jlc2V0JyxcbiAgICAgICAgcHJldlNjcmVlbjogJ1NUQVJUJyxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5wYXJlbnQucGFyZW50LnNob3coKTtcbiAgICB9LCAzMDApO1xuICB9XG5cbiAgaGFuZGxlQ2hhbmdlVmlldyA9IChzdGF0ZSwgeyBhY3Rpb24gfSkgPT4ge1xuICAgIGlmIChhY3Rpb24gPT09ICdTYXZlR2FtZScpIHRoaXMucmVtb3ZlQ2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLmNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbi5sZW5ndGggPSAwO1xuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImNvbnRpbnVlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUNvbnRyb2xQYW5lbC1Db250aW51ZS1jb250aW51ZVwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQ29udHJvbFBhbmVsLm1vZHVsZSc7XG5pbXBvcnQgU2V0dGluZ3MgZnJvbSAnLi9TZXR0aW5ncy9TZXR0aW5ncyc7XG5pbXBvcnQgQ29udGludWUgZnJvbSAnLi9Db250aW51ZS9Db250aW51ZSc7XG5pbXBvcnQgUmVzZXQgZnJvbSAnLi9SZXNldC9SZXNldCc7XG5pbXBvcnQgU2F2ZUdhbWUgZnJvbSAnLi9TYXZlR2FtZS9TYXZlR2FtZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbnRyb2xQYW5lbCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMucGFuZWxdLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBTZXR0aW5ncyh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBDb250aW51ZSh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBSZXNldCh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBTYXZlR2FtZSh7IHBhcmVudDogdGhpcyB9KSxcbiAgICBdKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJwYW5lbFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtcGFuZWxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1Jlc2V0Lm1vZHVsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnQC9jb3JlL2FwcFN0b3JlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmVzZXQgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnJlc2V0XSxcbiAgICAgIGNvbnRlbnQ6ICdSZXNldCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuICB9XG5cbiAgaGFuZGxlQ2xpY2sgPSAoKSA9PiB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuICAgIHRoaXMucGFyZW50LnBhcmVudC5oaWRlKCk7XG4gICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBkaXNwYXRjaCh7IHR5cGU6IGBzdGVwc19SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuUmVzZXQnIH0pO1xuICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgZ2FtZVN0YXR1c19SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuUmVzZXQnIH0pO1xuICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc2h1ZmZsZV9SRVNFVGAsIGZyb206ICdSZXNldCcgfSk7XG4gICAgICBkaXNwYXRjaCh7IHR5cGU6IGBhZGROdW1zX1JFU0VUYCwgZnJvbTogJ1Jlc2V0JyB9KTtcbiAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHJldmVydF9SRVNFVGAsIGZyb206ICdSZXNldCcgfSk7XG4gICAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY29yZV9SRVNFVGAsIGZyb206ICdSZXNldCcgfSk7XG4gICAgICBkaXNwYXRjaCh7IHR5cGU6IGB0aW1lcl9SRVNFVGAsIGZyb206ICdSZXNldCcgfSk7XG4gICAgICBkaXNwYXRjaCh7IHR5cGU6IGBlcmFzZXJfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgZ3JpZF9SRVNFVGAsIGZyb206ICdSZXNldCcgfSk7XG4gICAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fR0FNRWAsIGZyb206ICdOZXdHYW1lQnRuJyB9KTtcbiAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgdHlwZTogJ3ByZXZTY3JlZW5fUkVTRVQnLFxuICAgICAgICBmcm9tOiAnUmVzZXQnLFxuICAgICAgICBwcmV2U2NyZWVuOiAnU1RBUlQnLFxuICAgICAgfSk7XG4gICAgICB0aGlzLnBhcmVudC5wYXJlbnQuc2hvdygpO1xuICAgIH0sIDMwMCk7XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIC8vINCj0LTQsNC70Y/QtdC8INC00L7Rh9C10YDQvdC40LUg0LrQvtC80L/QvtC90LXQvdGC0YtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQntGC0L/QuNGB0LrQsCDRgdC70YPRiNCw0YLQtdC70LXQuVxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicmVzZXRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQ29udHJvbFBhbmVsLVJlc2V0LXJlc2V0XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TYXZlR2FtZS5tb2R1bGUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICdAL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNhdmVHYW1lIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zYXZlXSxcbiAgICAgIGNvbnRlbnQ6ICdTYXZlIGdhbWUnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrKCkge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZFBhbmVsQ2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cblxuICAgIGRpc3BhdGNoKHsgdHlwZTogJ3NhdmVfR0FNRScsIGZyb206ICdTYXZlR2FtZScsIGFjdGlvbjogJ1NhdmVHYW1lJyB9KTtcbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQtNC+0YfQtdGA0L3QuNC1INC60L7QvNC/0L7QvdC10L3RgtGLXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0J7RgtC/0LjRgdC60LAg0YHQu9GD0YjQsNGC0LXQu9C10LlcbiAgICB0aGlzLnJlbW92ZUxpc3RlbmVycygpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNhdmVcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQ29udHJvbFBhbmVsLVNhdmVHYW1lLXNhdmVcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1NldHRpbmdzLm1vZHVsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNldHRpbmdzIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zZXR0aW5nc10sXG4gICAgICBjb250ZW50OiAnU2V0dGluZ3MnLFxuICAgICAgYXR0cmlidXRlczogeyAnZGF0YS1idG4nOiAnYmFjay1idG4nIH0sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuICB9XG5cbiAgaGFuZGxlQ2xpY2soZXZlbnQpIHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX1NFVFRJTkdTYCwgZnJvbTogJ0luZ2FtZVNldHRpbmdzJywgZXZlbnQgfSk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINGB0LvRg9GI0LDRgtC10LvQtdC5XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzZXR0aW5nc1wiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtU2V0dGluZ3Mtc2V0dGluZ3NcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0NlbGwubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ2VsbCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuY2VsbF0sXG4gICAgICBjb250ZW50OiAnMCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiY2VsbFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1HYW1lR3JpZC1DZWxsLWNlbGxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0dhbWVHcmlkLm1vZHVsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgQ2VsbCBmcm9tICcuL0NlbGwvQ2VsbCc7XG5pbXBvcnQgY3JlYXRlR3JpZCBmcm9tICcuLi8uLi8uLi91dGlscy9jcmVhdGVHcmlkJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCBnYW1lTG9naWMgZnJvbSAnLi4vLi4vLi4vdXRpbHMvZ2FtZUxvZ2ljJztcbmltcG9ydCBlcmFzZVNvdW5kIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9kZXNlbGVjdC5tcDMnO1xuaW1wb3J0IHNodWZmbGVHcmlkVmFsdWVzIGZyb20gJy4uLy4uLy4uL3V0aWxzL3NodWZmbGVHcmlkVmFsdWVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgR2FtZUdyaWQgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmdyaWRdLFxuICAgICAgcGFyZW50LFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXIgPT09ICdPRkYnKSB7XG4gICAgICAgICAgICBjb25zdCBjZWxsRWxlbWVudCA9IGV2ZW50LnRhcmdldC5jbG9zZXN0KCdbZGF0YS1pZF0nKTtcbiAgICAgICAgICAgIGlmICghY2VsbEVsZW1lbnQpIHJldHVybjsgLy8g0LfQsNGJ0LjRgtCwXG5cbiAgICAgICAgICAgIGNvbnN0IG5ld1N0YXRlID0gdGhpcy5jaGVja1VzZXJDbGljayhldmVudCk7XG4gICAgICAgICAgICBkaXNwYXRjaCh7XG4gICAgICAgICAgICAgIHR5cGU6ICd1cGRhdGVfR0FNRVNUQVRFJyxcbiAgICAgICAgICAgICAgZnJvbTogJ0dyaWQnLFxuICAgICAgICAgICAgICBhY3Rpb246ICdVcGRhdGVHcmlkJyxcbiAgICAgICAgICAgICAgbmV3U3RhdGUsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKGFwcFN0b3JlLmdldFN0YXRlKCkpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmhhbmRsZUVyYXNlckNsaWNrKGV2ZW50KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW1xuICAgICAgdGhpcy5oYW5kbGVDZWxsQ2xpY2ssXG4gICAgICB0aGlzLmhhbmRsZUFkZENlbGxzSW5HcmlkLFxuICAgICAgdGhpcy5oYW5kbGVVc2VSZXZlcnQsXG4gICAgICB0aGlzLmhhbmRsZVVzZVNodWZmbGUsXG4gICAgXSk7XG5cbiAgICB0aGlzLmdldEdyaWQoKTtcbiAgfVxuXG4gIGhhbmRsZVVzZVNodWZmbGUgPSAoc3RhdGUsIHsgYWN0aW9uIH0pID0+IHtcbiAgICBpZiAoYWN0aW9uID09PSAnVXNlU2h1ZmZsZScpIHtcbiAgICAgIGNvbnNvbGUubG9nKCdoYW5kbGVVc2VTaHVmZmxlJyk7XG4gICAgICBbLi4udGhpcy5jaGlsZHJlbl0uZm9yRWFjaCgoZSkgPT4gZS5yZW1vdmUoKSk7XG4gICAgICBjb25zdCBncmlkID0gc2h1ZmZsZUdyaWRWYWx1ZXMoc3RhdGUuZ3JpZCk7XG4gICAgICBncmlkLmZvckVhY2goKGMpID0+IChjLnNlbGVjdGVkID0gZmFsc2UpKTtcbiAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgdHlwZTogJ2dyaWRfVVBEQVRFJyxcbiAgICAgICAgZnJvbTogJ0dyaWQnLFxuICAgICAgICBhY3Rpb246ICdHcmlkVXBkYXRlV2l0aFNodWZmbGUnLFxuICAgICAgICBncmlkLFxuICAgICAgfSk7XG4gICAgICBjb25zdCBjaGlsZHJlbiA9IHRoaXM/LmNoaWxkcmVuO1xuICAgICAgY2hpbGRyZW4uZm9yRWFjaCgoYywgaSkgPT4ge1xuICAgICAgICBpZiAoIWdyaWRbaV0uYWN0aXZlKSBjLnNldENsYXNzZXMoJ2luYWN0aXZlJyk7XG4gICAgICB9KTtcbiAgICB9XG4gIH07XG5cbiAgaGFuZGxlVXNlUmV2ZXJ0ID0gKHN0YXRlLCB7IGFjdGlvbiB9KSA9PiB7XG4gICAgaWYgKGFjdGlvbiA9PT0gJ1VzZVJldmVydCcpIHtcbiAgICAgIGNvbnNvbGUubG9nKCdoYW5kbGVVc2VSZXZlcnQnKTtcbiAgICAgIFsuLi50aGlzLmNoaWxkcmVuXS5mb3JFYWNoKChlKSA9PiBlLnJlbW92ZSgpKTtcbiAgICAgIGNvbnN0IGdyaWQgPSBzdGF0ZS5ncmlkO1xuICAgICAgZ3JpZC5mb3JFYWNoKChjKSA9PiAoYy5zZWxlY3RlZCA9IGZhbHNlKSk7XG4gICAgICBkaXNwYXRjaCh7XG4gICAgICAgIHR5cGU6ICdncmlkX1VQREFURScsXG4gICAgICAgIGZyb206ICdHcmlkJyxcbiAgICAgICAgYWN0aW9uOiAnR3JpZFVwZGF0ZVdpdGhSZXZlcnQnLFxuICAgICAgICBncmlkLFxuICAgICAgfSk7XG4gICAgICBjb25zdCBjaGlsZHJlbiA9IHRoaXM/LmNoaWxkcmVuO1xuICAgICAgY2hpbGRyZW4uZm9yRWFjaCgoYywgaSkgPT4ge1xuICAgICAgICBpZiAoIWdyaWRbaV0uYWN0aXZlKSBjLnNldENsYXNzZXMoJ2luYWN0aXZlJyk7XG4gICAgICB9KTtcbiAgICB9XG4gIH07XG5cbiAgZ2V0R3JpZCgpIHtcbiAgICAvLyBjb25zdCBncmlkID0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5ncmlkO1xuICAgIC8vIGlmIChncmlkLmxlbmd0aClcbiAgICBjb25zdCBzdGF0ZSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgY29uc29sZS5sb2coJ09uZVVwZGF0ZUdyaWQnKTtcbiAgICBjb25zdCBncmlkID0gc3RhdGUuZ3JpZC5sZW5ndGggPyBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQgOiBjcmVhdGVHcmlkKCk7XG4gICAgdGhpcy5yZW5kZXJHcmlkKGdyaWQpO1xuICAgIGRpc3BhdGNoKHtcbiAgICAgIHR5cGU6ICdncmlkX0NSRUFURScsXG4gICAgICBmcm9tOiAnR3JpZCcsXG4gICAgICBhY3Rpb246ICdPbmVVcGRhdGVHcmlkJyxcbiAgICAgIGdyaWQsXG4gICAgfSk7XG4gIH1cblxuICByZW5kZXJHcmlkKGdyaWQpIHtcbiAgICB0aGlzLnNldENoaWxkcmVuKFxuICAgICAgZ3JpZC5tYXAoKHsgdmFsdWUsIGlkLCBzZWxlY3RlZCB9KSA9PiB7XG4gICAgICAgIGNvbnN0IGNlbGwgPSBuZXcgQ2VsbCh7IHBhcmVudDogdGhpcyB9KTtcbiAgICAgICAgaWYgKHNlbGVjdGVkKSBjZWxsLnNldENsYXNzZXMoWydzZWxlY3RlZCddKTtcbiAgICAgICAgY2VsbC5zZXRDb250ZW50KHZhbHVlKTtcbiAgICAgICAgY2VsbC5zZXRJZChpZCk7XG4gICAgICAgIGNlbGwuZWxlbWVudC5kYXRhc2V0LmlkID0gaWQ7XG4gICAgICAgIHJldHVybiBjZWxsO1xuICAgICAgfSlcbiAgICApO1xuICAgIC8vIGRpc3BhdGNoKHsgdHlwZTogJ2dyaWRfVVBEQVRFJywgZnJvbTogJ0dyaWQnLCBncmlkIH0pO1xuICB9XG5cbiAgY2hlY2tVc2VyQ2xpY2soZXZlbnQpIHtcbiAgICBjb25zdCBjZWxsRWxlbWVudCA9IGV2ZW50LnRhcmdldC5jbG9zZXN0KCdbZGF0YS1pZF0nKTtcbiAgICBpZiAoIWNlbGxFbGVtZW50KSByZXR1cm47XG4gICAgcmV0dXJuIGdhbWVMb2dpYyhldmVudCwgYXBwU3RvcmUuZ2V0U3RhdGUoKSk7XG4gIH1cblxuICBoYW5kbGVDZWxsQ2xpY2sgPSAoc3RhdGUsIHsgZnJvbSB9KSA9PiB7XG4gICAgLy8gY29uc3QgdGVzdCA9IHsuLi5zdHJ1Y3R1cmVkQ2xvbmUoc3RhdGUpfVxuICAgIC8vIGNvbnNvbGUubG9nKHRlc3QpO1xuXG4gICAgaWYgKGZyb20gIT09ICdHcmlkJykgcmV0dXJuO1xuXG4gICAgY29uc3QgeyBncmlkIH0gPSBzdGF0ZTtcbiAgICBpZiAoIWdyaWQgfHwgZ3JpZC5sZW5ndGggPT09IDApIHJldHVybjsgLy8gPC0tLSDQt9Cw0YnQuNGC0LAg0L7RgiDQv9GD0YHRgtC+0LPQviDQs9GA0LjQtNCwXG5cbiAgICB0aGlzLmNoaWxkcmVuLmZvckVhY2goKGNlbGwsIGkpID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBncmlkW2ldO1xuICAgICAgaWYgKCFkYXRhKSByZXR1cm47IC8vIDwtLS0g0LfQsNGJ0LjRgtCwXG4gICAgICBjZWxsLnNldENvbnRlbnQoZ3JpZFtpXS52YWx1ZSk7XG5cbiAgICAgIGlmICghZ3JpZFtpXS5hY3RpdmUpIHtcbiAgICAgICAgY2VsbC5zZXRDbGFzc2VzKCdpbmFjdGl2ZScpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2VsbC5yZW1vdmVDbGFzc2VzKCdpbmFjdGl2ZScpO1xuICAgICAgfVxuXG4gICAgICBpZiAoZ3JpZFtpXS5zZWxlY3RlZCkge1xuICAgICAgICBjZWxsLnNldENsYXNzZXMoJ3NlbGVjdGVkJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjZWxsLnJlbW92ZUNsYXNzZXMoJ3NlbGVjdGVkJyk7XG4gICAgICB9XG4gICAgfSk7XG4gIH07XG5cbiAgaGFuZGxlQWRkQ2VsbHNJbkdyaWQgPSAoXywgeyBmcm9tLCBhY3Rpb24sIGdyaWQgfSkgPT4ge1xuICAgIGlmIChcbiAgICAgIGZyb20gPT09ICdBZGQnIHx8XG4gICAgICBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFJldmVydCcgfHxcbiAgICAgIGFjdGlvbiA9PT0gJ0dyaWRVcGRhdGVXaXRoU2h1ZmZsZSdcbiAgICApIHtcbiAgICAgIHRoaXMucm9vdC5zZXRDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICBjb25zdCBuZXdJbmRleGVzID0gZ3JpZFxuICAgICAgICAubWFwKChlLCBpKSA9PiAoIXRoaXMuY2hpbGRyZW5baV0gPyBpIDogbnVsbCkpXG4gICAgICAgIC5maWx0ZXIoKGkpID0+IGkgIT09IG51bGwpO1xuXG4gICAgICBpZiAobmV3SW5kZXhlcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgdGhpcy5yb290LnJlbW92ZUNsYXNzZXMoJ2Jsb2NrZWQnKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBhZGROZXh0ID0gKCkgPT4ge1xuICAgICAgICBjb25zdCBpID0gbmV3SW5kZXhlcy5zaGlmdCgpO1xuICAgICAgICBpZiAoaSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgdGhpcy5yb290LnJlbW92ZUNsYXNzZXMoJ2Jsb2NrZWQnKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBkYXRhID0gZ3JpZFtpXTtcbiAgICAgICAgaWYgKCFkYXRhKSB7XG4gICAgICAgICAgdGhpcy5yb290LnJlbW92ZUNsYXNzZXMoJ2Jsb2NrZWQnKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgY2VsbCA9IG5ldyBDZWxsKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgICAgICBjZWxsLnNldENvbnRlbnQoZGF0YS52YWx1ZSk7XG4gICAgICAgIGNlbGwuc2V0SWQoZGF0YS5pZCk7XG4gICAgICAgIGNlbGwuZWxlbWVudC5kYXRhc2V0LmlkID0gZGF0YS5pZDtcblxuICAgICAgICB0aGlzLnNldENoaWxkcmVuKFtjZWxsXSk7XG5cbiAgICAgICAgaWYgKFxuICAgICAgICAgIGFjdGlvbiA9PT0gJ0dyaWRVcGRhdGVXaXRoUmV2ZXJ0JyB8fFxuICAgICAgICAgIGFjdGlvbiA9PT0gJ0dyaWRVcGRhdGVXaXRoU2h1ZmZsZSdcbiAgICAgICAgKSB7XG4gICAgICAgICAgYWRkTmV4dCgpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHNldFRpbWVvdXQoYWRkTmV4dCwgMTApO1xuICAgICAgICB9XG4gICAgICB9O1xuXG4gICAgICBhZGROZXh0KCk7XG4gICAgfVxuICB9O1xuXG4gIGhhbmRsZUVyYXNlckNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgY29uc3QgY2VsbEVsZW1lbnQgPSBldmVudC50YXJnZXQuY2xvc2VzdCgnW2RhdGEtaWRdJyk7XG4gICAgaWYgKCFjZWxsRWxlbWVudCkgcmV0dXJuOyAvLyDQt9Cw0YnQuNGC0LBcblxuICAgIGNvbnN0IGNlbGxJZCA9IGNlbGxFbGVtZW50LmRhdGFzZXQuaWQ7XG4gICAgY29uc3QgZ3JpZCA9IGFwcFN0b3JlLmdldFN0YXRlKCkuZ3JpZDtcbiAgICBjb25zdCBjZWxsSW5HcmlkID0gZ3JpZC5maW5kKChjKSA9PiBTdHJpbmcoYy5pZCkgPT09IFN0cmluZyhjZWxsSWQpKTtcbiAgICBpZiAoIWNlbGxJbkdyaWQpIHJldHVybjsgLy8g0LfQsNGJ0LjRgtCwINC+0YIgbnVsbFxuXG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvKGVyYXNlU291bmQpO1xuICAgICAgYXVkaW8ucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9XG5cbiAgICBjZWxsSW5HcmlkLnZhbHVlID0gJyc7XG4gICAgY2VsbEluR3JpZC5zZWxlY3RlZCA9IGZhbHNlO1xuICAgIGNlbGxJbkdyaWQuYWN0aXZlID0gZmFsc2U7XG5cbiAgICBkaXNwYXRjaCh7XG4gICAgICB0eXBlOiAnRVJBU0VSX1VTRScsXG4gICAgICBmcm9tOiAnRXJhc2VyJyxcbiAgICB9KTtcblxuICAgIGRpc3BhdGNoKHtcbiAgICAgIHR5cGU6ICdncmlkX1VQREFURScsXG4gICAgICBmcm9tOiAnR3JpZCcsXG4gICAgICBhY3Rpb246ICdVcGRhdGVFcmFzZUNvdW50JyxcbiAgICAgIGdyaWQsXG4gICAgfSk7XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJncmlkXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUdhbWVHcmlkLWdyaWRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0dhbWVTY3JlZW4ubW9kdWxlJztcbmltcG9ydCBBc3Npc3RQYW5lbCBmcm9tICcuL0Fzc2lzdFBhbmVsL0Fzc2lzdFBhbmVsJztcbmltcG9ydCBDb250cm9sUGFuZWwgZnJvbSAnLi9Db250cm9sUGFuZWwvQ29udHJvbFBhbmVsJztcbmltcG9ydCBJbmZvUGFuZWwgZnJvbSAnLi9JbmZvUGFuZWwvSW5mb1BhbmVsJztcbmltcG9ydCBHYW1lR3JpZCBmcm9tICcuL0dhbWVHcmlkL0dhbWVHcmlkJztcbmltcG9ydCBCYWNrIGZyb20gJy4uL0JhY2svQmFjayc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgT3ZlcmxheSBmcm9tICcuLi9PdmVybGF5L092ZXJsYXknO1xuaW1wb3J0IE1vZGFsIGZyb20gJy4uL01vZGFsL01vZGFsJztcbmltcG9ydCBzb3VuZEdhbWVXaW4gZnJvbSAnQC9hc3NldHMvc291bmRzL2JlbGwubXAzJztcbmltcG9ydCBzb3VuZEdhbWVMb3NlIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9sb3NlLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEdhbWVTY3JlZW4gZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW1xuICAgICAgdGhpcy5oYW5kbGVTaG93T3ZlcmxheSxcbiAgICAgIHRoaXMuaGFuZGxlU2hvd01vZGFsLFxuICAgIF0pO1xuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICB0aGlzLmNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbi5sZW5ndGggPSAwO1xuXG4gICAgKCh0aGlzLkFzc2lzdFBhbmVsID0gbmV3IEFzc2lzdFBhbmVsKHRoaXMpKSxcbiAgICAgIHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgICBuZXcgSW5mb1BhbmVsKHRoaXMpLFxuICAgICAgICBuZXcgQ29udHJvbFBhbmVsKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgICB0aGlzLkFzc2lzdFBhbmVsLFxuICAgICAgICBuZXcgR2FtZUdyaWQoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICAgIG5ldyBCYWNrKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgXSkpO1xuICB9XG5cbiAgaGFuZGxlU2hvd092ZXJsYXkgPSAoc3RhdGUsIHsgYWN0aW9uIH0pID0+IHtcbiAgICBpZiAoYWN0aW9uID09PSAnR2FtZVdpbicgfHwgYWN0aW9uID09PSAnR2FtZUxvc2UnKSB7XG4gICAgICBjb25zdCBvdmVybGF5ID0gbmV3IE92ZXJsYXkoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgICB0aGlzLnNldENoaWxkcmVuKFtvdmVybGF5XSk7XG4gICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgb3ZlcmxheS5zaG93KCk7XG4gICAgICB9LCAwKTtcbiAgICB9XG4gIH07XG5cbiAgaGFuZGxlU2hvd01vZGFsID0gKHN0YXRlLCB7IGFjdGlvbiB9KSA9PiB7XG4gICAgaWYgKGFjdGlvbiA9PT0gJ0dhbWVXaW4nIHx8IGFjdGlvbiA9PT0gJ0dhbWVMb3NlJykge1xuICAgICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgICAgY29uc3QgY2xpY2sgPVxuICAgICAgICAgIGFjdGlvbiA9PT0gJ0dhbWVXaW4nXG4gICAgICAgICAgICA/IG5ldyBBdWRpbyhzb3VuZEdhbWVXaW4pXG4gICAgICAgICAgICA6IG5ldyBBdWRpbyhzb3VuZEdhbWVMb3NlKTtcbiAgICAgICAgY2xpY2sucGxheSgpLmNhdGNoKChlcnIpID0+IHtcbiAgICAgICAgICBjb25zb2xlLmxvZygnQXVkaW8gYmxvY2tlZDonLCBlcnIpO1xuICAgICAgICB9KTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgbW9kYWwgPSBuZXcgTW9kYWwoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgICB0aGlzLnNldENoaWxkcmVuKFttb2RhbF0pO1xuICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIG1vZGFsLnNob3coKTtcbiAgICAgIH0sIDApO1xuICAgIH1cbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNjcmVlblwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1zY3JlZW5cIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0luZm9QYW5lbC5tb2R1bGUnO1xuaW1wb3J0IE1vZGUgZnJvbSAnLi9Nb2RlL01vZGUnO1xuaW1wb3J0IFNjb3JlIGZyb20gJy4vU2NvcmUvU2NvcmUnO1xuaW1wb3J0IFRpbWVyIGZyb20gJy4vVGltZXIvVGltZXInO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBJbmZvUGFuZWwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnBhbmVsXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuXG4gICAgXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBNb2RlKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IFNjb3JlKHRoaXMpLFxuICAgICAgbmV3IFRpbWVyKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgIF0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInBhbmVsXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1wYW5lbFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vTW9kZS5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBNb2RlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5tb2RlXSxcbiAgICAgIGNvbnRlbnQ6IGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZU1vZGUsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wibW9kZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1JbmZvUGFuZWwtTW9kZS1tb2RlXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TY29yZS5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTY29yZSBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NvcmVdLFxuICAgICAgY29udGVudDogYCR7YXBwU3RvcmUuZ2V0U3RhdGUoKS5zY29yZX0vMTAwYCxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZUNoZWNrU2NvcmVdKTtcbiAgfVxuXG4gIGhhbmRsZUNoZWNrU2NvcmUgPSAoc3RhdGUsIHsgZnJvbSB9KSA9PiB7XG4gICAgaWYgKFxuICAgICAgZnJvbSA9PT0gJ0dyaWQnIHx8XG4gICAgICBmcm9tID09PSAnQWRkJyB8fFxuICAgICAgZnJvbSA9PT0gJ0VyYXNlcicgfHxcbiAgICAgIGZyb20gPT09ICdSZXZlcnQnIHx8XG4gICAgICBmcm9tID09PSAnU2h1ZmZsZSdcbiAgICApIHtcbiAgICAgIGNvbnN0IHsgc2NvcmUsIGdyaWQgfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgICBjb25zdCBpc0FsbENlbGxzRW1wdHkgPSBncmlkLmV2ZXJ5KChjKSA9PiBjLnZhbHVlID09PSAnJyk7XG4gICAgICBjb25zdCBpc0dyaWRMZW5ndGg1MCA9IGdyaWQubGVuZ3RoID49IDUwICogOTtcblxuICAgICAgdGhpcy5zZXRDb250ZW50KGAke3Njb3JlfS8xMDBgKTtcblxuICAgICAgLy8g0YPRgdC70L7QstC40Y8g0L/QvtCx0LXQtNGLXG4gICAgICBpZiAoc2NvcmUgPj0gMTAwIHx8IGlzQWxsQ2VsbHNFbXB0eSkge1xuICAgICAgICBkaXNwYXRjaCh7IHR5cGU6ICdnYW1lU3RhdHVzX1dJTicsIGZyb206ICdTY29yZScsIGFjdGlvbjogJ0dhbWVXaW4nIH0pO1xuICAgICAgfVxuXG4gICAgICAvLyDRg9GB0LvQvtCy0LjRjyDQv9C+0YDQsNC20LXQvdC40Y9cbiAgICAgIGlmIChpc0dyaWRMZW5ndGg1MCkge1xuICAgICAgICBkaXNwYXRjaCh7XG4gICAgICAgICAgdHlwZTogJ2dhbWVTdGF0dXNfTE9TRScsXG4gICAgICAgICAgZnJvbTogJ1Njb3JlJyxcbiAgICAgICAgICBhY3Rpb246ICdHYW1lTG9zZScsXG4gICAgICAgIH0pO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBhcCA9IHRoaXMucGFyZW50LnBhcmVudC5Bc3Npc3RQYW5lbC5jaGlsZHJlbjtcbiAgICAgIGNvbnN0IGFyciA9IFthcFswXSwgYXBbMV0sIGFwWzJdLCBhcFs0XV07XG4gICAgICBjb25zdCBpc0VtcHR5ID0gYXJyLmV2ZXJ5KChlKSA9PiB7XG4gICAgICAgIHJldHVybiBwYXJzZUludChlLmNoaWxkcmVuWzBdLmVsZW1lbnQudGV4dENvbnRlbnQpID09PSAwO1xuICAgICAgfSk7XG5cbiAgICAgIGlmIChpc0VtcHR5KSB7XG4gICAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgICB0eXBlOiAnZ2FtZVN0YXR1c19MT1NFJyxcbiAgICAgICAgICBmcm9tOiAnU2NvcmUnLFxuICAgICAgICAgIGFjdGlvbjogJ0dhbWVMb3NlJyxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY29yZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1JbmZvUGFuZWwtU2NvcmUtc2NvcmVcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1RpbWVyLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRpbWVyIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy50aW1lcl0sXG4gICAgICBjb250ZW50OiAnMDA6MDAnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlU3RvcmVVcGRhdGVdKTtcblxuICAgIGNvbnN0IHsgdGltZSA9IDAsIHNjcmVlbiB9ID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcbiAgICB0aGlzLnVwZGF0ZURpc3BsYXkodGltZSk7XG4gICAgaWYgKHNjcmVlbiA9PT0gJ0dBTUUnKSB0aGlzLnN0YXJ0VGltZXIoKTtcbiAgfVxuXG4gIGhhbmRsZVN0b3JlVXBkYXRlID0gKHN0YXRlLCB7IGFjdGlvbiB9KSA9PiB7XG4gICAgaWYgKFxuICAgICAgYWN0aW9uID09PSAnR2FtZVdpbicgfHxcbiAgICAgIGFjdGlvbiA9PT0gJ0dhbWVMb3NlJyB8fFxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5zY29yZSA+PSAxMDBcbiAgICApIHtcbiAgICAgIHRoaXMuc3RvcFRpbWVyKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHsgc2NyZWVuLCB0aW1lID0gMCB9ID0gc3RhdGU7XG4gICAgdGhpcy51cGRhdGVEaXNwbGF5KHRpbWUpO1xuICAgIGlmIChzY3JlZW4gPT09ICdHQU1FJykge1xuICAgICAgaWYgKCF0aGlzLnRpbWVyKSB0aGlzLnN0YXJ0VGltZXIoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKHRoaXMudGltZXIpIHRoaXMuc3RvcFRpbWVyKCk7XG4gICAgfVxuICB9O1xuXG4gIHVwZGF0ZURpc3BsYXkoc2Vjb25kcyA9IDApIHtcbiAgICBpZiAoIXRoaXMuZWxlbWVudCkgcmV0dXJuOyAvLyDRjdC70LXQvNC10L3RgiDRg9C20LUg0YPQtNCw0LvRkdC9LCDQv9GA0L7RgdGC0L4g0LLRi9GF0L7QtNC40LxcbiAgICBjb25zdCBtID0gU3RyaW5nKE1hdGguZmxvb3Ioc2Vjb25kcyAvIDYwKSkucGFkU3RhcnQoMiwgJzAnKTtcbiAgICBjb25zdCBzID0gU3RyaW5nKHNlY29uZHMgJSA2MCkucGFkU3RhcnQoMiwgJzAnKTtcbiAgICB0aGlzLnNldENvbnRlbnQoYCR7bX06JHtzfWApO1xuICB9XG5cbiAgc3RhcnRUaW1lcigpIHtcbiAgICB0aGlzLnN0b3BUaW1lcigpO1xuICAgIHRoaXMudGltZXIgPSBzZXRJbnRlcnZhbCgoZXZlbnQpID0+IHtcbiAgICAgIGRpc3BhdGNoKHsgdHlwZTogJ3RpbWVyX1RJQ0snLCBmcm9tOiAnVGltZXInLCBldmVudCB9KTtcbiAgICB9LCAxMDAwKTtcbiAgfVxuXG4gIHN0b3BUaW1lcigpIHtcbiAgICBpZiAodGhpcy50aW1lcikge1xuICAgICAgY2xlYXJJbnRlcnZhbCh0aGlzLnRpbWVyKTtcbiAgICAgIHRoaXMudGltZXIgPSBudWxsO1xuICAgIH1cbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICBpZiAoQXJyYXkuaXNBcnJheSh0aGlzLnVuc3Vic2NyaWJlcykpIHtcbiAgICAgIHRoaXMudW5zdWJzY3JpYmVzLmZvckVhY2goKHUpID0+IHR5cGVvZiB1ID09PSAnZnVuY3Rpb24nICYmIHUoKSk7XG4gICAgfSBlbHNlIGlmICh0eXBlb2YgdGhpcy51bnN1YnNjcmliZXMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIHRoaXMudW5zdWJzY3JpYmVzKCk7XG4gICAgfVxuICAgIHRoaXMuc3RvcFRpbWVyKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1widGltZXJcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tSW5mb1BhbmVsLVRpbWVyLXRpbWVyXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBUaXRsZSBmcm9tICcuLi9UaXRsZS9UaXRsZSc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vTW9kYWwubW9kdWxlJztcbmltcG9ydCBTdGF0cyBmcm9tICcuLi9TdGF0cy9TdGF0cyc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRNZW51Q2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnQC9jb3JlL2FwcFN0b3JlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTW9kYWwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLm1vZGFsLCAnaGlkZGVuJ10sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgICAgY2xpY2s6IHRoaXMuaGFuZGxlQ2xpY2ssXG4gICAgfSk7XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvbnRhaW5lcixcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcblxuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW2NvbnRhaW5lcl0pO1xuXG4gICAgY29uc3QgdGl0bGUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6XG4gICAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZVN0YXR1cyA9PT0gJ1dJTidcbiAgICAgICAgICA/ICdDb25ncmF0cyEgWW91IHdvbiEnXG4gICAgICAgICAgOiAnT29vcHMuLi4gWW91IGxvc3QhJyxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgY29uc3Qgc3RhdHMgPSBuZXcgU3RhdHMoeyBwYXJlbnQ6IGNvbnRhaW5lciB9KTtcblxuICAgIGNvbnN0IG1lbnUgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5tZW51LFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb250YWluZXIuc2V0Q2hpbGRyZW4oW3RpdGxlLCBzdGF0cywgbWVudV0pO1xuXG4gICAgY29uc3QgdG9QbGF5ID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMycsXG4gICAgICBjb250ZW50OiAnUGxheSBBZ2FpbicsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKCkgPT4ge1xuICAgICAgICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICAgICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICAgICAgICBjbGljay5wbGF5KCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRoaXMucGFyZW50LmhpZGUoKTtcbiAgICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHN0ZXBzX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG5SZXNldCcgfSk7XG4gICAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGBnYW1lU3RhdHVzX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG5SZXNldCcgfSk7XG4gICAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGBzaHVmZmxlX1JFU0VUYCwgZnJvbTogJ1Jlc2V0JyB9KTtcbiAgICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYGFkZE51bXNfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgcmV2ZXJ0X1JFU0VUYCwgZnJvbTogJ1Jlc2V0JyB9KTtcbiAgICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjb3JlX1JFU0VUYCwgZnJvbTogJ1Jlc2V0JyB9KTtcbiAgICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHRpbWVyX1JFU0VUYCwgZnJvbTogJ1Jlc2V0JyB9KTtcbiAgICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYGVyYXNlcl9SRVNFVGAsIGZyb206ICdSZXNldCcgfSk7XG4gICAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGBncmlkX1JFU0VUYCwgZnJvbTogJ1Jlc2V0JyB9KTtcbiAgICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9HQU1FYCwgZnJvbTogJ05ld0dhbWVCdG4nIH0pO1xuICAgICAgICAgICAgZGlzcGF0Y2goe1xuICAgICAgICAgICAgICB0eXBlOiAncHJldlNjcmVlbl9SRVNFVCcsXG4gICAgICAgICAgICAgIGZyb206ICdSZXNldCcsXG4gICAgICAgICAgICAgIHByZXZTY3JlZW46ICdTVEFSVCcsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9LCAzMDApO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IHRvUmVzdWx0cyA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDMnLFxuICAgICAgY29udGVudDogJ1RvIFJlc3VsdHMnLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCB0b01lbnUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gzJyxcbiAgICAgIGNvbnRlbnQ6ICdUbyBNZW51JyxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoKSA9PiB7XG4gICAgICAgICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgICAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kTWVudUNsaWNrKTtcbiAgICAgICAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgdGltZXJfUkVTRVRgLCBmcm9tOiAnTW9kYWwnIH0pO1xuICAgICAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgICAgIHR5cGU6IGBzY3JlZW5fU1RBUlRgLFxuICAgICAgICAgICAgZnJvbTogJ01vZGFsJyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAgIHRoaXM/LnBhcmVudC5jaGlsZHJlbi5mb3JFYWNoKChjKSA9PiBjLnJlbW92ZSgpKTtcbiAgICAgICAgICB9LCAzMDApO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIG1lbnUuc2V0Q2hpbGRyZW4oW3RvUGxheSwgdG9SZXN1bHRzLCB0b01lbnVdKTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrKCkge31cblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW4ubGVuZ3RoID0gMDtcbiAgICB0aGlzLnJlbW92ZUxpc3RlbmVycygpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJtb2RhbFwiOlwic3JjLWNvbXBvbmVudHMtTW9kYWwtbW9kYWxcIixcImNvbnRhaW5lclwiOlwic3JjLWNvbXBvbmVudHMtTW9kYWwtY29udGFpbmVyXCIsXCJtZW51XCI6XCJzcmMtY29tcG9uZW50cy1Nb2RhbC1tZW51XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9PdmVybGF5Lm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE92ZXJsYXkgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLm92ZXJsYXksICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIC8vIHRoaXMuaGFuZGxlQ2xpY2sgPSB0aGlzLmhhbmRsZUNsaWNrLmJpbmQodGhpcyk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8gdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgIC8vICAgY2xpY2s6IHRoaXMuaGFuZGxlQ2xpY2ssXG4gICAgLy8gfSk7XG4gIH1cblxuICAvLyBoYW5kbGVDbGljaygpIHtcbiAgLy8gdGhpcy5yZW1vdmUoKTtcbiAgLy8gfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJvdmVybGF5XCI6XCJzcmMtY29tcG9uZW50cy1PdmVybGF5LW92ZXJsYXlcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1Jlc3VsdHNTY3JlZW4ubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmVzdWx0c1NjcmVlbiBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NyZWVuLCAnaGlkZGVuJ10sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICAvLyB0aGlzLnNldENoaWxkcmVuKFtuZXcgU3RhcnRTY3JlZW4oeyBwYXJlbnQ6IHRoaXMgfSldKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLVJlc3VsdHNTY3JlZW4tc2NyZWVuXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBUaXRsZSBmcm9tICcuLi9UaXRsZS9UaXRsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2V0dGluZ3NTY3JlZW4ubW9kdWxlJztcbmltcG9ydCBCYWNrIGZyb20gJy4uL0JhY2svQmFjayc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgc291bmRNZW51Q2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNldHRpbmdzU2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFtcbiAgICAgIHRoaXMuaGFuZGxlQ2hhbmdlU291bmQsXG4gICAgICB0aGlzLmhhbmRsZUNoYW5nZVRoZW1lLFxuICAgIF0pO1xuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBzb3VuZCA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYFNPVU5EOiAke2FwcFN0b3JlLmdldFN0YXRlKCkuc291bmR9YCxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBkaXNwYXRjaCh7XG4gICAgICAgICAgICB0eXBlOiBgc291bmRfVE9HR0xFYCxcbiAgICAgICAgICAgIGZyb206ICdTZXR0aW5nc1NvdW5kJyxcbiAgICAgICAgICAgIGV2ZW50LFxuICAgICAgICAgIH0pO1xuICAgICAgICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICAgICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICAgICAgICBjbGljay5wbGF5KCk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IHRoZW1lID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgVEhFTUU6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS50aGVtZX1gLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4ge1xuICAgICAgICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICAgICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICAgICAgICBjbGljay5wbGF5KCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgICAgIHR5cGU6IGB0aGVtZV9UT0dHTEVgLFxuICAgICAgICAgICAgZnJvbTogJ1NldHRpbmdzVGhlbWUnLFxuICAgICAgICAgICAgZXZlbnQsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBjb250YWluZXIuc2V0Q2hpbGRyZW4oW3NvdW5kLCB0aGVtZV0pLFxuICAgICAgbmV3IEJhY2soeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cblxuICBoYW5kbGVDaGFuZ2VTb3VuZChfLCB7IGZyb20sIGV2ZW50IH0gPSB7fSkge1xuICAgIGlmIChmcm9tID09PSAnU2V0dGluZ3NTb3VuZCcpIHtcbiAgICAgIGV2ZW50LnRhcmdldC50ZXh0Q29udGVudCA9IGBTT1VORDogJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kfWA7XG4gICAgfVxuICB9XG5cbiAgaGFuZGxlQ2hhbmdlVGhlbWUoXywgeyBmcm9tLCBldmVudCB9ID0ge30pIHtcbiAgICBpZiAoZnJvbSA9PT0gJ1NldHRpbmdzVGhlbWUnKSB7XG4gICAgICBldmVudC50YXJnZXQudGV4dENvbnRlbnQgPSBgVEhFTUU6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS50aGVtZX1gO1xuICAgICAgY29uc3QgY3VycmVudCA9IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5nZXRBdHRyaWJ1dGUoJ2RhdGEtdGhlbWUnKTtcbiAgICAgIGlmIChjdXJyZW50ID09PSAnREFSSycpIHtcbiAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnNldEF0dHJpYnV0ZSgnZGF0YS10aGVtZScsICdMSUdIVCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnNldEF0dHJpYnV0ZSgnZGF0YS10aGVtZScsICdEQVJLJyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNjcmVlblwiOlwic3JjLWNvbXBvbmVudHMtU2V0dGluZ3NTY3JlZW4tc2NyZWVuXCIsXCJjb250YWluZXJcIjpcInNyYy1jb21wb25lbnRzLVNldHRpbmdzU2NyZWVuLWNvbnRhaW5lclwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnLi4vVGl0bGUvVGl0bGUnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1N0YXJ0U2NyZWVuLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgeyBjb25zdGFudHMgfSBmcm9tICcuLi8uLi9jb25zdGFudHMvZ2FtZUNvbnN0YW50cyc7XG5pbXBvcnQgc291bmRNZW51Q2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFN0YXJ0U2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgLi4ucHJvcHMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NyZWVuLCAnaGlkZGVuJ10sXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZUNoYW5nZUdhbWVNb2RlXSk7XG5cbiAgICBjb25zdCB0cmVlID0gdGhpcy5yZW5kZXIoKTtcbiAgICB0aGlzLnNldENoaWxkcmVuKHRyZWUpO1xuICB9XG5cbiAgLy8gLS0tIFJFTkRFUiBST09UIC0tLVxuICByZW5kZXIoKSB7XG4gICAgY29uc3QgdGl0bGUgPSB0aGlzLnJlbmRlclRpdGxlKCk7XG4gICAgY29uc3QgbWVudSA9IHRoaXMucmVuZGVyTWVudSgpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2godGl0bGUsIG1lbnUpO1xuICAgIHJldHVybiBbdGl0bGUsIG1lbnVdO1xuICB9XG5cbiAgLy8gLS0tIFRJVExFIFNFQ1RJT04gLS0tXG4gIHJlbmRlclRpdGxlKCkge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnN0IHRpdGxlID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMScsXG4gICAgICBjb250ZW50OiBgUGFpciAnZW0gVXBgLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBsaW5rID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2EnLFxuICAgICAgaHJlZjogJ2h0dHBzOi8vZ2l0aHViLmNvbS9QZWNjb3BhJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHsgdGFyZ2V0OiAnX2JsYW5rJyB9LFxuICAgICAgY29udGVudDogJ2J5IFBlY2NvcGEnLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb250YWluZXIuc2V0Q2hpbGRyZW4oW3RpdGxlLCBsaW5rXSk7XG5cbiAgICByZXR1cm4gY29udGFpbmVyO1xuICB9XG5cbiAgLy8gLS0tIE1FTlUgU0VDVElPTiAtLS1cbiAgcmVuZGVyTWVudSgpIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb250YWluZXIsXG4gICAgfSk7XG5cbiAgICAvLyBSRVNVTUUgR0FNRVxuICAgIHRoaXMucmVzdW1lR2FtZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYFJFU1VNRWAsXG4gICAgICBjbGFzc2VzOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLnRpbWUgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vblJlc3VtZUNsaWNrLFxuICAgICAgfSxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgLy8gTkVXIEdBTUVcbiAgICBjb25zdCBuZXdHYW1lID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgTkVXIEdBTUVgLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiB0aGlzLm9uTmV3R2FtZUNsaWNrLFxuICAgICAgfSxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgLy8gQ09OVElOVUUgR0FNRVxuICAgIGNvbnN0IGNvbnRpbnVlR2FtZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYENPTlRJTlVFYCxcbiAgICAgIGNsYXNzZXM6XG4gICAgICAgIE9iamVjdC5rZXlzKGFwcFN0b3JlLmdldFN0YXRlKCkuc2F2ZUdhbWUpLmxlbmd0aCA9PT0gMFxuICAgICAgICAgID8gc3R5bGVzLmRpc2FibGVkXG4gICAgICAgICAgOiBbXSxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vbkNvbnRpbnVlQ2xpY2ssXG4gICAgICB9LFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICAvLyBHQU1FIFNFVFRJTkdTXG4gICAgY29uc3QgZ2FtZVNldHRpbmdzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgU0VUVElOR1NgLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiB0aGlzLm9uU2V0dGluZ3NDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIEdBTUUgUkVTVUxUU1xuICAgIGNvbnN0IGdhbWVSZXN1bHRzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgUkVTVUxUU2AsXG4gICAgICBjbGFzc2VzOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmhhc1Jlc3VsdHMgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vblJlc3VsdHNDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIEdBTUUgTU9ERSBTV0lUQ0hFUlxuICAgIHRoaXMuZ2FtZU1vZGUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZU1vZGUsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IHRoaXMub25DaGFuZ2VNb2RlQ2xpY2ssXG4gICAgICB9LFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBjaGlsZHJlbiA9IFtcbiAgICAgIHRoaXMucmVzdW1lR2FtZSxcbiAgICAgIG5ld0dhbWUsXG4gICAgICBjb250aW51ZUdhbWUsXG4gICAgICB0aGlzLmdhbWVNb2RlLFxuICAgICAgZ2FtZVNldHRpbmdzLFxuICAgICAgZ2FtZVJlc3VsdHMsXG4gICAgXTtcblxuICAgIGNvbnRhaW5lci5zZXRDaGlsZHJlbihjaGlsZHJlbik7XG5cbiAgICByZXR1cm4gY29udGFpbmVyO1xuICB9XG5cbiAgLy8gLS0tIEhBTkRMRVJTIC0tLVxuICBvblJlc3VtZUNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kTWVudUNsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnUmVzdW1lR2FtZUJ0bicsIGV2ZW50IH0pO1xuICB9O1xuXG4gIG9uTmV3R2FtZUNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kTWVudUNsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc3RlcHNfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0blJlc2V0JyB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBnYW1lU3RhdHVzX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG5SZXNldCcgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2h1ZmZsZV9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHJldmVydF9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYGdyaWRfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0blJlc2V0JywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NvcmVfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHRpbWVyX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG4nLCBldmVudCB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBlcmFzZXJfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgYWRkTnVtc19SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuJywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICB9O1xuXG4gIG9uQ29udGludWVDbGljayA9ICgpID0+IHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRNZW51Q2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBjb250aW51ZV9HQU1FYCwgZnJvbTogJ0NvbnRpbnVlSW5nYW1lJyB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fR0FNRWAsIGZyb206ICdSZXN1bWVHYW1lQnRuJyB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6ICdwcmV2U2NyZWVuX1JFU0VUJywgZnJvbTogJ1Jlc2V0JywgcHJldlNjcmVlbjogJ1NUQVJUJyB9KTtcbiAgfTtcblxuICBvblNldHRpbmdzQ2xpY2sgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRNZW51Q2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fU0VUVElOR1NgLCBmcm9tOiAnU2V0dGluZ3NCdG4nLCBldmVudCB9KTtcbiAgfTtcblxuICBvblJlc3VsdHNDbGljayA9IChldmVudCkgPT4ge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9SRVNVTFRTYCwgZnJvbTogJ1Jlc3VsdHNCdG4nLCBldmVudCB9KTtcbiAgfTtcblxuICBvbkNoYW5nZU1vZGVDbGljayA9IChldmVudCkgPT4ge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuICAgIGNvbnN0IG1vZGVzID0gY29uc3RhbnRzLm1vZGVzO1xuICAgIGNvbnN0IGN1cnJlbnRNb2RlID0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5nYW1lTW9kZTtcbiAgICBjb25zdCBuZXh0TW9kZSA9IG1vZGVzWyhtb2Rlcy5pbmRleE9mKGN1cnJlbnRNb2RlKSArIDEpICUgbW9kZXMubGVuZ3RoXTtcblxuICAgIGRpc3BhdGNoKHsgdHlwZTogYGdyaWRfUkVTRVRgLCBmcm9tOiAnR2FtZU1vZGVCdG4nLCBldmVudCB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY29yZV9SRVNFVGAsIGZyb206ICdHYW1lTW9kZUJ0bicsIGV2ZW50IH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHRpbWVyX1JFU0VUYCwgZnJvbTogJ0dhbWVNb2RlQnRuJywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgZ2FtZU1vZGVfJHtuZXh0TW9kZX1gLCBmcm9tOiAnR2FtZU1vZGVCdG4nLCBldmVudCB9KTtcbiAgfTtcblxuICAvLyAtLS0gU1RPUkUgQ0hBTkdFIC0tLVxuICBoYW5kbGVDaGFuZ2VHYW1lTW9kZSA9ICh7IGdhbWVNb2RlIH0sIHsgZnJvbSwgZXZlbnQgfSkgPT4ge1xuICAgIGlmIChmcm9tICE9PSAnR2FtZU1vZGVCdG4nIHx8ICFldmVudCkgcmV0dXJuO1xuXG4gICAgaWYgKGNvbnN0YW50cy5tb2Rlcy5pbmNsdWRlcyhldmVudC50YXJnZXQudGV4dENvbnRlbnQpKSB7XG4gICAgICBldmVudC50YXJnZXQudGV4dENvbnRlbnQgPSBnYW1lTW9kZTtcbiAgICB9XG5cbiAgICB0aGlzLnJlc3VtZUdhbWUuc2V0Q2xhc3NlcyhhcHBTdG9yZS5nZXRTdGF0ZSgpLnRpbWUgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZCk7XG4gIH07XG5cbiAgLy8gLS0tIENMRUFOVVAgLS0tXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG5cbiAgICAvLyDRg9C00LDQu9GP0LXQvCDQstGB0LXRhSDQtNC10YLQtdC5XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoYykgPT4gYy5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLVN0YXJ0U2NyZWVuLXNjcmVlblwiLFwiY29udGFpbmVyXCI6XCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1jb250YWluZXJcIixcImRpc2FibGVkXCI6XCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1kaXNhYmxlZFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU3RhdHMubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU3RhdHMgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc3RhdHNdLFxuICAgICAgLi4ucHJvcHMsXG4gICAgfSk7XG5cbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgICAgY2xpY2s6IHRoaXMuaGFuZGxlQ2xpY2ssXG4gICAgfSk7XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIGNvbnN0IG1vZGUgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAncCcsXG4gICAgICBjb250ZW50OiBgbW9kZTogJHthcHBTdG9yZS5nZXRTdGF0ZSgpLmdhbWVNb2RlfWAsXG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgfSk7XG5cbiAgICBjb25zdCBzY29yZSA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdwJyxcbiAgICAgIGNvbnRlbnQ6IGBzY29yZTogJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnNjb3JlfWAsXG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgfSk7XG5cbiAgICBjb25zdCBzdGF0dXMgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAncCcsXG4gICAgICBjb250ZW50OiBgc3RhdHVzOiAke2FwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZVN0YXR1cyA9PT0gJ1dJTicgPyAn8J+PhicgOiAn4p2MJ31gLFxuICAgICAgcGFyZW50OiB0aGlzLFxuICAgIH0pO1xuXG4gICAgZnVuY3Rpb24gZ2V0VGltZSgpIHtcbiAgICAgIGNvbnN0IHNlY29uZHMgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLnRpbWU7XG4gICAgICBjb25zdCBtID0gU3RyaW5nKE1hdGguZmxvb3Ioc2Vjb25kcyAvIDYwKSkucGFkU3RhcnQoMiwgJzAnKTtcbiAgICAgIGNvbnN0IHMgPSBTdHJpbmcoc2Vjb25kcyAlIDYwKS5wYWRTdGFydCgyLCAnMCcpO1xuICAgICAgcmV0dXJuIGAke219OiR7c31gO1xuICAgIH1cblxuICAgIGNvbnN0IHRpbWUgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAncCcsXG4gICAgICBjb250ZW50OiBgdGltZTogJHtnZXRUaW1lKCl9YCxcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcblxuICAgIGNvbnN0IHN0ZXBzID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ3AnLFxuICAgICAgY29udGVudDogYHN0ZXBzOiAke01hdGguZmxvb3IoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zdGVwcyl9YCxcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcblxuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW21vZGUsIHNjb3JlLCBzdGF0dXMsIHRpbWUsIHN0ZXBzXSk7XG4gIH1cblxuICBoYW5kbGVDbGljaygpIHt9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMuY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuLmxlbmd0aCA9IDA7XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic3RhdHNcIjpcInNyYy1jb21wb25lbnRzLVN0YXRzLXN0YXRzXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZSBmcm9tICcuL1RpdGxlLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRpdGxlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgY2xhc3Nlczogc3R5bGVbcHJvcHMuZWxlbWVudF0sXG4gICAgICAuLi5wcm9wcyxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJoMVwiOlwic3JjLWNvbXBvbmVudHMtVGl0bGUtaDFcIixcImgyXCI6XCJzcmMtY29tcG9uZW50cy1UaXRsZS1oMlwiLFwiaDNcIjpcInNyYy1jb21wb25lbnRzLVRpdGxlLWgzXCJ9OyIsImV4cG9ydCBjb25zdCBjb25zdGFudHMgPSB7XG4gIG1vZGVzOiBbJ0NMQVNTSUMnLCAnUkFORE9NJywgJ0NIQU9USUMnXSxcbiAgY2xhc3NpY0dyaWQ6IFtcbiAgICAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5LCAxLCAxLCAxLCAyLCAxLCAzLCAxLCA0LCAxLCA1LCAxLCA2LCAxLCA3LCAxLCA4LFxuICAgIDEsIDksXG4gIF0sXG59O1xuIiwiZXhwb3J0IGRlZmF1bHQgY2xhc3MgQmFzZUNvbXBvbmVudCB7XG4gICNlbGVtZW50ID0gbnVsbDtcbiAgI2NoaWxkcmVuID0gW107XG4gICNwYXJlbnQgPSBudWxsO1xuICAjbGlzdGVuZXJzID0gW107XG5cbiAgY29uc3RydWN0b3IoeyBlbGVtZW50ID0gJ2RpdicsIG5hbWVzcGFjZSwgcGFyZW50LCAuLi5yZXN0IH0pIHtcbiAgICBpZiAoIWVsZW1lbnQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignUHJvdmlkZSBhIHZhbGlkIGBlbGVtZW50YC4nKTtcbiAgICB9XG5cbiAgICB0aGlzLmNyZWF0ZUVsZW1lbnQoZWxlbWVudCwgbmFtZXNwYWNlKTtcbiAgICBpZiAocGFyZW50KSB0aGlzLiNwYXJlbnQgPSBwYXJlbnQ7XG5cbiAgICAvLyDQkNCy0YLQvtC80LDRgtC40YfQtdGB0LrQuNC5INCy0YvQt9C+0LIgc2V0WCDQtNC70Y8gcHJvcHNcbiAgICBPYmplY3QuZW50cmllcyhyZXN0KS5mb3JFYWNoKChba2V5LCB2YWx1ZV0pID0+IHtcbiAgICAgIGNvbnN0IG1ldGhvZCA9IGBzZXQke2tleVswXS50b1VwcGVyQ2FzZSgpfSR7a2V5LnNsaWNlKDEpfWA7XG4gICAgICBpZiAodHlwZW9mIHRoaXNbbWV0aG9kXSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICB0aGlzW21ldGhvZF0odmFsdWUpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgLy8gPT09IEdFVFRFUlMgPT09XG4gIGdldCBlbGVtZW50KCkge1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG4gIGdldCBjaGlsZHJlbigpIHtcbiAgICByZXR1cm4gdGhpcy4jY2hpbGRyZW47XG4gIH1cbiAgZ2V0IHBhcmVudCgpIHtcbiAgICByZXR1cm4gdGhpcy4jcGFyZW50O1xuICB9XG4gIGdldCByb290KCkge1xuICAgIHJldHVybiB0aGlzLiNwYXJlbnQgPyB0aGlzLiNwYXJlbnQucm9vdCA6IHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ1JFQVRJT04gPT09XG4gIGNyZWF0ZUVsZW1lbnQoZWxlbWVudCwgbmFtZXNwYWNlKSB7XG4gICAgdGhpcy4jZWxlbWVudCA9IG5hbWVzcGFjZVxuICAgICAgPyBkb2N1bWVudC5jcmVhdGVFbGVtZW50TlMobmFtZXNwYWNlLCBlbGVtZW50KVxuICAgICAgOiBkb2N1bWVudC5jcmVhdGVFbGVtZW50KGVsZW1lbnQpO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgLy8gPT09IExJU1RFTkVSUyA9PT1cbiAgc2V0TGlzdGVuZXJzKGxpc3RlbmVycykge1xuICAgIGNvbnN0IGVudHJpZXMgPSBPYmplY3QuZW50cmllcyhsaXN0ZW5lcnMpO1xuICAgIGVudHJpZXMuZm9yRWFjaCgoW2V2ZW50LCBoYW5kbGVyXSkgPT4ge1xuICAgICAgdGhpcy4jZWxlbWVudD8uYWRkRXZlbnRMaXN0ZW5lcihldmVudCwgaGFuZGxlcik7XG4gICAgICB0aGlzLiNsaXN0ZW5lcnMucHVzaCh7IGV2ZW50LCBoYW5kbGVyIH0pO1xuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlTGlzdGVuZXJzKCkge1xuICAgIHRoaXMuI2xpc3RlbmVycy5mb3JFYWNoKCh7IGV2ZW50LCBoYW5kbGVyIH0pID0+XG4gICAgICB0aGlzLiNlbGVtZW50Py5yZW1vdmVFdmVudExpc3RlbmVyKGV2ZW50LCBoYW5kbGVyKVxuICAgICk7XG4gICAgdGhpcy4jbGlzdGVuZXJzID0gW107XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ0xBU1NFUyA9PT1cbiAgc2V0Q2xhc3NlcyhjbGFzc2VzKSB7XG4gICAgdGhpcy4jZWxlbWVudD8uY2xhc3NMaXN0LmFkZCguLi50aGlzLiNub3JtYWxpemVBcnJheShjbGFzc2VzKSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZW1vdmVDbGFzc2VzKGNsYXNzZXMpIHtcbiAgICB0aGlzLiNlbGVtZW50Py5jbGFzc0xpc3QucmVtb3ZlKC4uLnRoaXMuI25vcm1hbGl6ZUFycmF5KGNsYXNzZXMpKTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHRvZ2dsZUNsYXNzZXMoY2xhc3Nlcykge1xuICAgIHRoaXMuI25vcm1hbGl6ZUFycmF5KGNsYXNzZXMpLmZvckVhY2goKGNscykgPT4ge1xuICAgICAgdGhpcy4jZWxlbWVudD8uY2xhc3NMaXN0LnRvZ2dsZShjbHMpO1xuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IEFUVFJJQlVURVMgPT09XG4gIHNldEF0dHJpYnV0ZXMoYXR0cmlidXRlcykge1xuICAgIGlmICghYXR0cmlidXRlcykgcmV0dXJuIHRoaXM7XG4gICAgT2JqZWN0LmVudHJpZXMoYXR0cmlidXRlcykuZm9yRWFjaCgoW2tleSwgdmFsdWVdKSA9PiB7XG4gICAgICBpZiAodmFsdWUgPT09IGZhbHNlIHx8IHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgdGhpcy4jZWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUoa2V5KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuI2VsZW1lbnQuc2V0QXR0cmlidXRlKGtleSwgdmFsdWUpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENISUxEUkVOID09PVxuICBzZXRDaGlsZHJlbihjaGlsZHJlbikge1xuICAgIGNvbnN0IGZyYWdtZW50ID0gZG9jdW1lbnQuY3JlYXRlRG9jdW1lbnRGcmFnbWVudCgpO1xuICAgIGNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiB7XG4gICAgICBmcmFnbWVudC5hcHBlbmRDaGlsZChjaGlsZC5lbGVtZW50KTtcbiAgICAgIHRoaXMuI2NoaWxkcmVuLnB1c2goY2hpbGQpO1xuICAgICAgY2hpbGQuI3BhcmVudCA9IHRoaXM7XG4gICAgfSk7XG4gICAgdGhpcy4jZWxlbWVudC5hcHBlbmRDaGlsZChmcmFnbWVudCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICBzZXRDaGlsZChjaGlsZCkge1xuICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kKGNoaWxkLmVsZW1lbnQpO1xuICAgIHRoaXMuI2NoaWxkcmVuLnB1c2goY2hpbGQpO1xuICAgIGNoaWxkLiNwYXJlbnQgPSB0aGlzO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlQ2hpbGQoY2hpbGQpIHtcbiAgICBjb25zdCBpbmRleCA9IHRoaXMuI2NoaWxkcmVuLmluZGV4T2YoY2hpbGQpO1xuICAgIGlmIChpbmRleCAhPT0gLTEpIHtcbiAgICAgIGNoaWxkLnJlbW92ZSgpO1xuICAgICAgdGhpcy4jY2hpbGRyZW4uc3BsaWNlKGluZGV4LCAxKTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ09OVEVOVCA9PT1cbiAgc2V0Q29udGVudChjb250ZW50KSB7XG4gICAgaWYgKHR5cGVvZiBjb250ZW50ID09PSAnc3RyaW5nJyB8fCB0eXBlb2YgY29udGVudCA9PT0gJ251bWJlcicpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQudGV4dENvbnRlbnQgPSBjb250ZW50O1xuICAgIH0gZWxzZSBpZiAoY29udGVudCBpbnN0YW5jZW9mIE5vZGUpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQudGV4dENvbnRlbnQgPSAnJztcbiAgICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kQ2hpbGQoY29udGVudCk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IFNIT1JUQ1VUIFNFVFRFUlMgPT09XG4gIHNldElkKGlkKSB7XG4gICAgdGhpcy4jZWxlbWVudC5pZCA9IGlkO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFRpdGxlKHRpdGxlKSB7XG4gICAgdGhpcy4jZWxlbWVudC50aXRsZSA9IHRpdGxlO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFNyYyhzcmMpIHtcbiAgICB0aGlzLiNlbGVtZW50LnNyYyA9IHNyYztcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRIcmVmKGhyZWYpIHtcbiAgICB0aGlzLiNlbGVtZW50LmhyZWYgPSBocmVmO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFR5cGUodHlwZSkge1xuICAgIHRoaXMuI2VsZW1lbnQudHlwZSA9IHR5cGU7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0QWx0KGFsdCkge1xuICAgIHRoaXMuI2VsZW1lbnQuYWx0ID0gYWx0O1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldE5hbWUobmFtZSkge1xuICAgIHRoaXMuI2VsZW1lbnQubmFtZSA9IG5hbWU7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0UGxhY2Vob2xkZXIocCkge1xuICAgIHRoaXMuI2VsZW1lbnQucGxhY2Vob2xkZXIgPSBwO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IFNFQVJDSCA9PT1cbiAgZmluZFBhcmVudChjbGFzc05hbWUpIHtcbiAgICBsZXQgY3VycmVudCA9IHRoaXMucGFyZW50O1xuICAgIHdoaWxlIChjdXJyZW50KSB7XG4gICAgICBpZiAoY3VycmVudC5jb25zdHJ1Y3Rvci5uYW1lID09PSBjbGFzc05hbWUpIHJldHVybiBjdXJyZW50O1xuICAgICAgY3VycmVudCA9IGN1cnJlbnQucGFyZW50O1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIGZpbmRDaGlsZChjbGFzc05hbWUpIHtcbiAgICBmb3IgKGNvbnN0IGNoaWxkIG9mIHRoaXMuI2NoaWxkcmVuKSB7XG4gICAgICBpZiAoY2hpbGQuY29uc3RydWN0b3IubmFtZSA9PT0gY2xhc3NOYW1lKSByZXR1cm4gY2hpbGQ7XG4gICAgICBjb25zdCBmb3VuZCA9IGNoaWxkLmZpbmRDaGlsZChjbGFzc05hbWUpO1xuICAgICAgaWYgKGZvdW5kKSByZXR1cm4gZm91bmQ7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgLy8gPT09IExJRkVDWUNMRSA9PT1cbiAgb25Nb3VudCgpIHt9XG4gIG9uVW5tb3VudCgpIHt9XG5cbiAgcmVtb3ZlKCkge1xuICAgIC8vIDEuINCj0LTQsNC70Y/QtdC8INGB0LvRg9GI0LDRgtC10LvQuFxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG5cbiAgICAvLyAyLiDQodC90LjQvNCw0LXQvCDQv9C+0LTQv9C40YHQutC4INC+0YIgU3RvcmVcbiAgICBpZiAoQXJyYXkuaXNBcnJheSh0aGlzLnVuc3Vic2NyaWJlcykpIHtcbiAgICAgIHRoaXMudW5zdWJzY3JpYmVzLmZvckVhY2goKHUpID0+IHR5cGVvZiB1ID09PSAnZnVuY3Rpb24nICYmIHUoKSk7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gICAgfVxuXG4gICAgLy8gMy4g0KPQtNCw0LvRj9C10Lwg0LTQtdGC0LXQuSDQlNCeINGD0LTQsNC70LXQvdC40Y8gRE9NXG4gICAgY29uc3QgY2hpbGRyZW4gPSBbLi4udGhpcy5jaGlsZHJlbl07IC8vINGH0LXRgNC10Lcg0L/Rg9Cx0LvQuNGH0L3Ri9C5INCz0LXRgtGC0LXRgFxuICAgIHRoaXMuI2NoaWxkcmVuID0gW107XG4gICAgY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcblxuICAgIC8vIDQuINCV0LTQuNC90YHRgtCy0LXQvdC90YvQuSDQstGL0LfQvtCyIG9uVW5tb3VudCgpXG4gICAgdGhpcy5vblVubW91bnQ/LigpO1xuXG4gICAgLy8gNS4g0KPQtNCw0LvRj9C10LwgRE9NXG4gICAgaWYgKHRoaXMuI2VsZW1lbnQ/LnBhcmVudE5vZGUpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQucGFyZW50Tm9kZS5yZW1vdmVDaGlsZCh0aGlzLiNlbGVtZW50KTtcbiAgICB9XG5cbiAgICAvLyA2LiDQo9C00LDQu9GP0LXQvCDRgdC10LHRjyDQuNC3INGA0L7QtNC40YLQtdC70Y9cbiAgICBpZiAodGhpcy4jcGFyZW50KSB7XG4gICAgICBjb25zdCBpbmRleCA9IHRoaXMuI3BhcmVudC5jaGlsZHJlbi5pbmRleE9mKHRoaXMpO1xuICAgICAgaWYgKGluZGV4ICE9PSAtMSkge1xuICAgICAgICB0aGlzLiNwYXJlbnQuY2hpbGRyZW4uc3BsaWNlKGluZGV4LCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA3LiDQntCx0L3Rg9C70Y/QtdC8INGB0YHRi9C70LrQuFxuICAgIHRoaXMuI3BhcmVudCA9IG51bGw7XG4gICAgdGhpcy4jZWxlbWVudCA9IG51bGw7XG4gIH1cblxuICAvLyA9PT0gVklTSUJJTElUWSA9PT1cblxuICBzaG93KCkge1xuICAgIHRoaXMucmVtb3ZlQ2xhc3NlcygnaGlkZGVuJyk7XG4gICAgdGhpcy5zZXRDbGFzc2VzKCd2aXNpYmxlJyk7XG4gIH1cblxuICBoaWRlKCkge1xuICAgIHRoaXMucmVtb3ZlQ2xhc3NlcygndmlzaWJsZScpO1xuICAgIHRoaXMuc2V0Q2xhc3NlcygnaGlkZGVuJyk7XG4gIH1cblxuICB0b2dnbGUoKSB7XG4gICAgaWYgKHRoaXMuZWxlbWVudC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICB0aGlzLnNob3coKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5oaWRlKCk7XG4gICAgfVxuICB9XG5cbiAgLy8gPT09IFVUSUxTID09PVxuICAjbm9ybWFsaXplQXJyYXkodmFsdWUpIHtcbiAgICByZXR1cm4gQXJyYXkuaXNBcnJheSh2YWx1ZSkgPyB2YWx1ZSA6IFt2YWx1ZV07XG4gIH1cbn1cbiIsImV4cG9ydCBkZWZhdWx0IGNsYXNzIFN0b3JlIHtcbiAgI3N0YXRlO1xuICAjbGlzdGVuZXJzID0gbmV3IFNldCgpO1xuXG4gIGNvbnN0cnVjdG9yKGluaXRpYWxTdGF0ZSA9IHt9KSB7XG4gICAgdGhpcy4jc3RhdGUgPSBzdHJ1Y3R1cmVkQ2xvbmUoaW5pdGlhbFN0YXRlKTtcbiAgfVxuXG4gIGdldFN0YXRlKCkge1xuICAgIHJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUodGhpcy4jc3RhdGUpO1xuICB9XG5cbiAgc2V0U3RhdGUocGFydGlhbFN0YXRlLCBzaWduYWwgPSB7fSkge1xuICAgIHRoaXMuI3N0YXRlID0geyAuLi50aGlzLiNzdGF0ZSwgLi4uc3RydWN0dXJlZENsb25lKHBhcnRpYWxTdGF0ZSkgfTtcbiAgICB0aGlzLiNub3RpZnkoc2lnbmFsKTtcbiAgfVxuXG4gIHN1YnNjcmliZShsaXN0ZW5lcnMpIHtcbiAgICByZXR1cm4gbGlzdGVuZXJzLm1hcCgobGlzdGVuZXIpID0+IHtcbiAgICAgIGNvbnN0IHNpZ25hbCA9IHt9O1xuICAgICAgdGhpcy4jbGlzdGVuZXJzLmFkZChsaXN0ZW5lcik7XG4gICAgICBsaXN0ZW5lcih0aGlzLmdldFN0YXRlKCksIHNpZ25hbCk7XG4gICAgICByZXR1cm4gKCkgPT4gdGhpcy4jbGlzdGVuZXJzLmRlbGV0ZShsaXN0ZW5lcik7XG4gICAgfSk7XG4gIH1cblxuICAvLyAjbm90aWZ5KHNpZ25hbCkge1xuICAvLyAgIGZvciAoY29uc3QgbGlzdGVuZXIgb2YgdGhpcy4jbGlzdGVuZXJzKSB7XG4gIC8vICAgICB0cnkge1xuICAvLyAgICAgICBsaXN0ZW5lcih0aGlzLmdldFN0YXRlKCksIHNpZ25hbCk7XG4gIC8vICAgICB9IGNhdGNoIChlcnIpIHtcbiAgLy8gICAgICAgdGhyb3cgbmV3IEVycm9yKGVycik7XG4gIC8vICAgICB9XG4gIC8vICAgfVxuICAvLyB9XG5cbiAgI25vdGlmeShzaWduYWwpIHtcbiAgICAvLyDQv9GA0LXQstGA0LDRidCw0LXQvCBTZXQg0LIg0LzQsNGB0YHQuNCyLCDRh9GC0L7QsdGLINC40LzQtdGC0Ywg0YHRgtCw0LHQuNC70YzQvdC+ZSDQv9C10YDQtdGH0LjRgdC70LXQvdC40LVcbiAgICBbLi4udGhpcy4jbGlzdGVuZXJzXS5mb3JFYWNoKChsaXN0ZW5lcikgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgbGlzdGVuZXIodGhpcy5nZXRTdGF0ZSgpLCBzaWduYWwpO1xuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIC8vINCy0YvQstC+0LTQuNC8INC40L3RhNC+0YDQvNCw0YbQuNGOINC+INC/0YDQvtCx0LvQtdC80L3QvtC8INGB0LvRg9GI0LDRgtC10LvQtVxuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IG5hbWUgPSBsaXN0ZW5lci5uYW1lIHx8IGxpc3RlbmVyLnRvU3RyaW5nKCkuc2xpY2UoMCwgMTIwKTtcbiAgICAgICAgICBjb25zb2xlLmVycm9yKFxuICAgICAgICAgICAgJ1N0b3JlIGxpc3RlbmVyIGVycm9yIGluOicsXG4gICAgICAgICAgICBuYW1lLFxuICAgICAgICAgICAgJ1xcbnNpZ25hbDonLFxuICAgICAgICAgICAgc2lnbmFsLFxuICAgICAgICAgICAgJ1xcbmVycm9yOicsXG4gICAgICAgICAgICBlcnJcbiAgICAgICAgICApO1xuICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICBjb25zb2xlLmVycm9yKFxuICAgICAgICAgICAgJ1N0b3JlIGxpc3RlbmVyIGVycm9yIChjb3VsZCBub3Qgc3RyaW5naWZ5IGxpc3RlbmVyKS4nLFxuICAgICAgICAgICAgZXJyXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuICB9XG59XG4iLCJpbXBvcnQgU3RvcmUgZnJvbSAnLi9TdG9yZSc7XG5cbmNvbnN0IGluaXRpYWwgPSB7XG4gIGdhbWVNb2RlOiAnQ0xBU1NJQycsXG4gIHNjcmVlbjogJ1NUQVJUJyxcbiAgcHJldlNjcmVlbjogJ1NUQVJUJyxcbiAgc2F2ZUdhbWU6IHt9LFxuICB0aW1lOiAwLFxuICBzb3VuZDogJ09OJyxcbiAgdGhlbWU6ICdMSUdIVCcsXG5cbiAgZ3JpZDogW10sXG4gIHNjb3JlOiAwLFxuICBwcmV2U2NvcmU6IDAsXG5cbiAgYWRkTnVtc0xpbWl0OiAxMCxcbiAgYWRkTnVtc1VzZWQ6IDAsXG5cbiAgZXJhc2VyOiAnT0ZGJyxcbiAgZXJhc2VyTGltaXQ6IDUsXG4gIGVyYXNlclVzZWQ6IDAsXG5cbiAgaGludHM6IDAsXG5cbiAgcmV2ZXJ0Q291bnQ6IDEsXG4gIHJldmVydEdyaWQ6IFtdLFxuICByZXZlcnRTY29yZTogMCxcblxuICBzaHVmZmxlQ291bnQ6IDUsXG5cbiAgZ2FtZVN0YXR1czogJ0lOR0FNRScsXG5cbiAgc3RlcHM6IDAsXG59O1xuXG4vLyAtLS0g0J/Ri9GC0LDQtdC80YHRjyDQt9Cw0LPRgNGD0LfQuNGC0Ywg0YHQvtGF0YDQsNC90LXQvdC40LUgLS0tXG5mdW5jdGlvbiBsb2FkRnJvbUxvY2FsU3RvcmFnZSgpIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnYXBwU3RvcmUnKTtcbiAgICBpZiAoIXJhdykgcmV0dXJuIG51bGw7XG5cbiAgICBjb25zdCBkYXRhID0gSlNPTi5wYXJzZShyYXcpO1xuICAgIGlmICh0eXBlb2YgZGF0YSAhPT0gJ29iamVjdCcgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuIG51bGw7XG5cbiAgICByZXR1cm4gZGF0YTtcbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgY29uc29sZS53YXJuKCfQndC1INGD0LTQsNC70L7RgdGMINC30LDQs9GA0YPQt9C40YLRjCBsb2NhbFN0b3JhZ2UnLCBlcnIpO1xuICAgIHJldHVybiBudWxsO1xuICB9XG59XG5cbi8vIC0tLSDQktGL0LHQuNGA0LDQtdC8IGluaXRpYWwgLS0tXG5jb25zdCBzYXZlZCA9IGxvYWRGcm9tTG9jYWxTdG9yYWdlKCk7XG5jb25zdCBhcHBTdG9yZSA9IG5ldyBTdG9yZShzYXZlZCB8fCBpbml0aWFsKTtcblxuLy8gLS0tINCS0YvQsdC+0YAg0YbQstC10YLQvtCy0L7QuSDRgtC10LzRiyDQtNC70Y8g0LLRgdC10LPQviDQv9GA0LjQu9C+0LbQtdC90LjRjyAtLS1cbmRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zZXRBdHRyaWJ1dGUoJ2RhdGEtdGhlbWUnLCBhcHBTdG9yZS5nZXRTdGF0ZSgpLnRoZW1lKTtcblxuLy8gLS0tINCf0LXRgNCy0LjRh9C90LDRjyDQt9Cw0L/QuNGB0YwgLS0tXG5pZiAoIXNhdmVkKSB7XG4gIGxvY2FsU3RvcmFnZS5zZXRJdGVtKCdhcHBTdG9yZScsIEpTT04uc3RyaW5naWZ5KGFwcFN0b3JlLmdldFN0YXRlKCkpKTtcbn1cblxuZXhwb3J0IGRlZmF1bHQgYXBwU3RvcmU7XG4iLCJpbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi9hcHBTdG9yZSc7XG5pbXBvcnQgeyBhcHBSZWR1Y2VyIH0gZnJvbSAnLi9yZWR1Y2VyJztcbi8vINC00L7QsdGA0YvQuSDQstC10YfQtdGALCDRjyDQtNC40YHQv9C10YLRh9C10YAsINC00LXRgNC20LjRgtC1INC+0LHRitC10LrRgiDRgSDRgtC40L/QvtC8INC00LXQudGB0YLQstC40Y9cbmV4cG9ydCBmdW5jdGlvbiBkaXNwYXRjaChzaWduYWwpIHtcbiAgLy8geyB0eXBlOiAnU0hPV19BUFAnIH1cbiAgY29uc3QgbmV3U3RhdGUgPSBhcHBSZWR1Y2VyKGFwcFN0b3JlLmdldFN0YXRlKCksIHNpZ25hbCk7IC8vINCy0YvQt9C+0LIg0YDQtdC00Y7RgdC10YDQsCDRgSDRgtC10LrRg9GJ0LjQvCDRgdC+0YHRgtC+0Y/QvdC40LXQvCDQuCDQvtCx0YrQtdC60YLQvtC8INGC0LjQv9CwINC00LXQudGB0YLQstC40Y9cbiAgLy8g0YDQtdC00Y7RgdC10YAg0LrQvtC70LTRg9C10YIgLT4g0YHQvNC+0YDRgtC4INGA0LXQtNGO0YHQtdGAXG5cbiAgYXBwU3RvcmUuc2V0U3RhdGUobmV3U3RhdGUsIHNpZ25hbCk7IC8vINC/0YDQuNGB0LLQsNC40LLQsNC10YIg0L3QvtCy0YvQuSDQvtCx0YrQtdC60YIg0YHQvtGB0YLQvtGP0L3QvFxuICAvL9C00LDQu9C10LUg0L/RgNC+0LjRgdGF0L7QtNC40YIg0L7Qv9C+0LLQtdGJ0LXQvdC40LUg0L/QvtC00L/QuNGB0L7RgtGLXG4gIC8vINGB0LvQvtC20L3QsNCw0LDQsNCw0LBcbn1cbiIsImV4cG9ydCBmdW5jdGlvbiBhcHBSZWR1Y2VyKHN0YXRlLCBzaWduYWwpIHtcbiAgY29uc3Qgc2F2ZSA9IChzKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKCdhcHBTdG9yZScsIEpTT04uc3RyaW5naWZ5KHMpKTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBjb25zb2xlLndhcm4oJ0xTIFNBVkUgRVJST1I6JywgZSk7XG4gICAgfVxuICAgIHJldHVybiBzO1xuICB9O1xuXG4gIGNvbnN0IHsgdHlwZSB9ID0gc2lnbmFsO1xuXG4gIC8vIC0tLSDQndCw0LLQuNCz0LDRhtC40Y8g0L/QviDRjdC60YDQsNC90LDQvCAtLS1cbiAgaWYgKHR5cGUuc3RhcnRzV2l0aCgnc2NyZWVuXycpKSB7XG4gICAgcmV0dXJuIHNhdmUoe1xuICAgICAgLi4uc3RhdGUsXG4gICAgICBwcmV2U2NyZWVuOiBzdGF0ZS5zY3JlZW4sXG4gICAgICBzY3JlZW46IHR5cGUuc3BsaXQoJ18nKS5hdCgtMSksXG4gICAgfSk7XG4gIH1cblxuICAvLyAtLS0g0KHQvNC10L3QsCDRgNC10LbQuNC80LAgLS0tXG4gIGlmICh0eXBlLnN0YXJ0c1dpdGgoJ2dhbWVNb2RlXycpKSB7XG4gICAgcmV0dXJuIHNhdmUoe1xuICAgICAgLi4uc3RhdGUsXG4gICAgICBnYW1lTW9kZTogdHlwZS5zcGxpdCgnXycpWzFdLFxuICAgICAgZ3JpZDogW10sXG4gICAgfSk7XG4gIH1cblxuICBzd2l0Y2ggKHR5cGUpIHtcbiAgICAvLyAtLS0g0KLQsNC50LzQtdGAIC0tLVxuICAgIGNhc2UgJ3RpbWVyX1RJQ0snOlxuICAgICAgcmV0dXJuIHNhdmUoeyAuLi5zdGF0ZSwgdGltZTogc3RhdGUudGltZSArIDEgfSk7XG5cbiAgICBjYXNlICd0aW1lcl9SRVNFVCc6XG4gICAgICByZXR1cm4gc2F2ZSh7IC4uLnN0YXRlLCB0aW1lOiAwIH0pO1xuXG4gICAgLy8gLS0tINCh0LHRgNC+0YHRiyAtLS1cbiAgICBjYXNlICdwcmV2U2NyZWVuX1JFU0VUJzpcbiAgICAgIHJldHVybiBzYXZlKHsgLi4uc3RhdGUsIHByZXZTY3JlZW46IHNpZ25hbC5wcmV2U2NyZWVuIH0pO1xuXG4gICAgY2FzZSAnc3RlcHNfUkVTRVQnOlxuICAgICAgcmV0dXJuIHNhdmUoeyAuLi5zdGF0ZSwgc3RlcHM6IDAgfSk7XG5cbiAgICBjYXNlICdyZXZlcnRfUkVTRVQnOlxuICAgICAgcmV0dXJuIHNhdmUoeyByZXZlcnRDb3VudDogMSwgcmV2ZXJ0R3JpZDogW10sIHJldmVydFNjb3JlOiAwLCAuLi5zdGF0ZSB9KTtcblxuICAgIGNhc2UgJ3Njb3JlX1JFU0VUJzpcbiAgICAgIHJldHVybiBzYXZlKHsgLi4uc3RhdGUsIHNjb3JlOiAwIH0pO1xuXG4gICAgY2FzZSAnZ2FtZVN0YXR1c19SRVNFVCc6XG4gICAgICByZXR1cm4gc2F2ZSh7IC4uLnN0YXRlLCBnYW1lU3RhdHVzOiAnSU5HQU1FJyB9KTtcblxuICAgIGNhc2UgJ2FkZE51bXNfUkVTRVQnOlxuICAgICAgcmV0dXJuIHNhdmUoeyAuLi5zdGF0ZSwgYWRkTnVtc1VzZWQ6IDAgfSk7XG5cbiAgICBjYXNlICdlcmFzZXJfUkVTRVQnOlxuICAgICAgcmV0dXJuIHNhdmUoeyAuLi5zdGF0ZSwgZXJhc2VyVXNlZDogMCB9KTtcblxuICAgIGNhc2UgJ3NodWZmbGVfUkVTRVQnOlxuICAgICAgcmV0dXJuIHNhdmUoeyAuLi5zdGF0ZSwgc2h1ZmZsZUNvdW50OiA1IH0pO1xuXG4gICAgY2FzZSAnZ3JpZF9SRVNFVCc6XG4gICAgICByZXR1cm4gc2F2ZSh7IC4uLnN0YXRlLCBncmlkOiBbXSB9KTtcblxuICAgIC8vIC0tLSDQotC+0LPQs9C70YsgLS0tXG4gICAgY2FzZSAnc291bmRfVE9HR0xFJzpcbiAgICAgIHJldHVybiBzYXZlKHsgLi4uc3RhdGUsIHNvdW5kOiBzdGF0ZS5zb3VuZCA9PT0gJ09OJyA/ICdPRkYnIDogJ09OJyB9KTtcblxuICAgIGNhc2UgJ2VyYXNlcl9UT0dHTEUnOlxuICAgICAgcmV0dXJuIHNhdmUoeyAuLi5zdGF0ZSwgZXJhc2VyOiBzdGF0ZS5lcmFzZXIgPT09ICdPTicgPyAnT0ZGJyA6ICdPTicgfSk7XG5cbiAgICBjYXNlICd0aGVtZV9UT0dHTEUnOlxuICAgICAgcmV0dXJuIHNhdmUoe1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgdGhlbWU6IHN0YXRlLnRoZW1lID09PSAnTElHSFQnID8gJ0RBUksnIDogJ0xJR0hUJyxcbiAgICAgIH0pO1xuXG4gICAgLy8gLS0tINCg0LDQsdC+0YLQsCDRgSDQs9GA0LjQtNC+0LwgLS0tXG4gICAgY2FzZSAnZ3JpZF9DUkVBVEUnOlxuICAgIGNhc2UgJ2dyaWRfVVBEQVRFJzoge1xuICAgICAgcmV0dXJuIHNhdmUoe1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgZ3JpZDogWy4uLnNpZ25hbC5ncmlkXSxcbiAgICAgICAgYWRkTnVtc1VzZWQ6IHNpZ25hbC5hZGROdW1zVXNlZCA/PyBzdGF0ZS5hZGROdW1zVXNlZCxcbiAgICAgICAgcmV2ZXJ0Q291bnQ6IHR5cGUgPT09ICdncmlkX1VQREFURScgPyAxIDogc3RhdGUucmV2ZXJ0Q291bnQsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyAtLS0g0J7RgdC90L7QstC90LDRjyDQu9C+0LPQuNC60LAg0LjQs9GA0YsgLS0tXG4gICAgY2FzZSAndXBkYXRlX0dBTUVTVEFURSc6IHtcbiAgICAgIGNvbnN0IHByZXZTY29yZSA9IHN0YXRlLnNjb3JlO1xuICAgICAgY29uc3QgbmV3U2NvcmUgPSBzaWduYWwubmV3U3RhdGUuc2NvcmU7XG5cbiAgICAgIHJldHVybiBzYXZlKHtcbiAgICAgICAgLi4uc3RydWN0dXJlZENsb25lKHNpZ25hbC5uZXdTdGF0ZSksXG4gICAgICAgIHJldmVydEdyaWQ6XG4gICAgICAgICAgbmV3U2NvcmUgPiBwcmV2U2NvcmVcbiAgICAgICAgICAgID8gWy4uLnN0YXRlLmdyaWRdXG4gICAgICAgICAgICA6IFsuLi4oc3RhdGUucmV2ZXJ0R3JpZCB8fCBbXSldLFxuICAgICAgICByZXZlcnRTY29yZTogcHJldlNjb3JlLFxuICAgICAgICBzdGVwczogKHN0YXRlLnN0ZXBzICs9IDAuNSksXG4gICAgICB9KTtcbiAgICB9XG4gICAgLy8gLS0tINCj0YHQu9C+0LLQuNGPINC/0L7QsdC10LTRiyDQuCDQv9C+0YDQsNC20LXQvdC40Y8gLS0tXG5cbiAgICBjYXNlICdnYW1lU3RhdHVzX1dJTic6XG4gICAgICByZXR1cm4gc2F2ZSh7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICBnYW1lU3RhdHVzOiAnV0lOJyxcbiAgICAgIH0pO1xuXG4gICAgY2FzZSAnZ2FtZVN0YXR1c19MT1NFJzpcbiAgICAgIHJldHVybiBzYXZlKHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIGdhbWVTdGF0dXM6ICdMT1NFJyxcbiAgICAgIH0pO1xuXG4gICAgLy8gLS0tINCY0L3RgdGC0YDRg9C80LXQvdGC0YsgLS0tXG4gICAgY2FzZSAnRVJBU0VSX1VTRSc6XG4gICAgICBpZiAoc3RhdGUuZXJhc2VyVXNlZCA+PSBzdGF0ZS5lcmFzZXJMaW1pdCkgcmV0dXJuIHN0YXRlO1xuICAgICAgcmV0dXJuIHNhdmUoeyAuLi5zdGF0ZSwgZXJhc2VyVXNlZDogc3RhdGUuZXJhc2VyVXNlZCArIDEgfSk7XG5cbiAgICBjYXNlICdyZXZlcnRfVVNFJzpcbiAgICAgIHJldHVybiBzYXZlKHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIHJldmVydENvdW50OiAwLFxuICAgICAgICBncmlkOiBbLi4uc3RhdGUucmV2ZXJ0R3JpZF0sXG4gICAgICAgIHNjb3JlOiBzdGF0ZS5yZXZlcnRTY29yZSxcbiAgICAgIH0pO1xuXG4gICAgY2FzZSAnc2h1ZmZsZV9VU0UnOlxuICAgICAgcmV0dXJuIHNhdmUoeyAuLi5zdGF0ZSwgc2h1ZmZsZUNvdW50OiBzdGF0ZS5zaHVmZmxlQ291bnQgLSAxIH0pO1xuXG4gICAgLy8gLS0tINCh0L7RhdGA0LDQvdC10L3QuNC1INC40LPRgNGLINCy0YDRg9GH0L3Rg9GOIC0tLVxuICAgIGNhc2UgJ3NhdmVfR0FNRSc6XG4gICAgICByZXR1cm4gc2F2ZSh7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICBzYXZlR2FtZTogc3RydWN0dXJlZENsb25lKHN0YXRlKSxcbiAgICAgIH0pO1xuXG4gICAgY2FzZSAnY29udGludWVfR0FNRSc6XG4gICAgICByZXR1cm4gc2F2ZSh7XG4gICAgICAgIC4uLnN0cnVjdHVyZWRDbG9uZShzdGF0ZS5zYXZlR2FtZSksXG4gICAgICAgIHNhdmVHYW1lOiBzdHJ1Y3R1cmVkQ2xvbmUoc3RhdGUuc2F2ZUdhbWUpLFxuICAgICAgICBzb3VuZDogc3RhdGUuc291bmQsXG4gICAgICAgIHRoZW1lOiBzdGF0ZS50aGVtZSxcbiAgICAgIH0pO1xuXG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiBzdGF0ZTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiY29uc3QgQ09MUyA9IDk7XG5cbmV4cG9ydCBmdW5jdGlvbiBjb3VudFBhaXJzKGdyaWQpIHtcbiAgY29uc3QgcGFpcnMgPSBbXTtcblxuICBmb3IgKGxldCBpID0gMDsgaSA8IGdyaWQubGVuZ3RoOyBpKyspIHtcbiAgICBjb25zdCBmaXJzdCA9IGdyaWRbaV07XG4gICAgaWYgKCFmaXJzdC5hY3RpdmUgfHwgZmlyc3QudmFsdWUgPT09ICcnKSBjb250aW51ZTtcblxuICAgIGZvciAobGV0IGogPSBpICsgMTsgaiA8IGdyaWQubGVuZ3RoOyBqKyspIHtcbiAgICAgIGNvbnN0IHNlY29uZCA9IGdyaWRbal07XG4gICAgICBpZiAoIXNlY29uZC5hY3RpdmUgfHwgc2Vjb25kLnZhbHVlID09PSAnJykgY29udGludWU7XG5cbiAgICAgIGlmICghaXNQYXRoQ2xlYXIoZ3JpZCwgaSwgaikpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBpc1BhaXIgPVxuICAgICAgICBmaXJzdC52YWx1ZSA9PT0gc2Vjb25kLnZhbHVlIHx8XG4gICAgICAgIGZpcnN0LnZhbHVlICsgc2Vjb25kLnZhbHVlID09PSAxMCB8fFxuICAgICAgICAoZmlyc3QudmFsdWUgPT09IDUgJiYgc2Vjb25kLnZhbHVlID09PSA1KTtcblxuICAgICAgaWYgKGlzUGFpcikgcGFpcnMucHVzaChbaSwgal0pO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBwYWlycztcbn1cblxuLy8g0L/RgNC+0LLQtdGA0LrQsCDQv9GA0Y/QvNC+0LPQviDQv9GD0YLQuCDQvNC10LbQtNGDINC40L3QtNC10LrRgdCw0LzQuFxuZnVuY3Rpb24gaXNQYXRoQ2xlYXIoZ3JpZCwgaWR4QSwgaWR4Qikge1xuICBjb25zdCBtaW5JZHggPSBNYXRoLm1pbihpZHhBLCBpZHhCKTtcbiAgY29uc3QgbWF4SWR4ID0gTWF0aC5tYXgoaWR4QSwgaWR4Qik7XG5cbiAgY29uc3QgY29sQSA9IGlkeEEgJSBDT0xTO1xuICBjb25zdCBjb2xCID0gaWR4QiAlIENPTFM7XG5cbiAgLy8g0JPQvtGA0LjQt9C+0L3RgtCw0LvRjDog0LjQvdC00LXQutGB0Ysg0LzQtdC20LTRgyBtaW4g0LggbWF4XG4gIGlmIChjb2xBICE9PSBjb2xCKSB7XG4gICAgZm9yIChsZXQgaSA9IG1pbklkeCArIDE7IGkgPCBtYXhJZHg7IGkrKykge1xuICAgICAgaWYgKGdyaWRbaV0/LnZhbHVlICE9PSAnJykgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIC8vINCS0LXRgNGC0LjQutCw0LvRjDog0Y3Qu9C10LzQtdC90YLRiyDQsiDQutC+0LvQvtC90LrQtVxuICBpZiAoY29sQSA9PT0gY29sQikge1xuICAgIGZvciAobGV0IGkgPSBtaW5JZHggKyBDT0xTOyBpIDwgbWF4SWR4OyBpICs9IENPTFMpIHtcbiAgICAgIGlmIChncmlkW2ldPy52YWx1ZSAhPT0gJycpIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICByZXR1cm4gZmFsc2U7XG59XG4iLCJpbXBvcnQgeyBjb25zdGFudHMgfSBmcm9tICdAL2NvbnN0YW50cy9nYW1lQ29uc3RhbnRzJztcbmltcG9ydCBnZXRSYW5kb21JbnQgZnJvbSAnQC91dGlscy9nZXRSYW5kb21JbnQnO1xuaW1wb3J0IHNodWZmbGVBcnJheSBmcm9tICdAL3V0aWxzL3NodWZmbGVBcnJheSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnQC9jb3JlL2FwcFN0b3JlJztcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gY3JlYXRlR3JpZCgpIHtcbiAgY29uc3QgeyBnYW1lTW9kZSB9ID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcbiAgY29uc3QgYmFzZSA9IGNvbnN0YW50cy5jbGFzc2ljR3JpZDtcbiAgY29uc3QgYXJyID0ge1xuICAgIENMQVNTSUM6IGJhc2UsXG4gICAgUkFORE9NOiBzaHVmZmxlQXJyYXkoYmFzZSksXG4gICAgQ0hBT1RJQzogQXJyYXkuZnJvbSh7IGxlbmd0aDogMjcgfSwgKCkgPT4gZ2V0UmFuZG9tSW50KDEsIDkpKSxcbiAgfVtnYW1lTW9kZV07XG5cbiAgcmV0dXJuIGFyci5tYXAoKHZhbHVlLCBpZCkgPT4gKHsgaWQsIHZhbHVlLCBzZWxlY3RlZDogZmFsc2UsIGFjdGl2ZTogdHJ1ZSB9KSk7XG59XG4iLCJpbXBvcnQgc2VsZWN0U291bmQgZnJvbSAnLi4vYXNzZXRzL3NvdW5kcy9zZWxlY3QubXAzJztcbmltcG9ydCBkZXNlbGVjdFNvdW5kIGZyb20gJy4uL2Fzc2V0cy9zb3VuZHMvZGVzZWxlY3QubXAzJztcbmltcG9ydCBzdWNjZXNzU291bmQgZnJvbSAnLi4vYXNzZXRzL3NvdW5kcy9zdWNjZXNzLm1wMyc7XG5cbmNvbnN0IENPTFMgPSA5OyAvLyDRiNC40YDQuNC90LAg0LPRgNC40LTQsCDQtNC70Y8g0LLQtdGA0YLQuNC60LDQu9GM0L3QvtC5INC/0YDQvtCy0LXRgNC60LhcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gZ2FtZUxvZ2ljKGV2ZW50LCBzdGF0ZSkge1xuICBjb25zdCBjZWxsRWwgPSBldmVudC50YXJnZXQ7XG4gIGNvbnN0IGNlbGxJZCA9IGNlbGxFbD8uZGF0YXNldD8uaWQ7XG4gIGlmIChjZWxsSWQgPT0gbnVsbCkgcmV0dXJuIHN0YXRlO1xuXG4gIGNvbnN0IGNlbGwgPSBzdGF0ZS5ncmlkLmZpbmQoKGMpID0+IFN0cmluZyhjLmlkKSA9PT0gU3RyaW5nKGNlbGxJZCkpO1xuICBpZiAoIWNlbGwgfHwgIWNlbGwuYWN0aXZlKSByZXR1cm4gc3RhdGU7XG5cbiAgaGFuZGxlU2VsZWN0aW9uKHN0YXRlLCBjZWxsKTtcbiAgcmV0dXJuIHN0YXRlO1xufVxuXG5mdW5jdGlvbiBoYW5kbGVTZWxlY3Rpb24oc3RhdGUsIGNlbGwpIHtcbiAgY29uc3QgZmlyc3RTZWxlY3RlZCA9IHN0YXRlLmdyaWQuZmluZCgoYykgPT4gYy5zZWxlY3RlZCAmJiBjICE9PSBjZWxsKTtcblxuICBpZiAoIWZpcnN0U2VsZWN0ZWQgfHwgY2VsbC5zZWxlY3RlZCkge1xuICAgIGNlbGwuc2VsZWN0ZWQgPyBkZXNlbGVjdENlbGwoc3RhdGUsIGNlbGwpIDogc2VsZWN0Q2VsbChzdGF0ZSwgY2VsbCk7XG4gIH0gZWxzZSB7XG4gICAgY2hlY2tQYWlyKHN0YXRlLCBmaXJzdFNlbGVjdGVkLCBjZWxsLCBzdGF0ZSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gc2VsZWN0Q2VsbChzdGF0ZSwgY2VsbCkge1xuICBjZWxsLnNlbGVjdGVkID0gdHJ1ZTtcbiAgcGxheVNvdW5kKHN0YXRlLCBzZWxlY3RTb3VuZCk7XG59XG5cbmZ1bmN0aW9uIGRlc2VsZWN0Q2VsbChzdGF0ZSwgY2VsbCkge1xuICBjZWxsLnNlbGVjdGVkID0gZmFsc2U7XG4gIHBsYXlTb3VuZChzdGF0ZSwgZGVzZWxlY3RTb3VuZCk7XG59XG5cbmZ1bmN0aW9uIHBsYXlTb3VuZChzdGF0ZSwgc291bmRGaWxlKSB7XG4gIGlmIChzdGF0ZS5zb3VuZCA9PT0gJ09OJykge1xuICAgIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvKHNvdW5kRmlsZSk7XG4gICAgYXVkaW8ucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgfVxufVxuXG5mdW5jdGlvbiBjaGVja1BhaXIoc3RhdGUsIGZpcnN0LCBzZWNvbmQpIHtcbiAgY29uc3QgZmlyc3RJZHggPSBzdGF0ZS5ncmlkLmluZGV4T2YoZmlyc3QpO1xuICBjb25zdCBzZWNvbmRJZHggPSBzdGF0ZS5ncmlkLmluZGV4T2Yoc2Vjb25kKTtcblxuICBpZiAoIWlzUGF0aENsZWFyKHN0YXRlLmdyaWQsIGZpcnN0SWR4LCBzZWNvbmRJZHgpKSB7XG4gICAgW2ZpcnN0LCBzZWNvbmRdLmZvckVhY2goKGMpID0+IChjLnNlbGVjdGVkID0gZmFsc2UpKTtcbiAgICBwbGF5U291bmQoc3RhdGUsIGRlc2VsZWN0U291bmQpO1xuICAgIHJldHVybjtcbiAgfVxuXG4gIGNvbnN0IGlzUGFpciA9XG4gICAgZmlyc3QudmFsdWUgPT09IHNlY29uZC52YWx1ZSB8fFxuICAgIGZpcnN0LnZhbHVlICsgc2Vjb25kLnZhbHVlID09PSAxMCB8fFxuICAgIChmaXJzdC52YWx1ZSA9PT0gNSAmJiBzZWNvbmQudmFsdWUgPT09IDUpO1xuXG4gIGlmIChpc1BhaXIpIHtcbiAgICBbZmlyc3QsIHNlY29uZF0uZm9yRWFjaCgoYykgPT4ge1xuICAgICAgYy52YWx1ZSA9ICcnO1xuICAgICAgYy5zZWxlY3RlZCA9IGZhbHNlO1xuICAgICAgYy5hY3RpdmUgPSBmYWxzZTtcbiAgICB9KTtcblxuICAgIGlmIChmaXJzdC52YWx1ZSA9PT0gNSAmJiBzZWNvbmQudmFsdWUgPT09IDUpIHN0YXRlLnNjb3JlICs9IDM7XG4gICAgZWxzZSBpZiAoZmlyc3QudmFsdWUgKyBzZWNvbmQudmFsdWUgPT09IDEwKSBzdGF0ZS5zY29yZSArPSAyO1xuICAgIGVsc2Ugc3RhdGUuc2NvcmUgKz0gMTsgLy8xXG5cbiAgICBwbGF5U291bmQoc3RhdGUsIHN1Y2Nlc3NTb3VuZCk7XG4gIH0gZWxzZSB7XG4gICAgW2ZpcnN0LCBzZWNvbmRdLmZvckVhY2goKGMpID0+IChjLnNlbGVjdGVkID0gZmFsc2UpKTtcbiAgICBwbGF5U291bmQoc3RhdGUsIGRlc2VsZWN0U291bmQpO1xuICB9XG59XG5cbi8vINC/0YDQvtCy0LXRgNC60LAg0L/RgNGP0LzQvtCz0L4g0L/Rg9GC0Lgg0LzQtdC20LTRgyDQuNC90LTQtdC60YHQsNC80LhcbmZ1bmN0aW9uIGlzUGF0aENsZWFyKGdyaWQsIGlkeEEsIGlkeEIpIHtcbiAgY29uc3QgbWluSWR4ID0gTWF0aC5taW4oaWR4QSwgaWR4Qik7XG4gIGNvbnN0IG1heElkeCA9IE1hdGgubWF4KGlkeEEsIGlkeEIpO1xuXG4gIGNvbnN0IGNvbEEgPSBpZHhBICUgQ09MUztcbiAgY29uc3QgY29sQiA9IGlkeEIgJSBDT0xTO1xuXG4gIC8vINCT0L7RgNC40LfQvtC90YLQsNC70Yw6INC70Y7QsdC+0Lkg0LjQvdC00LXQutGBINC80LXQttC00YMgbWluINC4IG1heFxuICBpZiAoY29sQSAhPT0gY29sQikge1xuICAgIGZvciAobGV0IGkgPSBtaW5JZHggKyAxOyBpIDwgbWF4SWR4OyBpKyspIHtcbiAgICAgIGlmIChncmlkW2ldPy52YWx1ZSAhPT0gJycpIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICAvLyDQktC10YDRgtC40LrQsNC70Yw6INGC0LUg0LbQtSDQuNC90LTQtdC60YHRiyDQv9C+INC60L7Qu9C+0L3QutC1XG4gIGlmIChjb2xBID09PSBjb2xCKSB7XG4gICAgZm9yIChsZXQgaSA9IG1pbklkeCArIENPTFM7IGkgPCBtYXhJZHg7IGkgKz0gQ09MUykge1xuICAgICAgaWYgKGdyaWRbaV0/LnZhbHVlICE9PSAnJykgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHJldHVybiBmYWxzZTsgLy8g0LTQuNCw0LPQvtC90LDQu9C4INC90LUg0YHRh9C40YLQsNC10Lxcbn1cbiIsIi8qKlxuICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YHQu9GD0YfQsNC50L3QvtC1INGG0LXQu9C+0LUg0YfQuNGB0LvQviDQsiDQtNC40LDQv9Cw0LfQvtC90LUgW21pbiwgbWF4XSDQstC60LvRjtGH0LjRgtC10LvRjNC90L4uXG4gKiBAcGFyYW0ge251bWJlcn0gbWluIC0g0J3QuNC20L3Rj9GPINCz0YDQsNC90LjRhtCwICjQstC60LvRjtGH0LjRgtC10LvRjNC90L4pXG4gKiBAcGFyYW0ge251bWJlcn0gbWF4IC0g0JLQtdGA0YXQvdGP0Y8g0LPRgNCw0L3QuNGG0LAgKNCy0LrQu9GO0YfQuNGC0LXQu9GM0L3QvilcbiAqIEByZXR1cm5zIHtudW1iZXJ9INCh0LvRg9GH0LDQudC90L7QtSDRhtC10LvQvtC1INGH0LjRgdC70L5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gZ2V0UmFuZG9tSW50KG1pbiwgbWF4KSB7XG4gIGNvbnN0IGxvd2VyID0gTWF0aC5jZWlsKG1pbik7XG4gIGNvbnN0IHVwcGVyID0gTWF0aC5mbG9vcihtYXgpO1xuICByZXR1cm4gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogKHVwcGVyIC0gbG93ZXIgKyAxKSkgKyBsb3dlcjtcbn1cbiIsImV4cG9ydCBmdW5jdGlvbiBzaG93SW50cm9Nb2RhbCgpIHtcbiAgaWYgKGxvY2FsU3RvcmFnZS5nZXRJdGVtKCdpbnRyb01vZGFsQWNjZXB0ZWQnKSA9PT0gJ1lFUycpIHJldHVybjtcblxuICBjb25zdCBvdmVybGF5ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gIG92ZXJsYXkuc3R5bGUucG9zaXRpb24gPSAnZml4ZWQnO1xuICBvdmVybGF5LnN0eWxlLnRvcCA9IDA7XG4gIG92ZXJsYXkuc3R5bGUubGVmdCA9IDA7XG4gIG92ZXJsYXkuc3R5bGUud2lkdGggPSAnMTAwdncnO1xuICBvdmVybGF5LnN0eWxlLmhlaWdodCA9ICcxMDB2aCc7XG4gIG92ZXJsYXkuc3R5bGUuYmFja2dyb3VuZCA9ICdyZ2JhKDAsIDAsIDAsIDAuMzUpJztcbiAgb3ZlcmxheS5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnO1xuICBvdmVybGF5LnN0eWxlLmFsaWduSXRlbXMgPSAnY2VudGVyJztcbiAgb3ZlcmxheS5zdHlsZS5qdXN0aWZ5Q29udGVudCA9ICdjZW50ZXInO1xuICBvdmVybGF5LnN0eWxlLnpJbmRleCA9IDk5OTk7XG4gIG92ZXJsYXkuc3R5bGUub3BhY2l0eSA9ICcwJztcbiAgb3ZlcmxheS5zdHlsZS50cmFuc2l0aW9uID0gJ29wYWNpdHkgMC4yNXMgZWFzZSc7XG5cbiAgY29uc3QgbW9kYWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgbW9kYWwuc3R5bGUuZm9udEZhbWlseSA9IGAnQ2luemVsJywgJ1JvYm90bycsIFZlcmRhbmEsIHNhbnMtc2VyaWZgO1xuICBtb2RhbC5zdHlsZS5iYWNrZ3JvdW5kID0gJyNmZmYnO1xuICBtb2RhbC5zdHlsZS5jb2xvciA9ICcjMDAwJztcbiAgbW9kYWwuc3R5bGUucGFkZGluZyA9ICcyOHB4IDMycHgnO1xuICBtb2RhbC5zdHlsZS5ib3JkZXIgPSAnMXB4IHNvbGlkIGJsYWNrJztcblxuICBtb2RhbC5zdHlsZS5tYXhXaWR0aCA9ICc0MjBweCc7XG4gIG1vZGFsLnN0eWxlLndpZHRoID0gJzkwJSc7XG4gIG1vZGFsLnN0eWxlLnRyYW5zZm9ybSA9ICdzY2FsZSgwLjkpJztcbiAgbW9kYWwuc3R5bGUudHJhbnNpdGlvbiA9ICd0cmFuc2Zvcm0gMC4yNXMgZWFzZSc7XG5cbiAgbW9kYWwuaW5uZXJIVE1MID0gYFxuICAgIDxoMiBzdHlsZT1cIlxuICAgICAgbWFyZ2luOiAwIDAgMTRweCAwO1xuICAgICAgZm9udC1zaXplOiAyMnB4O1xuICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICBcIj7Qo9C/0YEuLi48L2gyPlxuXG4gICAgPHAgc3R5bGU9XCJtYXJnaW46IDAgMCAxNHB4IDA7IGZvbnQtc2l6ZTogMTZweDsgbGluZS1oZWlnaHQ6IDEuNDU7XCI+XG4gICAgICDQldGB0LvQuCDQstGLINGN0YLQviDRh9C40YLQsNC10YLQtSwg0YLQviwg0YHQutC+0YDQtdC5INCy0YHQtdCz0L4sINGPINC90LUg0YPRgdC/0LXQuyDRgNC10LDQu9C40LfQvtCy0LDRgtGMOlxuICAgIDwvcD5cblxuICAgIDx1bCBzdHlsZT1cIlxuICAgICAgbWFyZ2luOiAwIDAgMTZweCAxOHB4O1xuICAgICAgcGFkZGluZzogMDtcbiAgICAgIGZvbnQtc2l6ZTogMTZweDtcbiAgICAgIGxpbmUtaGVpZ2h0OiAxLjQ1O1xuICAgIFwiPlxuICAgICAgPGxpPiAtINCj0YHQu9C+0LLQuNGPINC/0L7QsdC10LTRiyDinJQ8L2xpPlxuICAgICAgPGxpPiAtINCj0YHQu9C+0LLQuNGPINC/0L7RgNCw0LbQtdC90LjRjyDinJQ8L2xpPlxuICAgICAgPGxpPiAtINCi0LDQsdC70LjRhtCwINGA0LXQutC+0YDQtNC+0LIg4p2MPC9saT5cbiAgICA8L3VsPlxuXG4gICAgPHAgc3R5bGU9XCJtYXJnaW46IDAgMCAyMnB4IDA7IGZvbnQtc2l6ZTogMTZweDsgbGluZS1oZWlnaHQ6IDEuNDU7XCI+XG4gICAgICDQkdGD0LTRgyDQv9GA0LjQt9C90LDRgtC10LvQtdC9LCDQtdGB0LvQuCDQtNCw0LTQuNGC0LUg0LzQvdC1INC10YnRkSDQv9Cw0YDRgyDQtNC90LXQuS4g0KHQv9Cw0YHQuNCx0L4hXG4gICAgPC9wPlxuXG4gICAgPGJ1dHRvbiBpZD1cIm1vZGFsLW9rLWJ0blwiIHN0eWxlPVwiXG4gICAgICB3aWR0aDogMTAwJTtcbiAgICAgIHBhZGRpbmc6IDEycHggMDtcbiAgICAgIGJvcmRlcjogbm9uZTtcbiAgICAgIGZvbnQtc2l6ZTogMTZweDtcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgICBjdXJzb3I6IHBvaW50ZXI7XG5cbiAgICAgIGJhY2tncm91bmQ6ICMwMDA7ICAgICAvKiDRgtGR0LzQvdCw0Y8g0LrQvdC+0L/QutCwICovXG4gICAgICBjb2xvcjogI2ZmZjsgICAgICAgICAgLyog0YHQstC10YLQu9GL0Lkg0YLQtdC60YHRgiAqL1xuXG5cbiAgICAgIHRyYW5zaXRpb246IHRyYW5zZm9ybSAwLjE1cyBlYXNlLCBvcGFjaXR5IDAuMnMgZWFzZTtcbiAgICBcIj7QryDQv9C+0LTRg9C80LDRji4uLjwvYnV0dG9uPlxuICBgO1xuXG4gIG92ZXJsYXkuYXBwZW5kQ2hpbGQobW9kYWwpO1xuICBkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKG92ZXJsYXkpO1xuXG4gIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB7XG4gICAgb3ZlcmxheS5zdHlsZS5vcGFjaXR5ID0gJzEnO1xuICAgIG1vZGFsLnN0eWxlLnRyYW5zZm9ybSA9ICdzY2FsZSgxKSc7XG4gIH0pO1xuXG4gIG1vZGFsLnF1ZXJ5U2VsZWN0b3IoJyNtb2RhbC1vay1idG4nKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSgnaW50cm9Nb2RhbEFjY2VwdGVkJywgJ1lFUycpO1xuXG4gICAgbW9kYWwuc3R5bGUudHJhbnNmb3JtID0gJ3NjYWxlKDAuODUpJztcbiAgICBvdmVybGF5LnN0eWxlLm9wYWNpdHkgPSAnMCc7XG5cbiAgICBzZXRUaW1lb3V0KCgpID0+IG92ZXJsYXkucmVtb3ZlKCksIDIzMCk7XG4gIH0pO1xufVxuIiwiLyoqXG4gKiDQn9C10YDQtdC80LXRiNC40LLQsNC10YIg0LzQsNGB0YHQuNCyINC/0L4g0LDQu9Cz0L7RgNC40YLQvNGDINCk0LjRiNC10YDQsOKAk9CZ0LXRgtGB0LAuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHNodWZmbGVBcnJheShhcnJheSkge1xuICBjb25zdCByZXN1bHQgPSBbLi4uYXJyYXldO1xuICBmb3IgKGxldCBpID0gcmVzdWx0Lmxlbmd0aCAtIDE7IGkgPiAwOyBpLS0pIHtcbiAgICBjb25zdCBqID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogKGkgKyAxKSk7XG4gICAgW3Jlc3VsdFtpXSwgcmVzdWx0W2pdXSA9IFtyZXN1bHRbal0sIHJlc3VsdFtpXV07XG4gIH1cbiAgcmV0dXJuIHJlc3VsdDtcbn1cbiIsImV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHNodWZmbGVHcmlkVmFsdWVzKGdyaWQpIHtcbiAgLy8g0JHQtdGA0ZHQvCDRgtC+0LvRjNC60L4g0LfQvdCw0YfQtdC90LjRjywg0LrQvtGC0L7RgNGL0LUg0J3QlSDQv9GD0YHRgtGL0LVcbiAgY29uc3QgdmFsdWVzID0gZ3JpZC5tYXAoKGNlbGwpID0+IGNlbGwudmFsdWUpLmZpbHRlcigodikgPT4gdiAhPT0gJycpO1xuXG4gIC8vINCf0LXRgNC10LzQtdGI0LjQstCw0LXQvCDRjdGC0Lgg0LfQvdCw0YfQtdC90LjRj1xuICBmb3IgKGxldCBpID0gdmFsdWVzLmxlbmd0aCAtIDE7IGkgPiAwOyBpLS0pIHtcbiAgICBjb25zdCBqID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogKGkgKyAxKSk7XG4gICAgW3ZhbHVlc1tpXSwgdmFsdWVzW2pdXSA9IFt2YWx1ZXNbal0sIHZhbHVlc1tpXV07XG4gIH1cblxuICAvLyDQodC+0LHQuNGA0LDQtdC8INC90L7QstGL0LkgZ3JpZCxcbiAgLy8g0LLQvtC30LLRgNCw0YnQsNGPINC/0YPRgdGC0YvQtSDRgdGC0YDQvtC60Lgg0L3QsCDRgdGC0LDRgNGL0LUg0LzQtdGB0YLQsFxuICAvLyDQsCDQstGB0LUg0L7RgdGC0LDQu9GM0L3Ri9C1IOKAlCDQt9Cw0LzQtdC90Y/RjyDQv9C10YDQtdC80LXRiNCw0L3QvdGL0LzQuCDQt9C90LDRh9C10L3QuNGP0LzQuFxuICBsZXQgaW5kZXggPSAwO1xuICBjb25zdCByZXN1bHQgPSBncmlkLm1hcCgoY2VsbCkgPT4ge1xuICAgIGlmIChjZWxsLnZhbHVlID09PSAnJykge1xuICAgICAgcmV0dXJuIHsgLi4uY2VsbCB9OyAvLyDQv9GD0YHRgtC+0Lkg4oCUINC+0YHRgtCw0LLQu9GP0LXQvCDQutCw0Log0LXRgdGC0YxcbiAgICB9XG5cbiAgICBjb25zdCBuZXdWYWx1ZSA9IHZhbHVlc1tpbmRleF07XG4gICAgaW5kZXggKz0gMTtcblxuICAgIHJldHVybiB7XG4gICAgICAuLi5jZWxsLFxuICAgICAgdmFsdWU6IG5ld1ZhbHVlLFxuICAgIH07XG4gIH0pO1xuXG4gIHJldHVybiByZXN1bHQ7XG59XG4iLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5nID0gKGZ1bmN0aW9uKCkge1xuXHRpZiAodHlwZW9mIGdsb2JhbFRoaXMgPT09ICdvYmplY3QnKSByZXR1cm4gZ2xvYmFsVGhpcztcblx0dHJ5IHtcblx0XHRyZXR1cm4gdGhpcyB8fCBuZXcgRnVuY3Rpb24oJ3JldHVybiB0aGlzJykoKTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdGlmICh0eXBlb2Ygd2luZG93ID09PSAnb2JqZWN0JykgcmV0dXJuIHdpbmRvdztcblx0fVxufSkoKTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwidmFyIHNjcmlwdFVybDtcbmlmIChfX3dlYnBhY2tfcmVxdWlyZV9fLmcuaW1wb3J0U2NyaXB0cykgc2NyaXB0VXJsID0gX193ZWJwYWNrX3JlcXVpcmVfXy5nLmxvY2F0aW9uICsgXCJcIjtcbnZhciBkb2N1bWVudCA9IF9fd2VicGFja19yZXF1aXJlX18uZy5kb2N1bWVudDtcbmlmICghc2NyaXB0VXJsICYmIGRvY3VtZW50KSB7XG5cdGlmIChkb2N1bWVudC5jdXJyZW50U2NyaXB0ICYmIGRvY3VtZW50LmN1cnJlbnRTY3JpcHQudGFnTmFtZS50b1VwcGVyQ2FzZSgpID09PSAnU0NSSVBUJylcblx0XHRzY3JpcHRVcmwgPSBkb2N1bWVudC5jdXJyZW50U2NyaXB0LnNyYztcblx0aWYgKCFzY3JpcHRVcmwpIHtcblx0XHR2YXIgc2NyaXB0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRzQnlUYWdOYW1lKFwic2NyaXB0XCIpO1xuXHRcdGlmKHNjcmlwdHMubGVuZ3RoKSB7XG5cdFx0XHR2YXIgaSA9IHNjcmlwdHMubGVuZ3RoIC0gMTtcblx0XHRcdHdoaWxlIChpID4gLTEgJiYgKCFzY3JpcHRVcmwgfHwgIS9eaHR0cChzPyk6Ly50ZXN0KHNjcmlwdFVybCkpKSBzY3JpcHRVcmwgPSBzY3JpcHRzW2ktLV0uc3JjO1xuXHRcdH1cblx0fVxufVxuLy8gV2hlbiBzdXBwb3J0aW5nIGJyb3dzZXJzIHdoZXJlIGFuIGF1dG9tYXRpYyBwdWJsaWNQYXRoIGlzIG5vdCBzdXBwb3J0ZWQgeW91IG11c3Qgc3BlY2lmeSBhbiBvdXRwdXQucHVibGljUGF0aCBtYW51YWxseSB2aWEgY29uZmlndXJhdGlvblxuLy8gb3IgcGFzcyBhbiBlbXB0eSBzdHJpbmcgKFwiXCIpIGFuZCBzZXQgdGhlIF9fd2VicGFja19wdWJsaWNfcGF0aF9fIHZhcmlhYmxlIGZyb20geW91ciBjb2RlIHRvIHVzZSB5b3VyIG93biBsb2dpYy5cbmlmICghc2NyaXB0VXJsKSB0aHJvdyBuZXcgRXJyb3IoXCJBdXRvbWF0aWMgcHVibGljUGF0aCBpcyBub3Qgc3VwcG9ydGVkIGluIHRoaXMgYnJvd3NlclwiKTtcbnNjcmlwdFVybCA9IHNjcmlwdFVybC5yZXBsYWNlKC9eYmxvYjovLCBcIlwiKS5yZXBsYWNlKC8jLiokLywgXCJcIikucmVwbGFjZSgvXFw/LiokLywgXCJcIikucmVwbGFjZSgvXFwvW15cXC9dKyQvLCBcIi9cIik7XG5fX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBzY3JpcHRVcmw7IiwiaW1wb3J0IEFwcCBmcm9tICdAL2NvbXBvbmVudHMvQXBwL0FwcCc7XG5pbXBvcnQgeyBzaG93SW50cm9Nb2RhbCB9IGZyb20gJy4vdXRpbHMvc2hvd0ludHJvTW9kYWwnOyAvLyDRg9Cx0YDQsNGC0YxcblxuY29uc3QgYXBwID0gbmV3IEFwcCgpO1xuZG9jdW1lbnQuYm9keS5hcHBlbmQoYXBwLmVsZW1lbnQpO1xuXG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignbG9hZCcsICgpID0+IHtcbiAgc2hvd0ludHJvTW9kYWwoKTsgLy8g0YPQsdGA0LDRgtGMXG4gIGFwcC5zaG93KCk7XG59KTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==