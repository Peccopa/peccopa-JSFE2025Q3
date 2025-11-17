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

  onContinueClick = (event) => {
    if (_core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().sound === 'ON') {
      const click = new Audio(_assets_sounds_panel_click_mp3__WEBPACK_IMPORTED_MODULE_6__);
      click.play();
    }
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_GAME`, from: 'ContinueBtn', event });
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
        saveGame: state,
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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O0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLHlDQUF5QztBQUN6QztBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUMxUGU7QUFDZjtBQUNBOztBQUVBLCtCQUErQjtBQUMvQjtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQSxvQ0FBb0M7QUFDcEMsb0JBQW9CO0FBQ3BCO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsV0FBVztBQUNYO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxRQUFRO0FBQ1I7QUFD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QUNBO1dBQ0EsdURBQXVELGlCQUFpQjtXQUN4RTtXQUNBLGdEQUFnRCxhQUFhO1dBQzdELEU7Ozs7O1dDTkE7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0Esa0M7Ozs7Ozs7Ozs7OztBQ2xCdUM7O0FBRXZDLGdCQUFnQiwyREFBRztBQUNuQjs7QUFFQTtBQUNBO0FBQ0EsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0FwcC9BcHAuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvQXBwL0FwcC5tb2R1bGUuc2Nzcz82ZjJhIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0JhY2svQmFjay5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9CYWNrL0JhY2subW9kdWxlLnNjc3M/ZGFhNiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0FkZC9BZGQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9BZGQvQWRkLm1vZHVsZS5zY3NzP2VhMjMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9Bc3Npc3RQYW5lbC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0Fzc2lzdFBhbmVsLm1vZHVsZS5zY3NzPzc2MDUiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9FcmFzZXIvRXJhc2VyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvRXJhc2VyL0VyYXNlci5tb2R1bGUuc2Nzcz8wMmY1Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvSGludHMvSGludHMuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9IaW50cy9IaW50cy5tb2R1bGUuc2Nzcz85MmNjIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvUmV2ZXJ0cy9SZXZlcnRzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvUmV2ZXJ0cy9SZXZlcnRzLm1vZHVsZS5zY3NzP2YwNjkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9TaHVmZmxlL1NodWZmbGUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9TaHVmZmxlL1NodWZmbGUubW9kdWxlLnNjc3M/NmExMSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9Db250aW51ZS9Db250aW51ZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9Db250aW51ZS9Db250aW51ZS5tb2R1bGUuc2Nzcz9jMTJkIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL0NvbnRyb2xQYW5lbC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9Db250cm9sUGFuZWwubW9kdWxlLnNjc3M/YmNkMSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9SZXNldC9SZXNldC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9SZXNldC9SZXNldC5tb2R1bGUuc2Nzcz8zNzE4Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NhdmVHYW1lL1NhdmVHYW1lLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NhdmVHYW1lL1NhdmVHYW1lLm1vZHVsZS5zY3NzPzA4OTQiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvU2V0dGluZ3MvU2V0dGluZ3MuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvU2V0dGluZ3MvU2V0dGluZ3MubW9kdWxlLnNjc3M/NDA1ZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVHcmlkL0NlbGwvQ2VsbC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVHcmlkL0NlbGwvQ2VsbC5tb2R1bGUuc2Nzcz85NzFhIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vR2FtZUdyaWQvR2FtZUdyaWQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9HYW1lR3JpZC5tb2R1bGUuc2Nzcz9hNjUyIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vR2FtZVNjcmVlbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVTY3JlZW4ubW9kdWxlLnNjc3M/MDU1NyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9JbmZvUGFuZWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvSW5mb1BhbmVsLm1vZHVsZS5zY3NzPzEzNDYiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvTW9kZS9Nb2RlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL01vZGUvTW9kZS5tb2R1bGUuc2Nzcz83NGY1Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1Njb3JlL1Njb3JlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1Njb3JlL1Njb3JlLm1vZHVsZS5zY3NzP2YwYWYiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvVGltZXIvVGltZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvVGltZXIvVGltZXIubW9kdWxlLnNjc3M/OTg0OSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9SZXN1bHRzU2NyZWVuL1Jlc3VsdHNTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvUmVzdWx0c1NjcmVlbi9SZXN1bHRzU2NyZWVuLm1vZHVsZS5zY3NzP2FkMTkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU2V0dGluZ3NTY3JlZW4vU2V0dGluZ3NTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU2V0dGluZ3NTY3JlZW4vU2V0dGluZ3NTY3JlZW4ubW9kdWxlLnNjc3M/YjlmOCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbi5tb2R1bGUuc2Nzcz8xOWRlIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1RpdGxlL1RpdGxlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1RpdGxlL1RpdGxlLm1vZHVsZS5zY3NzPzcxZjkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbnN0YW50cy9nYW1lQ29uc3RhbnRzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL0Jhc2VDb21wb25lbnQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvU3RvcmUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvYXBwU3RvcmUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvZGlzcGF0Y2hlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9yZWR1Y2VyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9zdHlsZXMvZ2xvYmFsLnNjc3M/ODEzMiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvY291bnRQYWlycy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvY3JlYXRlR3JpZC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvZ2FtZUxvZ2ljLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy91dGlscy9nZXRSYW5kb21JbnQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL3NodWZmbGVBcnJheS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvc2h1ZmZsZUdyaWRWYWx1ZXMuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvZGVmaW5lIHByb3BlcnR5IGdldHRlcnMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9nbG9iYWwiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9wdWJsaWNQYXRoIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgYXBwU3RvcmUgZnJvbSAnQC9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnQC9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuXG5pbXBvcnQgU3RhcnRTY3JlZW4gZnJvbSAnQC9jb21wb25lbnRzL1N0YXJ0U2NyZWVuL1N0YXJ0U2NyZWVuJztcbmltcG9ydCBHYW1lU2NyZWVuIGZyb20gJy4uL0dhbWVTY3JlZW4vR2FtZVNjcmVlbic7XG5pbXBvcnQgU2V0dGluZ3NTY3JlZW4gZnJvbSAnLi4vU2V0dGluZ3NTY3JlZW4vU2V0dGluZ3NTY3JlZW4nO1xuaW1wb3J0IFJlc3VsdHNTY3JlZW4gZnJvbSAnLi4vUmVzdWx0c1NjcmVlbi9SZXN1bHRzU2NyZWVuJztcblxuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0FwcC5tb2R1bGUnO1xuaW1wb3J0ICdAL3N0eWxlcy9nbG9iYWwnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBcHAgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcih7XG4gICAgICAuLi5wcm9wcyxcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5hcHAsICdoaWRkZW4nXSxcbiAgICB9KTtcblxuICAgIHRoaXMuYWN0aXZlU2NyZWVuID0gbnVsbDtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFtcbiAgICAgIHRoaXMuaGFuZGxlU2hvd1N0YXJ0U2NyZWVuLFxuICAgICAgdGhpcy5oYW5kbGVTaG93R2FtZVNjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd1NldHRpbmdzU2NyZWVuLFxuICAgICAgdGhpcy5oYW5kbGVTaG93UmVzdWx0c1NjcmVlbixcbiAgICBdKTtcbiAgfVxuXG4gIG9uTW91bnQoKSB7XG4gICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigna2V5dXAnLCB0aGlzLmhhbmRsZUtleVByZXNzKTtcbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXl1cCcsIHRoaXMuaGFuZGxlS2V5UHJlc3MpO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuICB9XG5cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAvLyBFU0MgS0VZIEhBTkRMRVJcbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICBoYW5kbGVLZXlQcmVzcyA9IChldmVudCkgPT4ge1xuICAgIGlmIChldmVudC5rZXkgPT09ICdFc2NhcGUnKSB7XG4gICAgICBjb25zdCB7IHNjcmVlbiB9ID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcbiAgICAgIGlmIChzY3JlZW4gIT09ICdTVEFSVCcpIHtcbiAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiAnc2NyZWVuX1NUQVJUJywgZnJvbTogJ0VzY2FwZScsIGV2ZW50IH0pO1xuICAgICAgfVxuICAgIH1cbiAgfTtcblxuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gIC8vIFNDUkVFTiBTV0lUQ0ggTE9HSUNcbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICBzaG93U2NyZWVuKFNjcmVlbkNsYXNzKSB7XG4gICAgY29uc3QgbmV3U2NyZWVuID0gbmV3IFNjcmVlbkNsYXNzKHsgcGFyZW50OiB0aGlzIH0pO1xuXG4gICAgaWYgKCF0aGlzLmFjdGl2ZVNjcmVlbikge1xuICAgICAgdGhpcy5zZXRDaGlsZHJlbihbbmV3U2NyZWVuXSk7XG4gICAgICB0aGlzLmFjdGl2ZVNjcmVlbiA9IG5ld1NjcmVlbjtcbiAgICAgIG5ld1NjcmVlbi5zaG93KCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgb2xkU2NyZWVuID0gdGhpcy5hY3RpdmVTY3JlZW47XG4gICAgdGhpcy5hY3RpdmVTY3JlZW4gPSBuZXdTY3JlZW47XG5cbiAgICBvbGRTY3JlZW4uaGlkZSgpO1xuXG4gICAgY29uc3QgZWxlbWVudCA9IG9sZFNjcmVlbi5lbGVtZW50O1xuICAgIGNvbnN0IG9uRW5kID0gKGUpID0+IHtcbiAgICAgIGlmIChlLnRhcmdldCA9PT0gZWxlbWVudCAmJiBlLnByb3BlcnR5TmFtZSA9PT0gJ29wYWNpdHknKSB7XG4gICAgICAgIGVsZW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigndHJhbnNpdGlvbmVuZCcsIG9uRW5kKTtcbiAgICAgICAgb2xkU2NyZWVuLnJlbW92ZSgpO1xuICAgICAgICB0aGlzLnNldENoaWxkcmVuKFtuZXdTY3JlZW5dKTtcbiAgICAgICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IG5ld1NjcmVlbi5zaG93KCkpO1xuICAgICAgfVxuICAgIH07XG5cbiAgICBlbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3RyYW5zaXRpb25lbmQnLCBvbkVuZCk7XG4gIH1cblxuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gIC8vIFNUQVRFIFdBVENIRVJTXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cblxuICBoYW5kbGVTaG93U3RhcnRTY3JlZW4gPSAoeyBzY3JlZW4gfSwgeyBmcm9tIH0gPSB7fSkgPT4ge1xuICAgIGNvbnN0IGJsb2NrZWQgPSBbXG4gICAgICAnVGltZXInLFxuICAgICAgJ0dyaWQnLFxuICAgICAgJ0dhbWVNb2RlQnRuJyxcbiAgICAgICdOZXdHYW1lQnRuJyxcbiAgICAgICdOZXdHYW1lQnRuUmVzZXQnLFxuICAgIF07XG4gICAgaWYgKHNjcmVlbiAhPT0gJ1NUQVJUJyB8fCBibG9ja2VkLmluY2x1ZGVzKGZyb20pKSByZXR1cm47XG5cbiAgICB0aGlzLnNob3dTY3JlZW4oU3RhcnRTY3JlZW4pO1xuICB9O1xuXG4gIGhhbmRsZVNob3dHYW1lU2NyZWVuID0gKHsgc2NyZWVuIH0sIHsgZnJvbSB9ID0ge30pID0+IHtcbiAgICBjb25zdCBibG9ja2VkID0gW1xuICAgICAgJ1RpbWVyJyxcbiAgICAgICdHcmlkJyxcbiAgICAgICdOZXdHYW1lQnRuUmVzZXQnLFxuICAgICAgJ0FkZCcsXG4gICAgICAnRXJhc2VyJyxcbiAgICAgICdSZXZlcnQnLFxuICAgICAgJ1NodWZmbGUnLFxuICAgICAgJ1Jlc2V0JyxcbiAgICAgICdTYXZlR2FtZScsXG4gICAgXTtcbiAgICBpZiAoc2NyZWVuICE9PSAnR0FNRScgfHwgYmxvY2tlZC5pbmNsdWRlcyhmcm9tKSkgcmV0dXJuO1xuXG4gICAgdGhpcy5zaG93U2NyZWVuKEdhbWVTY3JlZW4pO1xuICB9O1xuXG4gIGhhbmRsZVNob3dTZXR0aW5nc1NjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgY29uc3QgYmxvY2tlZCA9IFsnVGltZXInLCAnU2V0dGluZ3NTb3VuZCcsICdTZXR0aW5nc1RoZW1lJ107XG4gICAgaWYgKHNjcmVlbiAhPT0gJ1NFVFRJTkdTJyB8fCBibG9ja2VkLmluY2x1ZGVzKGZyb20pKSByZXR1cm47XG5cbiAgICB0aGlzLnNob3dTY3JlZW4oU2V0dGluZ3NTY3JlZW4pO1xuICB9O1xuXG4gIGhhbmRsZVNob3dSZXN1bHRzU2NyZWVuID0gKHsgc2NyZWVuIH0sIHsgZnJvbSB9ID0ge30pID0+IHtcbiAgICBpZiAoc2NyZWVuICE9PSAnUkVTVUxUUycgfHwgZnJvbSA9PT0gJ1RpbWVyJykgcmV0dXJuO1xuXG4gICAgdGhpcy5zaG93U2NyZWVuKFJlc3VsdHNTY3JlZW4pO1xuICB9O1xufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJhcHBcIjpcInNyYy1jb21wb25lbnRzLUFwcC1hcHBcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0JhY2subW9kdWxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEJhY2sgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmJhY2tdLFxuICAgICAgY29udGVudDogJzwtIEJhY2sgdG8gLi4uJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHsgJ2RhdGEtYnRuJzogJ2JhY2stYnRuJyB9LFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcblxuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuICB9XG5cbiAgaGFuZGxlQ2xpY2soZXZlbnQpIHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG5cbiAgICBjb25zdCBwcmV2U2NyZWVuID0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5wcmV2U2NyZWVuO1xuXG4gICAgZGlzcGF0Y2goe1xuICAgICAgdHlwZTogYHNjcmVlbl8ke3ByZXZTY3JlZW4gPT09ICdHQU1FJyA/ICdHQU1FJyA6ICdTVEFSVCd9YCxcbiAgICAgIGZyb206ICdCYWNrJyxcbiAgICAgIGV2ZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImJhY2tcIjpcInNyYy1jb21wb25lbnRzLUJhY2stYmFja1wifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQWRkLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBZGQgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmFkZF0sXG4gICAgICBjb250ZW50OiAnQWRkJyxcbiAgICAgIHBhcmVudCxcbiAgICAgIGlkOiAnYWRkJyxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQodC+0LfQtNCw0LXQvCDQtNC+0YfQtdGA0L3QuNC5INGN0LvQtdC80LXQvdGCINC00LvRjyDQvtGC0L7QsdGA0LDQttC10L3QuNGPINC60L7Qu9C40YfQtdGB0YLQstCwXG4gICAgY29uc3QgY291bnRDb21wb25lbnQgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNvbnRlbnQ6XG4gICAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZCxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2goY291bnRDb21wb25lbnQpO1xuXG4gICAgdGhpcy5zZXRDaGlsZHJlbih0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyk7XG5cbiAgICAvLyDQodC+0YHRgtC+0Y/QvdC40LUgXCLQvdC10LDQutGC0LjQstC90L5cIiwg0LXRgdC70Lgg0LvQuNC80LjRgiDQuNGB0YfQtdGA0L/QsNC9XG4gICAgY29uc3QgY291bnQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkO1xuICAgIGlmIChjb3VudCA9PT0gMCkgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG5cbiAgICAvLyDQn9C+0LTQv9C40YHQutCwINC90LAg0L7QsdC90L7QstC70LXQvdC40Y8gc3RvcmVcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVVcGRhdGVBZGROdW1zTGltaXRdKTtcblxuICAgIC8vINCd0LDQstC10YjQuNCy0LDQtdC8INC60LvQuNC6INC+0LTQuNC9INGA0LDQt1xuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHsgY2xpY2s6ICgpID0+IHRoaXMucmVuZXdHcmlkKCkgfSk7XG4gIH1cblxuICByZW5ld0dyaWQoKSB7XG4gICAgY29uc3QgZ3JpZCA9IHRoaXMuYWRkTnVtYmVycygpO1xuXG4gICAgY29uc3QgYWRkTnVtc1VzZWQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkID4gMFxuICAgICAgICA/IGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWQgKyAxXG4gICAgICAgIDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZDtcblxuICAgIGRpc3BhdGNoKHsgdHlwZTogJ2dyaWRfVVBEQVRFJywgZnJvbTogJ0FkZCcsIGdyaWQsIGFkZE51bXNVc2VkIH0pO1xuXG4gICAgY29uc3QgY291bnQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkO1xuICAgIGlmIChjb3VudCA9PT0gMCkgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG5cbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG5cbiAgICAvLyDQntCx0L3QvtCy0LvRj9C10Lwg0L7RgtC+0LHRgNCw0LbQtdC90LjQtSDRgdGH0LXRgtGH0LjQutCwXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHNbMF0uc2V0Q29udGVudChjb3VudCk7XG4gIH1cblxuICBhZGROdW1iZXJzKCkge1xuICAgIGNvbnN0IHsgZ2FtZU1vZGUsIGdyaWQgfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG5cbiAgICBjb25zdCBNQVhfUk9XUyA9IDUwO1xuICAgIGNvbnN0IFJPV19TSVpFID0gOTtcbiAgICBjb25zdCBNQVhfQ0VMTFMgPSBNQVhfUk9XUyAqIFJPV19TSVpFO1xuXG4gICAgY29uc3QgcmVtYWluaW5nVmFsdWVzID0gZ3JpZC5maWx0ZXIoKGMpID0+IGMudmFsdWUpLm1hcCgoYykgPT4gYy52YWx1ZSk7XG5cbiAgICBsZXQgYWRkVmFsdWVzO1xuXG4gICAgc3dpdGNoIChnYW1lTW9kZSkge1xuICAgICAgY2FzZSAnQ0xBU1NJQyc6XG4gICAgICAgIGFkZFZhbHVlcyA9IHJlbWFpbmluZ1ZhbHVlcy5zbGljZSgpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ1JBTkRPTSc6XG4gICAgICAgIGFkZFZhbHVlcyA9IHRoaXMuc2h1ZmZsZShyZW1haW5pbmdWYWx1ZXMpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ0NIQU9USUMnOlxuICAgICAgICBhZGRWYWx1ZXMgPSByZW1haW5pbmdWYWx1ZXMubWFwKCgpID0+IHRoaXMucmFuZG9tRGlnaXQoKSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgZGVmYXVsdDpcbiAgICAgICAgcmV0dXJuIGdyaWQ7XG4gICAgfVxuXG4gICAgY29uc3QgYWRkaXRpb25zID0gYWRkVmFsdWVzLm1hcCgodmFsdWUpID0+ICh7XG4gICAgICBpZDogMCxcbiAgICAgIHZhbHVlLFxuICAgICAgc2VsZWN0ZWQ6IGZhbHNlLFxuICAgICAgYWN0aXZlOiB0cnVlLFxuICAgIH0pKTtcblxuICAgIGNvbnN0IGNvbWJpbmVkID0gZ3JpZC5jb25jYXQoYWRkaXRpb25zKTtcbiAgICBjb25zdCBsaW1pdGVkID0gY29tYmluZWQuc2xpY2UoMCwgTUFYX0NFTExTKTtcblxuICAgIGNvbnN0IG5ld0dyaWQgPSBsaW1pdGVkLm1hcCgoY2VsbCwgaSkgPT4gKHtcbiAgICAgIC4uLmNlbGwsXG4gICAgICBpZDogaSxcbiAgICB9KSk7XG5cbiAgICByZXR1cm4gbmV3R3JpZDtcbiAgfVxuXG4gIHNodWZmbGUoYXJyKSB7XG4gICAgcmV0dXJuIGFyci5zbGljZSgpLnNvcnQoKCkgPT4gTWF0aC5yYW5kb20oKSAtIDAuNSk7XG4gIH1cblxuICByYW5kb21EaWdpdCgpIHtcbiAgICByZXR1cm4gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogOSkgKyAxO1xuICB9XG5cbiAgaGFuZGxlVXBkYXRlQWRkTnVtc0xpbWl0ID0gKF8sIHsgZnJvbSB9KSA9PiB7XG4gICAgaWYgKGZyb20gIT09ICdBZGQnKSByZXR1cm47XG4gICAgY29uc3QgY291bnQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzWzBdLnNldENvbnRlbnQoY291bnQpO1xuXG4gICAgaWYgKGNvdW50ID09PSAwKSB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICBlbHNlIHRoaXMucmVtb3ZlQ2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQtNC+0YfQtdGA0L3QuNC1INC60L7QvNC/0L7QvdC10L3RgtGLXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0J7RgtC/0LjRgdC60LAg0L7RgiBzdG9yZVxuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcblxuICAgIC8vINCj0LTQsNC70Y/QtdC8INGB0LvRg9GI0LDRgtC10LvQuCDQutC70LjQutCwXG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJhZGRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtQWRkLWFkZFwiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtQWRkLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9Bc3Npc3RQYW5lbC5tb2R1bGUnO1xuaW1wb3J0IEFkZE51bWJlcnMgZnJvbSAnLi9BZGQvQWRkJztcbmltcG9ydCBFcmFzZXIgZnJvbSAnLi9FcmFzZXIvRXJhc2VyJztcbmltcG9ydCBIaW50cyBmcm9tICcuL0hpbnRzL0hpbnRzJztcbmltcG9ydCBSZXZlcnRzIGZyb20gJy4vUmV2ZXJ0cy9SZXZlcnRzJztcbmltcG9ydCBTaHVmZmxlIGZyb20gJy4vU2h1ZmZsZS9TaHVmZmxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXNzaXN0UGFuZWwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnBhbmVsXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107IC8vINC00LvRjyDRg9C00L7QsdC90L7Qs9C+INGF0YDQsNC90LXQvdC40Y8g0LTQvtGH0LXRgNC90LjRhSDQutC+0LzQv9C+0L3QtdC90YLQvtCyXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICAvLyDQodC90LDRh9Cw0LvQsCDRg9C00LDQu9GP0LXQvCDQv9GA0LXQtNGL0LTRg9GJ0LjRhSDQtNC10YLQtdC5LCDQtdGB0LvQuCDQtdGB0YLRjFxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIGNvbnN0IGFkZE51bWJlcnMgPSBuZXcgQWRkTnVtYmVycyh7IHBhcmVudDogdGhpcyB9KTtcbiAgICBjb25zdCBlcmFzZXIgPSBuZXcgRXJhc2VyKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgIGNvbnN0IGhpbnRzID0gbmV3IEhpbnRzKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgIGNvbnN0IHJldmVydHMgPSBuZXcgUmV2ZXJ0cyh7IHBhcmVudDogdGhpcyB9KTtcbiAgICBjb25zdCBzaHVmZmxlID0gbmV3IFNodWZmbGUoeyBwYXJlbnQ6IHRoaXMgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKGFkZE51bWJlcnMsIGVyYXNlciwgaGludHMsIHJldmVydHMsIHNodWZmbGUpO1xuXG4gICAgLy8g0JjRgdC/0L7Qu9GM0LfRg9C10Lwg0LzQtdGC0L7QtCBzZXRDaGlsZHJlbiDQsdCw0LfQvtCy0L7Qs9C+INC60LvQsNGB0YHQsFxuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIC8vINCj0LTQsNC70Y/QtdC8INCy0YHQtdGFINC00LXRgtC10Lkg0L/RgNC4INGA0LDQt9C80L7QvdGC0LjRgNC+0LLQsNC90LjQuFxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJwYW5lbFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1wYW5lbFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vRXJhc2VyLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc291bmRQYW5lbENsaWNrIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9wYW5lbC1jbGljay5tcDMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBFcmFzZXIgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmVyYXNlcl0sXG4gICAgICBjb250ZW50OiAnRXJhc2VyJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQlNC+0YfQtdGA0L3QuNC5INC60L7QvNC/0L7QvdC10L3RgiDQtNC70Y8g0YHRh9C10YLRh9C40LrQsFxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjb250ZW50OiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlckxpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJVc2VkLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgcGFyZW50OiB0aGlzLFxuICAgIH0pO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2goY291bnRDb21wb25lbnQpO1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuXG4gICAgY29uc3QgY291bnQgPVxuICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyVXNlZDtcbiAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuXG4gICAgLy8g0J/QvtC00L/QuNGB0LrQsCDQvdCwIHN0b3JlXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlVXBkYXRlRXJhc2VDb3VudF0pO1xuXG4gICAgLy8g0J3QsNCy0LXRiNC40LLQsNC10Lwg0LrQu9C40Log0L7QtNC40L0g0YDQsNC3XG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoeyBjbGljazogKCkgPT4gdGhpcy50cnlBY3RpdmF0ZUVyYXNlcigpIH0pO1xuICB9XG5cbiAgdHJ5QWN0aXZhdGVFcmFzZXIoKSB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuXG4gICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuXG4gICAgaWYgKHN0YXRlLmVyYXNlclVzZWQgPj0gc3RhdGUuZXJhc2VyTGltaXQpIHtcbiAgICAgIGNvbnNvbGUud2Fybign0JvQsNGB0YLQuNC6INCx0L7Qu9GM0YjQtSDQvdC1INC00L7RgdGC0YPQv9C10L0nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmFjdGl2YXRlRXJhc2VyKCk7XG4gIH1cblxuICBhY3RpdmF0ZUVyYXNlcigpIHtcbiAgICBpZiAoIXRoaXMucm9vdCkgcmV0dXJuO1xuXG4gICAgdGhpcy5yb290LnRvZ2dsZUNsYXNzZXMoJ2VyYXNlci1tb2RlLW5vbmUnKTtcbiAgICB0aGlzLnRvZ2dsZUNsYXNzZXMoJ3NlbGVjdGVkLWhpbnQnKTtcbiAgICB0aGlzLnRvZ2dsZUNsYXNzZXMoJ2VyYXNlci1tb2RlLWFsbCcpO1xuXG4gICAgY29uc3QgZ3JpZCA9IHRoaXMucm9vdC5maW5kQ2hpbGQoJ0dhbWVHcmlkJyk7XG4gICAgaWYgKGdyaWQpIHtcbiAgICAgIGdyaWQuY2hpbGRyZW4uZm9yRWFjaCgoZSkgPT4gZS50b2dnbGVDbGFzc2VzKCdlcmFzZXItbW9kZS1hbGwnKSk7XG4gICAgfVxuXG4gICAgZGlzcGF0Y2goeyB0eXBlOiAnZXJhc2VyX1RPR0dMRScsIGZyb206ICdFcmFzZXInIH0pO1xuICB9XG5cbiAgaGFuZGxlVXBkYXRlRXJhc2VDb3VudCA9IChzdGF0ZSwgeyBhY3Rpb24gfSkgPT4ge1xuICAgIGlmIChhY3Rpb24gIT09ICdVcGRhdGVFcmFzZUNvdW50JykgcmV0dXJuO1xuXG4gICAgaWYgKCF0aGlzLnJvb3QpIHJldHVybjtcblxuICAgIC8vINCe0LHQvdC+0LLQu9GP0LXQvCDRgdGH0LXRgtGH0LjQulxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gdGhpcy5jaGlsZHJlbkNvbXBvbmVudHNbMF07XG4gICAgaWYgKGNvdW50Q29tcG9uZW50KSB7XG4gICAgICBjb25zdCBjb3VudCA9XG4gICAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlclVzZWQ7XG4gICAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICAgICAgZWxzZSB0aGlzLnJlbW92ZUNsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcblxuICAgICAgY291bnRDb21wb25lbnQuc2V0Q29udGVudChjb3VudCk7XG4gICAgfVxuXG4gICAgLy8g0JzQvtC20L3QviDQstC60LvRjtGH0LjRgtGML9Cy0YvQutC70Y7Rh9C40YLRjCDQstC40LfRg9Cw0LvRjNC90L5cbiAgICBpZiAoc3RhdGUuZXJhc2VyID09PSAnT04nKSB0aGlzLmFjdGl2YXRlRXJhc2VyKCk7XG4gICAgZWxzZSB0aGlzLmRlYWN0aXZhdGVFcmFzZXI/LigpO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICAvLyDQo9C00LDQu9GP0LXQvCDQtNC+0YfQtdGA0L3QuNC1INC60L7QvNC/0L7QvdC10L3RgtGLXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMuZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgLy8g0J7RgtC/0LjRgdC60LAg0L7RgiBzdG9yZVxuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcblxuICAgIC8vINCj0LTQsNC70Y/QtdC8INGB0LvRg9GI0LDRgtC10LvQuCDQutC70LjQutCwXG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJlcmFzZXJcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtRXJhc2VyLWVyYXNlclwiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtRXJhc2VyLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCB7IGNvdW50UGFpcnMgfSBmcm9tICdAL3V0aWxzL2NvdW50UGFpcnMnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vSGludHMubW9kdWxlJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEhpbnRzIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5oaW50c10sXG4gICAgICBjb250ZW50OiAnSGludHMnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuXG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgICAgY2xpY2s6IHRoaXMuaGFuZGxlQ2xpY2ssXG4gICAgfSk7XG5cbiAgICAvLyDQlNC+0YfQtdGA0L3QuNC5INC60L7QvNC/0L7QvdC10L3RgiDQtNC70Y8g0YHRh9C10YLRh9C40LrQsFxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjb250ZW50OiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmhpbnRzLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgcGFyZW50OiB0aGlzLFxuICAgIH0pO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2goY291bnRDb21wb25lbnQpO1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuXG4gICAgLy8g0J/QvtC00L/QuNGB0LrQsCDQvdCwIHN0b3JlXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlVXBkYXRlSGludHNDb3VudF0pO1xuICB9XG5cbiAgaGFuZGxlQ2xpY2soKSB7XG4gICAgdGhpcy5yb290LnNldENsYXNzZXMoJ2Jsb2NrZWQnKTtcblxuICAgIGNvbnN0IHBhaXJzID0gY291bnRQYWlycyhhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQpO1xuICAgIGNvbnN0IGdyaWQgPSB0aGlzLnJvb3QuZmluZENoaWxkKCdHYW1lR3JpZCcpLmNoaWxkcmVuO1xuXG4gICAgY29uc3QgaW50ZXJ2YWwgPSA2MDA7XG5cbiAgICBwYWlycy5mb3JFYWNoKChwYWlyLCBpbmRleCkgPT4ge1xuICAgICAgY29uc3QgW2EsIGJdID0gcGFpcjtcblxuICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgICAgICBjbGljay5wbGF5KCk7XG4gICAgICAgIH1cbiAgICAgICAgZ3JpZFthXS5zZXRDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgICBncmlkW2JdLnNldENsYXNzZXMoJ3NlbGVjdGVkJyk7XG4gICAgICB9LCBpbmRleCAqIGludGVydmFsKTtcblxuICAgICAgc2V0VGltZW91dChcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgIGdyaWRbYV0ucmVtb3ZlQ2xhc3Nlcygnc2VsZWN0ZWQnKTtcbiAgICAgICAgICBncmlkW2JdLnJlbW92ZUNsYXNzZXMoJ3NlbGVjdGVkJyk7XG4gICAgICAgIH0sXG4gICAgICAgIGluZGV4ICogaW50ZXJ2YWwgKyBpbnRlcnZhbCAqIDAuOFxuICAgICAgKTtcbiAgICB9KTtcblxuICAgIC8vIC0tLS0tLS0tLS0tINCh0J3QmNCc0JDQldCcINCR0JvQntCaINCf0J7QodCb0JUg0J/QntCh0JvQldCU0J3QldCZINCf0JDQoNCrIC0tLS0tLS0tLS0tLS0tLS1cbiAgICBjb25zdCB0b3RhbFRpbWUgPSAocGFpcnMubGVuZ3RoIC0gMSkgKiBpbnRlcnZhbCArIGludGVydmFsICogMC44O1xuXG4gICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnJvb3QucmVtb3ZlQ2xhc3NlcygnYmxvY2tlZCcpO1xuICAgIH0sIHRvdGFsVGltZSk7XG4gIH1cblxuICBoYW5kbGVVcGRhdGVIaW50c0NvdW50ID0gKF8sIHsgYWN0aW9uLCBmcm9tIH0pID0+IHtcbiAgICBpZiAoXG4gICAgICBhY3Rpb24gPT09ICdHcmlkVXBkYXRlV2l0aFNodWZmbGUnIHx8XG4gICAgICBhY3Rpb24gPT09ICdVcGRhdGVHcmlkJyB8fFxuICAgICAgYWN0aW9uID09PSAnVXBkYXRlRXJhc2VDb3VudCcgfHxcbiAgICAgIGFjdGlvbiA9PT0gJ09uZVVwZGF0ZUdyaWQnIHx8XG4gICAgICBmcm9tID09PSAnQWRkJyB8fFxuICAgICAgZnJvbSA9PT0gJ1JldmVydCdcbiAgICApIHtcbiAgICAgIGNvbnN0IGdyaWQgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQ7XG4gICAgICBjb25zdCBwYWlycyA9IGNvdW50UGFpcnMoZ3JpZCk7XG4gICAgICBpZiAoIXBhaXJzKSByZXR1cm47XG5cbiAgICAgIGNvbnN0IGhpbnRzID0gcGFpcnMubGVuZ3RoID4gNSA/ICc1KycgOiBwYWlycy5sZW5ndGg7XG4gICAgICBjb25zdCBjb3VudENvbXBvbmVudCA9IHRoaXMuY2hpbGRyZW5Db21wb25lbnRzWzBdO1xuICAgICAgY291bnRDb21wb25lbnQ/LnNldENvbnRlbnQoaGludHMpO1xuICAgIH1cbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINC+0YIgc3RvcmVcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG5cbiAgICAvLyDQo9C00LDQu9GP0LXQvCDRgdC70YPRiNCw0YLQtdC70LgsINC10YHQu9C4INC+0L3QuCDQsdGL0LvQuFxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiaGludHNcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtSGludHMtaGludHNcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUhpbnRzLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9SZXZlcnRzLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnQC9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnQC9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHNvdW5kUGFuZWxDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmV2ZXJ0cyBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMucmV2ZXJ0c10sXG4gICAgICBjb250ZW50OiAnUmV2ZXJ0JyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIC8vINCR0LjQvdC00LjQvCDQvtC00LjQvSDRgNCw0LdcbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgICAgY2xpY2s6IHRoaXMuaGFuZGxlQ2xpY2ssXG4gICAgfSk7XG5cbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgICh0aGlzLmNvdW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5yZXZlcnRDb3VudCxcbiAgICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICB9KSksXG4gICAgXSk7XG5cbiAgICBjb25zdCBzdGF0ZSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgaWYgKCFzdGF0ZS5yZXZlcnRHcmlkLmxlbmd0aCB8fCAhc3RhdGUucmV2ZXJ0Q291bnQpXG4gICAgICB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZUNoZWNrUmV2ZXJ0XSk7XG4gIH1cblxuICBoYW5kbGVDbGljaygpIHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRQYW5lbENsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgdGhpcy5jbGlja1JldmVydCgpO1xuICB9XG5cbiAgY2xpY2tSZXZlcnQoKSB7XG4gICAgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiAncmV2ZXJ0X1VTRScsIGZyb206ICdSZXZlcnQnLCBhY3Rpb246ICdVc2VSZXZlcnQnIH0pO1xuICAgIHRoaXMuY291bnQuc2V0Q29udGVudCgwKTtcbiAgfVxuXG4gIGhhbmRsZUNoZWNrUmV2ZXJ0ID0gKF8sIHsgYWN0aW9uIH0pID0+IHtcbiAgICBpZiAoXG4gICAgICBhY3Rpb24gPT09ICdVcGRhdGVHcmlkJyB8fFxuICAgICAgYWN0aW9uID09PSAnT25lVXBkYXRlR3JpZCcgfHxcbiAgICAgIGFjdGlvbiA9PT0gJ1VzZVJldmVydCdcbiAgICApIHtcbiAgICAgIGNvbnN0IHN0YXRlID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcbiAgICAgIGlmIChcbiAgICAgICAgc3RhdGUucmV2ZXJ0R3JpZC5sZW5ndGggJiZcbiAgICAgICAgc3RhdGUucmV2ZXJ0Q291bnQgJiZcbiAgICAgICAgc3RhdGUuc2NvcmUgPj0gc3RhdGUucmV2ZXJ0U2NvcmVcbiAgICAgICkge1xuICAgICAgICB0aGlzLnJlbW92ZUNsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICAgICAgdGhpcy5jb3VudC5zZXRDb250ZW50KDEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5jb3VudC5zZXRDb250ZW50KDApO1xuICAgICAgICB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJyZXZlcnRzXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLVJldmVydHMtcmV2ZXJ0c1wiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtUmV2ZXJ0cy1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2h1ZmZsZS5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNodWZmbGUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNodWZmbGVdLFxuICAgICAgY29udGVudDogJ1NodWZmbGUnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgLy8g0J3QsNCy0LXRiNC40LLQsNC10Lwg0YHQu9GD0YjQsNGC0LXQu9GMINC10LTQuNC90L7QttC00YtcbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcblxuICAgIC8vINCa0L7QvNC/0L7QvdC10L3RgiDRgdGH0ZHRgtGH0LjQutCwXG4gICAgdGhpcy5jb3VudCA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5zaHVmZmxlQ291bnQsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY291bnQsXG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5wdXNoKHRoaXMuY291bnQpO1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5jaGlsZHJlbkNvbXBvbmVudHMpO1xuXG4gICAgLy8g0LXRgdC70Lgg0YHRh9C10YLRh9C40LogMCDigJQg0L/QvtC80LXRh9Cw0LXQvCDQvdC10LDQutGC0LjQstC90YvQvFxuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNodWZmbGVDb3VudCA9PT0gMCkge1xuICAgICAgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gICAgfVxuICB9XG5cbiAgaGFuZGxlQ2xpY2soKSB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuICAgIC8vINC30LDRidC40YLQsCDQvtGCINC80L3QvtCz0L7QutC70LjQutC+0LJcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zaHVmZmxlQ291bnQgPT09IDApIHJldHVybjtcblxuICAgIC8vINGB0L3QsNGH0LDQu9CwINC00LjRgdC/0LDRgtGH0LjQvCDQtNC10LnRgdGC0LLQuNC1LCDRh9GC0L7QsdGLIHN0b3JlINC+0LHQvdC+0LLQuNC70YHRj1xuICAgIGRpc3BhdGNoKHsgdHlwZTogJ3NodWZmbGVfVVNFJywgZnJvbTogJ1NodWZmbGUnLCBhY3Rpb246ICdVc2VTaHVmZmxlJyB9KTtcblxuICAgIC8vINC30LDRgtC10Lwg0YfQuNGC0LDQtdC8INGC0LXQutGD0YnQtdC1INGB0L7RgdGC0L7Rj9C90LjQtSDQuCDQvtCx0L3QvtCy0LvRj9C10Lwg0LvQvtC60LDQu9GM0L3Ri9C5IFVJINGB0YfRkdGC0YfQuNC60LBcbiAgICBjb25zdCBjb3VudCA9IGFwcFN0b3JlLmdldFN0YXRlKCkuc2h1ZmZsZUNvdW50O1xuICAgIHRoaXMuY291bnQuc2V0Q29udGVudChjb3VudCk7XG5cbiAgICBpZiAoY291bnQgPT09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIC8vINCj0LTQsNC70Y/QtdC8INC00L7Rh9C10YDQvdC40LUg0LrQvtC80L/QvtC90LXQvdGC0YtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQntGC0L/QuNGB0LrQsCDRgdC70YPRiNCw0YLQtdC70LXQuVxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2h1ZmZsZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1TaHVmZmxlLXNodWZmbGVcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLVNodWZmbGUtY291bnRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0NvbnRpbnVlLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbnRpbnVlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5jb250aW51ZV0sXG4gICAgICBjb250ZW50OiAnQ29udGludWUnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImNvbnRpbnVlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUNvbnRyb2xQYW5lbC1Db250aW51ZS1jb250aW51ZVwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQ29udHJvbFBhbmVsLm1vZHVsZSc7XG5pbXBvcnQgU2V0dGluZ3MgZnJvbSAnLi9TZXR0aW5ncy9TZXR0aW5ncyc7XG5pbXBvcnQgQ29udGludWUgZnJvbSAnLi9Db250aW51ZS9Db250aW51ZSc7XG5pbXBvcnQgUmVzZXQgZnJvbSAnLi9SZXNldC9SZXNldCc7XG5pbXBvcnQgU2F2ZUdhbWUgZnJvbSAnLi9TYXZlR2FtZS9TYXZlR2FtZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbnRyb2xQYW5lbCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMucGFuZWxdLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBTZXR0aW5ncyh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBDb250aW51ZSh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBSZXNldCh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBTYXZlR2FtZSh7IHBhcmVudDogdGhpcyB9KSxcbiAgICBdKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJwYW5lbFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtcGFuZWxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1Jlc2V0Lm1vZHVsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnQC9jb3JlL2FwcFN0b3JlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmVzZXQgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnJlc2V0XSxcbiAgICAgIGNvbnRlbnQ6ICdSZXNldCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuICB9XG5cbiAgaGFuZGxlQ2xpY2soKSB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuXG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2h1ZmZsZV9SRVNFVGAsIGZyb206ICdSZXNldCcgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgYWRkTnVtc19SRVNFVGAsIGZyb206ICdSZXNldCcgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgcmV2ZXJ0X1JFU0VUYCwgZnJvbTogJ1Jlc2V0JyB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY29yZV9SRVNFVGAsIGZyb206ICdSZXNldCcgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgdGltZXJfUkVTRVRgLCBmcm9tOiAnUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYGVyYXNlcl9SRVNFVGAsIGZyb206ICdSZXNldCcgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgZ3JpZF9SRVNFVGAsIGZyb206ICdSZXNldCcgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnTmV3R2FtZUJ0bicgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiAncHJldlNjcmVlbl9SRVNFVCcsIGZyb206ICdSZXNldCcsIHByZXZTY3JlZW46ICdTVEFSVCcgfSk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINGB0LvRg9GI0LDRgtC10LvQtdC5XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJyZXNldFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtUmVzZXQtcmVzZXRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1NhdmVHYW1lLm1vZHVsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBzb3VuZFBhbmVsQ2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnQC9jb3JlL2FwcFN0b3JlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2F2ZUdhbWUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNhdmVdLFxuICAgICAgY29udGVudDogJ1NhdmUgZ2FtZScsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmhhbmRsZUNsaWNrID0gdGhpcy5oYW5kbGVDbGljay5iaW5kKHRoaXMpO1xuXG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIHRoaXMuc2V0TGlzdGVuZXJzKHtcbiAgICAgIGNsaWNrOiB0aGlzLmhhbmRsZUNsaWNrLFxuICAgIH0pO1xuICB9XG5cbiAgaGFuZGxlQ2xpY2soKSB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuXG4gICAgZGlzcGF0Y2goeyB0eXBlOiAnc2F2ZV9HQU1FJywgZnJvbTogJ1NhdmVHYW1lJywgYWN0aW9uOiAnU2F2ZUdhbWUnIH0pO1xuXG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgLy8g0KPQtNCw0LvRj9C10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy5jaGlsZHJlbkNvbXBvbmVudHMgPSBbXTtcblxuICAgIC8vINCe0YLQv9C40YHQutCwINGB0LvRg9GI0LDRgtC10LvQtdC5XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzYXZlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUNvbnRyb2xQYW5lbC1TYXZlR2FtZS1zYXZlXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TZXR0aW5ncy5tb2R1bGUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHNvdW5kUGFuZWxDbGljayBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvcGFuZWwtY2xpY2subXAzJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTZXR0aW5ncyBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2V0dGluZ3NdLFxuICAgICAgY29udGVudDogJ1NldHRpbmdzJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHsgJ2RhdGEtYnRuJzogJ2JhY2stYnRuJyB9LFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5oYW5kbGVDbGljayA9IHRoaXMuaGFuZGxlQ2xpY2suYmluZCh0aGlzKTtcblxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICB0aGlzLnNldExpc3RlbmVycyh7XG4gICAgICBjbGljazogdGhpcy5oYW5kbGVDbGljayxcbiAgICB9KTtcbiAgfVxuXG4gIGhhbmRsZUNsaWNrKGV2ZW50KSB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kUGFuZWxDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9TRVRUSU5HU2AsIGZyb206ICdJbmdhbWVTZXR0aW5ncycsIGV2ZW50IH0pO1xuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIC8vINCj0LTQsNC70Y/QtdC8INC00L7Rh9C10YDQvdC40LUg0LrQvtC80L/QvtC90LXQvdGC0YtcbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cy5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG5cbiAgICAvLyDQntGC0L/QuNGB0LrQsCDRgdC70YPRiNCw0YLQtdC70LXQuVxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2V0dGluZ3NcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQ29udHJvbFBhbmVsLVNldHRpbmdzLXNldHRpbmdzXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9DZWxsLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENlbGwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmNlbGxdLFxuICAgICAgY29udGVudDogJzAnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImNlbGxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tR2FtZUdyaWQtQ2VsbC1jZWxsXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9HYW1lR3JpZC5tb2R1bGUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IENlbGwgZnJvbSAnLi9DZWxsL0NlbGwnO1xuaW1wb3J0IGNyZWF0ZUdyaWQgZnJvbSAnLi4vLi4vLi4vdXRpbHMvY3JlYXRlR3JpZCc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgZ2FtZUxvZ2ljIGZyb20gJy4uLy4uLy4uL3V0aWxzL2dhbWVMb2dpYyc7XG5pbXBvcnQgZXJhc2VTb3VuZCBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvZGVzZWxlY3QubXAzJztcbmltcG9ydCBzaHVmZmxlR3JpZFZhbHVlcyBmcm9tICcuLi8uLi8uLi91dGlscy9zaHVmZmxlR3JpZFZhbHVlcyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEdhbWVHcmlkIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5ncmlkXSxcbiAgICAgIHBhcmVudCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PiB7XG4gICAgICAgICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyID09PSAnT0ZGJykge1xuICAgICAgICAgICAgY29uc3QgbmV3U3RhdGUgPSB0aGlzLmNoZWNrVXNlckNsaWNrKGV2ZW50KTtcbiAgICAgICAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgICAgICAgdHlwZTogJ3VwZGF0ZV9HQU1FU1RBVEUnLFxuICAgICAgICAgICAgICBmcm9tOiAnR3JpZCcsXG4gICAgICAgICAgICAgIGFjdGlvbjogJ1VwZGF0ZUdyaWQnLFxuICAgICAgICAgICAgICBuZXdTdGF0ZSxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgLy8gY29uc29sZS5sb2coYXBwU3RvcmUuZ2V0U3RhdGUoKSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuaGFuZGxlRXJhc2VyQ2xpY2soZXZlbnQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbXG4gICAgICB0aGlzLmhhbmRsZUNlbGxDbGljayxcbiAgICAgIHRoaXMuaGFuZGxlQWRkQ2VsbHNJbkdyaWQsXG4gICAgICB0aGlzLmhhbmRsZVVzZVJldmVydCxcbiAgICAgIHRoaXMuaGFuZGxlVXNlU2h1ZmZsZSxcbiAgICBdKTtcblxuICAgIHRoaXMuZ2V0R3JpZCgpO1xuICB9XG5cbiAgaGFuZGxlVXNlU2h1ZmZsZSA9IChzdGF0ZSwgeyBhY3Rpb24gfSkgPT4ge1xuICAgIGlmIChhY3Rpb24gPT09ICdVc2VTaHVmZmxlJykge1xuICAgICAgY29uc29sZS5sb2coJ2hhbmRsZVVzZVNodWZmbGUnKTtcbiAgICAgIFsuLi50aGlzLmNoaWxkcmVuXS5mb3JFYWNoKChlKSA9PiBlLnJlbW92ZSgpKTtcbiAgICAgIGNvbnN0IGdyaWQgPSBzaHVmZmxlR3JpZFZhbHVlcyhzdGF0ZS5ncmlkKTtcbiAgICAgIGdyaWQuZm9yRWFjaCgoYykgPT4gKGMuc2VsZWN0ZWQgPSBmYWxzZSkpO1xuICAgICAgZGlzcGF0Y2goe1xuICAgICAgICB0eXBlOiAnZ3JpZF9VUERBVEUnLFxuICAgICAgICBmcm9tOiAnR3JpZCcsXG4gICAgICAgIGFjdGlvbjogJ0dyaWRVcGRhdGVXaXRoU2h1ZmZsZScsXG4gICAgICAgIGdyaWQsXG4gICAgICB9KTtcbiAgICAgIGNvbnN0IGNoaWxkcmVuID0gdGhpcz8uY2hpbGRyZW47XG4gICAgICBjaGlsZHJlbi5mb3JFYWNoKChjLCBpKSA9PiB7XG4gICAgICAgIGlmICghZ3JpZFtpXS5hY3RpdmUpIGMuc2V0Q2xhc3NlcygnaW5hY3RpdmUnKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfTtcblxuICBoYW5kbGVVc2VSZXZlcnQgPSAoc3RhdGUsIHsgYWN0aW9uIH0pID0+IHtcbiAgICBpZiAoYWN0aW9uID09PSAnVXNlUmV2ZXJ0Jykge1xuICAgICAgY29uc29sZS5sb2coJ2hhbmRsZVVzZVJldmVydCcpO1xuICAgICAgWy4uLnRoaXMuY2hpbGRyZW5dLmZvckVhY2goKGUpID0+IGUucmVtb3ZlKCkpO1xuICAgICAgY29uc3QgZ3JpZCA9IHN0YXRlLmdyaWQ7XG4gICAgICBncmlkLmZvckVhY2goKGMpID0+IChjLnNlbGVjdGVkID0gZmFsc2UpKTtcbiAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgdHlwZTogJ2dyaWRfVVBEQVRFJyxcbiAgICAgICAgZnJvbTogJ0dyaWQnLFxuICAgICAgICBhY3Rpb246ICdHcmlkVXBkYXRlV2l0aFJldmVydCcsXG4gICAgICAgIGdyaWQsXG4gICAgICB9KTtcbiAgICAgIGNvbnN0IGNoaWxkcmVuID0gdGhpcz8uY2hpbGRyZW47XG4gICAgICBjaGlsZHJlbi5mb3JFYWNoKChjLCBpKSA9PiB7XG4gICAgICAgIGlmICghZ3JpZFtpXS5hY3RpdmUpIGMuc2V0Q2xhc3NlcygnaW5hY3RpdmUnKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfTtcblxuICBnZXRHcmlkKCkge1xuICAgIC8vIGNvbnN0IGdyaWQgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQ7XG4gICAgLy8gaWYgKGdyaWQubGVuZ3RoKVxuICAgIGNvbnN0IHN0YXRlID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcbiAgICBjb25zb2xlLmxvZygnT25lVXBkYXRlR3JpZCcpO1xuICAgIGNvbnN0IGdyaWQgPSBzdGF0ZS5ncmlkLmxlbmd0aCA/IGFwcFN0b3JlLmdldFN0YXRlKCkuZ3JpZCA6IGNyZWF0ZUdyaWQoKTtcbiAgICB0aGlzLnJlbmRlckdyaWQoZ3JpZCk7XG4gICAgZGlzcGF0Y2goe1xuICAgICAgdHlwZTogJ2dyaWRfQ1JFQVRFJyxcbiAgICAgIGZyb206ICdHcmlkJyxcbiAgICAgIGFjdGlvbjogJ09uZVVwZGF0ZUdyaWQnLFxuICAgICAgZ3JpZCxcbiAgICB9KTtcbiAgfVxuXG4gIHJlbmRlckdyaWQoZ3JpZCkge1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4oXG4gICAgICBncmlkLm1hcCgoeyB2YWx1ZSwgaWQsIHNlbGVjdGVkIH0pID0+IHtcbiAgICAgICAgY29uc3QgY2VsbCA9IG5ldyBDZWxsKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgICAgICBpZiAoc2VsZWN0ZWQpIGNlbGwuc2V0Q2xhc3NlcyhbJ3NlbGVjdGVkJ10pO1xuICAgICAgICBjZWxsLnNldENvbnRlbnQodmFsdWUpO1xuICAgICAgICBjZWxsLnNldElkKGlkKTtcbiAgICAgICAgY2VsbC5lbGVtZW50LmRhdGFzZXQuaWQgPSBpZDtcbiAgICAgICAgcmV0dXJuIGNlbGw7XG4gICAgICB9KVxuICAgICk7XG4gICAgLy8gZGlzcGF0Y2goeyB0eXBlOiAnZ3JpZF9VUERBVEUnLCBmcm9tOiAnR3JpZCcsIGdyaWQgfSk7XG4gIH1cblxuICBjaGVja1VzZXJDbGljayhldmVudCkge1xuICAgIGNvbnN0IGNlbGxFbGVtZW50ID0gZXZlbnQudGFyZ2V0LmNsb3Nlc3QoJ1tkYXRhLWlkXScpO1xuICAgIGlmICghY2VsbEVsZW1lbnQpIHJldHVybjtcbiAgICByZXR1cm4gZ2FtZUxvZ2ljKGV2ZW50LCBhcHBTdG9yZS5nZXRTdGF0ZSgpKTtcbiAgfVxuXG4gIGhhbmRsZUNlbGxDbGljayA9IChzdGF0ZSwgeyBmcm9tIH0pID0+IHtcbiAgICAvLyBjb25zdCB0ZXN0ID0gey4uLnN0cnVjdHVyZWRDbG9uZShzdGF0ZSl9XG4gICAgLy8gY29uc29sZS5sb2codGVzdCk7XG5cbiAgICBpZiAoZnJvbSAhPT0gJ0dyaWQnKSByZXR1cm47XG5cbiAgICBjb25zdCB7IGdyaWQgfSA9IHN0YXRlO1xuICAgIGlmICghZ3JpZCB8fCBncmlkLmxlbmd0aCA9PT0gMCkgcmV0dXJuOyAvLyA8LS0tINC30LDRidC40YLQsCDQvtGCINC/0YPRgdGC0L7Qs9C+INCz0YDQuNC00LBcblxuICAgIHRoaXMuY2hpbGRyZW4uZm9yRWFjaCgoY2VsbCwgaSkgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGdyaWRbaV07XG4gICAgICBpZiAoIWRhdGEpIHJldHVybjsgLy8gPC0tLSDQt9Cw0YnQuNGC0LBcbiAgICAgIGNlbGwuc2V0Q29udGVudChncmlkW2ldLnZhbHVlKTtcblxuICAgICAgaWYgKCFncmlkW2ldLmFjdGl2ZSkge1xuICAgICAgICBjZWxsLnNldENsYXNzZXMoJ2luYWN0aXZlJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjZWxsLnJlbW92ZUNsYXNzZXMoJ2luYWN0aXZlJyk7XG4gICAgICB9XG5cbiAgICAgIGlmIChncmlkW2ldLnNlbGVjdGVkKSB7XG4gICAgICAgIGNlbGwuc2V0Q2xhc3Nlcygnc2VsZWN0ZWQnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNlbGwucmVtb3ZlQ2xhc3Nlcygnc2VsZWN0ZWQnKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfTtcblxuICBoYW5kbGVBZGRDZWxsc0luR3JpZCA9IChfLCB7IGZyb20sIGFjdGlvbiwgZ3JpZCB9KSA9PiB7XG4gICAgaWYgKFxuICAgICAgZnJvbSA9PT0gJ0FkZCcgfHxcbiAgICAgIGFjdGlvbiA9PT0gJ0dyaWRVcGRhdGVXaXRoUmV2ZXJ0JyB8fFxuICAgICAgYWN0aW9uID09PSAnR3JpZFVwZGF0ZVdpdGhTaHVmZmxlJ1xuICAgICkge1xuICAgICAgdGhpcy5yb290LnNldENsYXNzZXMoJ2Jsb2NrZWQnKTtcbiAgICAgIGNvbnN0IG5ld0luZGV4ZXMgPSBncmlkXG4gICAgICAgIC5tYXAoKGUsIGkpID0+ICghdGhpcy5jaGlsZHJlbltpXSA/IGkgOiBudWxsKSlcbiAgICAgICAgLmZpbHRlcigoaSkgPT4gaSAhPT0gbnVsbCk7XG5cbiAgICAgIGlmIChuZXdJbmRleGVzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICB0aGlzLnJvb3QucmVtb3ZlQ2xhc3NlcygnYmxvY2tlZCcpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGFkZE5leHQgPSAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGkgPSBuZXdJbmRleGVzLnNoaWZ0KCk7XG4gICAgICAgIGlmIChpID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICB0aGlzLnJvb3QucmVtb3ZlQ2xhc3NlcygnYmxvY2tlZCcpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGRhdGEgPSBncmlkW2ldO1xuICAgICAgICBpZiAoIWRhdGEpIHtcbiAgICAgICAgICB0aGlzLnJvb3QucmVtb3ZlQ2xhc3NlcygnYmxvY2tlZCcpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBjZWxsID0gbmV3IENlbGwoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgICAgIGNlbGwuc2V0Q29udGVudChkYXRhLnZhbHVlKTtcbiAgICAgICAgY2VsbC5zZXRJZChkYXRhLmlkKTtcbiAgICAgICAgY2VsbC5lbGVtZW50LmRhdGFzZXQuaWQgPSBkYXRhLmlkO1xuXG4gICAgICAgIHRoaXMuc2V0Q2hpbGRyZW4oW2NlbGxdKTtcblxuICAgICAgICBpZiAoXG4gICAgICAgICAgYWN0aW9uID09PSAnR3JpZFVwZGF0ZVdpdGhSZXZlcnQnIHx8XG4gICAgICAgICAgYWN0aW9uID09PSAnR3JpZFVwZGF0ZVdpdGhTaHVmZmxlJ1xuICAgICAgICApIHtcbiAgICAgICAgICBhZGROZXh0KCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgc2V0VGltZW91dChhZGROZXh0LCAxMCk7XG4gICAgICAgIH1cbiAgICAgIH07XG5cbiAgICAgIGFkZE5leHQoKTtcbiAgICB9XG4gIH07XG5cbiAgaGFuZGxlRXJhc2VyQ2xpY2sgPSAoZXZlbnQpID0+IHtcbiAgICBjb25zdCBjZWxsRWxlbWVudCA9IGV2ZW50LnRhcmdldC5jbG9zZXN0KCdbZGF0YS1pZF0nKTtcbiAgICBpZiAoIWNlbGxFbGVtZW50KSByZXR1cm47IC8vINC30LDRidC40YLQsFxuXG4gICAgY29uc3QgY2VsbElkID0gY2VsbEVsZW1lbnQuZGF0YXNldC5pZDtcbiAgICBjb25zdCBncmlkID0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5ncmlkO1xuICAgIGNvbnN0IGNlbGxJbkdyaWQgPSBncmlkLmZpbmQoKGMpID0+IFN0cmluZyhjLmlkKSA9PT0gU3RyaW5nKGNlbGxJZCkpO1xuICAgIGlmICghY2VsbEluR3JpZCkgcmV0dXJuOyAvLyDQt9Cw0YnQuNGC0LAg0L7RgiBudWxsXG5cbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW8oZXJhc2VTb3VuZCk7XG4gICAgICBhdWRpby5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH1cblxuICAgIGNlbGxJbkdyaWQudmFsdWUgPSAnJztcbiAgICBjZWxsSW5HcmlkLnNlbGVjdGVkID0gZmFsc2U7XG4gICAgY2VsbEluR3JpZC5hY3RpdmUgPSBmYWxzZTtcblxuICAgIGRpc3BhdGNoKHtcbiAgICAgIHR5cGU6ICdFUkFTRVJfVVNFJyxcbiAgICAgIGZyb206ICdFcmFzZXInLFxuICAgIH0pO1xuXG4gICAgZGlzcGF0Y2goe1xuICAgICAgdHlwZTogJ2dyaWRfVVBEQVRFJyxcbiAgICAgIGZyb206ICdHcmlkJyxcbiAgICAgIGFjdGlvbjogJ1VwZGF0ZUVyYXNlQ291bnQnLFxuICAgICAgZ3JpZCxcbiAgICB9KTtcbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImdyaWRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tR2FtZUdyaWQtZ3JpZFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vR2FtZVNjcmVlbi5tb2R1bGUnO1xuaW1wb3J0IEFzc2lzdFBhbmVsIGZyb20gJy4vQXNzaXN0UGFuZWwvQXNzaXN0UGFuZWwnO1xuaW1wb3J0IENvbnRyb2xQYW5lbCBmcm9tICcuL0NvbnRyb2xQYW5lbC9Db250cm9sUGFuZWwnO1xuaW1wb3J0IEluZm9QYW5lbCBmcm9tICcuL0luZm9QYW5lbC9JbmZvUGFuZWwnO1xuaW1wb3J0IEdhbWVHcmlkIGZyb20gJy4vR2FtZUdyaWQvR2FtZUdyaWQnO1xuaW1wb3J0IEJhY2sgZnJvbSAnLi4vQmFjay9CYWNrJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgR2FtZVNjcmVlbiBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NyZWVuLCAnaGlkZGVuJ10sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIHRoaXMuY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnJlbW92ZSgpKTtcbiAgICB0aGlzLmNoaWxkcmVuLmxlbmd0aCA9IDA7XG5cbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBJbmZvUGFuZWwoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgQ29udHJvbFBhbmVsKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IEFzc2lzdFBhbmVsKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IEdhbWVHcmlkKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IEJhY2soeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNjcmVlblwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1zY3JlZW5cIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0luZm9QYW5lbC5tb2R1bGUnO1xuaW1wb3J0IE1vZGUgZnJvbSAnLi9Nb2RlL01vZGUnO1xuaW1wb3J0IFBvaW50cyBmcm9tICcuL1Njb3JlL1Njb3JlJztcbmltcG9ydCBUaW1lciBmcm9tICcuL1RpbWVyL1RpbWVyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgSW5mb1BhbmVsIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5wYW5lbF0sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgbmV3IE1vZGUoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgUG9pbnRzKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IFRpbWVyKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgIF0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInBhbmVsXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1wYW5lbFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vTW9kZS5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBNb2RlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5tb2RlXSxcbiAgICAgIGNvbnRlbnQ6IGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZU1vZGUsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wibW9kZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1JbmZvUGFuZWwtTW9kZS1tb2RlXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TY29yZS5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTY29yZSBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NvcmVdLFxuICAgICAgY29udGVudDogYCR7YXBwU3RvcmUuZ2V0U3RhdGUoKS5zY29yZX0vMTAwYCxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZUNoZWNrU2NvcmVdKTtcbiAgfVxuXG4gIGhhbmRsZUNoZWNrU2NvcmUgPSAoc3RhdGUsIHsgZnJvbSB9KSA9PiB7XG4gICAgaWYgKGZyb20gIT09ICdHcmlkJykgcmV0dXJuO1xuICAgIHRoaXMuc2V0Q29udGVudChgJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnNjb3JlfS8xMDBgKTtcbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicG9pbnRzXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1TY29yZS1wb2ludHNcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1RpbWVyLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRpbWVyIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy50aW1lcl0sXG4gICAgICBjb250ZW50OiAnMDA6MDAnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlU3RvcmVVcGRhdGVdKTtcblxuICAgIGNvbnN0IHsgdGltZSA9IDAsIHNjcmVlbiB9ID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcbiAgICB0aGlzLnVwZGF0ZURpc3BsYXkodGltZSk7XG4gICAgaWYgKHNjcmVlbiA9PT0gJ0dBTUUnKSB0aGlzLnN0YXJ0VGltZXIoKTtcbiAgfVxuXG4gIGhhbmRsZVN0b3JlVXBkYXRlID0gKHN0YXRlKSA9PiB7XG4gICAgY29uc3QgeyBzY3JlZW4sIHRpbWUgPSAwIH0gPSBzdGF0ZTtcbiAgICB0aGlzLnVwZGF0ZURpc3BsYXkodGltZSk7XG4gICAgaWYgKHNjcmVlbiA9PT0gJ0dBTUUnKSB7XG4gICAgICBpZiAoIXRoaXMudGltZXIpIHRoaXMuc3RhcnRUaW1lcigpO1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAodGhpcy50aW1lcikgdGhpcy5zdG9wVGltZXIoKTtcbiAgICB9XG4gIH07XG5cbiAgdXBkYXRlRGlzcGxheShzZWNvbmRzID0gMCkge1xuICAgIGlmICghdGhpcy5lbGVtZW50KSByZXR1cm47IC8vINGN0LvQtdC80LXQvdGCINGD0LbQtSDRg9C00LDQu9GR0L0sINC/0YDQvtGB0YLQviDQstGL0YXQvtC00LjQvFxuICAgIGNvbnN0IG0gPSBTdHJpbmcoTWF0aC5mbG9vcihzZWNvbmRzIC8gNjApKS5wYWRTdGFydCgyLCAnMCcpO1xuICAgIGNvbnN0IHMgPSBTdHJpbmcoc2Vjb25kcyAlIDYwKS5wYWRTdGFydCgyLCAnMCcpO1xuICAgIHRoaXMuc2V0Q29udGVudChgJHttfToke3N9YCk7XG4gIH1cblxuICBzdGFydFRpbWVyKCkge1xuICAgIHRoaXMuc3RvcFRpbWVyKCk7XG4gICAgdGhpcy50aW1lciA9IHNldEludGVydmFsKChldmVudCkgPT4ge1xuICAgICAgZGlzcGF0Y2goeyB0eXBlOiAndGltZXJfVElDSycsIGZyb206ICdUaW1lcicsIGV2ZW50IH0pO1xuICAgIH0sIDEwMDApO1xuICB9XG5cbiAgc3RvcFRpbWVyKCkge1xuICAgIGlmICh0aGlzLnRpbWVyKSB7XG4gICAgICBjbGVhckludGVydmFsKHRoaXMudGltZXIpO1xuICAgICAgdGhpcy50aW1lciA9IG51bGw7XG4gICAgfVxuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIGlmIChBcnJheS5pc0FycmF5KHRoaXMudW5zdWJzY3JpYmVzKSkge1xuICAgICAgdGhpcy51bnN1YnNjcmliZXMuZm9yRWFjaCgodSkgPT4gdHlwZW9mIHUgPT09ICdmdW5jdGlvbicgJiYgdSgpKTtcbiAgICB9IGVsc2UgaWYgKHR5cGVvZiB0aGlzLnVuc3Vic2NyaWJlcyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgdGhpcy51bnN1YnNjcmliZXMoKTtcbiAgICB9XG4gICAgdGhpcy5zdG9wVGltZXIoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJ0aW1lclwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1JbmZvUGFuZWwtVGltZXItdGltZXJcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1Jlc3VsdHNTY3JlZW4ubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmVzdWx0c1NjcmVlbiBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NyZWVuLCAnaGlkZGVuJ10sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICAvLyB0aGlzLnNldENoaWxkcmVuKFtuZXcgU3RhcnRTY3JlZW4oeyBwYXJlbnQ6IHRoaXMgfSldKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLVJlc3VsdHNTY3JlZW4tc2NyZWVuXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBUaXRsZSBmcm9tICcuLi9UaXRsZS9UaXRsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2V0dGluZ3NTY3JlZW4ubW9kdWxlJztcbmltcG9ydCBCYWNrIGZyb20gJy4uL0JhY2svQmFjayc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgc291bmRNZW51Q2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNldHRpbmdzU2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFtcbiAgICAgIHRoaXMuaGFuZGxlQ2hhbmdlU291bmQsXG4gICAgICB0aGlzLmhhbmRsZUNoYW5nZVRoZW1lLFxuICAgIF0pO1xuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBzb3VuZCA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYFNPVU5EOiAke2FwcFN0b3JlLmdldFN0YXRlKCkuc291bmR9YCxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBkaXNwYXRjaCh7XG4gICAgICAgICAgICB0eXBlOiBgc291bmRfVE9HR0xFYCxcbiAgICAgICAgICAgIGZyb206ICdTZXR0aW5nc1NvdW5kJyxcbiAgICAgICAgICAgIGV2ZW50LFxuICAgICAgICAgIH0pO1xuICAgICAgICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICAgICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICAgICAgICBjbGljay5wbGF5KCk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IHRoZW1lID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgVEhFTUU6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS50aGVtZX1gLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4ge1xuICAgICAgICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICAgICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICAgICAgICBjbGljay5wbGF5KCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgICAgIHR5cGU6IGB0aGVtZV9UT0dHTEVgLFxuICAgICAgICAgICAgZnJvbTogJ1NldHRpbmdzVGhlbWUnLFxuICAgICAgICAgICAgZXZlbnQsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBjb250YWluZXIuc2V0Q2hpbGRyZW4oW3NvdW5kLCB0aGVtZV0pLFxuICAgICAgbmV3IEJhY2soeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cblxuICBoYW5kbGVDaGFuZ2VTb3VuZChfLCB7IGZyb20sIGV2ZW50IH0gPSB7fSkge1xuICAgIGlmIChmcm9tID09PSAnU2V0dGluZ3NTb3VuZCcpIHtcbiAgICAgIGV2ZW50LnRhcmdldC50ZXh0Q29udGVudCA9IGBTT1VORDogJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kfWA7XG4gICAgfVxuICB9XG5cbiAgaGFuZGxlQ2hhbmdlVGhlbWUoXywgeyBmcm9tLCBldmVudCB9ID0ge30pIHtcbiAgICBpZiAoZnJvbSA9PT0gJ1NldHRpbmdzVGhlbWUnKSB7XG4gICAgICBldmVudC50YXJnZXQudGV4dENvbnRlbnQgPSBgVEhFTUU6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS50aGVtZX1gO1xuICAgICAgY29uc3QgY3VycmVudCA9IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5nZXRBdHRyaWJ1dGUoJ2RhdGEtdGhlbWUnKTtcbiAgICAgIGlmIChjdXJyZW50ID09PSAnZGFyaycpIHtcbiAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnNldEF0dHJpYnV0ZSgnZGF0YS10aGVtZScsICdsaWdodCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnNldEF0dHJpYnV0ZSgnZGF0YS10aGVtZScsICdkYXJrJyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNjcmVlblwiOlwic3JjLWNvbXBvbmVudHMtU2V0dGluZ3NTY3JlZW4tc2NyZWVuXCIsXCJjb250YWluZXJcIjpcInNyYy1jb21wb25lbnRzLVNldHRpbmdzU2NyZWVuLWNvbnRhaW5lclwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnLi4vVGl0bGUvVGl0bGUnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1N0YXJ0U2NyZWVuLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgeyBjb25zdGFudHMgfSBmcm9tICcuLi8uLi9jb25zdGFudHMvZ2FtZUNvbnN0YW50cyc7XG5pbXBvcnQgc291bmRNZW51Q2xpY2sgZnJvbSAnQC9hc3NldHMvc291bmRzL3BhbmVsLWNsaWNrLm1wMyc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFN0YXJ0U2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgLi4ucHJvcHMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NyZWVuLCAnaGlkZGVuJ10sXG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuQ29tcG9uZW50cyA9IFtdO1xuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZUNoYW5nZUdhbWVNb2RlXSk7XG5cbiAgICBjb25zdCB0cmVlID0gdGhpcy5yZW5kZXIoKTtcbiAgICB0aGlzLnNldENoaWxkcmVuKHRyZWUpO1xuICB9XG5cbiAgLy8gLS0tIFJFTkRFUiBST09UIC0tLVxuICByZW5kZXIoKSB7XG4gICAgY29uc3QgdGl0bGUgPSB0aGlzLnJlbmRlclRpdGxlKCk7XG4gICAgY29uc3QgbWVudSA9IHRoaXMucmVuZGVyTWVudSgpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLnB1c2godGl0bGUsIG1lbnUpO1xuICAgIHJldHVybiBbdGl0bGUsIG1lbnVdO1xuICB9XG5cbiAgLy8gLS0tIFRJVExFIFNFQ1RJT04gLS0tXG4gIHJlbmRlclRpdGxlKCkge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnN0IHRpdGxlID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMScsXG4gICAgICBjb250ZW50OiBgUGFpciAnZW0gVXBgLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBsaW5rID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2EnLFxuICAgICAgaHJlZjogJ2h0dHBzOi8vZ2l0aHViLmNvbS9QZWNjb3BhJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHsgdGFyZ2V0OiAnX2JsYW5rJyB9LFxuICAgICAgY29udGVudDogJ2J5IFBlY2NvcGEnLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb250YWluZXIuc2V0Q2hpbGRyZW4oW3RpdGxlLCBsaW5rXSk7XG5cbiAgICByZXR1cm4gY29udGFpbmVyO1xuICB9XG5cbiAgLy8gLS0tIE1FTlUgU0VDVElPTiAtLS1cbiAgcmVuZGVyTWVudSgpIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb250YWluZXIsXG4gICAgfSk7XG5cbiAgICAvLyBSRVNVTUUgR0FNRVxuICAgIHRoaXMucmVzdW1lR2FtZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYFJFU1VNRWAsXG4gICAgICBjbGFzc2VzOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLnRpbWUgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vblJlc3VtZUNsaWNrLFxuICAgICAgfSxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgLy8gTkVXIEdBTUVcbiAgICBjb25zdCBuZXdHYW1lID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgTkVXIEdBTUVgLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiB0aGlzLm9uTmV3R2FtZUNsaWNrLFxuICAgICAgfSxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgLy8gQ09OVElOVUUgR0FNRVxuICAgIGNvbnN0IGNvbnRpbnVlR2FtZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYENPTlRJTlVFYCxcbiAgICAgIGNsYXNzZXM6XG4gICAgICAgIE9iamVjdC5rZXlzKGFwcFN0b3JlLmdldFN0YXRlKCkuc2F2ZUdhbWUpLmxlbmd0aCA9PT0gMFxuICAgICAgICAgID8gc3R5bGVzLmRpc2FibGVkXG4gICAgICAgICAgOiBbXSxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vbkNvbnRpbnVlQ2xpY2ssXG4gICAgICB9LFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICAvLyBHQU1FIFNFVFRJTkdTXG4gICAgY29uc3QgZ2FtZVNldHRpbmdzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgU0VUVElOR1NgLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiB0aGlzLm9uU2V0dGluZ3NDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIEdBTUUgUkVTVUxUU1xuICAgIGNvbnN0IGdhbWVSZXN1bHRzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgUkVTVUxUU2AsXG4gICAgICBjbGFzc2VzOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmhhc1Jlc3VsdHMgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogdGhpcy5vblJlc3VsdHNDbGljayxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIC8vIEdBTUUgTU9ERSBTV0lUQ0hFUlxuICAgIHRoaXMuZ2FtZU1vZGUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZU1vZGUsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IHRoaXMub25DaGFuZ2VNb2RlQ2xpY2ssXG4gICAgICB9LFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBjaGlsZHJlbiA9IFtcbiAgICAgIHRoaXMucmVzdW1lR2FtZSxcbiAgICAgIG5ld0dhbWUsXG4gICAgICBjb250aW51ZUdhbWUsXG4gICAgICB0aGlzLmdhbWVNb2RlLFxuICAgICAgZ2FtZVNldHRpbmdzLFxuICAgICAgZ2FtZVJlc3VsdHMsXG4gICAgXTtcblxuICAgIGNvbnRhaW5lci5zZXRDaGlsZHJlbihjaGlsZHJlbik7XG5cbiAgICByZXR1cm4gY29udGFpbmVyO1xuICB9XG5cbiAgLy8gLS0tIEhBTkRMRVJTIC0tLVxuICBvblJlc3VtZUNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kTWVudUNsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnUmVzdW1lR2FtZUJ0bicsIGV2ZW50IH0pO1xuICB9O1xuXG4gIG9uTmV3R2FtZUNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kTWVudUNsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2h1ZmZsZV9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHJldmVydF9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuUmVzZXQnIH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYGdyaWRfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0blJlc2V0JywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NvcmVfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYHRpbWVyX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG4nLCBldmVudCB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBlcmFzZXJfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgYWRkTnVtc19SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuJywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICB9O1xuXG4gIG9uQ29udGludWVDbGljayA9IChldmVudCkgPT4ge1xuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBjbGljayA9IG5ldyBBdWRpbyhzb3VuZE1lbnVDbGljayk7XG4gICAgICBjbGljay5wbGF5KCk7XG4gICAgfVxuICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9HQU1FYCwgZnJvbTogJ0NvbnRpbnVlQnRuJywgZXZlbnQgfSk7XG4gIH07XG5cbiAgb25TZXR0aW5nc0NsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGNsaWNrID0gbmV3IEF1ZGlvKHNvdW5kTWVudUNsaWNrKTtcbiAgICAgIGNsaWNrLnBsYXkoKTtcbiAgICB9XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX1NFVFRJTkdTYCwgZnJvbTogJ1NldHRpbmdzQnRuJywgZXZlbnQgfSk7XG4gIH07XG5cbiAgb25SZXN1bHRzQ2xpY2sgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRNZW51Q2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fUkVTVUxUU2AsIGZyb206ICdSZXN1bHRzQnRuJywgZXZlbnQgfSk7XG4gIH07XG5cbiAgb25DaGFuZ2VNb2RlQ2xpY2sgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoYXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgY2xpY2sgPSBuZXcgQXVkaW8oc291bmRNZW51Q2xpY2spO1xuICAgICAgY2xpY2sucGxheSgpO1xuICAgIH1cbiAgICBjb25zdCBtb2RlcyA9IGNvbnN0YW50cy5tb2RlcztcbiAgICBjb25zdCBjdXJyZW50TW9kZSA9IGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZU1vZGU7XG4gICAgY29uc3QgbmV4dE1vZGUgPSBtb2Rlc1sobW9kZXMuaW5kZXhPZihjdXJyZW50TW9kZSkgKyAxKSAlIG1vZGVzLmxlbmd0aF07XG5cbiAgICBkaXNwYXRjaCh7IHR5cGU6IGBncmlkX1JFU0VUYCwgZnJvbTogJ0dhbWVNb2RlQnRuJywgZXZlbnQgfSk7XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NvcmVfUkVTRVRgLCBmcm9tOiAnR2FtZU1vZGVCdG4nLCBldmVudCB9KTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6IGB0aW1lcl9SRVNFVGAsIGZyb206ICdHYW1lTW9kZUJ0bicsIGV2ZW50IH0pO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogYGdhbWVNb2RlXyR7bmV4dE1vZGV9YCwgZnJvbTogJ0dhbWVNb2RlQnRuJywgZXZlbnQgfSk7XG4gIH07XG5cbiAgLy8gLS0tIFNUT1JFIENIQU5HRSAtLS1cbiAgaGFuZGxlQ2hhbmdlR2FtZU1vZGUgPSAoeyBnYW1lTW9kZSB9LCB7IGZyb20sIGV2ZW50IH0pID0+IHtcbiAgICBpZiAoZnJvbSAhPT0gJ0dhbWVNb2RlQnRuJyB8fCAhZXZlbnQpIHJldHVybjtcblxuICAgIGlmIChjb25zdGFudHMubW9kZXMuaW5jbHVkZXMoZXZlbnQudGFyZ2V0LnRleHRDb250ZW50KSkge1xuICAgICAgZXZlbnQudGFyZ2V0LnRleHRDb250ZW50ID0gZ2FtZU1vZGU7XG4gICAgfVxuXG4gICAgdGhpcy5yZXN1bWVHYW1lLnNldENsYXNzZXMoYXBwU3RvcmUuZ2V0U3RhdGUoKS50aW1lID8gW10gOiBzdHlsZXMuZGlzYWJsZWQpO1xuICB9O1xuXG4gIC8vIC0tLSBDTEVBTlVQIC0tLVxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuXG4gICAgLy8g0YPQtNCw0LvRj9C10Lwg0LLRgdC10YUg0LTQtdGC0LXQuVxuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzLmZvckVhY2goKGMpID0+IGMucmVtb3ZlKCkpO1xuICAgIHRoaXMuY2hpbGRyZW5Db21wb25lbnRzID0gW107XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1zY3JlZW5cIixcImNvbnRhaW5lclwiOlwic3JjLWNvbXBvbmVudHMtU3RhcnRTY3JlZW4tY29udGFpbmVyXCIsXCJkaXNhYmxlZFwiOlwic3JjLWNvbXBvbmVudHMtU3RhcnRTY3JlZW4tZGlzYWJsZWRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlIGZyb20gJy4vVGl0bGUubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGl0bGUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcih7XG4gICAgICBjbGFzc2VzOiBzdHlsZVtwcm9wcy5lbGVtZW50XSxcbiAgICAgIC4uLnByb3BzLFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImgxXCI6XCJzcmMtY29tcG9uZW50cy1UaXRsZS1oMVwiLFwiaDJcIjpcInNyYy1jb21wb25lbnRzLVRpdGxlLWgyXCJ9OyIsImV4cG9ydCBjb25zdCBjb25zdGFudHMgPSB7XG4gIG1vZGVzOiBbJ0NMQVNTSUMnLCAnUkFORE9NJywgJ0NIQU9USUMnXSxcbiAgY2xhc3NpY0dyaWQ6IFtcbiAgICAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5LCAxLCAxLCAxLCAyLCAxLCAzLCAxLCA0LCAxLCA1LCAxLCA2LCAxLCA3LCAxLCA4LFxuICAgIDEsIDksXG4gIF0sXG59O1xuIiwiZXhwb3J0IGRlZmF1bHQgY2xhc3MgQmFzZUNvbXBvbmVudCB7XG4gICNlbGVtZW50ID0gbnVsbDtcbiAgI2NoaWxkcmVuID0gW107XG4gICNwYXJlbnQgPSBudWxsO1xuICAjbGlzdGVuZXJzID0gW107XG5cbiAgY29uc3RydWN0b3IoeyBlbGVtZW50LCBuYW1lc3BhY2UsIHBhcmVudCwgLi4ucmVzdCB9KSB7XG4gICAgaWYgKCFlbGVtZW50KSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ1Byb3ZpZGUgYSB2YWxpZCBgZWxlbWVudGAuJyk7XG4gICAgfVxuXG4gICAgdGhpcy5jcmVhdGVFbGVtZW50KGVsZW1lbnQsIG5hbWVzcGFjZSk7XG4gICAgaWYgKHBhcmVudCkgdGhpcy4jcGFyZW50ID0gcGFyZW50O1xuXG4gICAgLy8g0JDQstGC0L7QvNCw0YLQuNGH0LXRgdC60LjQuSDQstGL0LfQvtCyIHNldFgg0LTQu9GPIHByb3BzXG4gICAgT2JqZWN0LmVudHJpZXMocmVzdCkuZm9yRWFjaCgoW2tleSwgdmFsdWVdKSA9PiB7XG4gICAgICBjb25zdCBtZXRob2QgPSBgc2V0JHtrZXlbMF0udG9VcHBlckNhc2UoKX0ke2tleS5zbGljZSgxKX1gO1xuICAgICAgaWYgKHR5cGVvZiB0aGlzW21ldGhvZF0gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgdGhpc1ttZXRob2RdKHZhbHVlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIC8vID09PSBHRVRURVJTID09PVxuICBnZXQgZWxlbWVudCgpIHtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuICBnZXQgY2hpbGRyZW4oKSB7XG4gICAgcmV0dXJuIHRoaXMuI2NoaWxkcmVuO1xuICB9XG4gIGdldCBwYXJlbnQoKSB7XG4gICAgcmV0dXJuIHRoaXMuI3BhcmVudDtcbiAgfVxuICBnZXQgcm9vdCgpIHtcbiAgICByZXR1cm4gdGhpcy4jcGFyZW50ID8gdGhpcy4jcGFyZW50LnJvb3QgOiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENSRUFUSU9OID09PVxuICBjcmVhdGVFbGVtZW50KGVsZW1lbnQsIG5hbWVzcGFjZSkge1xuICAgIHRoaXMuI2VsZW1lbnQgPSBuYW1lc3BhY2VcbiAgICAgID8gZG9jdW1lbnQuY3JlYXRlRWxlbWVudE5TKG5hbWVzcGFjZSwgZWxlbWVudClcbiAgICAgIDogZG9jdW1lbnQuY3JlYXRlRWxlbWVudChlbGVtZW50KTtcbiAgICByZXR1cm4gdGhpcy4jZWxlbWVudDtcbiAgfVxuXG4gIC8vID09PSBMSVNURU5FUlMgPT09XG4gIHNldExpc3RlbmVycyhsaXN0ZW5lcnMpIHtcbiAgICBjb25zdCBlbnRyaWVzID0gT2JqZWN0LmVudHJpZXMobGlzdGVuZXJzKTtcbiAgICBlbnRyaWVzLmZvckVhY2goKFtldmVudCwgaGFuZGxlcl0pID0+IHtcbiAgICAgIHRoaXMuI2VsZW1lbnQ/LmFkZEV2ZW50TGlzdGVuZXIoZXZlbnQsIGhhbmRsZXIpO1xuICAgICAgdGhpcy4jbGlzdGVuZXJzLnB1c2goeyBldmVudCwgaGFuZGxlciB9KTtcbiAgICB9KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHJlbW92ZUxpc3RlbmVycygpIHtcbiAgICB0aGlzLiNsaXN0ZW5lcnMuZm9yRWFjaCgoeyBldmVudCwgaGFuZGxlciB9KSA9PlxuICAgICAgdGhpcy4jZWxlbWVudD8ucmVtb3ZlRXZlbnRMaXN0ZW5lcihldmVudCwgaGFuZGxlcilcbiAgICApO1xuICAgIHRoaXMuI2xpc3RlbmVycyA9IFtdO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENMQVNTRVMgPT09XG4gIHNldENsYXNzZXMoY2xhc3Nlcykge1xuICAgIHRoaXMuI2VsZW1lbnQ/LmNsYXNzTGlzdC5hZGQoLi4udGhpcy4jbm9ybWFsaXplQXJyYXkoY2xhc3NlcykpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlQ2xhc3NlcyhjbGFzc2VzKSB7XG4gICAgdGhpcy4jZWxlbWVudD8uY2xhc3NMaXN0LnJlbW92ZSguLi50aGlzLiNub3JtYWxpemVBcnJheShjbGFzc2VzKSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB0b2dnbGVDbGFzc2VzKGNsYXNzZXMpIHtcbiAgICB0aGlzLiNub3JtYWxpemVBcnJheShjbGFzc2VzKS5mb3JFYWNoKChjbHMpID0+IHtcbiAgICAgIHRoaXMuI2VsZW1lbnQ/LmNsYXNzTGlzdC50b2dnbGUoY2xzKTtcbiAgICB9KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBBVFRSSUJVVEVTID09PVxuICBzZXRBdHRyaWJ1dGVzKGF0dHJpYnV0ZXMpIHtcbiAgICBpZiAoIWF0dHJpYnV0ZXMpIHJldHVybiB0aGlzO1xuICAgIE9iamVjdC5lbnRyaWVzKGF0dHJpYnV0ZXMpLmZvckVhY2goKFtrZXksIHZhbHVlXSkgPT4ge1xuICAgICAgaWYgKHZhbHVlID09PSBmYWxzZSB8fCB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIHRoaXMuI2VsZW1lbnQucmVtb3ZlQXR0cmlidXRlKGtleSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLiNlbGVtZW50LnNldEF0dHJpYnV0ZShrZXksIHZhbHVlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBDSElMRFJFTiA9PT1cbiAgc2V0Q2hpbGRyZW4oY2hpbGRyZW4pIHtcbiAgICBjb25zdCBmcmFnbWVudCA9IGRvY3VtZW50LmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKTtcbiAgICBjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4ge1xuICAgICAgZnJhZ21lbnQuYXBwZW5kQ2hpbGQoY2hpbGQuZWxlbWVudCk7XG4gICAgICB0aGlzLiNjaGlsZHJlbi5wdXNoKGNoaWxkKTtcbiAgICAgIGNoaWxkLiNwYXJlbnQgPSB0aGlzO1xuICAgIH0pO1xuICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kQ2hpbGQoZnJhZ21lbnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgc2V0Q2hpbGQoY2hpbGQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmFwcGVuZChjaGlsZC5lbGVtZW50KTtcbiAgICB0aGlzLiNjaGlsZHJlbi5wdXNoKGNoaWxkKTtcbiAgICBjaGlsZC4jcGFyZW50ID0gdGhpcztcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHJlbW92ZUNoaWxkKGNoaWxkKSB7XG4gICAgY29uc3QgaW5kZXggPSB0aGlzLiNjaGlsZHJlbi5pbmRleE9mKGNoaWxkKTtcbiAgICBpZiAoaW5kZXggIT09IC0xKSB7XG4gICAgICBjaGlsZC5yZW1vdmUoKTtcbiAgICAgIHRoaXMuI2NoaWxkcmVuLnNwbGljZShpbmRleCwgMSk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENPTlRFTlQgPT09XG4gIHNldENvbnRlbnQoY29udGVudCkge1xuICAgIGlmICh0eXBlb2YgY29udGVudCA9PT0gJ3N0cmluZycgfHwgdHlwZW9mIGNvbnRlbnQgPT09ICdudW1iZXInKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LnRleHRDb250ZW50ID0gY29udGVudDtcbiAgICB9IGVsc2UgaWYgKGNvbnRlbnQgaW5zdGFuY2VvZiBOb2RlKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LnRleHRDb250ZW50ID0gJyc7XG4gICAgICB0aGlzLiNlbGVtZW50LmFwcGVuZENoaWxkKGNvbnRlbnQpO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBTSE9SVENVVCBTRVRURVJTID09PVxuICBzZXRJZChpZCkge1xuICAgIHRoaXMuI2VsZW1lbnQuaWQgPSBpZDtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRUaXRsZSh0aXRsZSkge1xuICAgIHRoaXMuI2VsZW1lbnQudGl0bGUgPSB0aXRsZTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRTcmMoc3JjKSB7XG4gICAgdGhpcy4jZWxlbWVudC5zcmMgPSBzcmM7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0SHJlZihocmVmKSB7XG4gICAgdGhpcy4jZWxlbWVudC5ocmVmID0gaHJlZjtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRUeXBlKHR5cGUpIHtcbiAgICB0aGlzLiNlbGVtZW50LnR5cGUgPSB0eXBlO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldEFsdChhbHQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmFsdCA9IGFsdDtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXROYW1lKG5hbWUpIHtcbiAgICB0aGlzLiNlbGVtZW50Lm5hbWUgPSBuYW1lO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFBsYWNlaG9sZGVyKHApIHtcbiAgICB0aGlzLiNlbGVtZW50LnBsYWNlaG9sZGVyID0gcDtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBTRUFSQ0ggPT09XG4gIGZpbmRQYXJlbnQoY2xhc3NOYW1lKSB7XG4gICAgbGV0IGN1cnJlbnQgPSB0aGlzLnBhcmVudDtcbiAgICB3aGlsZSAoY3VycmVudCkge1xuICAgICAgaWYgKGN1cnJlbnQuY29uc3RydWN0b3IubmFtZSA9PT0gY2xhc3NOYW1lKSByZXR1cm4gY3VycmVudDtcbiAgICAgIGN1cnJlbnQgPSBjdXJyZW50LnBhcmVudDtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBmaW5kQ2hpbGQoY2xhc3NOYW1lKSB7XG4gICAgZm9yIChjb25zdCBjaGlsZCBvZiB0aGlzLiNjaGlsZHJlbikge1xuICAgICAgaWYgKGNoaWxkLmNvbnN0cnVjdG9yLm5hbWUgPT09IGNsYXNzTmFtZSkgcmV0dXJuIGNoaWxkO1xuICAgICAgY29uc3QgZm91bmQgPSBjaGlsZC5maW5kQ2hpbGQoY2xhc3NOYW1lKTtcbiAgICAgIGlmIChmb3VuZCkgcmV0dXJuIGZvdW5kO1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIC8vID09PSBMSUZFQ1lDTEUgPT09XG4gIG9uTW91bnQoKSB7fVxuICBvblVubW91bnQoKSB7fVxuXG4gIHJlbW92ZSgpIHtcbiAgICAvLyAxLiDQo9C00LDQu9GP0LXQvCDRgdC70YPRiNCw0YLQtdC70LhcbiAgICB0aGlzLnJlbW92ZUxpc3RlbmVycygpO1xuXG4gICAgLy8gMi4g0KHQvdC40LzQsNC10Lwg0L/QvtC00L/QuNGB0LrQuCDQvtGCIFN0b3JlXG4gICAgaWYgKEFycmF5LmlzQXJyYXkodGhpcy51bnN1YnNjcmliZXMpKSB7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcy5mb3JFYWNoKCh1KSA9PiB0eXBlb2YgdSA9PT0gJ2Z1bmN0aW9uJyAmJiB1KCkpO1xuICAgICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuICAgIH1cblxuICAgIC8vIDMuINCj0LTQsNC70Y/QtdC8INC00LXRgtC10Lkg0JTQniDRg9C00LDQu9C10L3QuNGPIERPTVxuICAgIGNvbnN0IGNoaWxkcmVuID0gWy4uLnRoaXMuY2hpbGRyZW5dOyAvLyDRh9C10YDQtdC3INC/0YPQsdC70LjRh9C90YvQuSDQs9C10YLRgtC10YBcbiAgICB0aGlzLiNjaGlsZHJlbiA9IFtdO1xuICAgIGNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG5cbiAgICAvLyA0LiDQldC00LjQvdGB0YLQstC10L3QvdGL0Lkg0LLRi9C30L7QsiBvblVubW91bnQoKVxuICAgIHRoaXMub25Vbm1vdW50Py4oKTtcblxuICAgIC8vIDUuINCj0LTQsNC70Y/QtdC8IERPTVxuICAgIGlmICh0aGlzLiNlbGVtZW50Py5wYXJlbnROb2RlKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQodGhpcy4jZWxlbWVudCk7XG4gICAgfVxuXG4gICAgLy8gNi4g0KPQtNCw0LvRj9C10Lwg0YHQtdCx0Y8g0LjQtyDRgNC+0LTQuNGC0LXQu9GPXG4gICAgaWYgKHRoaXMuI3BhcmVudCkge1xuICAgICAgY29uc3QgaW5kZXggPSB0aGlzLiNwYXJlbnQuY2hpbGRyZW4uaW5kZXhPZih0aGlzKTtcbiAgICAgIGlmIChpbmRleCAhPT0gLTEpIHtcbiAgICAgICAgdGhpcy4jcGFyZW50LmNoaWxkcmVuLnNwbGljZShpbmRleCwgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNy4g0J7QsdC90YPQu9GP0LXQvCDRgdGB0YvQu9C60LhcbiAgICB0aGlzLiNwYXJlbnQgPSBudWxsO1xuICAgIHRoaXMuI2VsZW1lbnQgPSBudWxsO1xuICB9XG5cbiAgLy8gPT09IFZJU0lCSUxJVFkgPT09XG5cbiAgc2hvdygpIHtcbiAgICB0aGlzLnJlbW92ZUNsYXNzZXMoJ2hpZGRlbicpO1xuICAgIHRoaXMuc2V0Q2xhc3NlcygndmlzaWJsZScpO1xuICB9XG5cbiAgaGlkZSgpIHtcbiAgICB0aGlzLnJlbW92ZUNsYXNzZXMoJ3Zpc2libGUnKTtcbiAgICB0aGlzLnNldENsYXNzZXMoJ2hpZGRlbicpO1xuICB9XG5cbiAgdG9nZ2xlKCkge1xuICAgIGlmICh0aGlzLmVsZW1lbnQuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgdGhpcy5zaG93KCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaGlkZSgpO1xuICAgIH1cbiAgfVxuXG4gIC8vID09PSBVVElMUyA9PT1cbiAgI25vcm1hbGl6ZUFycmF5KHZhbHVlKSB7XG4gICAgcmV0dXJuIEFycmF5LmlzQXJyYXkodmFsdWUpID8gdmFsdWUgOiBbdmFsdWVdO1xuICB9XG59XG4iLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBTdG9yZSB7XG4gICNzdGF0ZTtcbiAgI2xpc3RlbmVycyA9IG5ldyBTZXQoKTtcblxuICBjb25zdHJ1Y3Rvcihpbml0aWFsU3RhdGUgPSB7fSkge1xuICAgIHRoaXMuI3N0YXRlID0gc3RydWN0dXJlZENsb25lKGluaXRpYWxTdGF0ZSk7XG4gIH1cblxuICBnZXRTdGF0ZSgpIHtcbiAgICByZXR1cm4gc3RydWN0dXJlZENsb25lKHRoaXMuI3N0YXRlKTtcbiAgfVxuXG4gIHNldFN0YXRlKHBhcnRpYWxTdGF0ZSwgc2lnbmFsID0ge30pIHtcbiAgICB0aGlzLiNzdGF0ZSA9IHsgLi4udGhpcy4jc3RhdGUsIC4uLnN0cnVjdHVyZWRDbG9uZShwYXJ0aWFsU3RhdGUpIH07XG4gICAgdGhpcy4jbm90aWZ5KHNpZ25hbCk7XG4gIH1cblxuICBzdWJzY3JpYmUobGlzdGVuZXJzKSB7XG4gICAgcmV0dXJuIGxpc3RlbmVycy5tYXAoKGxpc3RlbmVyKSA9PiB7XG4gICAgICBjb25zdCBzaWduYWwgPSB7fTtcbiAgICAgIHRoaXMuI2xpc3RlbmVycy5hZGQobGlzdGVuZXIpO1xuICAgICAgbGlzdGVuZXIodGhpcy5nZXRTdGF0ZSgpLCBzaWduYWwpO1xuICAgICAgcmV0dXJuICgpID0+IHRoaXMuI2xpc3RlbmVycy5kZWxldGUobGlzdGVuZXIpO1xuICAgIH0pO1xuICB9XG5cbiAgLy8gI25vdGlmeShzaWduYWwpIHtcbiAgLy8gICBmb3IgKGNvbnN0IGxpc3RlbmVyIG9mIHRoaXMuI2xpc3RlbmVycykge1xuICAvLyAgICAgdHJ5IHtcbiAgLy8gICAgICAgbGlzdGVuZXIodGhpcy5nZXRTdGF0ZSgpLCBzaWduYWwpO1xuICAvLyAgICAgfSBjYXRjaCAoZXJyKSB7XG4gIC8vICAgICAgIHRocm93IG5ldyBFcnJvcihlcnIpO1xuICAvLyAgICAgfVxuICAvLyAgIH1cbiAgLy8gfVxuXG4gICNub3RpZnkoc2lnbmFsKSB7XG4gICAgLy8g0L/RgNC10LLRgNCw0YnQsNC10LwgU2V0INCyINC80LDRgdGB0LjQsiwg0YfRgtC+0LHRiyDQuNC80LXRgtGMINGB0YLQsNCx0LjQu9GM0L3QvmUg0L/QtdGA0LXRh9C40YHQu9C10L3QuNC1XG4gICAgWy4uLnRoaXMuI2xpc3RlbmVyc10uZm9yRWFjaCgobGlzdGVuZXIpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGxpc3RlbmVyKHRoaXMuZ2V0U3RhdGUoKSwgc2lnbmFsKTtcbiAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAvLyDQstGL0LLQvtC00LjQvCDQuNC90YTQvtGA0LzQsNGG0LjRjiDQviDQv9GA0L7QsdC70LXQvNC90L7QvCDRgdC70YPRiNCw0YLQtdC70LVcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBuYW1lID0gbGlzdGVuZXIubmFtZSB8fCBsaXN0ZW5lci50b1N0cmluZygpLnNsaWNlKDAsIDEyMCk7XG4gICAgICAgICAgY29uc29sZS5lcnJvcihcbiAgICAgICAgICAgICdTdG9yZSBsaXN0ZW5lciBlcnJvciBpbjonLFxuICAgICAgICAgICAgbmFtZSxcbiAgICAgICAgICAgICdcXG5zaWduYWw6JyxcbiAgICAgICAgICAgIHNpZ25hbCxcbiAgICAgICAgICAgICdcXG5lcnJvcjonLFxuICAgICAgICAgICAgZXJyXG4gICAgICAgICAgKTtcbiAgICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgY29uc29sZS5lcnJvcihcbiAgICAgICAgICAgICdTdG9yZSBsaXN0ZW5lciBlcnJvciAoY291bGQgbm90IHN0cmluZ2lmeSBsaXN0ZW5lcikuJyxcbiAgICAgICAgICAgIGVyclxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgfVxufVxuIiwiaW1wb3J0IFN0b3JlIGZyb20gJy4vU3RvcmUnO1xuXG5jb25zdCBpbml0aWFsID0ge1xuICBnYW1lTW9kZTogJ0NMQVNTSUMnLFxuICBzY3JlZW46ICdTVEFSVCcsXG4gIHByZXZTY3JlZW46ICdTVEFSVCcsXG4gIHNhdmVHYW1lOiB7fSxcbiAgdGltZTogMCxcbiAgc291bmQ6ICdPTicsXG4gIHRoZW1lOiAnTElHSFQnLFxuXG4gIGdyaWQ6IFtdLFxuICBzY29yZTogMCxcbiAgcHJldlNjb3JlOiAwLFxuXG4gIGFkZE51bXNMaW1pdDogMTAsXG4gIGFkZE51bXNVc2VkOiAwLFxuXG4gIGVyYXNlcjogJ09GRicsXG4gIGVyYXNlckxpbWl0OiA1LFxuICBlcmFzZXJVc2VkOiAwLFxuXG4gIHJldmVydENvdW50OiAxLFxuICByZXZlcnRHcmlkOiBbXSxcbiAgcmV2ZXJ0U2NvcmU6IDAsXG5cbiAgc2h1ZmZsZUNvdW50OiA1LFxufTtcblxuY29uc3QgYXBwU3RvcmUgPSBuZXcgU3RvcmUoaW5pdGlhbCk7XG5leHBvcnQgZGVmYXVsdCBhcHBTdG9yZTtcbiIsImltcG9ydCBhcHBTdG9yZSBmcm9tICcuL2FwcFN0b3JlJztcbmltcG9ydCB7IGFwcFJlZHVjZXIgfSBmcm9tICcuL3JlZHVjZXInO1xuLy8g0LTQvtCx0YDRi9C5INCy0LXRh9C10YAsINGPINC00LjRgdC/0LXRgtGH0LXRgCwg0LTQtdGA0LbQuNGC0LUg0L7QsdGK0LXQutGCINGBINGC0LjQv9C+0Lwg0LTQtdC50YHRgtCy0LjRj1xuZXhwb3J0IGZ1bmN0aW9uIGRpc3BhdGNoKHNpZ25hbCkge1xuICAvLyB7IHR5cGU6ICdTSE9XX0FQUCcgfVxuICBjb25zdCBuZXdTdGF0ZSA9IGFwcFJlZHVjZXIoYXBwU3RvcmUuZ2V0U3RhdGUoKSwgc2lnbmFsKTsgLy8g0LLRi9C30L7QsiDRgNC10LTRjtGB0LXRgNCwINGBINGC0LXQutGD0YnQuNC8INGB0L7RgdGC0L7Rj9C90LjQtdC8INC4INC+0LHRitC10LrRgtC+0Lwg0YLQuNC/0LAg0LTQtdC50YHRgtCy0LjRj1xuICAvLyDRgNC10LTRjtGB0LXRgCDQutC+0LvQtNGD0LXRgiAtPiDRgdC80L7RgNGC0Lgg0YDQtdC00Y7RgdC10YBcblxuICBhcHBTdG9yZS5zZXRTdGF0ZShuZXdTdGF0ZSwgc2lnbmFsKTsgLy8g0L/RgNC40YHQstCw0LjQstCw0LXRgiDQvdC+0LLRi9C5INC+0LHRitC10LrRgiDRgdC+0YHRgtC+0Y/QvdC8XG4gIC8v0LTQsNC70LXQtSDQv9GA0L7QuNGB0YXQvtC00LjRgiDQvtC/0L7QstC10YnQtdC90LjQtSDQv9C+0LTQv9C40YHQvtGC0YtcbiAgLy8g0YHQu9C+0LbQvdCw0LDQsNCw0LDQsFxufVxuIiwiZXhwb3J0IGZ1bmN0aW9uIGFwcFJlZHVjZXIoc3RhdGUsIHNpZ25hbCkge1xuICBjb25zdCB7IHR5cGUgfSA9IHNpZ25hbDtcbiAgLy8g0KHQvNC10L3QsCDRjdC60YDQsNC90LBcbiAgaWYgKHR5cGUuc3RhcnRzV2l0aCgnc2NyZWVuXycpKSB7XG4gICAgY29uc3QgbmV3U3RhdGUgPSB7XG4gICAgICAuLi5zdGF0ZSxcbiAgICAgIHByZXZTY3JlZW46IHN0YXRlLnNjcmVlbixcbiAgICAgIHNjcmVlbjogdHlwZS5zcGxpdCgnXycpLmF0KC0xKSxcbiAgICB9O1xuXG4gICAgcmV0dXJuIG5ld1N0YXRlO1xuICB9XG5cbiAgc3dpdGNoICh0eXBlKSB7XG4gICAgLy8g0KHQvNC10L3QsCDRgNC10LbQuNC80LAg0LjQs9GA0Ysg4oCUINGC0LXQv9C10YDRjCDRgtCw0LrQttC1INC+0LHQvdGD0LvRj9C10Lwg0LPRgNC40LRcbiAgICBjYXNlICdnYW1lTW9kZV9DTEFTU0lDJzpcbiAgICBjYXNlICdnYW1lTW9kZV9SQU5ET00nOlxuICAgIGNhc2UgJ2dhbWVNb2RlX0NIQU9USUMnOlxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIGdhbWVNb2RlOiB0eXBlLnNwbGl0KCdfJylbMV0sIC8vICdDTEFTU0lDJywgJ1JBTkRPTScsICdDSEFPVElDJ1xuICAgICAgICBncmlkOiBbXSwgLy8g0YHQsdGA0L7RgSDQs9GA0LjQtNCwINC/0YDQuCDRgdC80LXQvdC1INGA0LXQttC40LzQsFxuICAgICAgfTtcblxuICAgIGNhc2UgJ3RpbWVyX1RJQ0snOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHRpbWU6IHN0YXRlLnRpbWUgKyAxIH07XG4gICAgY2FzZSAncHJldlNjcmVlbl9SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgcHJldlNjcmVlbjogc2lnbmFsLnByZXZTY3JlZW4gfTtcbiAgICBjYXNlICd0aW1lcl9SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgdGltZTogMCB9O1xuICAgIGNhc2UgJ3JldmVydF9SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgcmV2ZXJ0Q291bnQ6IDEsIHJldmVydEdyaWQ6IFtdLCByZXZlcnRTY29yZTogMCB9O1xuICAgIGNhc2UgJ3Njb3JlX1JFU0VUJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBzY29yZTogMCB9O1xuICAgIGNhc2UgJ2FkZE51bXNfUkVTRVQnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIGFkZE51bXNVc2VkOiAwIH07XG4gICAgY2FzZSAnZXJhc2VyX1JFU0VUJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBlcmFzZXJVc2VkOiAwIH07XG4gICAgY2FzZSAnc2h1ZmZsZV9SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgc2h1ZmZsZUNvdW50OiA1IH07XG4gICAgY2FzZSAnZ3JpZF9SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgZ3JpZDogW10gfTtcbiAgICBjYXNlICdzb3VuZF9UT0dHTEUnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHNvdW5kOiBzdGF0ZS5zb3VuZCA9PT0gJ09OJyA/ICdPRkYnIDogJ09OJyB9O1xuICAgIGNhc2UgJ2VyYXNlcl9UT0dHTEUnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIGVyYXNlcjogc3RhdGUuZXJhc2VyID09PSAnT04nID8gJ09GRicgOiAnT04nIH07XG4gICAgY2FzZSAndGhlbWVfVE9HR0xFJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCB0aGVtZTogc3RhdGUudGhlbWUgPT09ICdMSUdIVCcgPyAnREFSSycgOiAnTElHSFQnIH07XG4gICAgY2FzZSAnZ3JpZF9DUkVBVEUnOlxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIC8vIHJldmVydEdyaWQ6IFsuLi5zaWduYWwuZ3JpZF0sXG4gICAgICAgIGdyaWQ6IFsuLi5zaWduYWwuZ3JpZF0sXG4gICAgICAgIGFkZE51bXNVc2VkOiBzaWduYWwuYWRkTnVtc1VzZWQgPz8gc3RhdGUuYWRkTnVtc1VzZWQsXG4gICAgICB9O1xuICAgIGNhc2UgJ2dyaWRfVVBEQVRFJzpcbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICBncmlkOiBbLi4uc2lnbmFsLmdyaWRdLFxuICAgICAgICBhZGROdW1zVXNlZDogc2lnbmFsLmFkZE51bXNVc2VkID8/IHN0YXRlLmFkZE51bXNVc2VkLFxuICAgICAgICByZXZlcnRDb3VudDogMSxcbiAgICAgIH07XG4gICAgY2FzZSAndXBkYXRlX0dBTUVTVEFURSc6IHtcbiAgICAgIGNvbnN0IHByZXZTY29yZSA9IHN0YXRlPy5zY29yZSA/PyAwO1xuICAgICAgY29uc3QgbmV3U2NvcmUgPSBzaWduYWw/Lm5ld1N0YXRlPy5zY29yZSA/PyAwO1xuXG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5zdHJ1Y3R1cmVkQ2xvbmUoc2lnbmFsLm5ld1N0YXRlKSxcbiAgICAgICAgcmV2ZXJ0R3JpZDpcbiAgICAgICAgICBwcmV2U2NvcmUgPCBuZXdTY29yZVxuICAgICAgICAgICAgPyBbLi4uc3RhdGUuZ3JpZF1cbiAgICAgICAgICAgIDogWy4uLihzdGF0ZS5yZXZlcnRHcmlkIHx8IFtdKV0sXG4gICAgICAgIHJldmVydFNjb3JlOiBwcmV2U2NvcmUsXG4gICAgICB9O1xuICAgIH1cblxuICAgIGNhc2UgJ0VSQVNFUl9VU0UnOlxuICAgICAgaWYgKHN0YXRlLmVyYXNlclVzZWQgPj0gc3RhdGUuZXJhc2VyTGltaXQpIHJldHVybiBzdGF0ZTsgLy8g0LvQuNC80LjRgiDQtNC+0YHRgtC40LPQvdGD0YJcbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICBlcmFzZXJVc2VkOiBzdGF0ZS5lcmFzZXJVc2VkICsgMSxcbiAgICAgIH07XG4gICAgY2FzZSAncmV2ZXJ0X1VTRSc6XG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgcmV2ZXJ0Q291bnQ6IDAsXG4gICAgICAgIGdyaWQ6IFsuLi5zdGF0ZS5yZXZlcnRHcmlkXSxcbiAgICAgICAgc2NvcmU6IHN0YXRlLnJldmVydFNjb3JlLFxuICAgICAgfTtcbiAgICBjYXNlICdzaHVmZmxlX1VTRSc6XG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgc2h1ZmZsZUNvdW50OiBzdGF0ZS5zaHVmZmxlQ291bnQgLSAxLFxuICAgICAgfTtcblxuICAgIGNhc2UgJ3NhdmVfR0FNRSc6XG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgc2F2ZUdhbWU6IHN0YXRlLFxuICAgICAgfTtcblxuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gc3RhdGU7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IHt9OyIsImNvbnN0IENPTFMgPSA5O1xuXG5leHBvcnQgZnVuY3Rpb24gY291bnRQYWlycyhncmlkKSB7XG4gIGNvbnN0IHBhaXJzID0gW107XG5cbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBncmlkLmxlbmd0aDsgaSsrKSB7XG4gICAgY29uc3QgZmlyc3QgPSBncmlkW2ldO1xuICAgIGlmICghZmlyc3QuYWN0aXZlIHx8IGZpcnN0LnZhbHVlID09PSAnJykgY29udGludWU7XG5cbiAgICBmb3IgKGxldCBqID0gaSArIDE7IGogPCBncmlkLmxlbmd0aDsgaisrKSB7XG4gICAgICBjb25zdCBzZWNvbmQgPSBncmlkW2pdO1xuICAgICAgaWYgKCFzZWNvbmQuYWN0aXZlIHx8IHNlY29uZC52YWx1ZSA9PT0gJycpIGNvbnRpbnVlO1xuXG4gICAgICBpZiAoIWlzUGF0aENsZWFyKGdyaWQsIGksIGopKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgaXNQYWlyID1cbiAgICAgICAgZmlyc3QudmFsdWUgPT09IHNlY29uZC52YWx1ZSB8fFxuICAgICAgICBmaXJzdC52YWx1ZSArIHNlY29uZC52YWx1ZSA9PT0gMTAgfHxcbiAgICAgICAgKGZpcnN0LnZhbHVlID09PSA1ICYmIHNlY29uZC52YWx1ZSA9PT0gNSk7XG5cbiAgICAgIGlmIChpc1BhaXIpIHBhaXJzLnB1c2goW2ksIGpdKTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gcGFpcnM7XG59XG5cbi8vINC/0YDQvtCy0LXRgNC60LAg0L/RgNGP0LzQvtCz0L4g0L/Rg9GC0Lgg0LzQtdC20LTRgyDQuNC90LTQtdC60YHQsNC80LhcbmZ1bmN0aW9uIGlzUGF0aENsZWFyKGdyaWQsIGlkeEEsIGlkeEIpIHtcbiAgY29uc3QgbWluSWR4ID0gTWF0aC5taW4oaWR4QSwgaWR4Qik7XG4gIGNvbnN0IG1heElkeCA9IE1hdGgubWF4KGlkeEEsIGlkeEIpO1xuXG4gIGNvbnN0IGNvbEEgPSBpZHhBICUgQ09MUztcbiAgY29uc3QgY29sQiA9IGlkeEIgJSBDT0xTO1xuXG4gIC8vINCT0L7RgNC40LfQvtC90YLQsNC70Yw6INC40L3QtNC10LrRgdGLINC80LXQttC00YMgbWluINC4IG1heFxuICBpZiAoY29sQSAhPT0gY29sQikge1xuICAgIGZvciAobGV0IGkgPSBtaW5JZHggKyAxOyBpIDwgbWF4SWR4OyBpKyspIHtcbiAgICAgIGlmIChncmlkW2ldPy52YWx1ZSAhPT0gJycpIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICAvLyDQktC10YDRgtC40LrQsNC70Yw6INGN0LvQtdC80LXQvdGC0Ysg0LIg0LrQvtC70L7QvdC60LVcbiAgaWYgKGNvbEEgPT09IGNvbEIpIHtcbiAgICBmb3IgKGxldCBpID0gbWluSWR4ICsgQ09MUzsgaSA8IG1heElkeDsgaSArPSBDT0xTKSB7XG4gICAgICBpZiAoZ3JpZFtpXT8udmFsdWUgIT09ICcnKSByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcmV0dXJuIGZhbHNlO1xufVxuIiwiaW1wb3J0IHsgY29uc3RhbnRzIH0gZnJvbSAnQC9jb25zdGFudHMvZ2FtZUNvbnN0YW50cyc7XG5pbXBvcnQgZ2V0UmFuZG9tSW50IGZyb20gJ0AvdXRpbHMvZ2V0UmFuZG9tSW50JztcbmltcG9ydCBzaHVmZmxlQXJyYXkgZnJvbSAnQC91dGlscy9zaHVmZmxlQXJyYXknO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGNyZWF0ZUdyaWQoKSB7XG4gIGNvbnN0IHsgZ2FtZU1vZGUgfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gIGNvbnN0IGJhc2UgPSBjb25zdGFudHMuY2xhc3NpY0dyaWQ7XG4gIGNvbnN0IGFyciA9IHtcbiAgICBDTEFTU0lDOiBiYXNlLFxuICAgIFJBTkRPTTogc2h1ZmZsZUFycmF5KGJhc2UpLFxuICAgIENIQU9USUM6IEFycmF5LmZyb20oeyBsZW5ndGg6IDI3IH0sICgpID0+IGdldFJhbmRvbUludCgxLCA5KSksXG4gIH1bZ2FtZU1vZGVdO1xuXG4gIHJldHVybiBhcnIubWFwKCh2YWx1ZSwgaWQpID0+ICh7IGlkLCB2YWx1ZSwgc2VsZWN0ZWQ6IGZhbHNlLCBhY3RpdmU6IHRydWUgfSkpO1xufVxuIiwiaW1wb3J0IHNlbGVjdFNvdW5kIGZyb20gJy4uL2Fzc2V0cy9zb3VuZHMvc2VsZWN0Lm1wMyc7XG5pbXBvcnQgZGVzZWxlY3RTb3VuZCBmcm9tICcuLi9hc3NldHMvc291bmRzL2Rlc2VsZWN0Lm1wMyc7XG5pbXBvcnQgc3VjY2Vzc1NvdW5kIGZyb20gJy4uL2Fzc2V0cy9zb3VuZHMvc3VjY2Vzcy5tcDMnO1xuXG5jb25zdCBDT0xTID0gOTsgLy8g0YjQuNGA0LjQvdCwINCz0YDQuNC00LAg0LTQu9GPINCy0LXRgNGC0LjQutCw0LvRjNC90L7QuSDQv9GA0L7QstC10YDQutC4XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGdhbWVMb2dpYyhldmVudCwgc3RhdGUpIHtcbiAgY29uc3QgY2VsbEVsID0gZXZlbnQudGFyZ2V0O1xuICBjb25zdCBjZWxsSWQgPSBjZWxsRWw/LmRhdGFzZXQ/LmlkO1xuICBpZiAoY2VsbElkID09IG51bGwpIHJldHVybiBzdGF0ZTtcblxuICBjb25zdCBjZWxsID0gc3RhdGUuZ3JpZC5maW5kKChjKSA9PiBTdHJpbmcoYy5pZCkgPT09IFN0cmluZyhjZWxsSWQpKTtcbiAgaWYgKCFjZWxsIHx8ICFjZWxsLmFjdGl2ZSkgcmV0dXJuIHN0YXRlO1xuXG4gIGhhbmRsZVNlbGVjdGlvbihzdGF0ZSwgY2VsbCk7XG4gIHJldHVybiBzdGF0ZTtcbn1cblxuZnVuY3Rpb24gaGFuZGxlU2VsZWN0aW9uKHN0YXRlLCBjZWxsKSB7XG4gIGNvbnN0IGZpcnN0U2VsZWN0ZWQgPSBzdGF0ZS5ncmlkLmZpbmQoKGMpID0+IGMuc2VsZWN0ZWQgJiYgYyAhPT0gY2VsbCk7XG5cbiAgaWYgKCFmaXJzdFNlbGVjdGVkIHx8IGNlbGwuc2VsZWN0ZWQpIHtcbiAgICBjZWxsLnNlbGVjdGVkID8gZGVzZWxlY3RDZWxsKHN0YXRlLCBjZWxsKSA6IHNlbGVjdENlbGwoc3RhdGUsIGNlbGwpO1xuICB9IGVsc2Uge1xuICAgIGNoZWNrUGFpcihzdGF0ZSwgZmlyc3RTZWxlY3RlZCwgY2VsbCwgc3RhdGUpO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNlbGVjdENlbGwoc3RhdGUsIGNlbGwpIHtcbiAgY2VsbC5zZWxlY3RlZCA9IHRydWU7XG4gIHBsYXlTb3VuZChzdGF0ZSwgc2VsZWN0U291bmQpO1xufVxuXG5mdW5jdGlvbiBkZXNlbGVjdENlbGwoc3RhdGUsIGNlbGwpIHtcbiAgY2VsbC5zZWxlY3RlZCA9IGZhbHNlO1xuICBwbGF5U291bmQoc3RhdGUsIGRlc2VsZWN0U291bmQpO1xufVxuXG5mdW5jdGlvbiBwbGF5U291bmQoc3RhdGUsIHNvdW5kRmlsZSkge1xuICBpZiAoc3RhdGUuc291bmQgPT09ICdPTicpIHtcbiAgICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpbyhzb3VuZEZpbGUpO1xuICAgIGF1ZGlvLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gY2hlY2tQYWlyKHN0YXRlLCBmaXJzdCwgc2Vjb25kKSB7XG4gIGNvbnN0IGZpcnN0SWR4ID0gc3RhdGUuZ3JpZC5pbmRleE9mKGZpcnN0KTtcbiAgY29uc3Qgc2Vjb25kSWR4ID0gc3RhdGUuZ3JpZC5pbmRleE9mKHNlY29uZCk7XG5cbiAgaWYgKCFpc1BhdGhDbGVhcihzdGF0ZS5ncmlkLCBmaXJzdElkeCwgc2Vjb25kSWR4KSkge1xuICAgIFtmaXJzdCwgc2Vjb25kXS5mb3JFYWNoKChjKSA9PiAoYy5zZWxlY3RlZCA9IGZhbHNlKSk7XG4gICAgcGxheVNvdW5kKHN0YXRlLCBkZXNlbGVjdFNvdW5kKTtcbiAgICByZXR1cm47XG4gIH1cblxuICBjb25zdCBpc1BhaXIgPVxuICAgIGZpcnN0LnZhbHVlID09PSBzZWNvbmQudmFsdWUgfHxcbiAgICBmaXJzdC52YWx1ZSArIHNlY29uZC52YWx1ZSA9PT0gMTAgfHxcbiAgICAoZmlyc3QudmFsdWUgPT09IDUgJiYgc2Vjb25kLnZhbHVlID09PSA1KTtcblxuICBpZiAoaXNQYWlyKSB7XG4gICAgW2ZpcnN0LCBzZWNvbmRdLmZvckVhY2goKGMpID0+IHtcbiAgICAgIGMudmFsdWUgPSAnJztcbiAgICAgIGMuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgICAgIGMuYWN0aXZlID0gZmFsc2U7XG4gICAgfSk7XG5cbiAgICBpZiAoZmlyc3QudmFsdWUgPT09IDUgJiYgc2Vjb25kLnZhbHVlID09PSA1KSBzdGF0ZS5zY29yZSArPSAzO1xuICAgIGVsc2UgaWYgKGZpcnN0LnZhbHVlICsgc2Vjb25kLnZhbHVlID09PSAxMCkgc3RhdGUuc2NvcmUgKz0gMjtcbiAgICBlbHNlIHN0YXRlLnNjb3JlICs9IDE7XG5cbiAgICBwbGF5U291bmQoc3RhdGUsIHN1Y2Nlc3NTb3VuZCk7XG4gIH0gZWxzZSB7XG4gICAgW2ZpcnN0LCBzZWNvbmRdLmZvckVhY2goKGMpID0+IChjLnNlbGVjdGVkID0gZmFsc2UpKTtcbiAgICBwbGF5U291bmQoc3RhdGUsIGRlc2VsZWN0U291bmQpO1xuICB9XG59XG5cbi8vINC/0YDQvtCy0LXRgNC60LAg0L/RgNGP0LzQvtCz0L4g0L/Rg9GC0Lgg0LzQtdC20LTRgyDQuNC90LTQtdC60YHQsNC80LhcbmZ1bmN0aW9uIGlzUGF0aENsZWFyKGdyaWQsIGlkeEEsIGlkeEIpIHtcbiAgY29uc3QgbWluSWR4ID0gTWF0aC5taW4oaWR4QSwgaWR4Qik7XG4gIGNvbnN0IG1heElkeCA9IE1hdGgubWF4KGlkeEEsIGlkeEIpO1xuXG4gIGNvbnN0IGNvbEEgPSBpZHhBICUgQ09MUztcbiAgY29uc3QgY29sQiA9IGlkeEIgJSBDT0xTO1xuXG4gIC8vINCT0L7RgNC40LfQvtC90YLQsNC70Yw6INC70Y7QsdC+0Lkg0LjQvdC00LXQutGBINC80LXQttC00YMgbWluINC4IG1heFxuICBpZiAoY29sQSAhPT0gY29sQikge1xuICAgIGZvciAobGV0IGkgPSBtaW5JZHggKyAxOyBpIDwgbWF4SWR4OyBpKyspIHtcbiAgICAgIGlmIChncmlkW2ldPy52YWx1ZSAhPT0gJycpIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICAvLyDQktC10YDRgtC40LrQsNC70Yw6INGC0LUg0LbQtSDQuNC90LTQtdC60YHRiyDQv9C+INC60L7Qu9C+0L3QutC1XG4gIGlmIChjb2xBID09PSBjb2xCKSB7XG4gICAgZm9yIChsZXQgaSA9IG1pbklkeCArIENPTFM7IGkgPCBtYXhJZHg7IGkgKz0gQ09MUykge1xuICAgICAgaWYgKGdyaWRbaV0/LnZhbHVlICE9PSAnJykgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHJldHVybiBmYWxzZTsgLy8g0LTQuNCw0LPQvtC90LDQu9C4INC90LUg0YHRh9C40YLQsNC10Lxcbn1cbiIsIi8qKlxuICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YHQu9GD0YfQsNC50L3QvtC1INGG0LXQu9C+0LUg0YfQuNGB0LvQviDQsiDQtNC40LDQv9Cw0LfQvtC90LUgW21pbiwgbWF4XSDQstC60LvRjtGH0LjRgtC10LvRjNC90L4uXG4gKiBAcGFyYW0ge251bWJlcn0gbWluIC0g0J3QuNC20L3Rj9GPINCz0YDQsNC90LjRhtCwICjQstC60LvRjtGH0LjRgtC10LvRjNC90L4pXG4gKiBAcGFyYW0ge251bWJlcn0gbWF4IC0g0JLQtdGA0YXQvdGP0Y8g0LPRgNCw0L3QuNGG0LAgKNCy0LrQu9GO0YfQuNGC0LXQu9GM0L3QvilcbiAqIEByZXR1cm5zIHtudW1iZXJ9INCh0LvRg9GH0LDQudC90L7QtSDRhtC10LvQvtC1INGH0LjRgdC70L5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gZ2V0UmFuZG9tSW50KG1pbiwgbWF4KSB7XG4gIGNvbnN0IGxvd2VyID0gTWF0aC5jZWlsKG1pbik7XG4gIGNvbnN0IHVwcGVyID0gTWF0aC5mbG9vcihtYXgpO1xuICByZXR1cm4gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogKHVwcGVyIC0gbG93ZXIgKyAxKSkgKyBsb3dlcjtcbn1cbiIsIi8qKlxuICog0J/QtdGA0LXQvNC10YjQuNCy0LDQtdGCINC80LDRgdGB0LjQsiDQv9C+INCw0LvQs9C+0YDQuNGC0LzRgyDQpNC40YjQtdGA0LDigJPQmdC10YLRgdCwLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBzaHVmZmxlQXJyYXkoYXJyYXkpIHtcbiAgY29uc3QgcmVzdWx0ID0gWy4uLmFycmF5XTtcbiAgZm9yIChsZXQgaSA9IHJlc3VsdC5sZW5ndGggLSAxOyBpID4gMDsgaS0tKSB7XG4gICAgY29uc3QgaiA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIChpICsgMSkpO1xuICAgIFtyZXN1bHRbaV0sIHJlc3VsdFtqXV0gPSBbcmVzdWx0W2pdLCByZXN1bHRbaV1dO1xuICB9XG4gIHJldHVybiByZXN1bHQ7XG59XG4iLCJleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBzaHVmZmxlR3JpZFZhbHVlcyhncmlkKSB7XG4gIC8vINCR0LXRgNGR0Lwg0YLQvtC70YzQutC+INC30L3QsNGH0LXQvdC40Y8sINC60L7RgtC+0YDRi9C1INCd0JUg0L/Rg9GB0YLRi9C1XG4gIGNvbnN0IHZhbHVlcyA9IGdyaWQubWFwKChjZWxsKSA9PiBjZWxsLnZhbHVlKS5maWx0ZXIoKHYpID0+IHYgIT09ICcnKTtcblxuICAvLyDQn9C10YDQtdC80LXRiNC40LLQsNC10Lwg0Y3RgtC4INC30L3QsNGH0LXQvdC40Y9cbiAgZm9yIChsZXQgaSA9IHZhbHVlcy5sZW5ndGggLSAxOyBpID4gMDsgaS0tKSB7XG4gICAgY29uc3QgaiA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIChpICsgMSkpO1xuICAgIFt2YWx1ZXNbaV0sIHZhbHVlc1tqXV0gPSBbdmFsdWVzW2pdLCB2YWx1ZXNbaV1dO1xuICB9XG5cbiAgLy8g0KHQvtCx0LjRgNCw0LXQvCDQvdC+0LLRi9C5IGdyaWQsXG4gIC8vINCy0L7Qt9Cy0YDQsNGJ0LDRjyDQv9GD0YHRgtGL0LUg0YHRgtGA0L7QutC4INC90LAg0YHRgtCw0YDRi9C1INC80LXRgdGC0LBcbiAgLy8g0LAg0LLRgdC1INC+0YHRgtCw0LvRjNC90YvQtSDigJQg0LfQsNC80LXQvdGP0Y8g0L/QtdGA0LXQvNC10YjQsNC90L3Ri9C80Lgg0LfQvdCw0YfQtdC90LjRj9C80LhcbiAgbGV0IGluZGV4ID0gMDtcbiAgY29uc3QgcmVzdWx0ID0gZ3JpZC5tYXAoKGNlbGwpID0+IHtcbiAgICBpZiAoY2VsbC52YWx1ZSA9PT0gJycpIHtcbiAgICAgIHJldHVybiB7IC4uLmNlbGwgfTsgLy8g0L/Rg9GB0YLQvtC5IOKAlCDQvtGB0YLQsNCy0LvRj9C10Lwg0LrQsNC6INC10YHRgtGMXG4gICAgfVxuXG4gICAgY29uc3QgbmV3VmFsdWUgPSB2YWx1ZXNbaW5kZXhdO1xuICAgIGluZGV4ICs9IDE7XG5cbiAgICByZXR1cm4ge1xuICAgICAgLi4uY2VsbCxcbiAgICAgIHZhbHVlOiBuZXdWYWx1ZSxcbiAgICB9O1xuICB9KTtcblxuICByZXR1cm4gcmVzdWx0O1xufVxuIiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18uZyA9IChmdW5jdGlvbigpIHtcblx0aWYgKHR5cGVvZiBnbG9iYWxUaGlzID09PSAnb2JqZWN0JykgcmV0dXJuIGdsb2JhbFRoaXM7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIHRoaXMgfHwgbmV3IEZ1bmN0aW9uKCdyZXR1cm4gdGhpcycpKCk7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHRpZiAodHlwZW9mIHdpbmRvdyA9PT0gJ29iamVjdCcpIHJldHVybiB3aW5kb3c7XG5cdH1cbn0pKCk7IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsInZhciBzY3JpcHRVcmw7XG5pZiAoX193ZWJwYWNrX3JlcXVpcmVfXy5nLmltcG9ydFNjcmlwdHMpIHNjcmlwdFVybCA9IF9fd2VicGFja19yZXF1aXJlX18uZy5sb2NhdGlvbiArIFwiXCI7XG52YXIgZG9jdW1lbnQgPSBfX3dlYnBhY2tfcmVxdWlyZV9fLmcuZG9jdW1lbnQ7XG5pZiAoIXNjcmlwdFVybCAmJiBkb2N1bWVudCkge1xuXHRpZiAoZG9jdW1lbnQuY3VycmVudFNjcmlwdCAmJiBkb2N1bWVudC5jdXJyZW50U2NyaXB0LnRhZ05hbWUudG9VcHBlckNhc2UoKSA9PT0gJ1NDUklQVCcpXG5cdFx0c2NyaXB0VXJsID0gZG9jdW1lbnQuY3VycmVudFNjcmlwdC5zcmM7XG5cdGlmICghc2NyaXB0VXJsKSB7XG5cdFx0dmFyIHNjcmlwdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZShcInNjcmlwdFwiKTtcblx0XHRpZihzY3JpcHRzLmxlbmd0aCkge1xuXHRcdFx0dmFyIGkgPSBzY3JpcHRzLmxlbmd0aCAtIDE7XG5cdFx0XHR3aGlsZSAoaSA+IC0xICYmICghc2NyaXB0VXJsIHx8ICEvXmh0dHAocz8pOi8udGVzdChzY3JpcHRVcmwpKSkgc2NyaXB0VXJsID0gc2NyaXB0c1tpLS1dLnNyYztcblx0XHR9XG5cdH1cbn1cbi8vIFdoZW4gc3VwcG9ydGluZyBicm93c2VycyB3aGVyZSBhbiBhdXRvbWF0aWMgcHVibGljUGF0aCBpcyBub3Qgc3VwcG9ydGVkIHlvdSBtdXN0IHNwZWNpZnkgYW4gb3V0cHV0LnB1YmxpY1BhdGggbWFudWFsbHkgdmlhIGNvbmZpZ3VyYXRpb25cbi8vIG9yIHBhc3MgYW4gZW1wdHkgc3RyaW5nIChcIlwiKSBhbmQgc2V0IHRoZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB2YXJpYWJsZSBmcm9tIHlvdXIgY29kZSB0byB1c2UgeW91ciBvd24gbG9naWMuXG5pZiAoIXNjcmlwdFVybCkgdGhyb3cgbmV3IEVycm9yKFwiQXV0b21hdGljIHB1YmxpY1BhdGggaXMgbm90IHN1cHBvcnRlZCBpbiB0aGlzIGJyb3dzZXJcIik7XG5zY3JpcHRVcmwgPSBzY3JpcHRVcmwucmVwbGFjZSgvXmJsb2I6LywgXCJcIikucmVwbGFjZSgvIy4qJC8sIFwiXCIpLnJlcGxhY2UoL1xcPy4qJC8sIFwiXCIpLnJlcGxhY2UoL1xcL1teXFwvXSskLywgXCIvXCIpO1xuX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gc2NyaXB0VXJsOyIsImltcG9ydCBBcHAgZnJvbSAnQC9jb21wb25lbnRzL0FwcC9BcHAnO1xuXG5jb25zdCBhcHAgPSBuZXcgQXBwKCk7XG5kb2N1bWVudC5ib2R5LmFwcGVuZChhcHAuZWxlbWVudCk7XG5cbndpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdsb2FkJywgKCkgPT4ge1xuICBhcHAuc2hvdygpO1xufSk7XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=