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
      'Reset',
      'SaveGame',
      'ContinueIngame',
      'ContinueMenu',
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
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/dispatcher */ "./src/core/dispatcher.js");
/* harmony import */ var _assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/assets/sounds/panel-click.mp3 */ "./src/assets/sounds/panel-click.mp3");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/appStore */ "./src/core/appStore.js");






class Continue extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Continue_module__WEBPACK_IMPORTED_MODULE_1__["default"].continue],
      content: 'Continue',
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

    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `continue_GAME`, from: 'ContinueIngame' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `screen_GAME`, from: 'ResumeGameBtn'});
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: 'prevScreen_RESET', from: 'Reset', prevScreen: 'START' });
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

  handleClick() {
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_4__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_3__);
      click.play();
    }

    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `shuffle_RESET`, from: 'Reset' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `addNums_RESET`, from: 'Reset' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `revert_RESET`, from: 'Reset' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `score_RESET`, from: 'Reset' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `timer_RESET`, from: 'Reset' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `eraser_RESET`, from: 'Reset' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `grid_RESET`, from: 'Reset' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: `screen_GAME`, from: 'NewGameBtn' });
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: 'prevScreen_RESET', from: 'Reset', prevScreen: 'START' });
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
    case 'prevScreen_RESET':
      return { ...state, prevScreen: signal.prevScreen };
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

    case 'save_GAME':
      return {
        ...state,
        saveGame: structuredClone(state),
        sound: state.sound,
        theme: state.theme,
      };

    case 'continue_GAME':
      return {
        ...structuredClone(state.saveGame),
        saveGame: structuredClone(state.saveGame),
        sound: state.sound,
        theme: state.theme,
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFpbi5mMDY2OTQ1MS5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBdUM7QUFDTTtBQUNJOztBQUVjO0FBQ2I7QUFDWTtBQUNIOztBQUV6QjtBQUNUOztBQUVWLGtCQUFrQiwyREFBYTtBQUM5QztBQUNBO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixtREFBTTtBQUN0QixLQUFLOztBQUVMOztBQUVBLHdCQUF3QixzREFBUTtBQUNoQztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxjQUFjLFNBQVMsRUFBRSxzREFBUTtBQUNqQztBQUNBLFFBQVEsMERBQVEsR0FBRyw2Q0FBNkM7QUFDaEU7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esd0NBQXdDLGNBQWM7O0FBRXREO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQSw2QkFBNkIsUUFBUSxJQUFJLE9BQU8sSUFBSTtBQUNwRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLG9CQUFvQiwyRUFBVztBQUMvQjs7QUFFQSw0QkFBNEIsUUFBUSxJQUFJLE9BQU8sSUFBSTtBQUNuRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLG9CQUFvQiw4REFBVTtBQUM5Qjs7QUFFQSxnQ0FBZ0MsUUFBUSxJQUFJLE9BQU8sSUFBSTtBQUN2RDtBQUNBOztBQUVBLG9CQUFvQixzRUFBYztBQUNsQzs7QUFFQSwrQkFBK0IsUUFBUSxJQUFJLE9BQU8sSUFBSTtBQUN0RDs7QUFFQSxvQkFBb0Isb0VBQWE7QUFDakM7QUFDQTs7Ozs7Ozs7Ozs7Ozs7O0FDcElBO0FBQ0EsaUVBQWUsQ0FBQywrQkFBK0IsRTs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0RFO0FBQ2Q7QUFDYztBQUNOO0FBQ21COztBQUUvQyxtQkFBbUIsMkRBQWE7QUFDL0M7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLG9EQUFNO0FBQ3RCO0FBQ0Esb0JBQW9CLHdCQUF3QjtBQUM1QztBQUNBLEtBQUs7O0FBRUw7O0FBRUE7QUFDQTtBQUNBLEtBQUs7QUFDTDs7QUFFQTtBQUNBLFFBQVEsc0RBQVE7QUFDaEIsOEJBQThCLDJEQUFlO0FBQzdDO0FBQ0E7O0FBRUEsdUJBQXVCLHNEQUFROztBQUUvQixJQUFJLDBEQUFRO0FBQ1osc0JBQXNCLHlDQUF5QztBQUMvRDtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7Ozs7Ozs7Ozs7Ozs7OztBQ3JDQTtBQUNBLGlFQUFlLENBQUMsa0NBQWtDLEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNERDtBQUNmO0FBQ2U7QUFDTTtBQUNPOztBQUUvQyxrQkFBa0IsMkRBQWE7QUFDOUM7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLG1EQUFNO0FBQ3RCO0FBQ0E7QUFDQTtBQUNBLEtBQUs7O0FBRUw7O0FBRUE7QUFDQSwrQkFBK0IsMkRBQWE7QUFDNUM7QUFDQTtBQUNBLFFBQVEsc0RBQVEsMkJBQTJCLHNEQUFRO0FBQ25ELGVBQWUsbURBQU07QUFDckI7QUFDQSxLQUFLOztBQUVMOztBQUVBOztBQUVBO0FBQ0E7QUFDQSxNQUFNLHNEQUFRLDJCQUEyQixzREFBUTtBQUNqRDs7QUFFQTtBQUNBLHdCQUF3QixzREFBUTs7QUFFaEM7QUFDQSx3QkFBd0IsK0JBQStCO0FBQ3ZEOztBQUVBO0FBQ0E7O0FBRUE7QUFDQSxNQUFNLHNEQUFRLDJCQUEyQixzREFBUTtBQUNqRCxVQUFVLHNEQUFRO0FBQ2xCLFVBQVUsc0RBQVE7O0FBRWxCLElBQUksMERBQVEsR0FBRyxxREFBcUQ7O0FBRXBFO0FBQ0EsTUFBTSxzREFBUSwyQkFBMkIsc0RBQVE7QUFDakQ7O0FBRUEsUUFBUSxzREFBUTtBQUNoQiw4QkFBOEIsMkRBQWU7QUFDN0M7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQSxZQUFZLGlCQUFpQixFQUFFLHNEQUFROztBQUV2QztBQUNBO0FBQ0E7O0FBRUE7O0FBRUE7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7O0FBRUw7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxLQUFLOztBQUVMO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQSxtQ0FBbUMsTUFBTTtBQUN6QztBQUNBO0FBQ0EsTUFBTSxzREFBUSwyQkFBMkIsc0RBQVE7QUFDakQ7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7O0FDM0lBO0FBQ0EsaUVBQWUsQ0FBQyxnSEFBZ0gsRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDRC9FO0FBQ1A7QUFDUDtBQUNFO0FBQ0g7QUFDTTtBQUNBOztBQUV6QiwwQkFBMEIsMkRBQWE7QUFDdEQ7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLDJEQUFNO0FBQ3RCO0FBQ0EsS0FBSzs7QUFFTCxrQ0FBa0M7QUFDbEM7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSwyQkFBMkIsZ0RBQVUsR0FBRyxjQUFjO0FBQ3RELHVCQUF1QixzREFBTSxHQUFHLGNBQWM7QUFDOUMsc0JBQXNCLG9EQUFLLEdBQUcsY0FBYztBQUM1Qyx3QkFBd0Isd0RBQU8sR0FBRyxjQUFjO0FBQ2hELHdCQUF3Qix3REFBTyxHQUFHLGNBQWM7O0FBRWhEOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7OztBQzFDQTtBQUNBLGlFQUFlLENBQUMsc0RBQXNELEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNEckI7QUFDWjtBQUNZO0FBQ007QUFDTzs7QUFFL0MscUJBQXFCLDJEQUFhO0FBQ2pEO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixzREFBTTtBQUN0QjtBQUNBO0FBQ0EsS0FBSzs7QUFFTDs7QUFFQTtBQUNBLCtCQUErQiwyREFBYTtBQUM1QztBQUNBLGVBQWUsc0RBQVEsMEJBQTBCLHNEQUFRO0FBQ3pELGVBQWUsc0RBQU07QUFDckI7QUFDQSxLQUFLO0FBQ0w7QUFDQTs7QUFFQTtBQUNBLE1BQU0sc0RBQVEsMEJBQTBCLHNEQUFRO0FBQ2hEOztBQUVBO0FBQ0Esd0JBQXdCLHNEQUFROztBQUVoQztBQUNBLHdCQUF3Qix1Q0FBdUM7QUFDL0Q7O0FBRUE7QUFDQSxRQUFRLHNEQUFRO0FBQ2hCLDhCQUE4QiwyREFBZTtBQUM3QztBQUNBOztBQUVBLGtCQUFrQixzREFBUTs7QUFFMUI7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxJQUFJLDBEQUFRLEdBQUcsdUNBQXVDO0FBQ3REOztBQUVBLHFDQUFxQyxRQUFRO0FBQzdDOztBQUVBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsUUFBUSxzREFBUSwwQkFBMEIsc0RBQVE7QUFDbEQ7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7O0FDdEdBO0FBQ0EsaUVBQWUsQ0FBQyw0SEFBNEgsRTs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0QzRjtBQUNEO0FBQ1Q7QUFDSDtBQUMwQjs7QUFFL0Msb0JBQW9CLDJEQUFhO0FBQ2hEO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixxREFBTTtBQUN0QjtBQUNBO0FBQ0EsS0FBSzs7QUFFTDtBQUNBOztBQUVBO0FBQ0E7QUFDQSxLQUFLOztBQUVMO0FBQ0EsK0JBQStCLDJEQUFhO0FBQzVDO0FBQ0EsZUFBZSxzREFBUTtBQUN2QixlQUFlLHFEQUFNO0FBQ3JCO0FBQ0EsS0FBSztBQUNMO0FBQ0E7O0FBRUE7QUFDQSx3QkFBd0Isc0RBQVE7QUFDaEM7O0FBRUE7QUFDQTs7QUFFQSxrQkFBa0IsNkRBQVUsQ0FBQyxzREFBUTtBQUNyQzs7QUFFQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0EsWUFBWSxzREFBUTtBQUNwQixrQ0FBa0MsMkRBQWU7QUFDakQ7QUFDQTtBQUNBO0FBQ0E7QUFDQSxPQUFPOztBQUVQO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQSxLQUFLOztBQUVMO0FBQ0E7O0FBRUE7QUFDQTtBQUNBLEtBQUs7QUFDTDs7QUFFQSxpQ0FBaUMsY0FBYztBQUMvQztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsbUJBQW1CLHNEQUFRO0FBQzNCLG9CQUFvQiw2REFBVTtBQUM5Qjs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7O0FDeEdBO0FBQ0EsaUVBQWUsQ0FBQyx3SEFBd0gsRTs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0R2RjtBQUNYO0FBQ0M7QUFDTTtBQUNpQjs7QUFFL0Msc0JBQXNCLDJEQUFhO0FBQ2xEO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQix1REFBTTtBQUN0QjtBQUNBO0FBQ0EsS0FBSzs7QUFFTDtBQUNBOztBQUVBO0FBQ0E7QUFDQSxLQUFLOztBQUVMO0FBQ0Esd0JBQXdCLDJEQUFhO0FBQ3JDO0FBQ0EsaUJBQWlCLHNEQUFRO0FBQ3pCLGlCQUFpQix1REFBTTtBQUN2QjtBQUNBLE9BQU87QUFDUDs7QUFFQSxrQkFBa0Isc0RBQVE7QUFDMUI7QUFDQTs7QUFFQSx3QkFBd0Isc0RBQVE7QUFDaEM7O0FBRUE7QUFDQSxRQUFRLHNEQUFRO0FBQ2hCLDhCQUE4QiwyREFBZTtBQUM3QztBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsSUFBSSwwREFBUSxHQUFHLHlEQUF5RDtBQUN4RTtBQUNBOztBQUVBLDRCQUE0QixRQUFRO0FBQ3BDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxvQkFBb0Isc0RBQVE7QUFDNUI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxRQUFRO0FBQ1I7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUM3RUE7QUFDQSxpRUFBZSxDQUFDLGdJQUFnSSxFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDRC9GO0FBQ1g7QUFDQztBQUNNO0FBQ2lCOztBQUUvQyxzQkFBc0IsMkRBQWE7QUFDbEQ7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLHVEQUFNO0FBQ3RCO0FBQ0E7QUFDQSxLQUFLOztBQUVMO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsS0FBSzs7QUFFTDtBQUNBLHFCQUFxQiwyREFBYTtBQUNsQztBQUNBLGVBQWUsc0RBQVE7QUFDdkIsZUFBZSx1REFBTTtBQUNyQjtBQUNBLEtBQUs7O0FBRUw7QUFDQTs7QUFFQTtBQUNBLFFBQVEsc0RBQVE7QUFDaEI7QUFDQTtBQUNBOztBQUVBO0FBQ0EsUUFBUSxzREFBUTtBQUNoQiw4QkFBOEIsMkRBQWU7QUFDN0M7QUFDQTtBQUNBO0FBQ0EsUUFBUSxzREFBUTs7QUFFaEI7QUFDQSxJQUFJLDBEQUFRLEdBQUcsNERBQTREOztBQUUzRTtBQUNBLGtCQUFrQixzREFBUTtBQUMxQjs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUNsRUE7QUFDQSxpRUFBZSxDQUFDLGdJQUFnSSxFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDRC9GO0FBQ1Y7QUFDTTtBQUNpQjtBQUN2Qjs7QUFFeEIsdUJBQXVCLDJEQUFhO0FBQ25EO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQix3REFBTTtBQUN0QjtBQUNBO0FBQ0EsS0FBSzs7QUFFTDs7QUFFQTs7QUFFQTtBQUNBO0FBQ0EsS0FBSztBQUNMOztBQUVBO0FBQ0EsUUFBUSxzREFBUTtBQUNoQiw4QkFBOEIsMkRBQWU7QUFDN0M7QUFDQTs7QUFFQSxJQUFJLDBEQUFRLEdBQUcsK0NBQStDO0FBQzlELElBQUksMERBQVEsR0FBRywyQ0FBMkM7QUFDMUQsSUFBSSwwREFBUSxHQUFHLDhEQUE4RDtBQUM3RTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7O0FDM0NBO0FBQ0EsaUVBQWUsQ0FBQyxzRUFBc0UsRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNEckM7QUFDTjtBQUNBO0FBQ0E7QUFDVDtBQUNTOztBQUU1QiwyQkFBMkIsMkRBQWE7QUFDdkQ7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLDREQUFNO0FBQ3RCO0FBQ0EsS0FBSzs7QUFFTDtBQUNBOztBQUVBO0FBQ0E7QUFDQSxVQUFVLDBEQUFRLEdBQUcsY0FBYztBQUNuQyxVQUFVLDBEQUFRLEdBQUcsY0FBYztBQUNuQyxVQUFVLG9EQUFLLEdBQUcsY0FBYztBQUNoQyxVQUFVLDBEQUFRLEdBQUcsY0FBYztBQUNuQztBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7OztBQzFCQTtBQUNBLGlFQUFlLENBQUMsdURBQXVELEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNEdEI7QUFDYjtBQUNTO0FBQ2lCO0FBQ3ZCOztBQUV4QixvQkFBb0IsMkRBQWE7QUFDaEQ7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLHFEQUFNO0FBQ3RCO0FBQ0E7QUFDQSxLQUFLOztBQUVMOztBQUVBOztBQUVBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7O0FBRUE7QUFDQSxRQUFRLHNEQUFRO0FBQ2hCLDhCQUE4QiwyREFBZTtBQUM3QztBQUNBOztBQUVBLElBQUksMERBQVEsR0FBRyxzQ0FBc0M7QUFDckQsSUFBSSwwREFBUSxHQUFHLHNDQUFzQztBQUNyRCxJQUFJLDBEQUFRLEdBQUcscUNBQXFDO0FBQ3BELElBQUksMERBQVEsR0FBRyxvQ0FBb0M7QUFDbkQsSUFBSSwwREFBUSxHQUFHLG9DQUFvQztBQUNuRCxJQUFJLDBEQUFRLEdBQUcscUNBQXFDO0FBQ3BELElBQUksMERBQVEsR0FBRyxtQ0FBbUM7QUFDbEQsSUFBSSwwREFBUSxHQUFHLHlDQUF5QztBQUN4RCxJQUFJLDBEQUFRLEdBQUcsOERBQThEO0FBQzdFOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUNqREE7QUFDQSxpRUFBZSxDQUFDLDZEQUE2RCxFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDRDVCO0FBQ1Y7QUFDTTtBQUNpQjtBQUN2Qjs7QUFFeEIsdUJBQXVCLDJEQUFhO0FBQ25EO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQix3REFBTTtBQUN0QjtBQUNBO0FBQ0EsS0FBSzs7QUFFTDs7QUFFQTs7QUFFQTtBQUNBO0FBQ0EsS0FBSztBQUNMOztBQUVBO0FBQ0EsUUFBUSxzREFBUTtBQUNoQiw4QkFBOEIsMkRBQWU7QUFDN0M7QUFDQTs7QUFFQSxJQUFJLDBEQUFRLEdBQUcseURBQXlEO0FBQ3hFOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUN6Q0E7QUFDQSxpRUFBZSxDQUFDLDhEQUE4RCxFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDRDdCO0FBQ1Y7QUFDZ0I7QUFDTztBQUN2Qjs7QUFFeEIsdUJBQXVCLDJEQUFhO0FBQ25EO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQix3REFBTTtBQUN0QjtBQUNBLG9CQUFvQix3QkFBd0I7QUFDNUM7QUFDQSxLQUFLOztBQUVMOztBQUVBOztBQUVBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7O0FBRUE7QUFDQSxRQUFRLHNEQUFRO0FBQ2hCLDhCQUE4QiwyREFBZTtBQUM3QztBQUNBO0FBQ0EsSUFBSSwwREFBUSxHQUFHLHdEQUF3RDtBQUN2RTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7O0FDekNBO0FBQ0EsaUVBQWUsQ0FBQyxzRUFBc0UsRTs7Ozs7Ozs7Ozs7Ozs7OztBQ0RyQztBQUNkOztBQUVwQixtQkFBbUIsMkRBQWE7QUFDL0M7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLG9EQUFNO0FBQ3RCO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTs7Ozs7Ozs7Ozs7Ozs7O0FDWkE7QUFDQSxpRUFBZSxDQUFDLHNEQUFzRCxFOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0RyQjtBQUNWO0FBQ2E7QUFDckI7QUFDb0I7QUFDTDtBQUNHO0FBQ0s7QUFDVzs7QUFFbEQsdUJBQXVCLDJEQUFhO0FBQ25EO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQix3REFBTTtBQUN0QjtBQUNBO0FBQ0E7QUFDQSxjQUFjLHNEQUFRO0FBQ3RCO0FBQ0EsWUFBWSwwREFBUTtBQUNwQjtBQUNBO0FBQ0E7QUFDQTtBQUNBLGFBQWE7QUFDYjtBQUNBLFlBQVk7QUFDWjtBQUNBO0FBQ0EsU0FBUztBQUNULE9BQU87QUFDUCxLQUFLOztBQUVMLHdCQUF3QixzREFBUTtBQUNoQztBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUEsK0JBQStCLFFBQVE7QUFDdkM7QUFDQTtBQUNBO0FBQ0EsbUJBQW1CLG9FQUFpQjtBQUNwQztBQUNBLE1BQU0sMERBQVE7QUFDZDtBQUNBO0FBQ0E7QUFDQTtBQUNBLE9BQU87QUFDUDtBQUNBO0FBQ0E7QUFDQSxPQUFPO0FBQ1A7QUFDQTs7QUFFQSw4QkFBOEIsUUFBUTtBQUN0QztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsTUFBTSwwREFBUTtBQUNkO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsT0FBTztBQUNQO0FBQ0E7QUFDQTtBQUNBLE9BQU87QUFDUDtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLGtCQUFrQixzREFBUTtBQUMxQjtBQUNBLHFDQUFxQyxzREFBUSxtQkFBbUIsNkRBQVU7QUFDMUU7QUFDQSxJQUFJLDBEQUFRO0FBQ1o7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7O0FBRUE7QUFDQTtBQUNBLGtCQUFrQixxQkFBcUI7QUFDdkMseUJBQXlCLGtEQUFJLEdBQUcsY0FBYztBQUM5QztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsT0FBTztBQUNQO0FBQ0Esa0JBQWtCLHlDQUF5QztBQUMzRDs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxXQUFXLDREQUFTLFFBQVEsc0RBQVE7QUFDcEM7O0FBRUEsOEJBQThCLE1BQU07QUFDcEMscUJBQXFCO0FBQ3JCOztBQUVBOztBQUVBLFlBQVksT0FBTztBQUNuQiw0Q0FBNEM7O0FBRTVDO0FBQ0E7QUFDQSx5QkFBeUI7QUFDekI7O0FBRUE7QUFDQTtBQUNBLFFBQVE7QUFDUjtBQUNBOztBQUVBO0FBQ0E7QUFDQSxRQUFRO0FBQ1I7QUFDQTtBQUNBLEtBQUs7QUFDTDs7QUFFQSwrQkFBK0Isb0JBQW9CO0FBQ25EO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHlCQUF5QixrREFBSSxHQUFHLGNBQWM7QUFDOUM7QUFDQTtBQUNBOztBQUVBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxVQUFVO0FBQ1Y7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsOEJBQThCOztBQUU5QjtBQUNBLGlCQUFpQixzREFBUTtBQUN6QjtBQUNBLDZCQUE2Qjs7QUFFN0IsUUFBUSxzREFBUTtBQUNoQiw4QkFBOEIsd0RBQVU7QUFDeEMsaUNBQWlDO0FBQ2pDOztBQUVBO0FBQ0E7QUFDQTs7QUFFQSxJQUFJLDBEQUFRO0FBQ1o7QUFDQTtBQUNBLEtBQUs7O0FBRUwsSUFBSSwwREFBUTtBQUNaO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7OztBQ3JPQTtBQUNBLGlFQUFlLENBQUMsaURBQWlELEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0RoQjtBQUNSO0FBQ1c7QUFDRztBQUNUO0FBQ0g7QUFDWDs7QUFFakIseUJBQXlCLDJEQUFhO0FBQ3JEO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQiwwREFBTTtBQUN0QjtBQUNBLEtBQUs7O0FBRUw7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQSxVQUFVLDREQUFTLEdBQUcsY0FBYztBQUNwQyxVQUFVLGtFQUFZLEdBQUcsY0FBYztBQUN2QyxVQUFVLGdFQUFXLEdBQUcsY0FBYztBQUN0QyxVQUFVLDBEQUFRLEdBQUcsY0FBYztBQUNuQyxVQUFVLGtEQUFJLEdBQUcsY0FBYztBQUMvQjtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7OztBQ3BDQTtBQUNBLGlFQUFlLENBQUMsNENBQTRDLEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNEWDtBQUNUO0FBQ1Q7QUFDSTtBQUNEOztBQUVuQix3QkFBd0IsMkRBQWE7QUFDcEQ7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLHlEQUFNO0FBQ3RCO0FBQ0EsS0FBSzs7QUFFTDtBQUNBOztBQUVBO0FBQ0E7QUFDQSxVQUFVLGtEQUFJLEdBQUcsY0FBYztBQUMvQixVQUFVLG9EQUFNLEdBQUcsY0FBYztBQUNqQyxVQUFVLG9EQUFLLEdBQUcsY0FBYztBQUNoQztBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7OztBQ3hCQTtBQUNBLGlFQUFlLENBQUMsb0RBQW9ELEU7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDRG5CO0FBQ2Q7QUFDYzs7QUFFbEMsbUJBQW1CLDJEQUFhO0FBQy9DO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixvREFBTTtBQUN0QixlQUFlLHNEQUFRO0FBQ3ZCO0FBQ0EsS0FBSztBQUNMO0FBQ0E7Ozs7Ozs7Ozs7Ozs7OztBQ2JBO0FBQ0EsaUVBQWUsQ0FBQyx1REFBdUQsRTs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNEdEI7QUFDYjtBQUNhOztBQUVsQyxvQkFBb0IsMkRBQWE7QUFDaEQ7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLHFEQUFNO0FBQ3RCLGtCQUFrQixzREFBUSxrQkFBa0I7QUFDNUM7QUFDQSxLQUFLOztBQUVMLHdCQUF3QixzREFBUTtBQUNoQzs7QUFFQSwrQkFBK0IsTUFBTTtBQUNyQztBQUNBLHVCQUF1QixzREFBUSxrQkFBa0I7QUFDakQ7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7OztBQ3hCQTtBQUNBLGlFQUFlLENBQUMsNERBQTRELEU7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0QzQjtBQUNiO0FBQ2E7QUFDTTs7QUFFeEMsb0JBQW9CLDJEQUFhO0FBQ2hEO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixxREFBTTtBQUN0QjtBQUNBO0FBQ0EsS0FBSzs7QUFFTCx3QkFBd0Isc0RBQVE7O0FBRWhDLFlBQVksbUJBQW1CLEVBQUUsc0RBQVE7QUFDekM7QUFDQTtBQUNBOztBQUVBO0FBQ0EsWUFBWSxtQkFBbUI7QUFDL0I7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLCtCQUErQjtBQUMvQjtBQUNBO0FBQ0EsdUJBQXVCLEVBQUUsR0FBRyxFQUFFO0FBQzlCOztBQUVBO0FBQ0E7QUFDQTtBQUNBLE1BQU0sMERBQVEsR0FBRywwQ0FBMEM7QUFDM0QsS0FBSztBQUNMOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxNQUFNO0FBQ047QUFDQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7O0FDNURBO0FBQ0EsaUVBQWUsQ0FBQywwREFBMEQsRTs7Ozs7Ozs7Ozs7Ozs7OztBQ0R6QjtBQUNMOztBQUU3Qiw0QkFBNEIsMkRBQWE7QUFDeEQ7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLDZEQUFNO0FBQ3RCO0FBQ0EsS0FBSzs7QUFFTCwyQ0FBMkMsY0FBYztBQUN6RDtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUNiQTtBQUNBLGlFQUFlLENBQUMsK0NBQStDLEU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0RkO0FBQ2Q7QUFDYztBQUNKO0FBQ2I7QUFDVztBQUNrQjs7QUFFOUMsNkJBQTZCLDJEQUFhO0FBQ3pEO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQiw4REFBTTtBQUN0QjtBQUNBLEtBQUs7O0FBRUwsd0JBQXdCLHNEQUFRO0FBQ2hDO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0EsMEJBQTBCLDJEQUFhO0FBQ3ZDO0FBQ0E7QUFDQSxlQUFlLDhEQUFNO0FBQ3JCLEtBQUs7O0FBRUwsc0JBQXNCLG9EQUFLO0FBQzNCO0FBQ0EseUJBQXlCLHNEQUFRLGtCQUFrQjtBQUNuRDtBQUNBO0FBQ0E7QUFDQSxVQUFVLDBEQUFRO0FBQ2xCO0FBQ0E7QUFDQTtBQUNBLFdBQVc7QUFDWCxjQUFjLHNEQUFRO0FBQ3RCLG9DQUFvQywyREFBYztBQUNsRDtBQUNBO0FBQ0EsU0FBUztBQUNULE9BQU87QUFDUCxLQUFLOztBQUVMLHNCQUFzQixvREFBSztBQUMzQjtBQUNBLHlCQUF5QixzREFBUSxrQkFBa0I7QUFDbkQ7QUFDQTtBQUNBO0FBQ0EsY0FBYyxzREFBUTtBQUN0QixvQ0FBb0MsMkRBQWM7QUFDbEQ7QUFDQTtBQUNBLFVBQVUsMERBQVE7QUFDbEI7QUFDQTtBQUNBO0FBQ0EsV0FBVztBQUNYLFNBQVM7QUFDVCxPQUFPO0FBQ1AsS0FBSzs7QUFFTDtBQUNBO0FBQ0EsVUFBVSxrREFBSSxHQUFHLGNBQWM7QUFDL0I7QUFDQTs7QUFFQSx5QkFBeUIsY0FBYyxJQUFJO0FBQzNDO0FBQ0EsMkNBQTJDLHNEQUFRLGtCQUFrQjtBQUNyRTtBQUNBOztBQUVBLHlCQUF5QixjQUFjLElBQUk7QUFDM0M7QUFDQSwyQ0FBMkMsc0RBQVEsa0JBQWtCO0FBQ3JFO0FBQ0E7QUFDQTtBQUNBLFFBQVE7QUFDUjtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7O0FDaEdBO0FBQ0EsaUVBQWUsQ0FBQyxzR0FBc0csRTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDRHJFO0FBQ2Q7QUFDTztBQUNDO0FBQ007QUFDUztBQUNHOztBQUU5QywwQkFBMEIsMkRBQWE7QUFDdEQ7QUFDQTtBQUNBO0FBQ0E7QUFDQSxnQkFBZ0IsMkRBQU07QUFDdEIsS0FBSzs7QUFFTDtBQUNBLHdCQUF3QixzREFBUTs7QUFFaEM7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSwwQkFBMEIsMkRBQWE7QUFDdkM7QUFDQSxlQUFlLDJEQUFNO0FBQ3JCLEtBQUs7O0FBRUwsc0JBQXNCLG9EQUFLO0FBQzNCO0FBQ0E7QUFDQTtBQUNBLEtBQUs7O0FBRUwscUJBQXFCLDJEQUFhO0FBQ2xDO0FBQ0E7QUFDQSxvQkFBb0Isa0JBQWtCO0FBQ3RDO0FBQ0E7QUFDQSxLQUFLOztBQUVMOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBLDBCQUEwQiwyREFBYTtBQUN2QztBQUNBLGVBQWUsMkRBQU07QUFDckIsS0FBSzs7QUFFTDtBQUNBLDBCQUEwQixvREFBSztBQUMvQjtBQUNBO0FBQ0EsZUFBZSxzREFBUSx3QkFBd0IsMkRBQU07QUFDckQ7QUFDQTtBQUNBLE9BQU87QUFDUDtBQUNBLEtBQUs7O0FBRUw7QUFDQSx3QkFBd0Isb0RBQUs7QUFDN0I7QUFDQTtBQUNBO0FBQ0E7QUFDQSxPQUFPO0FBQ1A7QUFDQSxLQUFLOztBQUVMO0FBQ0EsNkJBQTZCLG9EQUFLO0FBQ2xDO0FBQ0E7QUFDQTtBQUNBLG9CQUFvQixzREFBUTtBQUM1QixZQUFZLDJEQUFNO0FBQ2xCO0FBQ0E7QUFDQTtBQUNBLE9BQU87QUFDUDtBQUNBLEtBQUs7O0FBRUw7QUFDQSw2QkFBNkIsb0RBQUs7QUFDbEM7QUFDQTtBQUNBO0FBQ0E7QUFDQSxPQUFPO0FBQ1A7QUFDQSxLQUFLOztBQUVMO0FBQ0EsNEJBQTRCLG9EQUFLO0FBQ2pDO0FBQ0E7QUFDQSxlQUFlLHNEQUFRLDhCQUE4QiwyREFBTTtBQUMzRDtBQUNBO0FBQ0EsT0FBTztBQUNQO0FBQ0EsS0FBSzs7QUFFTDtBQUNBLHdCQUF3QixvREFBSztBQUM3QjtBQUNBLGVBQWUsc0RBQVE7QUFDdkI7QUFDQTtBQUNBLE9BQU87QUFDUDtBQUNBLEtBQUs7O0FBRUw7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSxRQUFRLHNEQUFRO0FBQ2hCLDhCQUE4QiwyREFBYztBQUM1QztBQUNBO0FBQ0EsSUFBSSwwREFBUSxHQUFHLG1EQUFtRDtBQUNsRTs7QUFFQTtBQUNBLFFBQVEsc0RBQVE7QUFDaEIsOEJBQThCLDJEQUFjO0FBQzVDO0FBQ0E7QUFDQSxJQUFJLDBEQUFRLEdBQUcsZ0RBQWdEO0FBQy9ELElBQUksMERBQVEsR0FBRywrQ0FBK0M7QUFDOUQsSUFBSSwwREFBUSxHQUFHLG9EQUFvRDtBQUNuRSxJQUFJLDBEQUFRLEdBQUcsZ0RBQWdEO0FBQy9ELElBQUksMERBQVEsR0FBRyxnREFBZ0Q7QUFDL0QsSUFBSSwwREFBUSxHQUFHLDBDQUEwQztBQUN6RCxJQUFJLDBEQUFRLEdBQUcsa0RBQWtEO0FBQ2pFLElBQUksMERBQVEsR0FBRyxnREFBZ0Q7QUFDL0Q7O0FBRUE7QUFDQSxRQUFRLHNEQUFRO0FBQ2hCLDhCQUE4QiwyREFBYztBQUM1QztBQUNBO0FBQ0EsSUFBSSwwREFBUSxHQUFHLCtDQUErQztBQUM5RCxJQUFJLDBEQUFRLEdBQUcsNENBQTRDO0FBQzNELElBQUksMERBQVEsR0FBRyw4REFBOEQ7QUFDN0U7O0FBRUE7QUFDQSxRQUFRLHNEQUFRO0FBQ2hCLDhCQUE4QiwyREFBYztBQUM1QztBQUNBO0FBQ0EsSUFBSSwwREFBUSxHQUFHLHFEQUFxRDtBQUNwRTs7QUFFQTtBQUNBLFFBQVEsc0RBQVE7QUFDaEIsOEJBQThCLDJEQUFjO0FBQzVDO0FBQ0E7QUFDQSxJQUFJLDBEQUFRLEdBQUcsbURBQW1EO0FBQ2xFOztBQUVBO0FBQ0EsUUFBUSxzREFBUTtBQUNoQiw4QkFBOEIsMkRBQWM7QUFDNUM7QUFDQTtBQUNBLGtCQUFrQiwrREFBUztBQUMzQix3QkFBd0Isc0RBQVE7QUFDaEM7O0FBRUEsSUFBSSwwREFBUSxHQUFHLGdEQUFnRDtBQUMvRCxJQUFJLDBEQUFRLEdBQUcsaURBQWlEO0FBQ2hFLElBQUksMERBQVEsR0FBRyxpREFBaUQ7QUFDaEUsSUFBSSwwREFBUSxHQUFHLGtCQUFrQixTQUFTLCtCQUErQjtBQUN6RTs7QUFFQTtBQUNBLDRCQUE0QixVQUFVLElBQUksYUFBYTtBQUN2RDs7QUFFQSxRQUFRLCtEQUFTO0FBQ2pCO0FBQ0E7O0FBRUEsK0JBQStCLHNEQUFRLHdCQUF3QiwyREFBTTtBQUNyRTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUNyT0E7QUFDQSxpRUFBZSxDQUFDLGlKQUFpSixFOzs7Ozs7Ozs7Ozs7Ozs7O0FDRGhIO0FBQ2Q7O0FBRXBCLG9CQUFvQiwyREFBYTtBQUNoRDtBQUNBO0FBQ0EsZUFBZSxxREFBSztBQUNwQjtBQUNBLEtBQUs7QUFDTDtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUNWQTtBQUNBLGlFQUFlLENBQUMsOERBQThELEU7Ozs7Ozs7Ozs7Ozs7O0FDRHZFO0FBQ1A7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUNOZTtBQUNmO0FBQ0E7QUFDQTtBQUNBOztBQUVBLGdCQUFnQixxQ0FBcUM7QUFDckQ7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBLDJCQUEyQixxQkFBcUIsRUFBRSxhQUFhO0FBQy9EO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsNkJBQTZCLGdCQUFnQjtBQUM3QyxLQUFLO0FBQ0w7QUFDQTs7QUFFQTtBQUNBLCtCQUErQixnQkFBZ0I7QUFDL0M7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFFBQVE7QUFDUjtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLHlDQUF5QztBQUN6QztBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtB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QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGVBQWUsV0FBVztBQUMxQjs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRzs7QUFFSDtBQUNBOzs7Ozs7O1VDN0JBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7O1dDdEJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0EsRTs7Ozs7V0NQQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLEdBQUc7V0FDSDtXQUNBO1dBQ0EsQ0FBQyxJOzs7OztXQ1BELHdGOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RCxFOzs7OztXQ05BO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLGtDOzs7Ozs7Ozs7Ozs7QUNsQnVDOztBQUV2QyxnQkFBZ0IsMkRBQUc7QUFDbkI7O0FBRUE7QUFDQTtBQUNBLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9BcHAvQXBwLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0FwcC9BcHAubW9kdWxlLnNjc3M/NmYyYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9CYWNrL0JhY2suanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvQmFjay9CYWNrLm1vZHVsZS5zY3NzP2RhYTYiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9BZGQvQWRkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvQWRkL0FkZC5tb2R1bGUuc2Nzcz9lYTIzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvQXNzaXN0UGFuZWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9Bc3Npc3RQYW5lbC5tb2R1bGUuc2Nzcz83NjA1Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvRXJhc2VyL0VyYXNlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0VyYXNlci9FcmFzZXIubW9kdWxlLnNjc3M/MDJmNSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0hpbnRzL0hpbnRzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvSGludHMvSGludHMubW9kdWxlLnNjc3M/OTJjYyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL1JldmVydHMvUmV2ZXJ0cy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL1JldmVydHMvUmV2ZXJ0cy5tb2R1bGUuc2Nzcz9mMDY5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvU2h1ZmZsZS9TaHVmZmxlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvU2h1ZmZsZS9TaHVmZmxlLm1vZHVsZS5zY3NzPzZhMTEiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udGludWUvQ29udGludWUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udGludWUvQ29udGludWUubW9kdWxlLnNjc3M/YzEyZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9Db250cm9sUGFuZWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udHJvbFBhbmVsLm1vZHVsZS5zY3NzP2JjZDEiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvUmVzZXQvUmVzZXQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvUmVzZXQvUmVzZXQubW9kdWxlLnNjc3M/MzcxOCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9TYXZlR2FtZS9TYXZlR2FtZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9TYXZlR2FtZS9TYXZlR2FtZS5tb2R1bGUuc2Nzcz8wODk0Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NldHRpbmdzL1NldHRpbmdzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NldHRpbmdzL1NldHRpbmdzLm1vZHVsZS5zY3NzPzQwNWQiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9DZWxsL0NlbGwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9DZWxsL0NlbGwubW9kdWxlLnNjc3M/OTcxYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVHcmlkL0dhbWVHcmlkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vR2FtZUdyaWQvR2FtZUdyaWQubW9kdWxlLnNjc3M/YTY1MiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lU2NyZWVuLm1vZHVsZS5zY3NzPzA1NTciLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvSW5mb1BhbmVsLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL0luZm9QYW5lbC5tb2R1bGUuc2Nzcz8xMzQ2Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL01vZGUvTW9kZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9Nb2RlL01vZGUubW9kdWxlLnNjc3M/NzRmNSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9TY29yZS9TY29yZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9TY29yZS9TY29yZS5tb2R1bGUuc2Nzcz9mMGFmIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1RpbWVyL1RpbWVyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1RpbWVyL1RpbWVyLm1vZHVsZS5zY3NzPzk4NDkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvUmVzdWx0c1NjcmVlbi9SZXN1bHRzU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1Jlc3VsdHNTY3JlZW4vUmVzdWx0c1NjcmVlbi5tb2R1bGUuc2Nzcz9hZDE5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuLm1vZHVsZS5zY3NzP2I5ZjgiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4ubW9kdWxlLnNjc3M/MTlkZSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9UaXRsZS9UaXRsZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9UaXRsZS9UaXRsZS5tb2R1bGUuc2Nzcz83MWY5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb25zdGFudHMvZ2FtZUNvbnN0YW50cy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9CYXNlQ29tcG9uZW50LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL1N0b3JlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL2FwcFN0b3JlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL2Rpc3BhdGNoZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvcmVkdWNlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvc3R5bGVzL2dsb2JhbC5zY3NzPzgxMzIiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL2NvdW50UGFpcnMuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL2NyZWF0ZUdyaWQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL2dhbWVMb2dpYy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvZ2V0UmFuZG9tSW50LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy91dGlscy9zaHVmZmxlQXJyYXkuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL3NodWZmbGVHcmlkVmFsdWVzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvZ2xvYmFsIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcblxuaW1wb3J0IFN0YXJ0U2NyZWVuIGZyb20gJ0AvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbic7XG5pbXBvcnQgR2FtZVNjcmVlbiBmcm9tICcuLi9HYW1lU2NyZWVuL0dhbWVTY3JlZW4nO1xuaW1wb3J0IFNldHRpbmdzU2NyZWVuIGZyb20gJy4uL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuJztcbmltcG9ydCBSZXN1bHRzU2NyZWVuIGZyb20gJy4uL1Jlc3VsdHNTY3JlZW4vUmVzdWx0c1NjcmVlbic7XG5cbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9BcHAubW9kdWxlJztcbmltcG9ydCAnQC9zdHlsZXMvZ2xvYmFsJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXBwIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgLi4ucHJvcHMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuYXBwLCAnaGlkZGVuJ10sXG4gICAgfSk7XG5cbiAgICB0aGlzLmFjdGl2ZVNjcmVlbiA9IG51bGw7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbXG4gICAgICB0aGlzLmhhbmRsZVNob3dTdGFydFNjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd0dhbWVTY3JlZW4sXG4gICAgICB0aGlzLmhhbmRsZVNob3dTZXR0aW5nc1NjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd1Jlc3VsdHNTY3JlZW4sXG4gICAgXSk7XG4gIH1cblxuICBvbk1vdW50KCkge1xuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgdGhpcy5oYW5kbGVLZXlQcmVzcyk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigna2V5dXAnLCB0aGlzLmhhbmRsZUtleVByZXNzKTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgfVxuXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgLy8gRVNDIEtFWSBIQU5ETEVSXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgaGFuZGxlS2V5UHJlc3MgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoZXZlbnQua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgY29uc3QgeyBzY3JlZW4gfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgICBpZiAoc2NyZWVuICE9PSAnU1RBUlQnKSB7XG4gICAgICAgIGRpc3BhdGNoKHsgdHlwZTogJ3NjcmVlbl9TVEFSVCcsIGZyb206ICdFc2NhcGUnLCBldmVudCB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAvLyBTQ1JFRU4gU1dJVENIIExPR0lDXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgc2hvd1NjcmVlbihTY3JlZW5DbGFzcykge1xuICAgIGNvbnN0IG5ld1NjcmVlbiA9IG5ldyBTY3JlZW5DbGFzcyh7IHBhcmVudDogdGhpcyB9KTtcblxuICAgIGlmICghdGhpcy5hY3RpdmVTY3JlZW4pIHtcbiAgICAgIHRoaXMuc2V0Q2hpbGRyZW4oW25ld1NjcmVlbl0pO1xuICAgICAgdGhpcy5hY3RpdmVTY3JlZW4gPSBuZXdTY3JlZW47XG4gICAgICBuZXdTY3JlZW4uc2hvdygpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG9sZFNjcmVlbiA9IHRoaXMuYWN0aXZlU2NyZWVuO1xuICAgIHRoaXMuYWN0aXZlU2NyZWVuID0gbmV3U2NyZWVuO1xuXG4gICAgb2xkU2NyZWVuLmhpZGUoKTtcblxuICAgIGNvbnN0IGVsZW1lbnQgPSBvbGRTY3JlZW4uZWxlbWVudDtcbiAgICBjb25zdCBvbkVuZCA9IChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IGVsZW1lbnQgJiYgZS5wcm9wZXJ0eU5hbWUgPT09ICdvcGFjaXR5Jykge1xuICAgICAgICBlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RyYW5zaXRpb25lbmQnLCBvbkVuZCk7XG4gICAgICAgIG9sZFNjcmVlbi5yZW1vdmUoKTtcbiAgICAgICAgdGhpcy5zZXRDaGlsZHJlbihbbmV3U2NyZWVuXSk7XG4gICAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiBuZXdTY3JlZW4uc2hvdygpKTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKCd0cmFuc2l0aW9uZW5kJywgb25FbmQpO1xuICB9XG5cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAvLyBTVEFURSBXQVRDSEVSU1xuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgaGFuZGxlU2hvd1N0YXJ0U2NyZWVuID0gKHsgc2NyZWVuIH0sIHsgZnJvbSB9ID0ge30pID0+IHtcbiAgICBjb25zdCBibG9ja2VkID0gW1xuICAgICAgJ1RpbWVyJyxcbiAgICAgICdHcmlkJyxcbiAgICAgICdHYW1lTW9kZUJ0bicsXG4gICAgICAnTmV3R2FtZUJ0bicsXG4gICAgICAnTmV3R2FtZUJ0blJlc2V0JyxcbiAgICBdO1xuICAgIGlmIChzY3JlZW4gIT09ICdTVEFSVCcgfHwgYmxvY2tlZC5pbmNsdWRlcyhmcm9tKSkgcmV0dXJuO1xuXG4gICAgdGhpcy5zaG93U2NyZWVuKFN0YXJ0U2NyZWVuKTtcbiAgfTtcblxuICBoYW5kbGVTaG93R2FtZVNjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgY29uc3QgYmxvY2tlZCA9IFtcbiAgICAgICdUaW1lcicsXG4gICAgICAnR3JpZCcsXG4gICAgICAnTmV3R2FtZUJ0blJlc2V0JyxcbiAgICAgICdBZGQnLFxuICAgICAgJ0VyYXNlcicsXG4gICAgICAnUmV2ZXJ0JyxcbiAgICAgICdTaHVmZmxlJyxcbiAgICAgICdSZXNldCcsXG4gICAgICAnU2F2ZUdhbWUnLFxuICAgICAgJ0NvbnRpbnVlSW5nYW1lJyxcbiAgICAgICdDb250aW51ZU1lbnUnLFxuICAgIF07XG4gICAgaWYgKHNjcmVlbiAhPT0gJ0dBTUUnIHx8IGJsb2NrZWQuaW5jbHVkZXMoZnJvbSkpIHJldHVybjtcblxuICAgIHRoaXMuc2hvd1NjcmVlbihHYW1lU2NyZWVuKTtcbiAgfTtcblxuICBoYW5kbGVTaG93U2V0dGluZ3NTY3JlZW4gPSAoeyBzY3JlZW4gfSwgeyBmcm9tIH0gPSB7fSkgPT4ge1xuICAgIGNvbnN0IGJsb2NrZWQgPSBbJ1RpbWVyJywgJ1NldHRpbmdzU291bmQnLCAnU2V0dGluZ3NUaGVtZSddO1xuICAgIGlmIChzY3JlZW4gIT09ICdTRVRUSU5HUycgfHwgYmxvY2tlZC5pbmNsdWRlcyhmcm9tKSkgcmV0dXJuO1xuXG4gICAgdGhpcy5zaG93U2NyZWVuKFNldHRpbmdzU2NyZWVuKTtcbiAgfTtcblxuICBoYW5kbGVTaG93UmVzdWx0c1NjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgaWYgKHNjcmVlbiAhPT0gJ1JFU1VMVFMnIHx8IGZyb20gPT09ICdUaW1lcicpIHJldHVybjtcblxuICAgIHRoaXMuc2hvd1NjcmVlbihSZXN1bHRzU2NyZWVuKTtcbiAgfTtcbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiYXBwXCI6XCJzcmMtY29tcG9uZW50cy1BcHAtYXBwXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9CYWNrLm1vZHVsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBCYWNrIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5iYWNrXSxcbiAgICAgIGNvbnRlbnQ6ICc8LSBCYWNrIHRvIC4uLicsXG4gICAgICBhdHRyaWJ1dGVzOiB7ICdkYXRhLWJ0bic6ICdiYWNrLWJ0bicgfSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuaGFuZGxlQ2xpY2sgPSB0aGlzLmhhbmRsZUNsaWNrLmJpbmQodGhpcyk7XG5cbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrKGV2ZW50KSB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuXG4gICAgY29uc3QgcHJldlNjcmVlbiA9IGFwcFN0b3JlLmdldFN0YXRlKCkucHJldlNjcmVlbjtcblxuICAgIGRpc3BhdGNoKHtcbiAgICAgIHR5cGU6IGBzY3JlZW5fJHtwcmV2U2NyZWVuID09PSAnR0FNRScgPyAnR0FNRScgOiAnU1RBUlQnfWAsXG4gICAgICBmcm9tOiAnQmFjaycsXG4gICAgICBldmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJiYWNrXCI6XCJzcmMtY29tcG9uZW50cy1CYWNrLWJhY2tcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0FkZC5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHNvdW5kUGFuZWxDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQWRkIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5hZGRdLFxuICAgICAgY29udGVudDogJ0FkZCcsXG4gICAgICBwYXJlbnQsXG4gICAgICBpZDogJ2FkZCcsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0KHQvtC30LTQsNC10Lwg0LTQvtGH0LXRgNC90LjQuSDRjdC70LXQvNC10L3RgiDQtNC70Y8g0L7RgtC+0LHRgNCw0LbQtdC90LjRjyDQutC+0LvQuNGH0LXRgdGC0LLQsFxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjb250ZW50OlxuICAgICAgICBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWQsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY291bnQsXG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKGNvdW50Q29tcG9uZW50KTtcblxuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuXG4gICAgLy8g0KHQvtGB0YLQvtGP0L3QuNC1IFwi0L3QtdCw0LrRgtC40LLQvdC+XCIsINC10YHQu9C4INC70LjQvNC40YIg0LjRgdGH0LXRgNC/0LDQvVxuICAgIGNvbnN0IGNvdW50ID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZDtcbiAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuXG4gICAgLy8g0J/QvtC00L/QuNGB0LrQsCDQvdCwINC+0LHQvdC+0LLQu9C10L3QuNGPIHN0b3JlXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlVXBkYXRlQWRkTnVtc0xpbWl0XSk7XG5cbiAgICAvLyDQndCw0LLQtdGI0LjQstCw0LXQvCDQutC70LjQuiDQvtC00LjQvSDRgNCw0LdcbiAgICB0aGlzLnNldExpc3RlbmVycyh7IGNsaWNrOiAoKSA9PiB0aGlzLnJlbmV3R3JpZCgpIH0pO1xuICB9XG5cbiAgcmVuZXdHcmlkKCkge1xuICAgIGNvbnN0IGdyaWQgPSB0aGlzLmFkZE51bWJlcnMoKTtcblxuICAgIGNvbnN0IGFkZE51bXNVc2VkID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZCA+IDBcbiAgICAgICAgPyBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkICsgMVxuICAgICAgICA6IGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWQ7XG5cbiAgICBkaXNwYXRjaCh7IHR5cGU6ICdncmlkX1VQREFURScsIGZyb206ICdBZGQnLCBncmlkLCBhZGROdW1zVXNlZCB9KTtcblxuICAgIGNvbnN0IGNvdW50ID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZDtcbiAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuXG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuXG4gICAgLy8g0J7QsdC90L7QstC70Y/QtdC8INC+0YLQvtCx0YDQsNC20LXQvdC40LUg0YHRh9C10YLRh9C40LrQsFxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzWzBdLnNldENvbnRlbnQoY291bnQpO1xuICB9XG5cbiAgYWRkTnVtYmVycygpIHtcbiAgICBjb25zdCB7IGdhbWVNb2RlLCBncmlkIH0gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuXG4gICAgY29uc3QgTUFYX1JPV1MgPSA1MDtcbiAgICBjb25zdCBST1dfU0laRSA9IDk7XG4gICAgY29uc3QgTUFYX0NFTExTID0gTUFYX1JPV1MgKiBST1dfU0laRTtcblxuICAgIGNvbnN0IHJlbWFpbmluZ1ZhbHVlcyA9IGdyaWQuZmlsdGVyKChjKSA9PiBjLnZhbHVlKS5tYXAoKGMpID0+IGMudmFsdWUpO1xuXG4gICAgbGV0IGFkZFZhbHVlcztcblxuICAgIHN3aXRjaCAoZ2FtZU1vZGUpIHtcbiAgICAgIGNhc2UgJ0NMQVNTSUMnOlxuICAgICAgICBhZGRWYWx1ZXMgPSByZW1haW5pbmdWYWx1ZXMuc2xpY2UoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdSQU5ET00nOlxuICAgICAgICBhZGRWYWx1ZXMgPSB0aGlzLnNodWZmbGUocmVtYWluaW5nVmFsdWVzKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdDSEFPVElDJzpcbiAgICAgICAgYWRkVmFsdWVzID0gcmVtYWluaW5nVmFsdWVzLm1hcCgoKSA9PiB0aGlzLnJhbmRvbURpZ2l0KCkpO1xuICAgICAgICBicmVhaztcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIHJldHVybiBncmlkO1xuICAgIH1cblxuICAgIGNvbnN0IGFkZGl0aW9ucyA9IGFkZFZhbHVlcy5tYXAoKHZhbHVlKSA9PiAoe1xuICAgICAgaWQ6IDAsXG4gICAgICB2YWx1ZSxcbiAgICAgIHNlbGVjdGVkOiBmYWxzZSxcbiAgICAgIGFjdGl2ZTogdHJ1ZSxcbiAgICB9KSk7XG5cbiAgICBjb25zdCBjb21iaW5lZCA9IGdyaWQuY29uY2F0KGFkZGl0aW9ucyk7XG4gICAgY29uc3QgbGltaXRlZCA9IGNvbWJpbmVkLnNsaWNlKDAsIE1BWF9DRUxMUyk7XG5cbiAgICBjb25zdCBuZXdHcmlkID0gbGltaXRlZC5tYXAoKGNlbGwsIGkpID0+ICh7XG4gICAgICAuLi5jZWxsLFxuICAgICAgaWQ6IGksXG4gICAgfSkpO1xuXG4gICAgcmV0dXJuIG5ld0dyaWQ7XG4gIH1cblxuICBzaHVmZmxlKGFycikge1xuICAgIHJldHVybiBhcnIuc2xpY2UoKS5zb3J0KCgpID0+IE1hdGgucmFuZG9tKCkgLSAwLjUpO1xuICB9XG5cbiAgcmFuZG9tRGlnaXQoKSB7XG4gICAgcmV0dXJuIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDkpICsgMTtcbiAgfVxuXG4gIGhhbmRsZVVwZGF0ZUFkZE51bXNMaW1pdCA9IChfLCB7IGZyb20gfSkgPT4ge1xuICAgIGlmIChmcm9tICE9PSAnQWRkJykgcmV0dXJuO1xuICAgIGNvbnN0IGNvdW50ID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZDtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50c1swXS5zZXRDb250ZW50KGNvdW50KTtcblxuICAgIGlmIChjb3VudCA9PT0gMCkgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gICAgZWxzZSB0aGlzLnJlbW92ZUNsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINC+0YIgc3RvcmVcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG5cbiAgICAvLyDQo9C00LDQu9GP0LXQvCDRgdC70YPRiNCw0YLQtdC70Lgg0LrQu9C40LrQsFxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiYWRkXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUFkZC1hZGRcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUFkZC1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQXNzaXN0UGFuZWwubW9kdWxlJztcbmltcG9ydCBBZGROdW1iZXJzIGZyb20gJy4vQWRkL0FkZCc7XG5pbXBvcnQgRXJhc2VyIGZyb20gJy4vRXJhc2VyL0VyYXNlcic7XG5pbXBvcnQgSGludHMgZnJvbSAnLi9IaW50cy9IaW50cyc7XG5pbXBvcnQgUmV2ZXJ0cyBmcm9tICcuL1JldmVydHMvUmV2ZXJ0cyc7XG5pbXBvcnQgU2h1ZmZsZSBmcm9tICcuL1NodWZmbGUvU2h1ZmZsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEFzc2lzdFBhbmVsIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5wYW5lbF0sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdOyAvLyDQtNC70Y8g0YPQtNC+0LHQvdC+0LPQviDRhdGA0LDQvdC10L3QuNGPINC00L7Rh9C10YDQvdC40YUg0LrQvtC80L/QvtC90LXQvdGC0L7QslxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgLy8g0KHQvdCw0YfQsNC70LAg0YPQtNCw0LvRj9C10Lwg0L/RgNC10LTRi9C00YPRidC40YUg0LTQtdGC0LXQuSwg0LXRgdC70Lgg0LXRgdGC0YxcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICBjb25zdCBhZGROdW1iZXJzID0gbmV3IEFkZE51bWJlcnMoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgY29uc3QgZXJhc2VyID0gbmV3IEVyYXNlcih7IHBhcmVudDogdGhpcyB9KTtcbiAgICBjb25zdCBoaW50cyA9IG5ldyBIaW50cyh7IHBhcmVudDogdGhpcyB9KTtcbiAgICBjb25zdCByZXZlcnRzID0gbmV3IFJldmVydHMoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgY29uc3Qgc2h1ZmZsZSA9IG5ldyBTaHVmZmxlKHsgcGFyZW50OiB0aGlzIH0pO1xuXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMucHVzaChhZGROdW1iZXJzLCBlcmFzZXIsIGhpbnRzLCByZXZlcnRzLCBzaHVmZmxlKTtcblxuICAgIC8vINCY0YHQv9C+0LvRjNC30YPQtdC8INC80LXRgtC+0LQgc2V0Q2hpbGRyZW4g0LHQsNC30L7QstC+0LPQviDQutC70LDRgdGB0LBcbiAgICB0aGlzLnNldENoaWxkcmVuKHRoaXMuY2hpbGRyZW5Db21wb25lbnRzKTtcbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQstGB0LXRhSDQtNC10YLQtdC5INC/0YDQuCDRgNCw0LfQvNC+0L3RgtC40YDQvtCy0LDQvdC40LhcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicGFuZWxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtcGFuZWxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0VyYXNlci5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHNvdW5kUGFuZWxDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRXJhc2VyIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5lcmFzZXJdLFxuICAgICAgY29udGVudDogJ0VyYXNlcicsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0JTQvtGH0LXRgNC90LjQuSDQutC+0LzQv9C+0L3QtdC90YIg0LTQu9GPINGB0YfQtdGC0YfQuNC60LBcbiAgICBjb25zdCBjb3VudENvbXBvbmVudCA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyVXNlZCxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKGNvdW50Q29tcG9uZW50KTtcbiAgICB0aGlzLnNldENoaWxkcmVuKHRoaXMuY2hpbGRyZW5Db21wb25lbnRzKTtcblxuICAgIGNvbnN0IGNvdW50ID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlclVzZWQ7XG4gICAgaWYgKGNvdW50ID09PSAwKSB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcblxuICAgIC8vINCf0L7QtNC/0LjRgdC60LAg0L3QsCBzdG9yZVxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZVVwZGF0ZUVyYXNlQ291bnRdKTtcblxuICAgIC8vINCd0LDQstC10YjQuNCy0LDQtdC8INC60LvQuNC6INC+0LTQuNC9INGA0LDQt1xuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHsgY2xpY2s6ICgpID0+IHRoaXMudHJ5QWN0aXZhdGVFcmFzZXIoKSB9KTtcbiAgfVxuXG4gIHRyeUFjdGl2YXRlRXJhc2VyKCkge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZFBhbmVsQ2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cblxuICAgIGNvbnN0IHN0YXRlID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcblxuICAgIGlmIChzdGF0ZS5lcmFzZXJVc2VkID49IHN0YXRlLmVyYXNlckxpbWl0KSB7XG4gICAgICBjb25zb2xlLndhcm4oJ9Cb0LDRgdGC0LjQuiDQsdC+0LvRjNGI0LUg0L3QtSDQtNC+0YHRgtGD0L/QtdC9Jyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5hY3RpdmF0ZUVyYXNlcigpO1xuICB9XG5cbiAgYWN0aXZhdGVFcmFzZXIoKSB7XG4gICAgaWYgKCF0aGlzLnJvb3QpIHJldHVybjtcblxuICAgIHRoaXMucm9vdC50b2dnbGVDbGFzc2VzKCdlcmFzZXItbW9kZS1ub25lJyk7XG4gICAgdGhpcy50b2dnbGVDbGFzc2VzKCdzZWxlY3RlZC1oaW50Jyk7XG4gICAgdGhpcy50b2dnbGVDbGFzc2VzKCdlcmFzZXItbW9kZS1hbGwnKTtcblxuICAgIGNvbnN0IGdyaWQgPSB0aGlzLnJvb3QuZmluZENoaWxkKCdHYW1lR3JpZCcpO1xuICAgIGlmIChncmlkKSB7XG4gICAgICBncmlkLmNoaWxkcmVuLmZvckVhY2goKGUpID0+IGUudG9nZ2xlQ2xhc3NlcygnZXJhc2VyLW1vZGUtYWxsJykpO1xuICAgIH1cblxuICAgIGRpc3BhdGNoKHsgdHlwZTogJ2VyYXNlcl9UT0dHTEUnLCBmcm9tOiAnRXJhc2VyJyB9KTtcbiAgfVxuXG4gIGhhbmRsZVVwZGF0ZUVyYXNlQ291bnQgPSAoc3RhdGUsIHsgYWN0aW9uIH0pID0+IHtcbiAgICBpZiAoYWN0aW9uICE9PSAnVXBkYXRlRXJhc2VDb3VudCcpIHJldHVybjtcblxuICAgIGlmICghdGhpcy5yb290KSByZXR1cm47XG5cbiAgICAvLyDQntCx0L3QvtCy0LvRj9C10Lwg0YHRh9C10YLRh9C40LpcbiAgICBjb25zdCBjb3VudENvbXBvbmVudCA9IHRoaXMuY2hpbGRyZW5Db21wb25lbnRzWzBdO1xuICAgIGlmIChjb3VudENvbXBvbmVudCkge1xuICAgICAgY29uc3QgY291bnQgPVxuICAgICAgICBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlckxpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJVc2VkO1xuICAgICAgaWYgKGNvdW50ID09PSAwKSB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICAgIGVsc2UgdGhpcy5yZW1vdmVDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG5cbiAgICAgIGNvdW50Q29tcG9uZW50LnNldENvbnRlbnQoY291bnQpO1xuICAgIH1cblxuICAgIC8vINCc0L7QttC90L4g0LLQutC70Y7Rh9C40YLRjC/QstGL0LrQu9GO0YfQuNGC0Ywg0LLQuNC30YPQsNC70YzQvdC+XG4gICAgaWYgKHN0YXRlLmVyYXNlciA9PT0gJ09OJykgdGhpcy5hY3RpdmF0ZUVyYXNlcigpO1xuICAgIGVsc2UgdGhpcy5kZWFjdGl2YXRlRXJhc2VyPy4oKTtcbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINC+0YIgc3RvcmVcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG5cbiAgICAvLyDQo9C00LDQu9GP0LXQvCDRgdC70YPRiNCw0YLQtdC70Lgg0LrQu9C40LrQsFxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiZXJhc2VyXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUVyYXNlci1lcmFzZXJcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUVyYXNlci1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgeyBjb3VudFBhaXJzIH0gZnJvbSAnQC91dGlscy9jb3VudFBhaXJzJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0hpbnRzLm1vZHVsZSc7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBIaW50cyBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuaGludHNdLFxuICAgICAgY29udGVudDogJ0hpbnRzJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuaGFuZGxlQ2xpY2sgPSB0aGlzLmhhbmRsZUNsaWNrLmJpbmQodGhpcyk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuXG4gICAgLy8g0JTQvtGH0LXRgNC90LjQuSDQutC+0LzQv9C+0L3QtdC90YIg0LTQu9GPINGB0YfQtdGC0YfQuNC60LBcbiAgICBjb25zdCBjb3VudENvbXBvbmVudCA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5oaW50cyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKGNvdW50Q29tcG9uZW50KTtcbiAgICB0aGlzLnNldENoaWxkcmVuKHRoaXMuY2hpbGRyZW5Db21wb25lbnRzKTtcblxuICAgIC8vINCf0L7QtNC/0LjRgdC60LAg0L3QsCBzdG9yZVxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZVVwZGF0ZUhpbnRzQ291bnRdKTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrKCkge1xuICAgIHRoaXMucm9vdC5zZXRDbGFzc2VzKCdibG9ja2VkJyk7XG5cbiAgICBjb25zdCBwYWlycyA9IGNvdW50UGFpcnMoYXBwU3RvcmUuZ2V0U3RhdGUoKS5ncmlkKTtcbiAgICBjb25zdCBncmlkID0gdGhpcy5yb290LmZpbmRDaGlsZCgnR2FtZUdyaWQnKS5jaGlsZHJlbjtcblxuICAgIGNvbnN0IGludGVydmFsID0gNjAwO1xuXG4gICAgcGFpcnMuZm9yRWFjaCgocGFpciwgaW5kZXgpID0+IHtcbiAgICAgIGNvbnN0IFthLCBiXSA9IHBhaXI7XG5cbiAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICAgICAgY2xpY2sucGxheSgpO1xuICAgICAgICB9XG4gICAgICAgIGdyaWRbYV0uc2V0Q2xhc3Nlcygnc2VsZWN0ZWQnKTtcbiAgICAgICAgZ3JpZFtiXS5zZXRDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgfSwgaW5kZXggKiBpbnRlcnZhbCk7XG5cbiAgICAgIHNldFRpbWVvdXQoXG4gICAgICAgICgpID0+IHtcbiAgICAgICAgICBncmlkW2FdLnJlbW92ZUNsYXNzZXMoJ3NlbGVjdGVkJyk7XG4gICAgICAgICAgZ3JpZFtiXS5yZW1vdmVDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgICB9LFxuICAgICAgICBpbmRleCAqIGludGVydmFsICsgaW50ZXJ2YWwgKiAwLjhcbiAgICAgICk7XG4gICAgfSk7XG5cbiAgICAvLyAtLS0tLS0tLS0tLSDQodCd0JjQnNCQ0JXQnCDQkdCb0J7QmiDQn9Ce0KHQm9CVINCf0J7QodCb0JXQlNCd0JXQmSDQn9CQ0KDQqyAtLS0tLS0tLS0tLS0tLS0tXG4gICAgY29uc3QgdG90YWxUaW1lID0gKHBhaXJzLmxlbmd0aCAtIDEpICogaW50ZXJ2YWwgKyBpbnRlcnZhbCAqIDAuODtcblxuICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5yb290LnJlbW92ZUNsYXNzZXMoJ2Jsb2NrZWQnKTtcbiAgICB9LCB0b3RhbFRpbWUpO1xuICB9XG5cbiAgaGFuZGxlVXBkYXRlSGludHNDb3VudCA9IChfLCB7IGFjdGlvbiwgZnJvbSB9KSA9PiB7XG4gICAgaWYgKFxuICAgICAgYWN0aW9uID09PSAnR3JpZFVwZGF0ZVdpdGhTaHVmZmxlJyB8fFxuICAgICAgYWN0aW9uID09PSAnVXBkYXRlR3JpZCcgfHxcbiAgICAgIGFjdGlvbiA9PT0gJ1VwZGF0ZUVyYXNlQ291bnQnIHx8XG4gICAgICBhY3Rpb24gPT09ICdPbmVVcGRhdGVHcmlkJyB8fFxuICAgICAgZnJvbSA9PT0gJ0FkZCcgfHxcbiAgICAgIGZyb20gPT09ICdSZXZlcnQnXG4gICAgKSB7XG4gICAgICBjb25zdCBncmlkID0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5ncmlkO1xuICAgICAgY29uc3QgcGFpcnMgPSBjb3VudFBhaXJzKGdyaWQpO1xuICAgICAgaWYgKCFwYWlycykgcmV0dXJuO1xuXG4gICAgICBjb25zdCBoaW50cyA9IHBhaXJzLmxlbmd0aCA+IDUgPyAnNSsnIDogcGFpcnMubGVuZ3RoO1xuICAgICAgY29uc3QgY291bnRDb21wb25lbnQgPSB0aGlzLmNoaWxkcmVuQ29tcG9uZW50c1swXTtcbiAgICAgIGNvdW50Q29tcG9uZW50Py5zZXRDb250ZW50KGhpbnRzKTtcbiAgICB9XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIC8vINCj0LTQsNC70Y/QtdC8INC00L7Rh9C10YDQvdC40LUg0LrQvtC80L/QvtC90LXQvdGC0YtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQntGC0L/QuNGB0LrQsCDQvtGCIHN0b3JlXG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuXG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0YHQu9GD0YjQsNGC0LXQu9C4LCDQtdGB0LvQuCDQvtC90Lgg0LHRi9C70LhcbiAgICB0aGlzLnJlbW92ZUxpc3RlbmVycygpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImhpbnRzXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUhpbnRzLWhpbnRzXCIsXCJjb3VudFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1IaW50cy1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vUmV2ZXJ0cy5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJldmVydHMgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnJldmVydHNdLFxuICAgICAgY29udGVudDogJ1JldmVydCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICAvLyDQkdC40L3QtNC40Lwg0L7QtNC40L0g0YDQsNC3XG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcblxuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuXG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICAodGhpcy5jb3VudCA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgIGNvbnRlbnQ6IGFwcFN0b3JlLmdldFN0YXRlKCkucmV2ZXJ0Q291bnQsXG4gICAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgICAgcGFyZW50OiB0aGlzLFxuICAgICAgfSkpLFxuICAgIF0pO1xuXG4gICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgIGlmICghc3RhdGUucmV2ZXJ0R3JpZC5sZW5ndGggfHwgIXN0YXRlLnJldmVydENvdW50KVxuICAgICAgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVDaGVja1JldmVydF0pO1xuICB9XG5cbiAgaGFuZGxlQ2xpY2soKSB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuICAgIHRoaXMuY2xpY2tSZXZlcnQoKTtcbiAgfVxuXG4gIGNsaWNrUmV2ZXJ0KCkge1xuICAgIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogJ3JldmVydF9VU0UnLCBmcm9tOiAnUmV2ZXJ0JywgYWN0aW9uOiAnVXNlUmV2ZXJ0JyB9KTtcbiAgICB0aGlzLmNvdW50LnNldENvbnRlbnQoMCk7XG4gIH1cblxuICBoYW5kbGVDaGVja1JldmVydCA9IChfLCB7IGFjdGlvbiB9KSA9PiB7XG4gICAgaWYgKFxuICAgICAgYWN0aW9uID09PSAnVXBkYXRlR3JpZCcgfHxcbiAgICAgIGFjdGlvbiA9PT0gJ09uZVVwZGF0ZUdyaWQnIHx8XG4gICAgICBhY3Rpb24gPT09ICdVc2VSZXZlcnQnXG4gICAgKSB7XG4gICAgICBjb25zdCBzdGF0ZSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgICBpZiAoXG4gICAgICAgIHN0YXRlLnJldmVydEdyaWQubGVuZ3RoICYmXG4gICAgICAgIHN0YXRlLnJldmVydENvdW50ICYmXG4gICAgICAgIHN0YXRlLnNjb3JlID49IHN0YXRlLnJldmVydFNjb3JlXG4gICAgICApIHtcbiAgICAgICAgdGhpcy5yZW1vdmVDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gICAgICAgIHRoaXMuY291bnQuc2V0Q29udGVudCgxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuY291bnQuc2V0Q29udGVudCgwKTtcbiAgICAgICAgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gICAgICB9XG4gICAgfVxuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicmV2ZXJ0c1wiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1SZXZlcnRzLXJldmVydHNcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLVJldmVydHMtY291bnRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1NodWZmbGUubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICdAL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTaHVmZmxlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zaHVmZmxlXSxcbiAgICAgIGNvbnRlbnQ6ICdTaHVmZmxlJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcblxuICAgIC8vINCd0LDQstC10YjQuNCy0LDQtdC8INGB0LvRg9GI0LDRgtC10LvRjCDQtdC00LjQvdC+0LbQtNGLXG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgICAgY2xpY2s6IHRoaXMuaGFuZGxlQ2xpY2ssXG4gICAgfSk7XG5cbiAgICAvLyDQmtC+0LzQv9C+0L3QtdC90YIg0YHRh9GR0YLRh9C40LrQsFxuICAgIHRoaXMuY291bnQgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNvbnRlbnQ6IGFwcFN0b3JlLmdldFN0YXRlKCkuc2h1ZmZsZUNvdW50LFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgcGFyZW50OiB0aGlzLFxuICAgIH0pO1xuXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMucHVzaCh0aGlzLmNvdW50KTtcbiAgICB0aGlzLnNldENoaWxkcmVuKHRoaXMuY2hpbGRyZW5Db21wb25lbnRzKTtcblxuICAgIC8vINC10YHQu9C4INGB0YfQtdGC0YfQuNC6IDAg4oCUINC/0L7QvNC10YfQsNC10Lwg0L3QtdCw0LrRgtC40LLQvdGL0LxcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zaHVmZmxlQ291bnQgPT09IDApIHtcbiAgICAgIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICAgIH1cbiAgfVxuXG4gIGhhbmRsZUNsaWNrKCkge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZFBhbmVsQ2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cbiAgICAvLyDQt9Cw0YnQuNGC0LAg0L7RgiDQvNC90L7Qs9C+0LrQu9C40LrQvtCyXG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc2h1ZmZsZUNvdW50ID09PSAwKSByZXR1cm47XG5cbiAgICAvLyDRgdC90LDRh9Cw0LvQsCDQtNC40YHQv9Cw0YLRh9C40Lwg0LTQtdC50YHRgtCy0LjQtSwg0YfRgtC+0LHRiyBzdG9yZSDQvtCx0L3QvtCy0LjQu9GB0Y9cbiAgICBkaXNwYXRjaCh7IHR5cGU6ICdzaHVmZmxlX1VTRScsIGZyb206ICdTaHVmZmxlJywgYWN0aW9uOiAnVXNlU2h1ZmZsZScgfSk7XG5cbiAgICAvLyDQt9Cw0YLQtdC8INGH0LjRgtCw0LXQvCDRgtC10LrRg9GJ0LXQtSDRgdC+0YHRgtC+0Y/QvdC40LUg0Lgg0L7QsdC90L7QstC70Y/QtdC8INC70L7QutCw0LvRjNC90YvQuSBVSSDRgdGH0ZHRgtGH0LjQutCwXG4gICAgY29uc3QgY291bnQgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLnNodWZmbGVDb3VudDtcbiAgICB0aGlzLmNvdW50LnNldENvbnRlbnQoY291bnQpO1xuXG4gICAgaWYgKGNvdW50ID09PSAwKSB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQtNC+0YfQtdGA0L3QuNC1INC60L7QvNC/0L7QvdC10L3RgtGLXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0J7RgtC/0LjRgdC60LAg0YHQu9GD0YjQsNGC0LXQu9C10LlcbiAgICB0aGlzLnJlbW92ZUxpc3RlbmVycygpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNodWZmbGVcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtU2h1ZmZsZS1zaHVmZmxlXCIsXCJjb3VudFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1TaHVmZmxlLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9Db250aW51ZS5tb2R1bGUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICdAL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbnRpbnVlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5jb250aW51ZV0sXG4gICAgICBjb250ZW50OiAnQ29udGludWUnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrKCkge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZFBhbmVsQ2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cblxuICAgIGRpc3BhdGNoKHsgdHlwZTogYGNvbnRpbnVlX0dBTUVgLCBmcm9tOiAnQ29udGludWVJbmdhbWUnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9HQU1FYCwgZnJvbTogJ1Jlc3VtZUdhbWVCdG4nfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiAncHJldlNjcmVlbl9SRVNFVCcsIGZyb206ICdSZXNldCcsIHByZXZTY3JlZW46ICdTVEFSVCcgfSk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINGB0LvRg9GI0LDRgtC10LvQtdC5XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJjb250aW51ZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtQ29udGludWUtY29udGludWVcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0NvbnRyb2xQYW5lbC5tb2R1bGUnO1xuaW1wb3J0IFNldHRpbmdzIGZyb20gJy4vU2V0dGluZ3MvU2V0dGluZ3MnO1xuaW1wb3J0IENvbnRpbnVlIGZyb20gJy4vQ29udGludWUvQ29udGludWUnO1xuaW1wb3J0IFJlc2V0IGZyb20gJy4vUmVzZXQvUmVzZXQnO1xuaW1wb3J0IFNhdmVHYW1lIGZyb20gJy4vU2F2ZUdhbWUvU2F2ZUdhbWUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDb250cm9sUGFuZWwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnBhbmVsXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBuZXcgU2V0dGluZ3MoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgQ29udGludWUoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgUmVzZXQoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgU2F2ZUdhbWUoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicGFuZWxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQ29udHJvbFBhbmVsLXBhbmVsXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9SZXNldC5tb2R1bGUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICdAL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlc2V0IGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5yZXNldF0sXG4gICAgICBjb250ZW50OiAnUmVzZXQnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrKCkge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZFBhbmVsQ2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cblxuICAgIGRpc3BhdGNoKHsgdHlwZTogYHNodWZmbGVfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYGFkZE51bXNfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHJldmVydF9SRVNFVGAsIGZyb206ICdSZXNldCcgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NvcmVfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHRpbWVyX1JFU0VUYCwgZnJvbTogJ1Jlc2V0JyB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBlcmFzZXJfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYGdyaWRfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9HQU1FYCwgZnJvbTogJ05ld0dhbWVCdG4nIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogJ3ByZXZTY3JlZW5fUkVTRVQnLCBmcm9tOiAnUmVzZXQnLCBwcmV2U2NyZWVuOiAnU1RBUlQnIH0pO1xuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIC8vINCj0LTQsNC70Y/QtdC8INC00L7Rh9C10YDQvdC40LUg0LrQvtC80L/QvtC90LXQvdGC0YtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQntGC0L/QuNGB0LrQsCDRgdC70YPRiNCw0YLQtdC70LXQuVxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicmVzZXRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQ29udHJvbFBhbmVsLVJlc2V0LXJlc2V0XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TYXZlR2FtZS5tb2R1bGUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICdAL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNhdmVHYW1lIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zYXZlXSxcbiAgICAgIGNvbnRlbnQ6ICdTYXZlIGdhbWUnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrKCkge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZFBhbmVsQ2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cblxuICAgIGRpc3BhdGNoKHsgdHlwZTogJ3NhdmVfR0FNRScsIGZyb206ICdTYXZlR2FtZScsIGFjdGlvbjogJ1NhdmVHYW1lJyB9KTtcbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQtNC+0YfQtdGA0L3QuNC1INC60L7QvNC/0L7QvdC10L3RgtGLXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0J7RgtC/0LjRgdC60LAg0YHQu9GD0YjQsNGC0LXQu9C10LlcbiAgICB0aGlzLnJlbW92ZUxpc3RlbmVycygpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNhdmVcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQ29udHJvbFBhbmVsLVNhdmVHYW1lLXNhdmVcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1NldHRpbmdzLm1vZHVsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNldHRpbmdzIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zZXR0aW5nc10sXG4gICAgICBjb250ZW50OiAnU2V0dGluZ3MnLFxuICAgICAgYXR0cmlidXRlczogeyAnZGF0YS1idG4nOiAnYmFjay1idG4nIH0sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuICB9XG5cbiAgaGFuZGxlQ2xpY2soZXZlbnQpIHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX1NFVFRJTkdTYCwgZnJvbTogJ0luZ2FtZVNldHRpbmdzJywgZXZlbnQgfSk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINGB0LvRg9GI0LDRgtC10LvQtdC5XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzZXR0aW5nc1wiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtU2V0dGluZ3Mtc2V0dGluZ3NcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0NlbGwubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ2VsbCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuY2VsbF0sXG4gICAgICBjb250ZW50OiAnMCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiY2VsbFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1HYW1lR3JpZC1DZWxsLWNlbGxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0dhbWVHcmlkLm1vZHVsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgQ2VsbCBmcm9tICcuL0NlbGwvQ2VsbCc7XG5pbXBvcnQgY3JlYXRlR3JpZCBmcm9tICcuLi8uLi8uLi91dGlscy9jcmVhdGVHcmlkJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCBnYW1lTG9naWMgZnJvbSAnLi4vLi4vLi4vdXRpbHMvZ2FtZUxvZ2ljJztcbmltcG9ydCBlcmFzZVNvdW5kIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9kZXNlbGVjdC5tcDMnO1xuaW1wb3J0IHNodWZmbGVHcmlkVmFsdWVzIGZyb20gJy4uLy4uLy4uL3V0aWxzL3NodWZmbGVHcmlkVmFsdWVzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgR2FtZUdyaWQgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmdyaWRdLFxuICAgICAgcGFyZW50LFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXIgPT09ICdPRkYnKSB7XG4gICAgICAgICAgICBjb25zdCBuZXdTdGF0ZSA9IHRoaXMuY2hlY2tVc2VyQ2xpY2soZXZlbnQpO1xuICAgICAgICAgICAgZGlzcGF0Y2goe1xuICAgICAgICAgICAgICB0eXBlOiAndXBkYXRlX0dBTUVTVEFURScsXG4gICAgICAgICAgICAgIGZyb206ICdHcmlkJyxcbiAgICAgICAgICAgICAgYWN0aW9uOiAnVXBkYXRlR3JpZCcsXG4gICAgICAgICAgICAgIG5ld1N0YXRlLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhhcHBTdG9yZS5nZXRTdGF0ZSgpKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5oYW5kbGVFcmFzZXJDbGljayhldmVudCk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFtcbiAgICAgIHRoaXMuaGFuZGxlQ2VsbENsaWNrLFxuICAgICAgdGhpcy5oYW5kbGVBZGRDZWxsc0luR3JpZCxcbiAgICAgIHRoaXMuaGFuZGxlVXNlUmV2ZXJ0LFxuICAgICAgdGhpcy5oYW5kbGVVc2VTaHVmZmxlLFxuICAgIF0pO1xuXG4gICAgdGhpcy5nZXRHcmlkKCk7XG4gIH1cblxuICBoYW5kbGVVc2VTaHVmZmxlID0gKHN0YXRlLCB7IGFjdGlvbiB9KSA9PiB7XG4gICAgaWYgKGFjdGlvbiA9PT0gJ1VzZVNodWZmbGUnKSB7XG4gICAgICBjb25zb2xlLmxvZygnaGFuZGxlVXNlU2h1ZmZsZScpO1xuICAgICAgWy4uLnRoaXMuY2hpbGRyZW5dLmZvckVhY2goKGUpID0+IGUucmVtb3ZlKCkpO1xuICAgICAgY29uc3QgZ3JpZCA9IHNodWZmbGVHcmlkVmFsdWVzKHN0YXRlLmdyaWQpO1xuICAgICAgZ3JpZC5mb3JFYWNoKChjKSA9PiAoYy5zZWxlY3RlZCA9IGZhbHNlKSk7XG4gICAgICBkaXNwYXRjaCh7XG4gICAgICAgIHR5cGU6ICdncmlkX1VQREFURScsXG4gICAgICAgIGZyb206ICdHcmlkJyxcbiAgICAgICAgYWN0aW9uOiAnR3JpZFVwZGF0ZVdpdGhTaHVmZmxlJyxcbiAgICAgICAgZ3JpZCxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgY2hpbGRyZW4gPSB0aGlzPy5jaGlsZHJlbjtcbiAgICAgIGNoaWxkcmVuLmZvckVhY2goKGMsIGkpID0+IHtcbiAgICAgICAgaWYgKCFncmlkW2ldLmFjdGl2ZSkgYy5zZXRDbGFzc2VzKCdpbmFjdGl2ZScpO1xuICAgICAgfSk7XG4gICAgfVxuICB9O1xuXG4gIGhhbmRsZVVzZVJldmVydCA9IChzdGF0ZSwgeyBhY3Rpb24gfSkgPT4ge1xuICAgIGlmIChhY3Rpb24gPT09ICdVc2VSZXZlcnQnKSB7XG4gICAgICBjb25zb2xlLmxvZygnaGFuZGxlVXNlUmV2ZXJ0Jyk7XG4gICAgICBbLi4udGhpcy5jaGlsZHJlbl0uZm9yRWFjaCgoZSkgPT4gZS5yZW1vdmUoKSk7XG4gICAgICBjb25zdCBncmlkID0gc3RhdGUuZ3JpZDtcbiAgICAgIGdyaWQuZm9yRWFjaCgoYykgPT4gKGMuc2VsZWN0ZWQgPSBmYWxzZSkpO1xuICAgICAgZGlzcGF0Y2goe1xuICAgICAgICB0eXBlOiAnZ3JpZF9VUERBVEUnLFxuICAgICAgICBmcm9tOiAnR3JpZCcsXG4gICAgICAgIGFjdGlvbjogJ0dyaWRVcGRhdGVXaXRoUmV2ZXJ0JyxcbiAgICAgICAgZ3JpZCxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgY2hpbGRyZW4gPSB0aGlzPy5jaGlsZHJlbjtcbiAgICAgIGNoaWxkcmVuLmZvckVhY2goKGMsIGkpID0+IHtcbiAgICAgICAgaWYgKCFncmlkW2ldLmFjdGl2ZSkgYy5zZXRDbGFzc2VzKCdpbmFjdGl2ZScpO1xuICAgICAgfSk7XG4gICAgfVxuICB9O1xuXG4gIGdldEdyaWQoKSB7XG4gICAgLy8gY29uc3QgZ3JpZCA9IGFwcFN0b3JlLmdldFN0YXRlKCkuZ3JpZDtcbiAgICAvLyBpZiAoZ3JpZC5sZW5ndGgpXG4gICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgIGNvbnNvbGUubG9nKCdPbmVVcGRhdGVHcmlkJyk7XG4gICAgY29uc3QgZ3JpZCA9IHN0YXRlLmdyaWQubGVuZ3RoID8gYXBwU3RvcmUuZ2V0U3RhdGUoKS5ncmlkIDogY3JlYXRlR3JpZCgpO1xuICAgIHRoaXMucmVuZGVyR3JpZChncmlkKTtcbiAgICBkaXNwYXRjaCh7XG4gICAgICB0eXBlOiAnZ3JpZF9DUkVBVEUnLFxuICAgICAgZnJvbTogJ0dyaWQnLFxuICAgICAgYWN0aW9uOiAnT25lVXBkYXRlR3JpZCcsXG4gICAgICBncmlkLFxuICAgIH0pO1xuICB9XG5cbiAgcmVuZGVyR3JpZChncmlkKSB7XG4gICAgdGhpcy5zZXRDaGlsZHJlbihcbiAgICAgIGdyaWQubWFwKCh7IHZhbHVlLCBpZCwgc2VsZWN0ZWQgfSkgPT4ge1xuICAgICAgICBjb25zdCBjZWxsID0gbmV3IENlbGwoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgICAgIGlmIChzZWxlY3RlZCkgY2VsbC5zZXRDbGFzc2VzKFsnc2VsZWN0ZWQnXSk7XG4gICAgICAgIGNlbGwuc2V0Q29udGVudCh2YWx1ZSk7XG4gICAgICAgIGNlbGwuc2V0SWQoaWQpO1xuICAgICAgICBjZWxsLmVsZW1lbnQuZGF0YXNldC5pZCA9IGlkO1xuICAgICAgICByZXR1cm4gY2VsbDtcbiAgICAgIH0pXG4gICAgKTtcbiAgICAvLyBkaXNwYXRjaCh7IHR5cGU6ICdncmlkX1VQREFURScsIGZyb206ICdHcmlkJywgZ3JpZCB9KTtcbiAgfVxuXG4gIGNoZWNrVXNlckNsaWNrKGV2ZW50KSB7XG4gICAgY29uc3QgY2VsbEVsZW1lbnQgPSBldmVudC50YXJnZXQuY2xvc2VzdCgnW2RhdGEtaWRdJyk7XG4gICAgaWYgKCFjZWxsRWxlbWVudCkgcmV0dXJuO1xuICAgIHJldHVybiBnYW1lTG9naWMoZXZlbnQsIGFwcFN0b3JlLmdldFN0YXRlKCkpO1xuICB9XG5cbiAgaGFuZGxlQ2VsbENsaWNrID0gKHN0YXRlLCB7IGZyb20gfSkgPT4ge1xuICAgIC8vIGNvbnN0IHRlc3QgPSB7Li4uc3RydWN0dXJlZENsb25lKHN0YXRlKX1cbiAgICAvLyBjb25zb2xlLmxvZyh0ZXN0KTtcblxuICAgIGlmIChmcm9tICE9PSAnR3JpZCcpIHJldHVybjtcblxuICAgIGNvbnN0IHsgZ3JpZCB9ID0gc3RhdGU7XG4gICAgaWYgKCFncmlkIHx8IGdyaWQubGVuZ3RoID09PSAwKSByZXR1cm47IC8vIDwtLS0g0LfQsNGJ0LjRgtCwINC+0YIg0L/Rg9GB0YLQvtCz0L4g0LPRgNC40LTQsFxuXG4gICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjZWxsLCBpKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gZ3JpZFtpXTtcbiAgICAgIGlmICghZGF0YSkgcmV0dXJuOyAvLyA8LS0tINC30LDRidC40YLQsFxuICAgICAgY2VsbC5zZXRDb250ZW50KGdyaWRbaV0udmFsdWUpO1xuXG4gICAgICBpZiAoIWdyaWRbaV0uYWN0aXZlKSB7XG4gICAgICAgIGNlbGwuc2V0Q2xhc3NlcygnaW5hY3RpdmUnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNlbGwucmVtb3ZlQ2xhc3NlcygnaW5hY3RpdmUnKTtcbiAgICAgIH1cblxuICAgICAgaWYgKGdyaWRbaV0uc2VsZWN0ZWQpIHtcbiAgICAgICAgY2VsbC5zZXRDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2VsbC5yZW1vdmVDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgfVxuICAgIH0pO1xuICB9O1xuXG4gIGhhbmRsZUFkZENlbGxzSW5HcmlkID0gKF8sIHsgZnJvbSwgYWN0aW9uLCBncmlkIH0pID0+IHtcbiAgICBpZiAoXG4gICAgICBmcm9tID09PSAnQWRkJyB8fFxuICAgICAgYWN0aW9uID09PSAnR3JpZFVwZGF0ZVdpdGhSZXZlcnQnIHx8XG4gICAgICBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFNodWZmbGUnXG4gICAgKSB7XG4gICAgICB0aGlzLnJvb3Quc2V0Q2xhc3NlcygnYmxvY2tlZCcpO1xuICAgICAgY29uc3QgbmV3SW5kZXhlcyA9IGdyaWRcbiAgICAgICAgLm1hcCgoZSwgaSkgPT4gKCF0aGlzLmNoaWxkcmVuW2ldID8gaSA6IG51bGwpKVxuICAgICAgICAuZmlsdGVyKChpKSA9PiBpICE9PSBudWxsKTtcblxuICAgICAgaWYgKG5ld0luZGV4ZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYWRkTmV4dCA9ICgpID0+IHtcbiAgICAgICAgY29uc3QgaSA9IG5ld0luZGV4ZXMuc2hpZnQoKTtcbiAgICAgICAgaWYgKGkgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZGF0YSA9IGdyaWRbaV07XG4gICAgICAgIGlmICghZGF0YSkge1xuICAgICAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGNlbGwgPSBuZXcgQ2VsbCh7IHBhcmVudDogdGhpcyB9KTtcbiAgICAgICAgY2VsbC5zZXRDb250ZW50KGRhdGEudmFsdWUpO1xuICAgICAgICBjZWxsLnNldElkKGRhdGEuaWQpO1xuICAgICAgICBjZWxsLmVsZW1lbnQuZGF0YXNldC5pZCA9IGRhdGEuaWQ7XG5cbiAgICAgICAgdGhpcy5zZXRDaGlsZHJlbihbY2VsbF0pO1xuXG4gICAgICAgIGlmIChcbiAgICAgICAgICBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFJldmVydCcgfHxcbiAgICAgICAgICBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFNodWZmbGUnXG4gICAgICAgICkge1xuICAgICAgICAgIGFkZE5leHQoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzZXRUaW1lb3V0KGFkZE5leHQsIDEwKTtcbiAgICAgICAgfVxuICAgICAgfTtcblxuICAgICAgYWRkTmV4dCgpO1xuICAgIH1cbiAgfTtcblxuICBoYW5kbGVFcmFzZXJDbGljayA9IChldmVudCkgPT4ge1xuICAgIGNvbnN0IGNlbGxFbGVtZW50ID0gZXZlbnQudGFyZ2V0LmNsb3Nlc3QoJ1tkYXRhLWlkXScpO1xuICAgIGlmICghY2VsbEVsZW1lbnQpIHJldHVybjsgLy8g0LfQsNGJ0LjRgtCwXG5cbiAgICBjb25zdCBjZWxsSWQgPSBjZWxsRWxlbWVudC5kYXRhc2V0LmlkO1xuICAgIGNvbnN0IGdyaWQgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQ7XG4gICAgY29uc3QgY2VsbEluR3JpZCA9IGdyaWQuZmluZCgoYykgPT4gU3RyaW5nKGMuaWQpID09PSBTdHJpbmcoY2VsbElkKSk7XG4gICAgaWYgKCFjZWxsSW5HcmlkKSByZXR1cm47IC8vINC30LDRidC40YLQsCDQvtGCIG51bGxcblxuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpbyhlcmFzZVNvdW5kKTtcbiAgICAgIGF1ZGlvLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuXG4gICAgY2VsbEluR3JpZC52YWx1ZSA9ICcnO1xuICAgIGNlbGxJbkdyaWQuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgICBjZWxsSW5HcmlkLmFjdGl2ZSA9IGZhbHNlO1xuXG4gICAgZGlzcGF0Y2goe1xuICAgICAgdHlwZTogJ0VSQVNFUl9VU0UnLFxuICAgICAgZnJvbTogJ0VyYXNlcicsXG4gICAgfSk7XG5cbiAgICBkaXNwYXRjaCh7XG4gICAgICB0eXBlOiAnZ3JpZF9VUERBVEUnLFxuICAgICAgZnJvbTogJ0dyaWQnLFxuICAgICAgYWN0aW9uOiAnVXBkYXRlRXJhc2VDb3VudCcsXG4gICAgICBncmlkLFxuICAgIH0pO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiZ3JpZFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1HYW1lR3JpZC1ncmlkXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9HYW1lU2NyZWVuLm1vZHVsZSc7XG5pbXBvcnQgQXNzaXN0UGFuZWwgZnJvbSAnLi9Bc3Npc3RQYW5lbC9Bc3Npc3RQYW5lbCc7XG5pbXBvcnQgQ29udHJvbFBhbmVsIGZyb20gJy4vQ29udHJvbFBhbmVsL0NvbnRyb2xQYW5lbCc7XG5pbXBvcnQgSW5mb1BhbmVsIGZyb20gJy4vSW5mb1BhbmVsL0luZm9QYW5lbCc7XG5pbXBvcnQgR2FtZUdyaWQgZnJvbSAnLi9HYW1lR3JpZC9HYW1lR3JpZCc7XG5pbXBvcnQgQmFjayBmcm9tICcuLi9CYWNrL0JhY2snO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBHYW1lU2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW4ubGVuZ3RoID0gMDtcblxuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgbmV3IEluZm9QYW5lbCh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBDb250cm9sUGFuZWwoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgQXNzaXN0UGFuZWwoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgR2FtZUdyaWQoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgQmFjayh7IHBhcmVudDogdGhpcyB9KSxcbiAgICBdKTtcbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLXNjcmVlblwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vSW5mb1BhbmVsLm1vZHVsZSc7XG5pbXBvcnQgTW9kZSBmcm9tICcuL01vZGUvTW9kZSc7XG5pbXBvcnQgUG9pbnRzIGZyb20gJy4vU2NvcmUvU2NvcmUnO1xuaW1wb3J0IFRpbWVyIGZyb20gJy4vVGltZXIvVGltZXInO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBJbmZvUGFuZWwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnBhbmVsXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBuZXcgTW9kZSh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBQb2ludHMoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgVGltZXIoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicGFuZWxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tSW5mb1BhbmVsLXBhbmVsXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9Nb2RlLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE1vZGUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLm1vZGVdLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5nYW1lTW9kZSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJtb2RlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1Nb2RlLW1vZGVcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1Njb3JlLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNjb3JlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY29yZV0sXG4gICAgICBjb250ZW50OiBgJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnNjb3JlfS8xMDBgLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlQ2hlY2tTY29yZV0pO1xuICB9XG5cbiAgaGFuZGxlQ2hlY2tTY29yZSA9IChzdGF0ZSwgeyBmcm9tIH0pID0+IHtcbiAgICBpZiAoZnJvbSAhPT0gJ0dyaWQnKSByZXR1cm47XG4gICAgdGhpcy5zZXRDb250ZW50KGAke2FwcFN0b3JlLmdldFN0YXRlKCkuc2NvcmV9LzEwMGApO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJwb2ludHNcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tSW5mb1BhbmVsLVNjb3JlLXBvaW50c1wifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vVGltZXIubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGltZXIgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnRpbWVyXSxcbiAgICAgIGNvbnRlbnQ6ICcwMDowMCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVTdG9yZVVwZGF0ZV0pO1xuXG4gICAgY29uc3QgeyB0aW1lID0gMCwgc2NyZWVuIH0gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgIHRoaXMudXBkYXRlRGlzcGxheSh0aW1lKTtcbiAgICBpZiAoc2NyZWVuID09PSAnR0FNRScpIHRoaXMuc3RhcnRUaW1lcigpO1xuICB9XG5cbiAgaGFuZGxlU3RvcmVVcGRhdGUgPSAoc3RhdGUpID0+IHtcbiAgICBjb25zdCB7IHNjcmVlbiwgdGltZSA9IDAgfSA9IHN0YXRlO1xuICAgIHRoaXMudXBkYXRlRGlzcGxheSh0aW1lKTtcbiAgICBpZiAoc2NyZWVuID09PSAnR0FNRScpIHtcbiAgICAgIGlmICghdGhpcy50aW1lcikgdGhpcy5zdGFydFRpbWVyKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICh0aGlzLnRpbWVyKSB0aGlzLnN0b3BUaW1lcigpO1xuICAgIH1cbiAgfTtcblxuICB1cGRhdGVEaXNwbGF5KHNlY29uZHMgPSAwKSB7XG4gICAgaWYgKCF0aGlzLmVsZW1lbnQpIHJldHVybjsgLy8g0Y3Qu9C10LzQtdC90YIg0YPQttC1INGD0LTQsNC70ZHQvSwg0L/RgNC+0YHRgtC+INCy0YvRhdC+0LTQuNC8XG4gICAgY29uc3QgbSA9IFN0cmluZyhNYXRoLmZsb29yKHNlY29uZHMgLyA2MCkpLnBhZFN0YXJ0KDIsICcwJyk7XG4gICAgY29uc3QgcyA9IFN0cmluZyhzZWNvbmRzICUgNjApLnBhZFN0YXJ0KDIsICcwJyk7XG4gICAgdGhpcy5zZXRDb250ZW50KGAke219OiR7c31gKTtcbiAgfVxuXG4gIHN0YXJ0VGltZXIoKSB7XG4gICAgdGhpcy5zdG9wVGltZXIoKTtcbiAgICB0aGlzLnRpbWVyID0gc2V0SW50ZXJ2YWwoKGV2ZW50KSA9PiB7XG4gICAgICBkaXNwYXRjaCh7IHR5cGU6ICd0aW1lcl9USUNLJywgZnJvbTogJ1RpbWVyJywgZXZlbnQgfSk7XG4gICAgfSwgMTAwMCk7XG4gIH1cblxuICBzdG9wVGltZXIoKSB7XG4gICAgaWYgKHRoaXMudGltZXIpIHtcbiAgICAgIGNsZWFySW50ZXJ2YWwodGhpcy50aW1lcik7XG4gICAgICB0aGlzLnRpbWVyID0gbnVsbDtcbiAgICB9XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkodGhpcy51bnN1YnNjcmliZXMpKSB7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcy5mb3JFYWNoKCh1KSA9PiB0eXBlb2YgdSA9PT0gJ2Z1bmN0aW9uJyAmJiB1KCkpO1xuICAgIH0gZWxzZSBpZiAodHlwZW9mIHRoaXMudW5zdWJzY3JpYmVzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcygpO1xuICAgIH1cbiAgICB0aGlzLnN0b3BUaW1lcigpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInRpbWVyXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1UaW1lci10aW1lclwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vUmVzdWx0c1NjcmVlbi5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZXN1bHRzU2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIC8vIHRoaXMuc2V0Q2hpbGRyZW4oW25ldyBTdGFydFNjcmVlbih7IHBhcmVudDogdGhpcyB9KV0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNjcmVlblwiOlwic3JjLWNvbXBvbmVudHMtUmVzdWx0c1NjcmVlbi1zY3JlZW5cIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IFRpdGxlIGZyb20gJy4uL1RpdGxlL1RpdGxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TZXR0aW5nc1NjcmVlbi5tb2R1bGUnO1xuaW1wb3J0IEJhY2sgZnJvbSAnLi4vQmFjay9CYWNrJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCBzb3VuZE1lbnVDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2V0dGluZ3NTY3JlZW4gZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW1xuICAgICAgdGhpcy5oYW5kbGVDaGFuZ2VTb3VuZCxcbiAgICAgIHRoaXMuaGFuZGxlQ2hhbmdlVGhlbWUsXG4gICAgXSk7XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnN0IHNvdW5kID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgU09VTkQ6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZH1gLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4ge1xuICAgICAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgICAgIHR5cGU6IGBzb3VuZF9UT0dHTEVgLFxuICAgICAgICAgICAgZnJvbTogJ1NldHRpbmdzU291bmQnLFxuICAgICAgICAgICAgZXZlbnQsXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgICAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kTWVudUNsaWNrKTtcbiAgICAgICAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgY29uc3QgdGhlbWUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBUSEVNRTogJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnRoZW1lfWAsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PiB7XG4gICAgICAgICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgICAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kTWVudUNsaWNrKTtcbiAgICAgICAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgZGlzcGF0Y2goe1xuICAgICAgICAgICAgdHlwZTogYHRoZW1lX1RPR0dMRWAsXG4gICAgICAgICAgICBmcm9tOiAnU2V0dGluZ3NUaGVtZScsXG4gICAgICAgICAgICBldmVudCxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIGNvbnRhaW5lci5zZXRDaGlsZHJlbihbc291bmQsIHRoZW1lXSksXG4gICAgICBuZXcgQmFjayh7IHBhcmVudDogdGhpcyB9KSxcbiAgICBdKTtcbiAgfVxuXG4gIGhhbmRsZUNoYW5nZVNvdW5kKF8sIHsgZnJvbSwgZXZlbnQgfSA9IHt9KSB7XG4gICAgaWYgKGZyb20gPT09ICdTZXR0aW5nc1NvdW5kJykge1xuICAgICAgZXZlbnQudGFyZ2V0LnRleHRDb250ZW50ID0gYFNPVU5EOiAke2FwcFN0b3JlLmdldFN0YXRlKCkuc291bmR9YDtcbiAgICB9XG4gIH1cblxuICBoYW5kbGVDaGFuZ2VUaGVtZShfLCB7IGZyb20sIGV2ZW50IH0gPSB7fSkge1xuICAgIGlmIChmcm9tID09PSAnU2V0dGluZ3NUaGVtZScpIHtcbiAgICAgIGV2ZW50LnRhcmdldC50ZXh0Q29udGVudCA9IGBUSEVNRTogJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnRoZW1lfWA7XG4gICAgICBjb25zdCBjdXJyZW50ID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmdldEF0dHJpYnV0ZSgnZGF0YS10aGVtZScpO1xuICAgICAgaWYgKGN1cnJlbnQgPT09ICdkYXJrJykge1xuICAgICAgICBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc2V0QXR0cmlidXRlKCdkYXRhLXRoZW1lJywgJ2xpZ2h0Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc2V0QXR0cmlidXRlKCdkYXRhLXRoZW1lJywgJ2RhcmsnKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1TZXR0aW5nc1NjcmVlbi1zY3JlZW5cIixcImNvbnRhaW5lclwiOlwic3JjLWNvbXBvbmVudHMtU2V0dGluZ3NTY3JlZW4tY29udGFpbmVyXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBUaXRsZSBmcm9tICcuLi9UaXRsZS9UaXRsZSc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU3RhcnRTY3JlZW4ubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCB7IGNvbnN0YW50cyB9IGZyb20gJy4uLy4uL2NvbnN0YW50cy9nYW1lQ29uc3RhbnRzJztcbmltcG9ydCBzb3VuZE1lbnVDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU3RhcnRTY3JlZW4gZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcih7XG4gICAgICAuLi5wcm9wcyxcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlQ2hhbmdlR2FtZU1vZGVdKTtcblxuICAgIGNvbnN0IHRyZWUgPSB0aGlzLnJlbmRlcigpO1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4odHJlZSk7XG4gIH1cblxuICAvLyAtLS0gUkVOREVSIFJPT1QgLS0tXG4gIHJlbmRlcigpIHtcbiAgICBjb25zdCB0aXRsZSA9IHRoaXMucmVuZGVyVGl0bGUoKTtcbiAgICBjb25zdCBtZW51ID0gdGhpcy5yZW5kZXJNZW51KCk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMucHVzaCh0aXRsZSwgbWVudSk7XG4gICAgcmV0dXJuIFt0aXRsZSwgbWVudV07XG4gIH1cblxuICAvLyAtLS0gVElUTEUgU0VDVElPTiAtLS1cbiAgcmVuZGVyVGl0bGUoKSB7XG4gICAgY29uc3QgY29udGFpbmVyID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgY29uc3QgdGl0bGUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gxJyxcbiAgICAgIGNvbnRlbnQ6IGBQYWlyICdlbSBVcGAsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnN0IGxpbmsgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnYScsXG4gICAgICBocmVmOiAnaHR0cHM6Ly9naXRodWIuY29tL1BlY2NvcGEnLFxuICAgICAgYXR0cmlidXRlczogeyB0YXJnZXQ6ICdfYmxhbmsnIH0sXG4gICAgICBjb250ZW50OiAnYnkgUGVjY29wYScsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnRhaW5lci5zZXRDaGlsZHJlbihbdGl0bGUsIGxpbmtdKTtcblxuICAgIHJldHVybiBjb250YWluZXI7XG4gIH1cblxuICAvLyAtLS0gTUVOVSBTRUNUSU9OIC0tLVxuICByZW5kZXJNZW51KCkge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIFJFU1VNRSBHQU1FXG4gICAgdGhpcy5yZXN1bWVHYW1lID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgUkVTVU1FYCxcbiAgICAgIGNsYXNzZXM6IGFwcFN0b3JlLmdldFN0YXRlKCkudGltZSA/IFtdIDogc3R5bGVzLmRpc2FibGVkLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiB0aGlzLm9uUmVzdW1lQ2xpY2ssXG4gICAgICB9LFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICAvLyBORVcgR0FNRVxuICAgIGNvbnN0IG5ld0dhbWUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBORVcgR0FNRWAsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IHRoaXMub25OZXdHYW1lQ2xpY2ssXG4gICAgICB9LFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICAvLyBDT05USU5VRSBHQU1FXG4gICAgY29uc3QgY29udGludWVHYW1lID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgQ09OVElOVUVgLFxuICAgICAgY2xhc3NlczpcbiAgICAgICAgT2JqZWN0LmtleXMoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zYXZlR2FtZSkubGVuZ3RoID09PSAwXG4gICAgICAgICAgPyBzdHlsZXMuZGlzYWJsZWRcbiAgICAgICAgICA6IFtdLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiB0aGlzLm9uQ29udGludWVDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIEdBTUUgU0VUVElOR1NcbiAgICBjb25zdCBnYW1lU2V0dGluZ3MgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBTRVRUSU5HU2AsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IHRoaXMub25TZXR0aW5nc0NsaWNrLFxuICAgICAgfSxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgLy8gR0FNRSBSRVNVTFRTXG4gICAgY29uc3QgZ2FtZVJlc3VsdHMgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBSRVNVTFRTYCxcbiAgICAgIGNsYXNzZXM6IGFwcFN0b3JlLmdldFN0YXRlKCkuaGFzUmVzdWx0cyA/IFtdIDogc3R5bGVzLmRpc2FibGVkLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiB0aGlzLm9uUmVzdWx0c0NsaWNrLFxuICAgICAgfSxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgLy8gR0FNRSBNT0RFIFNXSVRDSEVSXG4gICAgdGhpcy5nYW1lTW9kZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5nYW1lTW9kZSxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vbkNoYW5nZU1vZGVDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnN0IGNoaWxkcmVuID0gW1xuICAgICAgdGhpcy5yZXN1bWVHYW1lLFxuICAgICAgbmV3R2FtZSxcbiAgICAgIGNvbnRpbnVlR2FtZSxcbiAgICAgIHRoaXMuZ2FtZU1vZGUsXG4gICAgICBnYW1lU2V0dGluZ3MsXG4gICAgICBnYW1lUmVzdWx0cyxcbiAgICBdO1xuXG4gICAgY29udGFpbmVyLnNldENoaWxkcmVuKGNoaWxkcmVuKTtcblxuICAgIHJldHVybiBjb250YWluZXI7XG4gIH1cblxuICAvLyAtLS0gSEFORExFUlMgLS0tXG4gIG9uUmVzdW1lQ2xpY2sgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRNZW51Q2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fR0FNRWAsIGZyb206ICdSZXN1bWVHYW1lQnRuJywgZXZlbnQgfSk7XG4gIH07XG5cbiAgb25OZXdHYW1lQ2xpY2sgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRNZW51Q2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBzaHVmZmxlX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG5SZXNldCcgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgcmV2ZXJ0X1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG5SZXNldCcgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgZ3JpZF9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuUmVzZXQnLCBldmVudCB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY29yZV9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuJywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgdGltZXJfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYGVyYXNlcl9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuJyB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBhZGROdW1zX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG4nLCBldmVudCB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fR0FNRWAsIGZyb206ICdOZXdHYW1lQnRuJywgZXZlbnQgfSk7XG4gIH07XG5cbiAgb25Db250aW51ZUNsaWNrID0gKCkgPT4ge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuICAgIGRpc3BhdGNoKHsgdHlwZTogYGNvbnRpbnVlX0dBTUVgLCBmcm9tOiAnQ29udGludWVJbmdhbWUnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9HQU1FYCwgZnJvbTogJ1Jlc3VtZUdhbWVCdG4nIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogJ3ByZXZTY3JlZW5fUkVTRVQnLCBmcm9tOiAnUmVzZXQnLCBwcmV2U2NyZWVuOiAnU1RBUlQnIH0pO1xuICB9O1xuXG4gIG9uU2V0dGluZ3NDbGljayA9IChldmVudCkgPT4ge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9TRVRUSU5HU2AsIGZyb206ICdTZXR0aW5nc0J0bicsIGV2ZW50IH0pO1xuICB9O1xuXG4gIG9uUmVzdWx0c0NsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kTWVudUNsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX1JFU1VMVFNgLCBmcm9tOiAnUmVzdWx0c0J0bicsIGV2ZW50IH0pO1xuICB9O1xuXG4gIG9uQ2hhbmdlTW9kZUNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kTWVudUNsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgY29uc3QgbW9kZXMgPSBjb25zdGFudHMubW9kZXM7XG4gICAgY29uc3QgY3VycmVudE1vZGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdhbWVNb2RlO1xuICAgIGNvbnN0IG5leHRNb2RlID0gbW9kZXNbKG1vZGVzLmluZGV4T2YoY3VycmVudE1vZGUpICsgMSkgJSBtb2Rlcy5sZW5ndGhdO1xuXG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgZ3JpZF9SRVNFVGAsIGZyb206ICdHYW1lTW9kZUJ0bicsIGV2ZW50IH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjb3JlX1JFU0VUYCwgZnJvbTogJ0dhbWVNb2RlQnRuJywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgdGltZXJfUkVTRVRgLCBmcm9tOiAnR2FtZU1vZGVCdG4nLCBldmVudCB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBnYW1lTW9kZV8ke25leHRNb2RlfWAsIGZyb206ICdHYW1lTW9kZUJ0bicsIGV2ZW50IH0pO1xuICB9O1xuXG4gIC8vIC0tLSBTVE9SRSBDSEFOR0UgLS0tXG4gIGhhbmRsZUNoYW5nZUdhbWVNb2RlID0gKHsgZ2FtZU1vZGUgfSwgeyBmcm9tLCBldmVudCB9KSA9PiB7XG4gICAgaWYgKGZyb20gIT09ICdHYW1lTW9kZUJ0bicgfHwgIWV2ZW50KSByZXR1cm47XG5cbiAgICBpZiAoY29uc3RhbnRzLm1vZGVzLmluY2x1ZGVzKGV2ZW50LnRhcmdldC50ZXh0Q29udGVudCkpIHtcbiAgICAgIGV2ZW50LnRhcmdldC50ZXh0Q29udGVudCA9IGdhbWVNb2RlO1xuICAgIH1cblxuICAgIHRoaXMucmVzdW1lR2FtZS5zZXRDbGFzc2VzKGFwcFN0b3JlLmdldFN0YXRlKCkudGltZSA/IFtdIDogc3R5bGVzLmRpc2FibGVkKTtcbiAgfTtcblxuICAvLyAtLS0gQ0xFQU5VUCAtLS1cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcblxuICAgIC8vINGD0LTQsNC70Y/QtdC8INCy0YHQtdGFINC00LXRgtC10LlcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjKSA9PiBjLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNjcmVlblwiOlwic3JjLWNvbXBvbmVudHMtU3RhcnRTY3JlZW4tc2NyZWVuXCIsXCJjb250YWluZXJcIjpcInNyYy1jb21wb25lbnRzLVN0YXJ0U2NyZWVuLWNvbnRhaW5lclwiLFwiZGlzYWJsZWRcIjpcInNyYy1jb21wb25lbnRzLVN0YXJ0U2NyZWVuLWRpc2FibGVkXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZSBmcm9tICcuL1RpdGxlLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRpdGxlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgY2xhc3Nlczogc3R5bGVbcHJvcHMuZWxlbWVudF0sXG4gICAgICAuLi5wcm9wcyxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJoMVwiOlwic3JjLWNvbXBvbmVudHMtVGl0bGUtaDFcIixcImgyXCI6XCJzcmMtY29tcG9uZW50cy1UaXRsZS1oMlwifTsiLCJleHBvcnQgY29uc3QgY29uc3RhbnRzID0ge1xuICBtb2RlczogWydDTEFTU0lDJywgJ1JBTkRPTScsICdDSEFPVElDJ10sXG4gIGNsYXNzaWNHcmlkOiBbXG4gICAgMSwgMiwgMywgNCwgNSwgNiwgNywgOCwgOSwgMSwgMSwgMSwgMiwgMSwgMywgMSwgNCwgMSwgNSwgMSwgNiwgMSwgNywgMSwgOCxcbiAgICAxLCA5LFxuICBdLFxufTtcbiIsImV4cG9ydCBkZWZhdWx0IGNsYXNzIEJhc2VDb21wb25lbnQge1xuICAjZWxlbWVudCA9IG51bGw7XG4gICNjaGlsZHJlbiA9IFtdO1xuICAjcGFyZW50ID0gbnVsbDtcbiAgI2xpc3RlbmVycyA9IFtdO1xuXG4gIGNvbnN0cnVjdG9yKHsgZWxlbWVudCwgbmFtZXNwYWNlLCBwYXJlbnQsIC4uLnJlc3QgfSkge1xuICAgIGlmICghZWxlbWVudCkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdQcm92aWRlIGEgdmFsaWQgYGVsZW1lbnRgLicpO1xuICAgIH1cblxuICAgIHRoaXMuY3JlYXRlRWxlbWVudChlbGVtZW50LCBuYW1lc3BhY2UpO1xuICAgIGlmIChwYXJlbnQpIHRoaXMuI3BhcmVudCA9IHBhcmVudDtcblxuICAgIC8vINCQ0LLRgtC+0LzQsNGC0LjRh9C10YHQutC40Lkg0LLRi9C30L7QsiBzZXRYINC00LvRjyBwcm9wc1xuICAgIE9iamVjdC5lbnRyaWVzKHJlc3QpLmZvckVhY2goKFtrZXksIHZhbHVlXSkgPT4ge1xuICAgICAgY29uc3QgbWV0aG9kID0gYHNldCR7a2V5WzBdLnRvVXBwZXJDYXNlKCl9JHtrZXkuc2xpY2UoMSl9YDtcbiAgICAgIGlmICh0eXBlb2YgdGhpc1ttZXRob2RdID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHRoaXNbbWV0aG9kXSh2YWx1ZSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICAvLyA9PT0gR0VUVEVSUyA9PT1cbiAgZ2V0IGVsZW1lbnQoKSB7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cbiAgZ2V0IGNoaWxkcmVuKCkge1xuICAgIHJldHVybiB0aGlzLiNjaGlsZHJlbjtcbiAgfVxuICBnZXQgcGFyZW50KCkge1xuICAgIHJldHVybiB0aGlzLiNwYXJlbnQ7XG4gIH1cbiAgZ2V0IHJvb3QoKSB7XG4gICAgcmV0dXJuIHRoaXMuI3BhcmVudCA/IHRoaXMuI3BhcmVudC5yb290IDogdGhpcztcbiAgfVxuXG4gIC8vID09PSBDUkVBVElPTiA9PT1cbiAgY3JlYXRlRWxlbWVudChlbGVtZW50LCBuYW1lc3BhY2UpIHtcbiAgICB0aGlzLiNlbGVtZW50ID0gbmFtZXNwYWNlXG4gICAgICA/IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnROUyhuYW1lc3BhY2UsIGVsZW1lbnQpXG4gICAgICA6IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoZWxlbWVudCk7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICAvLyA9PT0gTElTVEVORVJTID09PVxuICBzZXRMaXN0ZW5lcnMobGlzdGVuZXJzKSB7XG4gICAgY29uc3QgZW50cmllcyA9IE9iamVjdC5lbnRyaWVzKGxpc3RlbmVycyk7XG4gICAgZW50cmllcy5mb3JFYWNoKChbZXZlbnQsIGhhbmRsZXJdKSA9PiB7XG4gICAgICB0aGlzLiNlbGVtZW50Py5hZGRFdmVudExpc3RlbmVyKGV2ZW50LCBoYW5kbGVyKTtcbiAgICAgIHRoaXMuI2xpc3RlbmVycy5wdXNoKHsgZXZlbnQsIGhhbmRsZXIgfSk7XG4gICAgfSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZW1vdmVMaXN0ZW5lcnMoKSB7XG4gICAgdGhpcy4jbGlzdGVuZXJzLmZvckVhY2goKHsgZXZlbnQsIGhhbmRsZXIgfSkgPT5cbiAgICAgIHRoaXMuI2VsZW1lbnQ/LnJlbW92ZUV2ZW50TGlzdGVuZXIoZXZlbnQsIGhhbmRsZXIpXG4gICAgKTtcbiAgICB0aGlzLiNsaXN0ZW5lcnMgPSBbXTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBDTEFTU0VTID09PVxuICBzZXRDbGFzc2VzKGNsYXNzZXMpIHtcbiAgICB0aGlzLiNlbGVtZW50Py5jbGFzc0xpc3QuYWRkKC4uLnRoaXMuI25vcm1hbGl6ZUFycmF5KGNsYXNzZXMpKTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHJlbW92ZUNsYXNzZXMoY2xhc3Nlcykge1xuICAgIHRoaXMuI2VsZW1lbnQ/LmNsYXNzTGlzdC5yZW1vdmUoLi4udGhpcy4jbm9ybWFsaXplQXJyYXkoY2xhc3NlcykpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdG9nZ2xlQ2xhc3NlcyhjbGFzc2VzKSB7XG4gICAgdGhpcy4jbm9ybWFsaXplQXJyYXkoY2xhc3NlcykuZm9yRWFjaCgoY2xzKSA9PiB7XG4gICAgICB0aGlzLiNlbGVtZW50Py5jbGFzc0xpc3QudG9nZ2xlKGNscyk7XG4gICAgfSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQVRUUklCVVRFUyA9PT1cbiAgc2V0QXR0cmlidXRlcyhhdHRyaWJ1dGVzKSB7XG4gICAgaWYgKCFhdHRyaWJ1dGVzKSByZXR1cm4gdGhpcztcbiAgICBPYmplY3QuZW50cmllcyhhdHRyaWJ1dGVzKS5mb3JFYWNoKChba2V5LCB2YWx1ZV0pID0+IHtcbiAgICAgIGlmICh2YWx1ZSA9PT0gZmFsc2UgfHwgdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICB0aGlzLiNlbGVtZW50LnJlbW92ZUF0dHJpYnV0ZShrZXkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy4jZWxlbWVudC5zZXRBdHRyaWJ1dGUoa2V5LCB2YWx1ZSk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ0hJTERSRU4gPT09XG4gIHNldENoaWxkcmVuKGNoaWxkcmVuKSB7XG4gICAgY29uc3QgZnJhZ21lbnQgPSBkb2N1bWVudC5jcmVhdGVEb2N1bWVudEZyYWdtZW50KCk7XG4gICAgY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IHtcbiAgICAgIGZyYWdtZW50LmFwcGVuZENoaWxkKGNoaWxkLmVsZW1lbnQpO1xuICAgICAgdGhpcy4jY2hpbGRyZW4ucHVzaChjaGlsZCk7XG4gICAgICBjaGlsZC4jcGFyZW50ID0gdGhpcztcbiAgICB9KTtcbiAgICB0aGlzLiNlbGVtZW50LmFwcGVuZENoaWxkKGZyYWdtZW50KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHNldENoaWxkKGNoaWxkKSB7XG4gICAgdGhpcy4jZWxlbWVudC5hcHBlbmQoY2hpbGQuZWxlbWVudCk7XG4gICAgdGhpcy4jY2hpbGRyZW4ucHVzaChjaGlsZCk7XG4gICAgY2hpbGQuI3BhcmVudCA9IHRoaXM7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZW1vdmVDaGlsZChjaGlsZCkge1xuICAgIGNvbnN0IGluZGV4ID0gdGhpcy4jY2hpbGRyZW4uaW5kZXhPZihjaGlsZCk7XG4gICAgaWYgKGluZGV4ICE9PSAtMSkge1xuICAgICAgY2hpbGQucmVtb3ZlKCk7XG4gICAgICB0aGlzLiNjaGlsZHJlbi5zcGxpY2UoaW5kZXgsIDEpO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBDT05URU5UID09PVxuICBzZXRDb250ZW50KGNvbnRlbnQpIHtcbiAgICBpZiAodHlwZW9mIGNvbnRlbnQgPT09ICdzdHJpbmcnIHx8IHR5cGVvZiBjb250ZW50ID09PSAnbnVtYmVyJykge1xuICAgICAgdGhpcy4jZWxlbWVudC50ZXh0Q29udGVudCA9IGNvbnRlbnQ7XG4gICAgfSBlbHNlIGlmIChjb250ZW50IGluc3RhbmNlb2YgTm9kZSkge1xuICAgICAgdGhpcy4jZWxlbWVudC50ZXh0Q29udGVudCA9ICcnO1xuICAgICAgdGhpcy4jZWxlbWVudC5hcHBlbmRDaGlsZChjb250ZW50KTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gU0hPUlRDVVQgU0VUVEVSUyA9PT1cbiAgc2V0SWQoaWQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmlkID0gaWQ7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0VGl0bGUodGl0bGUpIHtcbiAgICB0aGlzLiNlbGVtZW50LnRpdGxlID0gdGl0bGU7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0U3JjKHNyYykge1xuICAgIHRoaXMuI2VsZW1lbnQuc3JjID0gc3JjO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldEhyZWYoaHJlZikge1xuICAgIHRoaXMuI2VsZW1lbnQuaHJlZiA9IGhyZWY7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0VHlwZSh0eXBlKSB7XG4gICAgdGhpcy4jZWxlbWVudC50eXBlID0gdHlwZTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRBbHQoYWx0KSB7XG4gICAgdGhpcy4jZWxlbWVudC5hbHQgPSBhbHQ7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0TmFtZShuYW1lKSB7XG4gICAgdGhpcy4jZWxlbWVudC5uYW1lID0gbmFtZTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRQbGFjZWhvbGRlcihwKSB7XG4gICAgdGhpcy4jZWxlbWVudC5wbGFjZWhvbGRlciA9IHA7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gU0VBUkNIID09PVxuICBmaW5kUGFyZW50KGNsYXNzTmFtZSkge1xuICAgIGxldCBjdXJyZW50ID0gdGhpcy5wYXJlbnQ7XG4gICAgd2hpbGUgKGN1cnJlbnQpIHtcbiAgICAgIGlmIChjdXJyZW50LmNvbnN0cnVjdG9yLm5hbWUgPT09IGNsYXNzTmFtZSkgcmV0dXJuIGN1cnJlbnQ7XG4gICAgICBjdXJyZW50ID0gY3VycmVudC5wYXJlbnQ7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgZmluZENoaWxkKGNsYXNzTmFtZSkge1xuICAgIGZvciAoY29uc3QgY2hpbGQgb2YgdGhpcy4jY2hpbGRyZW4pIHtcbiAgICAgIGlmIChjaGlsZC5jb25zdHJ1Y3Rvci5uYW1lID09PSBjbGFzc05hbWUpIHJldHVybiBjaGlsZDtcbiAgICAgIGNvbnN0IGZvdW5kID0gY2hpbGQuZmluZENoaWxkKGNsYXNzTmFtZSk7XG4gICAgICBpZiAoZm91bmQpIHJldHVybiBmb3VuZDtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICAvLyA9PT0gTElGRUNZQ0xFID09PVxuICBvbk1vdW50KCkge31cbiAgb25Vbm1vdW50KCkge31cblxuICByZW1vdmUoKSB7XG4gICAgLy8gMS4g0KPQtNCw0LvRj9C10Lwg0YHQu9GD0YjQsNGC0LXQu9C4XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcblxuICAgIC8vIDIuINCh0L3QuNC80LDQtdC8INC/0L7QtNC/0LjRgdC60Lgg0L7RgiBTdG9yZVxuICAgIGlmIChBcnJheS5pc0FycmF5KHRoaXMudW5zdWJzY3JpYmVzKSkge1xuICAgICAgdGhpcy51bnN1YnNjcmliZXMuZm9yRWFjaCgodSkgPT4gdHlwZW9mIHUgPT09ICdmdW5jdGlvbicgJiYgdSgpKTtcbiAgICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgICB9XG5cbiAgICAvLyAzLiDQo9C00LDQu9GP0LXQvCDQtNC10YLQtdC5INCU0J4g0YPQtNCw0LvQtdC90LjRjyBET01cbiAgICBjb25zdCBjaGlsZHJlbiA9IFsuLi50aGlzLmNoaWxkcmVuXTsgLy8g0YfQtdGA0LXQtyDQv9GD0LHQu9C40YfQvdGL0Lkg0LPQtdGC0YLQtdGAXG4gICAgdGhpcy4jY2hpbGRyZW4gPSBbXTtcbiAgICBjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuXG4gICAgLy8gNC4g0JXQtNC40L3RgdGC0LLQtdC90L3Ri9C5INCy0YvQt9C+0LIgb25Vbm1vdW50KClcbiAgICB0aGlzLm9uVW5tb3VudD8uKCk7XG5cbiAgICAvLyA1LiDQo9C00LDQu9GP0LXQvCBET01cbiAgICBpZiAodGhpcy4jZWxlbWVudD8ucGFyZW50Tm9kZSkge1xuICAgICAgdGhpcy4jZWxlbWVudC5wYXJlbnROb2RlLnJlbW92ZUNoaWxkKHRoaXMuI2VsZW1lbnQpO1xuICAgIH1cblxuICAgIC8vIDYuINCj0LTQsNC70Y/QtdC8INGB0LXQsdGPINC40Lcg0YDQvtC00LjRgtC10LvRj1xuICAgIGlmICh0aGlzLiNwYXJlbnQpIHtcbiAgICAgIGNvbnN0IGluZGV4ID0gdGhpcy4jcGFyZW50LmNoaWxkcmVuLmluZGV4T2YodGhpcyk7XG4gICAgICBpZiAoaW5kZXggIT09IC0xKSB7XG4gICAgICAgIHRoaXMuI3BhcmVudC5jaGlsZHJlbi5zcGxpY2UoaW5kZXgsIDEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDcuINCe0LHQvdGD0LvRj9C10Lwg0YHRgdGL0LvQutC4XG4gICAgdGhpcy4jcGFyZW50ID0gbnVsbDtcbiAgICB0aGlzLiNlbGVtZW50ID0gbnVsbDtcbiAgfVxuXG4gIC8vID09PSBWSVNJQklMSVRZID09PVxuXG4gIHNob3coKSB7XG4gICAgdGhpcy5yZW1vdmVDbGFzc2VzKCdoaWRkZW4nKTtcbiAgICB0aGlzLnNldENsYXNzZXMoJ3Zpc2libGUnKTtcbiAgfVxuXG4gIGhpZGUoKSB7XG4gICAgdGhpcy5yZW1vdmVDbGFzc2VzKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5zZXRDbGFzc2VzKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHRvZ2dsZSgpIHtcbiAgICBpZiAodGhpcy5lbGVtZW50LmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHtcbiAgICAgIHRoaXMuc2hvdygpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmhpZGUoKTtcbiAgICB9XG4gIH1cblxuICAvLyA9PT0gVVRJTFMgPT09XG4gICNub3JtYWxpemVBcnJheSh2YWx1ZSkge1xuICAgIHJldHVybiBBcnJheS5pc0FycmF5KHZhbHVlKSA/IHZhbHVlIDogW3ZhbHVlXTtcbiAgfVxufVxuIiwiZXhwb3J0IGRlZmF1bHQgY2xhc3MgU3RvcmUge1xuICAjc3RhdGU7XG4gICNsaXN0ZW5lcnMgPSBuZXcgU2V0KCk7XG5cbiAgY29uc3RydWN0b3IoaW5pdGlhbFN0YXRlID0ge30pIHtcbiAgICB0aGlzLiNzdGF0ZSA9IHN0cnVjdHVyZWRDbG9uZShpbml0aWFsU3RhdGUpO1xuICB9XG5cbiAgZ2V0U3RhdGUoKSB7XG4gICAgcmV0dXJuIHN0cnVjdHVyZWRDbG9uZSh0aGlzLiNzdGF0ZSk7XG4gIH1cblxuICBzZXRTdGF0ZShwYXJ0aWFsU3RhdGUsIHNpZ25hbCA9IHt9KSB7XG4gICAgdGhpcy4jc3RhdGUgPSB7IC4uLnRoaXMuI3N0YXRlLCAuLi5zdHJ1Y3R1cmVkQ2xvbmUocGFydGlhbFN0YXRlKSB9O1xuICAgIHRoaXMuI25vdGlmeShzaWduYWwpO1xuICB9XG5cbiAgc3Vic2NyaWJlKGxpc3RlbmVycykge1xuICAgIHJldHVybiBsaXN0ZW5lcnMubWFwKChsaXN0ZW5lcikgPT4ge1xuICAgICAgY29uc3Qgc2lnbmFsID0ge307XG4gICAgICB0aGlzLiNsaXN0ZW5lcnMuYWRkKGxpc3RlbmVyKTtcbiAgICAgIGxpc3RlbmVyKHRoaXMuZ2V0U3RhdGUoKSwgc2lnbmFsKTtcbiAgICAgIHJldHVybiAoKSA9PiB0aGlzLiNsaXN0ZW5lcnMuZGVsZXRlKGxpc3RlbmVyKTtcbiAgICB9KTtcbiAgfVxuXG4gIC8vICNub3RpZnkoc2lnbmFsKSB7XG4gIC8vICAgZm9yIChjb25zdCBsaXN0ZW5lciBvZiB0aGlzLiNsaXN0ZW5lcnMpIHtcbiAgLy8gICAgIHRyeSB7XG4gIC8vICAgICAgIGxpc3RlbmVyKHRoaXMuZ2V0U3RhdGUoKSwgc2lnbmFsKTtcbiAgLy8gICAgIH0gY2F0Y2ggKGVycikge1xuICAvLyAgICAgICB0aHJvdyBuZXcgRXJyb3IoZXJyKTtcbiAgLy8gICAgIH1cbiAgLy8gICB9XG4gIC8vIH1cblxuICAjbm90aWZ5KHNpZ25hbCkge1xuICAgIC8vINC/0YDQtdCy0YDQsNGJ0LDQtdC8IFNldCDQsiDQvNCw0YHRgdC40LIsINGH0YLQvtCx0Ysg0LjQvNC10YLRjCDRgdGC0LDQsdC40LvRjNC90L5lINC/0LXRgNC10YfQuNGB0LvQtdC90LjQtVxuICAgIFsuLi50aGlzLiNsaXN0ZW5lcnNdLmZvckVhY2goKGxpc3RlbmVyKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBsaXN0ZW5lcih0aGlzLmdldFN0YXRlKCksIHNpZ25hbCk7XG4gICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgLy8g0LLRi9Cy0L7QtNC40Lwg0LjQvdGE0L7RgNC80LDRhtC40Y4g0L4g0L/RgNC+0LHQu9C10LzQvdC+0Lwg0YHQu9GD0YjQsNGC0LXQu9C1XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgbmFtZSA9IGxpc3RlbmVyLm5hbWUgfHwgbGlzdGVuZXIudG9TdHJpbmcoKS5zbGljZSgwLCAxMjApO1xuICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXG4gICAgICAgICAgICAnU3RvcmUgbGlzdGVuZXIgZXJyb3IgaW46JyxcbiAgICAgICAgICAgIG5hbWUsXG4gICAgICAgICAgICAnXFxuc2lnbmFsOicsXG4gICAgICAgICAgICBzaWduYWwsXG4gICAgICAgICAgICAnXFxuZXJyb3I6JyxcbiAgICAgICAgICAgIGVyclxuICAgICAgICAgICk7XG4gICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXG4gICAgICAgICAgICAnU3RvcmUgbGlzdGVuZXIgZXJyb3IgKGNvdWxkIG5vdCBzdHJpbmdpZnkgbGlzdGVuZXIpLicsXG4gICAgICAgICAgICBlcnJcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSk7XG4gIH1cbn1cbiIsImltcG9ydCBTdG9yZSBmcm9tICcuL1N0b3JlJztcblxuY29uc3QgaW5pdGlhbCA9IHtcbiAgZ2FtZU1vZGU6ICdDTEFTU0lDJyxcbiAgc2NyZWVuOiAnU1RBUlQnLFxuICBwcmV2U2NyZWVuOiAnU1RBUlQnLFxuICBzYXZlR2FtZToge30sXG4gIHRpbWU6IDAsXG4gIHNvdW5kOiAnT04nLFxuICB0aGVtZTogJ0xJR0hUJyxcblxuICBncmlkOiBbXSxcbiAgc2NvcmU6IDAsXG4gIHByZXZTY29yZTogMCxcblxuICBhZGROdW1zTGltaXQ6IDEwLFxuICBhZGROdW1zVXNlZDogMCxcblxuICBlcmFzZXI6ICdPRkYnLFxuICBlcmFzZXJMaW1pdDogNSxcbiAgZXJhc2VyVXNlZDogMCxcblxuICByZXZlcnRDb3VudDogMSxcbiAgcmV2ZXJ0R3JpZDogW10sXG4gIHJldmVydFNjb3JlOiAwLFxuXG4gIHNodWZmbGVDb3VudDogNSxcbn07XG5cbmNvbnN0IGFwcFN0b3JlID0gbmV3IFN0b3JlKGluaXRpYWwpO1xuZXhwb3J0IGRlZmF1bHQgYXBwU3RvcmU7XG4iLCJpbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi9hcHBTdG9yZSc7XG5pbXBvcnQgeyBhcHBSZWR1Y2VyIH0gZnJvbSAnLi9yZWR1Y2VyJztcbi8vINC00L7QsdGA0YvQuSDQstC10YfQtdGALCDRjyDQtNC40YHQv9C10YLRh9C10YAsINC00LXRgNC20LjRgtC1INC+0LHRitC10LrRgiDRgSDRgtC40L/QvtC8INC00LXQudGB0YLQstC40Y9cbmV4cG9ydCBmdW5jdGlvbiBkaXNwYXRjaChzaWduYWwpIHtcbiAgLy8geyB0eXBlOiAnU0hPV19BUFAnIH1cbiAgY29uc3QgbmV3U3RhdGUgPSBhcHBSZWR1Y2VyKGFwcFN0b3JlLmdldFN0YXRlKCksIHNpZ25hbCk7IC8vINCy0YvQt9C+0LIg0YDQtdC00Y7RgdC10YDQsCDRgSDRgtC10LrRg9GJ0LjQvCDRgdC+0YHRgtC+0Y/QvdC40LXQvCDQuCDQvtCx0YrQtdC60YLQvtC8INGC0LjQv9CwINC00LXQudGB0YLQstC40Y9cbiAgLy8g0YDQtdC00Y7RgdC10YAg0LrQvtC70LTRg9C10YIgLT4g0YHQvNC+0YDRgtC4INGA0LXQtNGO0YHQtdGAXG5cbiAgYXBwU3RvcmUuc2V0U3RhdGUobmV3U3RhdGUsIHNpZ25hbCk7IC8vINC/0YDQuNGB0LLQsNC40LLQsNC10YIg0L3QvtCy0YvQuSDQvtCx0YrQtdC60YIg0YHQvtGB0YLQvtGP0L3QvFxuICAvL9C00LDQu9C10LUg0L/RgNC+0LjRgdGF0L7QtNC40YIg0L7Qv9C+0LLQtdGJ0LXQvdC40LUg0L/QvtC00L/QuNGB0L7RgtGLXG4gIC8vINGB0LvQvtC20L3QsNCw0LDQsNCw0LBcbn1cbiIsImV4cG9ydCBmdW5jdGlvbiBhcHBSZWR1Y2VyKHN0YXRlLCBzaWduYWwpIHtcbiAgY29uc3QgeyB0eXBlIH0gPSBzaWduYWw7XG4gIC8vINCh0LzQtdC90LAg0Y3QutGA0LDQvdCwXG4gIGlmICh0eXBlLnN0YXJ0c1dpdGgoJ3NjcmVlbl8nKSkge1xuICAgIGNvbnN0IG5ld1N0YXRlID0ge1xuICAgICAgLi4uc3RhdGUsXG4gICAgICBwcmV2U2NyZWVuOiBzdGF0ZS5zY3JlZW4sXG4gICAgICBzY3JlZW46IHR5cGUuc3BsaXQoJ18nKS5hdCgtMSksXG4gICAgfTtcblxuICAgIHJldHVybiBuZXdTdGF0ZTtcbiAgfVxuXG4gIHN3aXRjaCAodHlwZSkge1xuICAgIC8vINCh0LzQtdC90LAg0YDQtdC20LjQvNCwINC40LPRgNGLIOKAlCDRgtC10L/QtdGA0Ywg0YLQsNC60LbQtSDQvtCx0L3Rg9C70Y/QtdC8INCz0YDQuNC0XG4gICAgY2FzZSAnZ2FtZU1vZGVfQ0xBU1NJQyc6XG4gICAgY2FzZSAnZ2FtZU1vZGVfUkFORE9NJzpcbiAgICBjYXNlICdnYW1lTW9kZV9DSEFPVElDJzpcbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICBnYW1lTW9kZTogdHlwZS5zcGxpdCgnXycpWzFdLCAvLyAnQ0xBU1NJQycsICdSQU5ET00nLCAnQ0hBT1RJQydcbiAgICAgICAgZ3JpZDogW10sIC8vINGB0LHRgNC+0YEg0LPRgNC40LTQsCDQv9GA0Lgg0YHQvNC10L3QtSDRgNC10LbQuNC80LBcbiAgICAgIH07XG5cbiAgICBjYXNlICd0aW1lcl9USUNLJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCB0aW1lOiBzdGF0ZS50aW1lICsgMSB9O1xuICAgIGNhc2UgJ3ByZXZTY3JlZW5fUkVTRVQnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHByZXZTY3JlZW46IHNpZ25hbC5wcmV2U2NyZWVuIH07XG4gICAgY2FzZSAndGltZXJfUkVTRVQnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHRpbWU6IDAgfTtcbiAgICBjYXNlICdyZXZlcnRfUkVTRVQnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHJldmVydENvdW50OiAxLCByZXZlcnRHcmlkOiBbXSwgcmV2ZXJ0U2NvcmU6IDAgfTtcbiAgICBjYXNlICdzY29yZV9SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgc2NvcmU6IDAgfTtcbiAgICBjYXNlICdhZGROdW1zX1JFU0VUJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBhZGROdW1zVXNlZDogMCB9O1xuICAgIGNhc2UgJ2VyYXNlcl9SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgZXJhc2VyVXNlZDogMCB9O1xuICAgIGNhc2UgJ3NodWZmbGVfUkVTRVQnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHNodWZmbGVDb3VudDogNSB9O1xuICAgIGNhc2UgJ2dyaWRfUkVTRVQnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIGdyaWQ6IFtdIH07XG4gICAgY2FzZSAnc291bmRfVE9HR0xFJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBzb3VuZDogc3RhdGUuc291bmQgPT09ICdPTicgPyAnT0ZGJyA6ICdPTicgfTtcbiAgICBjYXNlICdlcmFzZXJfVE9HR0xFJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBlcmFzZXI6IHN0YXRlLmVyYXNlciA9PT0gJ09OJyA/ICdPRkYnIDogJ09OJyB9O1xuICAgIGNhc2UgJ3RoZW1lX1RPR0dMRSc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgdGhlbWU6IHN0YXRlLnRoZW1lID09PSAnTElHSFQnID8gJ0RBUksnIDogJ0xJR0hUJyB9O1xuICAgIGNhc2UgJ2dyaWRfQ1JFQVRFJzpcbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICAvLyByZXZlcnRHcmlkOiBbLi4uc2lnbmFsLmdyaWRdLFxuICAgICAgICBncmlkOiBbLi4uc2lnbmFsLmdyaWRdLFxuICAgICAgICBhZGROdW1zVXNlZDogc2lnbmFsLmFkZE51bXNVc2VkID8/IHN0YXRlLmFkZE51bXNVc2VkLFxuICAgICAgfTtcbiAgICBjYXNlICdncmlkX1VQREFURSc6XG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgZ3JpZDogWy4uLnNpZ25hbC5ncmlkXSxcbiAgICAgICAgYWRkTnVtc1VzZWQ6IHNpZ25hbC5hZGROdW1zVXNlZCA/PyBzdGF0ZS5hZGROdW1zVXNlZCxcbiAgICAgICAgcmV2ZXJ0Q291bnQ6IDEsXG4gICAgICB9O1xuICAgIGNhc2UgJ3VwZGF0ZV9HQU1FU1RBVEUnOiB7XG4gICAgICBjb25zdCBwcmV2U2NvcmUgPSBzdGF0ZT8uc2NvcmUgPz8gMDtcbiAgICAgIGNvbnN0IG5ld1Njb3JlID0gc2lnbmFsPy5uZXdTdGF0ZT8uc2NvcmUgPz8gMDtcblxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uc3RydWN0dXJlZENsb25lKHNpZ25hbC5uZXdTdGF0ZSksXG4gICAgICAgIHJldmVydEdyaWQ6XG4gICAgICAgICAgcHJldlNjb3JlIDwgbmV3U2NvcmVcbiAgICAgICAgICAgID8gWy4uLnN0YXRlLmdyaWRdXG4gICAgICAgICAgICA6IFsuLi4oc3RhdGUucmV2ZXJ0R3JpZCB8fCBbXSldLFxuICAgICAgICByZXZlcnRTY29yZTogcHJldlNjb3JlLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICBjYXNlICdFUkFTRVJfVVNFJzpcbiAgICAgIGlmIChzdGF0ZS5lcmFzZXJVc2VkID49IHN0YXRlLmVyYXNlckxpbWl0KSByZXR1cm4gc3RhdGU7IC8vINC70LjQvNC40YIg0LTQvtGB0YLQuNCz0L3Rg9GCXG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgZXJhc2VyVXNlZDogc3RhdGUuZXJhc2VyVXNlZCArIDEsXG4gICAgICB9O1xuICAgIGNhc2UgJ3JldmVydF9VU0UnOlxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIHJldmVydENvdW50OiAwLFxuICAgICAgICBncmlkOiBbLi4uc3RhdGUucmV2ZXJ0R3JpZF0sXG4gICAgICAgIHNjb3JlOiBzdGF0ZS5yZXZlcnRTY29yZSxcbiAgICAgIH07XG4gICAgY2FzZSAnc2h1ZmZsZV9VU0UnOlxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIHNodWZmbGVDb3VudDogc3RhdGUuc2h1ZmZsZUNvdW50IC0gMSxcbiAgICAgIH07XG5cbiAgICBjYXNlICdzYXZlX0dBTUUnOlxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIHNhdmVHYW1lOiBzdHJ1Y3R1cmVkQ2xvbmUoc3RhdGUpLFxuICAgICAgICBzb3VuZDogc3RhdGUuc291bmQsXG4gICAgICAgIHRoZW1lOiBzdGF0ZS50aGVtZSxcbiAgICAgIH07XG5cbiAgICBjYXNlICdjb250aW51ZV9HQU1FJzpcbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLnN0cnVjdHVyZWRDbG9uZShzdGF0ZS5zYXZlR2FtZSksXG4gICAgICAgIHNhdmVHYW1lOiBzdHJ1Y3R1cmVkQ2xvbmUoc3RhdGUuc2F2ZUdhbWUpLFxuICAgICAgICBzb3VuZDogc3RhdGUuc291bmQsXG4gICAgICAgIHRoZW1lOiBzdGF0ZS50aGVtZSxcbiAgICAgIH07XG5cbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuIHN0YXRlO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCB7fTsiLCJjb25zdCBDT0xTID0gOTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNvdW50UGFpcnMoZ3JpZCkge1xuICBjb25zdCBwYWlycyA9IFtdO1xuXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgZ3JpZC5sZW5ndGg7IGkrKykge1xuICAgIGNvbnN0IGZpcnN0ID0gZ3JpZFtpXTtcbiAgICBpZiAoIWZpcnN0LmFjdGl2ZSB8fCBmaXJzdC52YWx1ZSA9PT0gJycpIGNvbnRpbnVlO1xuXG4gICAgZm9yIChsZXQgaiA9IGkgKyAxOyBqIDwgZ3JpZC5sZW5ndGg7IGorKykge1xuICAgICAgY29uc3Qgc2Vjb25kID0gZ3JpZFtqXTtcbiAgICAgIGlmICghc2Vjb25kLmFjdGl2ZSB8fCBzZWNvbmQudmFsdWUgPT09ICcnKSBjb250aW51ZTtcblxuICAgICAgaWYgKCFpc1BhdGhDbGVhcihncmlkLCBpLCBqKSkgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGlzUGFpciA9XG4gICAgICAgIGZpcnN0LnZhbHVlID09PSBzZWNvbmQudmFsdWUgfHxcbiAgICAgICAgZmlyc3QudmFsdWUgKyBzZWNvbmQudmFsdWUgPT09IDEwIHx8XG4gICAgICAgIChmaXJzdC52YWx1ZSA9PT0gNSAmJiBzZWNvbmQudmFsdWUgPT09IDUpO1xuXG4gICAgICBpZiAoaXNQYWlyKSBwYWlycy5wdXNoKFtpLCBqXSk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHBhaXJzO1xufVxuXG4vLyDQv9GA0L7QstC10YDQutCwINC/0YDRj9C80L7Qs9C+INC/0YPRgtC4INC80LXQttC00YMg0LjQvdC00LXQutGB0LDQvNC4XG5mdW5jdGlvbiBpc1BhdGhDbGVhcihncmlkLCBpZHhBLCBpZHhCKSB7XG4gIGNvbnN0IG1pbklkeCA9IE1hdGgubWluKGlkeEEsIGlkeEIpO1xuICBjb25zdCBtYXhJZHggPSBNYXRoLm1heChpZHhBLCBpZHhCKTtcblxuICBjb25zdCBjb2xBID0gaWR4QSAlIENPTFM7XG4gIGNvbnN0IGNvbEIgPSBpZHhCICUgQ09MUztcblxuICAvLyDQk9C+0YDQuNC30L7QvdGC0LDQu9GMOiDQuNC90LTQtdC60YHRiyDQvNC10LbQtNGDIG1pbiDQuCBtYXhcbiAgaWYgKGNvbEEgIT09IGNvbEIpIHtcbiAgICBmb3IgKGxldCBpID0gbWluSWR4ICsgMTsgaSA8IG1heElkeDsgaSsrKSB7XG4gICAgICBpZiAoZ3JpZFtpXT8udmFsdWUgIT09ICcnKSByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgLy8g0JLQtdGA0YLQuNC60LDQu9GMOiDRjdC70LXQvNC10L3RgtGLINCyINC60L7Qu9C+0L3QutC1XG4gIGlmIChjb2xBID09PSBjb2xCKSB7XG4gICAgZm9yIChsZXQgaSA9IG1pbklkeCArIENPTFM7IGkgPCBtYXhJZHg7IGkgKz0gQ09MUykge1xuICAgICAgaWYgKGdyaWRbaV0/LnZhbHVlICE9PSAnJykgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHJldHVybiBmYWxzZTtcbn1cbiIsImltcG9ydCB7IGNvbnN0YW50cyB9IGZyb20gJ0AvY29uc3RhbnRzL2dhbWVDb25zdGFudHMnO1xuaW1wb3J0IGdldFJhbmRvbUludCBmcm9tICdAL3V0aWxzL2dldFJhbmRvbUludCc7XG5pbXBvcnQgc2h1ZmZsZUFycmF5IGZyb20gJ0AvdXRpbHMvc2h1ZmZsZUFycmF5JztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBjcmVhdGVHcmlkKCkge1xuICBjb25zdCB7IGdhbWVNb2RlIH0gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICBjb25zdCBiYXNlID0gY29uc3RhbnRzLmNsYXNzaWNHcmlkO1xuICBjb25zdCBhcnIgPSB7XG4gICAgQ0xBU1NJQzogYmFzZSxcbiAgICBSQU5ET006IHNodWZmbGVBcnJheShiYXNlKSxcbiAgICBDSEFPVElDOiBBcnJheS5mcm9tKHsgbGVuZ3RoOiAyNyB9LCAoKSA9PiBnZXRSYW5kb21JbnQoMSwgOSkpLFxuICB9W2dhbWVNb2RlXTtcblxuICByZXR1cm4gYXJyLm1hcCgodmFsdWUsIGlkKSA9PiAoeyBpZCwgdmFsdWUsIHNlbGVjdGVkOiBmYWxzZSwgYWN0aXZlOiB0cnVlIH0pKTtcbn1cbiIsImltcG9ydCBzZWxlY3RTb3VuZCBmcm9tICcuLi9hc3NldHMvc291bmRzL3NlbGVjdC5tcDMnO1xuaW1wb3J0IGRlc2VsZWN0U291bmQgZnJvbSAnLi4vYXNzZXRzL3NvdW5kcy9kZXNlbGVjdC5tcDMnO1xuaW1wb3J0IHN1Y2Nlc3NTb3VuZCBmcm9tICcuLi9hc3NldHMvc291bmRzL3N1Y2Nlc3MubXAzJztcblxuY29uc3QgQ09MUyA9IDk7IC8vINGI0LjRgNC40L3QsCDQs9GA0LjQtNCwINC00LvRjyDQstC10YDRgtC40LrQsNC70YzQvdC+0Lkg0L/RgNC+0LLQtdGA0LrQuFxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBnYW1lTG9naWMoZXZlbnQsIHN0YXRlKSB7XG4gIGNvbnN0IGNlbGxFbCA9IGV2ZW50LnRhcmdldDtcbiAgY29uc3QgY2VsbElkID0gY2VsbEVsPy5kYXRhc2V0Py5pZDtcbiAgaWYgKGNlbGxJZCA9PSBudWxsKSByZXR1cm4gc3RhdGU7XG5cbiAgY29uc3QgY2VsbCA9IHN0YXRlLmdyaWQuZmluZCgoYykgPT4gU3RyaW5nKGMuaWQpID09PSBTdHJpbmcoY2VsbElkKSk7XG4gIGlmICghY2VsbCB8fCAhY2VsbC5hY3RpdmUpIHJldHVybiBzdGF0ZTtcblxuICBoYW5kbGVTZWxlY3Rpb24oc3RhdGUsIGNlbGwpO1xuICByZXR1cm4gc3RhdGU7XG59XG5cbmZ1bmN0aW9uIGhhbmRsZVNlbGVjdGlvbihzdGF0ZSwgY2VsbCkge1xuICBjb25zdCBmaXJzdFNlbGVjdGVkID0gc3RhdGUuZ3JpZC5maW5kKChjKSA9PiBjLnNlbGVjdGVkICYmIGMgIT09IGNlbGwpO1xuXG4gIGlmICghZmlyc3RTZWxlY3RlZCB8fCBjZWxsLnNlbGVjdGVkKSB7XG4gICAgY2VsbC5zZWxlY3RlZCA/IGRlc2VsZWN0Q2VsbChzdGF0ZSwgY2VsbCkgOiBzZWxlY3RDZWxsKHN0YXRlLCBjZWxsKTtcbiAgfSBlbHNlIHtcbiAgICBjaGVja1BhaXIoc3RhdGUsIGZpcnN0U2VsZWN0ZWQsIGNlbGwsIHN0YXRlKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBzZWxlY3RDZWxsKHN0YXRlLCBjZWxsKSB7XG4gIGNlbGwuc2VsZWN0ZWQgPSB0cnVlO1xuICBwbGF5U291bmQoc3RhdGUsIHNlbGVjdFNvdW5kKTtcbn1cblxuZnVuY3Rpb24gZGVzZWxlY3RDZWxsKHN0YXRlLCBjZWxsKSB7XG4gIGNlbGwuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgcGxheVNvdW5kKHN0YXRlLCBkZXNlbGVjdFNvdW5kKTtcbn1cblxuZnVuY3Rpb24gcGxheVNvdW5kKHN0YXRlLCBzb3VuZEZpbGUpIHtcbiAgaWYgKHN0YXRlLnNvdW5kID09PSAnT04nKSB7XG4gICAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW8oc291bmRGaWxlKTtcbiAgICBhdWRpby5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICB9XG59XG5cbmZ1bmN0aW9uIGNoZWNrUGFpcihzdGF0ZSwgZmlyc3QsIHNlY29uZCkge1xuICBjb25zdCBmaXJzdElkeCA9IHN0YXRlLmdyaWQuaW5kZXhPZihmaXJzdCk7XG4gIGNvbnN0IHNlY29uZElkeCA9IHN0YXRlLmdyaWQuaW5kZXhPZihzZWNvbmQpO1xuXG4gIGlmICghaXNQYXRoQ2xlYXIoc3RhdGUuZ3JpZCwgZmlyc3RJZHgsIHNlY29uZElkeCkpIHtcbiAgICBbZmlyc3QsIHNlY29uZF0uZm9yRWFjaCgoYykgPT4gKGMuc2VsZWN0ZWQgPSBmYWxzZSkpO1xuICAgIHBsYXlTb3VuZChzdGF0ZSwgZGVzZWxlY3RTb3VuZCk7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgY29uc3QgaXNQYWlyID1cbiAgICBmaXJzdC52YWx1ZSA9PT0gc2Vjb25kLnZhbHVlIHx8XG4gICAgZmlyc3QudmFsdWUgKyBzZWNvbmQudmFsdWUgPT09IDEwIHx8XG4gICAgKGZpcnN0LnZhbHVlID09PSA1ICYmIHNlY29uZC52YWx1ZSA9PT0gNSk7XG5cbiAgaWYgKGlzUGFpcikge1xuICAgIFtmaXJzdCwgc2Vjb25kXS5mb3JFYWNoKChjKSA9PiB7XG4gICAgICBjLnZhbHVlID0gJyc7XG4gICAgICBjLnNlbGVjdGVkID0gZmFsc2U7XG4gICAgICBjLmFjdGl2ZSA9IGZhbHNlO1xuICAgIH0pO1xuXG4gICAgaWYgKGZpcnN0LnZhbHVlID09PSA1ICYmIHNlY29uZC52YWx1ZSA9PT0gNSkgc3RhdGUuc2NvcmUgKz0gMztcbiAgICBlbHNlIGlmIChmaXJzdC52YWx1ZSArIHNlY29uZC52YWx1ZSA9PT0gMTApIHN0YXRlLnNjb3JlICs9IDI7XG4gICAgZWxzZSBzdGF0ZS5zY29yZSArPSAxO1xuXG4gICAgcGxheVNvdW5kKHN0YXRlLCBzdWNjZXNzU291bmQpO1xuICB9IGVsc2Uge1xuICAgIFtmaXJzdCwgc2Vjb25kXS5mb3JFYWNoKChjKSA9PiAoYy5zZWxlY3RlZCA9IGZhbHNlKSk7XG4gICAgcGxheVNvdW5kKHN0YXRlLCBkZXNlbGVjdFNvdW5kKTtcbiAgfVxufVxuXG4vLyDQv9GA0L7QstC10YDQutCwINC/0YDRj9C80L7Qs9C+INC/0YPRgtC4INC80LXQttC00YMg0LjQvdC00LXQutGB0LDQvNC4XG5mdW5jdGlvbiBpc1BhdGhDbGVhcihncmlkLCBpZHhBLCBpZHhCKSB7XG4gIGNvbnN0IG1pbklkeCA9IE1hdGgubWluKGlkeEEsIGlkeEIpO1xuICBjb25zdCBtYXhJZHggPSBNYXRoLm1heChpZHhBLCBpZHhCKTtcblxuICBjb25zdCBjb2xBID0gaWR4QSAlIENPTFM7XG4gIGNvbnN0IGNvbEIgPSBpZHhCICUgQ09MUztcblxuICAvLyDQk9C+0YDQuNC30L7QvdGC0LDQu9GMOiDQu9GO0LHQvtC5INC40L3QtNC10LrRgSDQvNC10LbQtNGDIG1pbiDQuCBtYXhcbiAgaWYgKGNvbEEgIT09IGNvbEIpIHtcbiAgICBmb3IgKGxldCBpID0gbWluSWR4ICsgMTsgaSA8IG1heElkeDsgaSsrKSB7XG4gICAgICBpZiAoZ3JpZFtpXT8udmFsdWUgIT09ICcnKSByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgLy8g0JLQtdGA0YLQuNC60LDQu9GMOiDRgtC1INC20LUg0LjQvdC00LXQutGB0Ysg0L/QviDQutC+0LvQvtC90LrQtVxuICBpZiAoY29sQSA9PT0gY29sQikge1xuICAgIGZvciAobGV0IGkgPSBtaW5JZHggKyBDT0xTOyBpIDwgbWF4SWR4OyBpICs9IENPTFMpIHtcbiAgICAgIGlmIChncmlkW2ldPy52YWx1ZSAhPT0gJycpIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICByZXR1cm4gZmFsc2U7IC8vINC00LjQsNCz0L7QvdCw0LvQuCDQvdC1INGB0YfQuNGC0LDQtdC8XG59XG4iLCIvKipcbiAqINCS0L7Qt9Cy0YDQsNGJ0LDQtdGCINGB0LvRg9GH0LDQudC90L7QtSDRhtC10LvQvtC1INGH0LjRgdC70L4g0LIg0LTQuNCw0L/QsNC30L7QvdC1IFttaW4sIG1heF0g0LLQutC70Y7Rh9C40YLQtdC70YzQvdC+LlxuICogQHBhcmFtIHtudW1iZXJ9IG1pbiAtINCd0LjQttC90Y/RjyDQs9GA0LDQvdC40YbQsCAo0LLQutC70Y7Rh9C40YLQtdC70YzQvdC+KVxuICogQHBhcmFtIHtudW1iZXJ9IG1heCAtINCS0LXRgNGF0L3Rj9GPINCz0YDQsNC90LjRhtCwICjQstC60LvRjtGH0LjRgtC10LvRjNC90L4pXG4gKiBAcmV0dXJucyB7bnVtYmVyfSDQodC70YPRh9Cw0LnQvdC+0LUg0YbQtdC70L7QtSDRh9C40YHQu9C+XG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGdldFJhbmRvbUludChtaW4sIG1heCkge1xuICBjb25zdCBsb3dlciA9IE1hdGguY2VpbChtaW4pO1xuICBjb25zdCB1cHBlciA9IE1hdGguZmxvb3IobWF4KTtcbiAgcmV0dXJuIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqICh1cHBlciAtIGxvd2VyICsgMSkpICsgbG93ZXI7XG59XG4iLCIvKipcbiAqINCf0LXRgNC10LzQtdGI0LjQstCw0LXRgiDQvNCw0YHRgdC40LIg0L/QviDQsNC70LPQvtGA0LjRgtC80YMg0KTQuNGI0LXRgNCw4oCT0JnQtdGC0YHQsC5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gc2h1ZmZsZUFycmF5KGFycmF5KSB7XG4gIGNvbnN0IHJlc3VsdCA9IFsuLi5hcnJheV07XG4gIGZvciAobGV0IGkgPSByZXN1bHQubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuICAgIGNvbnN0IGogPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAoaSArIDEpKTtcbiAgICBbcmVzdWx0W2ldLCByZXN1bHRbal1dID0gW3Jlc3VsdFtqXSwgcmVzdWx0W2ldXTtcbiAgfVxuICByZXR1cm4gcmVzdWx0O1xufVxuIiwiZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gc2h1ZmZsZUdyaWRWYWx1ZXMoZ3JpZCkge1xuICAvLyDQkdC10YDRkdC8INGC0L7Qu9GM0LrQviDQt9C90LDRh9C10L3QuNGPLCDQutC+0YLQvtGA0YvQtSDQndCVINC/0YPRgdGC0YvQtVxuICBjb25zdCB2YWx1ZXMgPSBncmlkLm1hcCgoY2VsbCkgPT4gY2VsbC52YWx1ZSkuZmlsdGVyKCh2KSA9PiB2ICE9PSAnJyk7XG5cbiAgLy8g0J/QtdGA0LXQvNC10YjQuNCy0LDQtdC8INGN0YLQuCDQt9C90LDRh9C10L3QuNGPXG4gIGZvciAobGV0IGkgPSB2YWx1ZXMubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuICAgIGNvbnN0IGogPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAoaSArIDEpKTtcbiAgICBbdmFsdWVzW2ldLCB2YWx1ZXNbal1dID0gW3ZhbHVlc1tqXSwgdmFsdWVzW2ldXTtcbiAgfVxuXG4gIC8vINCh0L7QsdC40YDQsNC10Lwg0L3QvtCy0YvQuSBncmlkLFxuICAvLyDQstC+0LfQstGA0LDRidCw0Y8g0L/Rg9GB0YLRi9C1INGB0YLRgNC+0LrQuCDQvdCwINGB0YLQsNGA0YvQtSDQvNC10YHRgtCwXG4gIC8vINCwINCy0YHQtSDQvtGB0YLQsNC70YzQvdGL0LUg4oCUINC30LDQvNC10L3Rj9GPINC/0LXRgNC10LzQtdGI0LDQvdC90YvQvNC4INC30L3QsNGH0LXQvdC40Y/QvNC4XG4gIGxldCBpbmRleCA9IDA7XG4gIGNvbnN0IHJlc3VsdCA9IGdyaWQubWFwKChjZWxsKSA9PiB7XG4gICAgaWYgKGNlbGwudmFsdWUgPT09ICcnKSB7XG4gICAgICByZXR1cm4geyAuLi5jZWxsIH07IC8vINC/0YPRgdGC0L7QuSDigJQg0L7RgdGC0LDQstC70Y/QtdC8INC60LDQuiDQtdGB0YLRjFxuICAgIH1cblxuICAgIGNvbnN0IG5ld1ZhbHVlID0gdmFsdWVzW2luZGV4XTtcbiAgICBpbmRleCArPSAxO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIC4uLmNlbGwsXG4gICAgICB2YWx1ZTogbmV3VmFsdWUsXG4gICAgfTtcbiAgfSk7XG5cbiAgcmV0dXJuIHJlc3VsdDtcbn1cbiIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLmcgPSAoZnVuY3Rpb24oKSB7XG5cdGlmICh0eXBlb2YgZ2xvYmFsVGhpcyA9PT0gJ29iamVjdCcpIHJldHVybiBnbG9iYWxUaGlzO1xuXHR0cnkge1xuXHRcdHJldHVybiB0aGlzIHx8IG5ldyBGdW5jdGlvbigncmV0dXJuIHRoaXMnKSgpO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0aWYgKHR5cGVvZiB3aW5kb3cgPT09ICdvYmplY3QnKSByZXR1cm4gd2luZG93O1xuXHR9XG59KSgpOyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJ2YXIgc2NyaXB0VXJsO1xuaWYgKF9fd2VicGFja19yZXF1aXJlX18uZy5pbXBvcnRTY3JpcHRzKSBzY3JpcHRVcmwgPSBfX3dlYnBhY2tfcmVxdWlyZV9fLmcubG9jYXRpb24gKyBcIlwiO1xudmFyIGRvY3VtZW50ID0gX193ZWJwYWNrX3JlcXVpcmVfXy5nLmRvY3VtZW50O1xuaWYgKCFzY3JpcHRVcmwgJiYgZG9jdW1lbnQpIHtcblx0aWYgKGRvY3VtZW50LmN1cnJlbnRTY3JpcHQgJiYgZG9jdW1lbnQuY3VycmVudFNjcmlwdC50YWdOYW1lLnRvVXBwZXJDYXNlKCkgPT09ICdTQ1JJUFQnKVxuXHRcdHNjcmlwdFVybCA9IGRvY3VtZW50LmN1cnJlbnRTY3JpcHQuc3JjO1xuXHRpZiAoIXNjcmlwdFVybCkge1xuXHRcdHZhciBzY3JpcHRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUoXCJzY3JpcHRcIik7XG5cdFx0aWYoc2NyaXB0cy5sZW5ndGgpIHtcblx0XHRcdHZhciBpID0gc2NyaXB0cy5sZW5ndGggLSAxO1xuXHRcdFx0d2hpbGUgKGkgPiAtMSAmJiAoIXNjcmlwdFVybCB8fCAhL15odHRwKHM/KTovLnRlc3Qoc2NyaXB0VXJsKSkpIHNjcmlwdFVybCA9IHNjcmlwdHNbaS0tXS5zcmM7XG5cdFx0fVxuXHR9XG59XG4vLyBXaGVuIHN1cHBvcnRpbmcgYnJvd3NlcnMgd2hlcmUgYW4gYXV0b21hdGljIHB1YmxpY1BhdGggaXMgbm90IHN1cHBvcnRlZCB5b3UgbXVzdCBzcGVjaWZ5IGFuIG91dHB1dC5wdWJsaWNQYXRoIG1hbnVhbGx5IHZpYSBjb25maWd1cmF0aW9uXG4vLyBvciBwYXNzIGFuIGVtcHR5IHN0cmluZyAoXCJcIikgYW5kIHNldCB0aGUgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gdmFyaWFibGUgZnJvbSB5b3VyIGNvZGUgdG8gdXNlIHlvdXIgb3duIGxvZ2ljLlxuaWYgKCFzY3JpcHRVcmwpIHRocm93IG5ldyBFcnJvcihcIkF1dG9tYXRpYyBwdWJsaWNQYXRoIGlzIG5vdCBzdXBwb3J0ZWQgaW4gdGhpcyBicm93c2VyXCIpO1xuc2NyaXB0VXJsID0gc2NyaXB0VXJsLnJlcGxhY2UoL15ibG9iOi8sIFwiXCIpLnJlcGxhY2UoLyMuKiQvLCBcIlwiKS5yZXBsYWNlKC9cXD8uKiQvLCBcIlwiKS5yZXBsYWNlKC9cXC9bXlxcL10rJC8sIFwiL1wiKTtcbl9fd2VicGFja19yZXF1aXJlX18ucCA9IHNjcmlwdFVybDsiLCJpbXBvcnQgQXBwIGZyb20gJ0AvY29tcG9uZW50cy9BcHAvQXBwJztcblxuY29uc3QgYXBwID0gbmV3IEFwcCgpO1xuZG9jdW1lbnQuYm9keS5hcHBlbmQoYXBwLmVsZW1lbnQpO1xuXG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignbG9hZCcsICgpID0+IHtcbiAgYXBwLnNob3coKTtcbn0pO1xuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9