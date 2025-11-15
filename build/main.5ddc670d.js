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
      // parent,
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
        (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_1__.dispatch)({ type: 'screen_START', from: 'Escape', event });
      }
    }
  };

  handleShowStartScreen = ({ screen }, { from } = {}) => {
    const blockedSenders = [
      'Timer',
      'Grid',
      'GameModeBtn',
      'NewGameBtn',
      'NewGameBtnReset',
    ];
    if (screen !== 'START' || blockedSenders.includes(from)) return;

    console.log('ShowStartScreen');
    const startScreen = new _components_StartScreen_StartScreen__WEBPACK_IMPORTED_MODULE_3__["default"]({ parent: this });
    if (!this.children.length) {
      this.setChildren([startScreen]);
      startScreen.show();
    } else if (from === 'Escape' || from === 'Back') {
      this.switchScreen(startScreen);
    }
  };

  handleShowGameScreen = ({ screen }, { from } = {}) => {
    const blockedSenders = [
      'Timer',
      'Grid',
      'NewGameBtnReset',
      'Add',
      'Eraser',
    ];
    if (screen !== 'GAME' || blockedSenders.includes(from)) return;
    console.log('ShowGameScreen');

    if (!this.children.length) {
      const gameScreen = new _GameScreen_GameScreen__WEBPACK_IMPORTED_MODULE_4__["default"]({ parcent: this });
      this.setChildren([gameScreen]);
      gameScreen.show();
    } else {
      const gameScreen = new _GameScreen_GameScreen__WEBPACK_IMPORTED_MODULE_4__["default"]({ parent: this });
      this.switchScreen(gameScreen);
    }
  };

  handleShowSettingsScreen = ({ screen }, { from } = {}) => {
    const blockedSenders = ['Timer', 'SettingsSound', 'SettingsTheme'];
    if (screen !== 'SETTINGS' || blockedSenders.includes(from)) return;
    console.log('ShowSettingsScreen');
    const settingsScreen = new _SettingsScreen_SettingsScreen__WEBPACK_IMPORTED_MODULE_5__["default"]({ parent: this });
    if (!this.children.length) {
      this.setChildren([settingsScreen]);
      settingsScreen.show();
    } else {
      this.switchScreen(settingsScreen);
    }
  };

  handleShowResultsScreen = ({ screen }, { from } = {}) => {
    const blockedSenders = ['Timer'];
    if (screen !== 'RESULTS' || blockedSenders.includes(from)) return;
    console.log('ShowResultsScreen');
    const resultsScreen = new _ResultsScreen_ResultsScreen__WEBPACK_IMPORTED_MODULE_6__["default"]({ parent: this });
    if (!this.children.length) {
      this.setChildren([resultsScreen]);
      resultsScreen.show();
    } else {
      this.switchScreen(resultsScreen);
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
    this.unsubscribes?.forEach((u) => u());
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
      listeners: {
        click: (event) => {
          const prevScreen = _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().prevScreen;
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
            type: `screen_${prevScreen === 'GAME' ? 'GAME' : 'START'}`,
            from: 'Back',
            event,
          });
        },
      },
      parent,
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
      listeners: {
        click: () => this.renewGrid(),
      },
    });

    this.count = this.setChildren([
      new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'div',
        content:
          _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed,
        classes: _Add_module__WEBPACK_IMPORTED_MODULE_1__["default"].count,
        parent: this,
      }),
    ]);

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].subscribe([this.handleUpdateAddNumsLimit]);
  }

  renewGrid() {
    const grid = this.addNumbers();
    const addNumsUsed =
      _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed > 0
        ? _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed + 1
        : _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed + 0;
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_3__.dispatch)({ type: 'grid_UPDATE', from: 'Add', grid, addNumsUsed });
  }

  addNumbers() {
    const { gameMode, grid } = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState();

    const MAX_ROWS = 50;
    const ROW_SIZE = 9;
    const MAX_CELLS = MAX_ROWS * ROW_SIZE; // === 450 ===

    // Берём только активные/оставшиеся числа (value > 0)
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

    // Создаём новые объекты ячеек
    const additions = addValues.map((value) => ({
      id: 0, // временно, переназначим ниже
      value,
      selected: false,
      active: true,
    }));

    // Склеиваем старые и новые
    const combined = grid.concat(additions);

    // Ограничиваем максимумом 450 ячеек
    const limited = combined.slice(0, MAX_CELLS);

    // Переназначаем id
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
    this.children[0].setContent(
      _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed
    );
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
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

    this.render();
  }

  render() {
    this.setChildren([
      new _Add_Add__WEBPACK_IMPORTED_MODULE_2__["default"]({ parent: this }),
      new _Eraser_Eraser__WEBPACK_IMPORTED_MODULE_3__["default"]({ parent: this }),
      new _Hints_Hints__WEBPACK_IMPORTED_MODULE_4__["default"]({ parent: this }),
      new _Reverts_Reverts__WEBPACK_IMPORTED_MODULE_5__["default"]({ parent: this }),
      new _Shuffle_Shuffle__WEBPACK_IMPORTED_MODULE_6__["default"]({ parent: this }),
    ]);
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
      listeners: {
        click: () => this.tryActivateEraser(),
      },
    });

    this.setChildren([
      (this.count = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'div',
        content:
          _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().eraserLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().eraserUsed,
        classes: _Eraser_module__WEBPACK_IMPORTED_MODULE_1__["default"].count,
        parent: this,
      })),
    ]);

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].subscribe([this.handleUpdateEraseCount]);
  }

  tryActivateEraser() {
    const state = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState();

    // проверка лимита
    if (state.eraserUsed >= state.eraserLimit) {
      console.warn('Ластик больше не доступен');
      return;
    }

    // включаем визуально
    this.activateEraser();
  }

  activateEraser() {
    if (!this.root) return;
    this.root.toggleClasses('eraser-mode-none');
    this.toggleClasses('selected-hint');
    this.toggleClasses('eraser-mode-all');

    const grid = this.root.findChild('GameGrid');
    if (!grid) return;
    grid.children.forEach((e) => e.toggleClasses('eraser-mode-all'));

    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_3__.dispatch)({ type: 'eraser_TOGGLE', from: 'Eraser' });
  }

  deactivateEraser() {
    if (!this.root) return;
    const grid = this.root.findChild('GameGrid');
    if (!grid) return;
    grid.children.forEach((e) => e.removeClasses('eraser-mode-all'));

    this.root.removeClasses('eraser-mode-none');
    this.removeClasses('selected-hint');
    this.removeClasses('eraser-mode-all');
  }

  handleUpdateEraseCount = (state, { action }) => {
    if (action !== 'UpdateEraseCount') return;
    if (!this.root) return;

    if (state.eraser === 'ON') this.activateEraser();
    else this.deactivateEraser();

    // уведомляем редюсер, что использовали ластик
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_3__.dispatch)({
      type: 'ERASER_USE',
      from: 'Eraser',
    });

    // счётчик берём из store
    const countComponent = this.count;
    if (countComponent) {
      countComponent.setContent(
        _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().eraserLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().eraserUsed
      );
    }
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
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
/* harmony import */ var _Hints_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Hints.module */ "./src/components/GameScreen/AssistPanel/Hints/Hints.module.scss");



class Hints extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Hints_module__WEBPACK_IMPORTED_MODULE_1__["default"].hints],
      content: 'Hints',
      parent,
    });

    this.count = this.setChildren([
      new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'div',
        content: '5+',
        classes: _Hints_module__WEBPACK_IMPORTED_MODULE_1__["default"].count,
        parent: this,
      }),
    ]);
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



class Reverts extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Reverts_module__WEBPACK_IMPORTED_MODULE_1__["default"].reverts],
      content: 'Revert',
      parent,
    });

    this.count = this.setChildren([
      new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'div',
        content: '0',
        classes: _Reverts_module__WEBPACK_IMPORTED_MODULE_1__["default"].count,
        parent: this,
      }),
    ]);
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



class Shuffle extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Shuffle_module__WEBPACK_IMPORTED_MODULE_1__["default"].shuffle],
      content: 'Suffle',
      parent,
    });

    this.count = this.setChildren([
      new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'div',
        content: '5',
        classes: _Shuffle_module__WEBPACK_IMPORTED_MODULE_1__["default"].count,
        parent: this,
      }),
    ]);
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









class GameGrid extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      // classes: ['grid'],
      classes: [_GameGrid_module__WEBPACK_IMPORTED_MODULE_1__["default"].grid],
      parent,
      listeners: {
        click: (event) => {
          if (_core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState().eraser === 'OFF') {
            const newState = this.checkUserClick(event);
            (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: 'update_GAMESTATE', from: 'Grid', newState });
          } else {
            this.handleEraserClick(event);
          }
        },
      },
    });

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].subscribe([
      this.handleCellClick,
      this.handleAddCellsInGrid,
    ]);

    this.getGrid();
  }

  getGrid() {
    const grid = _core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState().grid.length
      ? _core_appStore__WEBPACK_IMPORTED_MODULE_5__["default"].getState().grid
      : (0,_utils_createGrid__WEBPACK_IMPORTED_MODULE_4__["default"])();
    this.renderGrid(grid);
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: 'grid_UPDATE', from: 'Grid', grid });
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
    // this.remove();
    // this.renderGrid(grid);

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

  handleAddCellsInGrid = (_, { from, grid }) => {
    if (from !== 'Add') return;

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

      setTimeout(addNext, 10);
    };

    addNext();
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
      type: 'grid_UPDATE',
      from: 'Grid',
      action: 'UpdateEraseCount',
      grid,
    });
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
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
    this.setChildren([
      new _InfoPanel_InfoPanel__WEBPACK_IMPORTED_MODULE_4__["default"]({ parent: this }),
      new _ControlPanel_ControlPanel__WEBPACK_IMPORTED_MODULE_3__["default"]({ parent: this }),
      new _AssistPanel_AssistPanel__WEBPACK_IMPORTED_MODULE_2__["default"]({ parent: this }),
      new _GameGrid_GameGrid__WEBPACK_IMPORTED_MODULE_5__["default"]({ parent: this }),
      new _Back_Back__WEBPACK_IMPORTED_MODULE_6__["default"]({ parent: this }),
    ]);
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
/* harmony export */   "default": () => (/* binding */ startScreen)
/* harmony export */ });
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _Title_Title__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Title/Title */ "./src/components/Title/Title.js");
/* harmony import */ var _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./StartScreen.module */ "./src/components/StartScreen/StartScreen.module.scss");
/* harmony import */ var _core_appStore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../core/appStore */ "./src/core/appStore.js");
/* harmony import */ var _core_dispatcher__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../core/dispatcher */ "./src/core/dispatcher.js");
/* harmony import */ var _constants_gameConstants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../constants/gameConstants */ "./src/constants/gameConstants.js");






// import createGrid from '../../utils/createGrid';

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

    this.resumeGame = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `RESUME`,
      parent: container,
      classes: _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().time ? [] : _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].disabled,
      listeners: {
        click: (event) => {
          console.log(_core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState());
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_GAME`, from: 'ResumeGameBtn', event });
        },
      },
    });

    const newGame = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `NEW GAME`,
      parent: container,
      listeners: {
        click: (event) => {
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `grid_RESET`, from: 'NewGameBtnReset', event });
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `score_RESET`, from: 'NewGameBtn', event });
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `timer_RESET`, from: 'NewGameBtn', event });
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `addNums_RESET`, from: 'NewGameBtn', event });
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_GAME`, from: 'NewGameBtn', event });
        },
      },
    });

    const continueGame = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `CONTINUE`,
      parent: container,
      classes: _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().hasSave ? [] : _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].disabled,
      listeners: {
        click: (event) =>
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_GAME`, from: 'ContinueBtn', event }),
      },
    });

    const gameSettings = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `SETTINGS`,
      parent: container,
      listeners: {
        click: (event) =>
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_SETTINGS`, from: 'SettingsBtn', event }),
      },
    });

    const gameResults = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: `RESULTS`,
      parent: container,
      classes: _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().hasResults ? [] : _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].disabled,
      listeners: {
        click: (event) =>
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `screen_RESULTS`, from: 'ResultsBtn', event }),
      },
    });

    const gameMode = new _Title_Title__WEBPACK_IMPORTED_MODULE_1__["default"]({
      element: 'h2',
      content: _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().gameMode,
      parent: container,
      listeners: {
        click: (event) => {
          const modes = _constants_gameConstants__WEBPACK_IMPORTED_MODULE_5__.constants.modes;
          let currentMode = _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().gameMode;
          const nextMode =
            modes[(modes.indexOf(currentMode) + 1) % modes.length];
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `grid_RESET`, from: 'GameModeBtn', event });
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `score_RESET`, from: 'GameModeBtn', event });
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `timer_RESET`, from: 'GameModeBtn', event });
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({
            type: `gameMode_${nextMode}`,
            from: 'GameModeBtn',
            event,
          });
        },
      },
    });

    return container.setChildren([
      this.resumeGame,
      newGame,
      continueGame,
      gameMode,
      gameSettings,
      gameResults,
    ]);
  }

  handleChangeGameMode = ({ gameMode }, { from, event }) => {
    if (!event) return;
    if (!from === 'GameModeBtn') {
      return;
    } else {
      const content = event.target.textContent;
      if (_constants_gameConstants__WEBPACK_IMPORTED_MODULE_5__.constants.modes.includes(content))
        event.target.textContent = gameMode;
      this.resumeGame.setClasses(
        _core_appStore__WEBPACK_IMPORTED_MODULE_3__["default"].getState().time ? [] : _StartScreen_module__WEBPACK_IMPORTED_MODULE_2__["default"].disabled
      );
    }
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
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
    this.onUnmount?.(); // вызов до удаления element
    this.removeListeners();

    // сначала убираем подписки на Store
    if (Array.isArray(this.unsubscribes)) {
      this.unsubscribes.forEach((u) => typeof u === 'function' && u());
      this.unsubscribes = null;
    }

    // теперь можно удалять DOM и детей
    if (this.#element?.parentNode) {
      this.#element.parentNode.removeChild(this.#element);
    }
    this.#children.forEach((child) => child.remove());
    this.#children = [];

    if (this.#parent?.children) {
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

  addNumsLimit: 10,
  addNumsUsed: 0,

  eraser: 'OFF',
  eraserLimit: 5,
  eraserUsed: 0,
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
    case 'score_RESET':
      return { ...state, score: 0 };
    case 'addNums_RESET':
      return { ...state, addNumsUsed: 0 };
    case 'grid_RESET':
      return { ...state, grid: [] };
    case 'sound_TOGGLE':
      return { ...state, sound: state.sound === 'ON' ? 'OFF' : 'ON' };
    case 'eraser_TOGGLE':
      return { ...state, eraser: state.eraser === 'ON' ? 'OFF' : 'ON' };
    case 'theme_TOGGLE':
      return { ...state, theme: state.theme === 'LIGHT' ? 'DARK' : 'LIGHT' };
    case 'grid_UPDATE':
      return {
        ...state,
        grid: [...signal.grid],
        addNumsUsed: signal.addNumsUsed ?? state.addNumsUsed,
      };
    case 'update_GAMESTATE':
      return structuredClone(signal.newState);
    case 'ERASER_USE':
      if (state.eraserUsed >= state.eraserLimit) return state; // лимит достигнут
      return {
        ...state,
        eraserUsed: state.eraserUsed + 1,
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

  checkSelection(state, cell, cellState);

  return state;
}

function checkSelection(state, cell, cellState) {
  const isFirstSelection = !state.grid.some((e) => e.selected);
  if (isFirstSelection || cellState.selected) {
    cellState.selected
      ? deselectCell(state, cellState)
      : selectCell(state, cellState);
  } else {
    checkMatches(state, cell, cellState);
  }
}

function selectCell(state, cellState) {
  cellState.selected = true;
  if (state.sound === 'ON') {
    const audio = new Audio(_assets_sounds_select_mp3__WEBPACK_IMPORTED_MODULE_0__);
    audio
      .play()
      .catch((err) => console.error('Ошибка при воспроизведении звука:', err));
  }
}

function deselectCell(state, cellState) {
  cellState.selected = false;
  if (state.sound === 'ON') {
    const audio = new Audio(_assets_sounds_deselect_mp3__WEBPACK_IMPORTED_MODULE_1__);
    audio
      .play()
      .catch((err) => console.error('Ошибка при воспроизведении звука:', err));
  }
}

function checkMatches(state, cell, cellState) {
  // Находим первую выделенную клетку
  const firstCellState = state.grid.find((c) => c.selected && c !== cellState);
  if (!firstCellState) return; // если это первая клетка — выходим
  const secondCellState = cellState; // вторая клетка

  const firstIndex = state.grid.indexOf(firstCellState);
  const secondIndex = state.grid.indexOf(secondCellState);

  // Защита: если кто-то кликает по пустой клетке — отменяем
  if (firstCellState.value === '' || secondCellState.value === '') {
    firstCellState.selected = false;
    secondCellState.selected = false;
    return;
  }

  const firstValue = firstCellState.value;
  const secondValue = secondCellState.value;

  const cols = 9; // ширина грида

  // Быстрая проверка соседства (горизонталь/вертикаль/граница строк)
  const isAdjacent =
    Math.abs(firstIndex - secondIndex) === 1 || // горизонталь (включая last->first next row, потому что diff=1 покрывает это)
    Math.abs(firstIndex - secondIndex) === cols; // вертикаль

  // Проверяем наличие пути через пустые клетки (включая переходы через границу строк)
  const pathClear =
    isAdjacent || isPathClear(state.grid, firstIndex, secondIndex, cols);

  // Проверка соответствия значений...
  const isValidPair =
    firstValue === secondValue || // одинаковые ===
    firstValue + secondValue === 10 || // сумма 10
    (firstValue === 5 && secondValue === 5); // двойная пятёрка бонус

  if (pathClear && isValidPair) {
    // Убираем числа из грида
    firstCellState.value = '';
    secondCellState.value = '';
    firstCellState.selected = false;
    secondCellState.selected = false;
    firstCellState.active = false;
    secondCellState.active = false;

    // Начисление очков
    if (firstValue === 5 && secondValue === 5) {
      state.score += 3;
    } else if (firstValue + secondValue === 10) {
      state.score += 2;
    } else {
      state.score += 1;
    }

    if (state.sound === 'ON') {
      const audio = new Audio(_assets_sounds_success_mp3__WEBPACK_IMPORTED_MODULE_2__);
      audio.play().catch(() => {});
    }
  } else {
    // Невалидная пара — снимаем выделение
    firstCellState.selected = false;
    secondCellState.selected = false;
    if (state.sound === 'ON') {
      const audio = new Audio(_assets_sounds_deselect_mp3__WEBPACK_IMPORTED_MODULE_1__);
      audio.play().catch(() => {});
    }
  }
}

/**
 * Проверяет, существует ли путь по 4-направлениям между startIdx и endIdx,
 * проходящий только через пустые клетки (value === '').
 * Разрешает переход через границу строк: последний столбец -> первый следующей строки.
 *
 * @param {Array} grid - массив клеток { id, value, ... }
 * @param {number} startIdx
 * @param {number} endIdx
 * @param {number} cols - ширина грида (кол-во колонок)
 * @returns {boolean}
 */
function isPathClear(grid, startIdx, endIdx, cols) {
  if (startIdx === endIdx) return true;

  const n = grid.length;
  const visited = new Array(n).fill(false);
  const queue = [startIdx];
  visited[startIdx] = true;

  while (queue.length) {
    const idx = queue.shift();

    // собрать соседей (4 направления)
    const neighbors = [];

    // left
    if (idx % cols !== 0) neighbors.push(idx - 1);
    // right
    if (idx % cols !== cols - 1) neighbors.push(idx + 1);
    // up
    if (idx - cols >= 0) neighbors.push(idx - cols);
    // down
    if (idx + cols < n) neighbors.push(idx + cols);

    // переход через границу строк (last -> first next row) и обратно (first -> last prev row)
    // правило: разрешено соединение последней ячейки строки с первой в следующей строке
    if (idx % cols === cols - 1 && idx + 1 < n) {
      neighbors.push(idx + 1);
    }
    if (idx % cols === 0 && idx - 1 >= 0) {
      neighbors.push(idx - 1);
    }

    for (const nb of neighbors) {
      if (nb < 0 || nb >= n) continue;
      if (visited[nb]) continue;

      // нам разрешено пройти через пустую клетку (value === '').
      // Но нужно позволить добраться и до конечной непустой клетки (endIdx).
      const isEmpty =
        grid[nb]?.value === '' ||
        grid[nb]?.value === null ||
        grid[nb] === undefined;
      const isEnd = nb === endIdx;

      if (isEnd || isEmpty) {
        if (nb === endIdx) return true; // нашли путь до цели
        visited[nb] = true;
        queue.push(nb);
      }
    }
  }

  return false;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsNkJBQTZCLGdCQUFnQjtBQUM3QyxLQUFLO0FBQ0w7QUFDQTs7QUFFQTtBQUNBLCtCQUErQixnQkFBZ0I7QUFDL0M7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFFBQVE7QUFDUjtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLHdCQUF3QjtBQUN4Qjs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FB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QUNBO1dBQ0E7V0FDQTtXQUNBLEdBQUc7V0FDSDtXQUNBO1dBQ0EsQ0FBQyxJOzs7OztXQ1BELHdGOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RCxFOzs7OztXQ05BO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLGtDOzs7Ozs7Ozs7Ozs7QUNsQnVDOztBQUV2QyxnQkFBZ0IsMkRBQUc7QUFDbkI7O0FBRUE7QUFDQTtBQUNBLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9BcHAvQXBwLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0FwcC9BcHAubW9kdWxlLnNjc3M/NmYyYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9CYWNrL0JhY2suanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvQmFjay9CYWNrLm1vZHVsZS5zY3NzP2RhYTYiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9BZGQvQWRkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvQWRkL0FkZC5tb2R1bGUuc2Nzcz9lYTIzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvQXNzaXN0UGFuZWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9Bc3Npc3RQYW5lbC5tb2R1bGUuc2Nzcz83NjA1Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvRXJhc2VyL0VyYXNlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0VyYXNlci9FcmFzZXIubW9kdWxlLnNjc3M/MDJmNSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0hpbnRzL0hpbnRzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvSGludHMvSGludHMubW9kdWxlLnNjc3M/OTJjYyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL1JldmVydHMvUmV2ZXJ0cy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL1JldmVydHMvUmV2ZXJ0cy5tb2R1bGUuc2Nzcz9mMDY5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvU2h1ZmZsZS9TaHVmZmxlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvU2h1ZmZsZS9TaHVmZmxlLm1vZHVsZS5zY3NzPzZhMTEiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udGludWUvQ29udGludWUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udGludWUvQ29udGludWUubW9kdWxlLnNjc3M/YzEyZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9Db250cm9sUGFuZWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udHJvbFBhbmVsLm1vZHVsZS5zY3NzP2JjZDEiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvUmVzZXQvUmVzZXQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvUmVzZXQvUmVzZXQubW9kdWxlLnNjc3M/MzcxOCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9TYXZlR2FtZS9TYXZlR2FtZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9TYXZlR2FtZS9TYXZlR2FtZS5tb2R1bGUuc2Nzcz8wODk0Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NldHRpbmdzL1NldHRpbmdzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NldHRpbmdzL1NldHRpbmdzLm1vZHVsZS5zY3NzPzQwNWQiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9DZWxsL0NlbGwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9DZWxsL0NlbGwubW9kdWxlLnNjc3M/OTcxYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVHcmlkL0dhbWVHcmlkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vR2FtZUdyaWQvR2FtZUdyaWQubW9kdWxlLnNjc3M/YTY1MiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lU2NyZWVuLm1vZHVsZS5zY3NzPzA1NTciLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvSW5mb1BhbmVsLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL0luZm9QYW5lbC5tb2R1bGUuc2Nzcz8xMzQ2Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL01vZGUvTW9kZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9Nb2RlL01vZGUubW9kdWxlLnNjc3M/NzRmNSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9TY29yZS9TY29yZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9TY29yZS9TY29yZS5tb2R1bGUuc2Nzcz9mMGFmIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1RpbWVyL1RpbWVyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1RpbWVyL1RpbWVyLm1vZHVsZS5zY3NzPzk4NDkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvUmVzdWx0c1NjcmVlbi9SZXN1bHRzU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1Jlc3VsdHNTY3JlZW4vUmVzdWx0c1NjcmVlbi5tb2R1bGUuc2Nzcz9hZDE5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuLm1vZHVsZS5zY3NzP2I5ZjgiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4ubW9kdWxlLnNjc3M/MTlkZSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9UaXRsZS9UaXRsZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9UaXRsZS9UaXRsZS5tb2R1bGUuc2Nzcz83MWY5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb25zdGFudHMvZ2FtZUNvbnN0YW50cy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9CYXNlQ29tcG9uZW50LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL1N0b3JlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL2FwcFN0b3JlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL2Rpc3BhdGNoZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvcmVkdWNlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvc3R5bGVzL2dsb2JhbC5zY3NzPzgxMzIiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL2NyZWF0ZUdyaWQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL2dhbWVMb2dpYy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvZ2V0UmFuZG9tSW50LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy91dGlscy9zaHVmZmxlQXJyYXkuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvZGVmaW5lIHByb3BlcnR5IGdldHRlcnMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9nbG9iYWwiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9wdWJsaWNQYXRoIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgYXBwU3RvcmUgZnJvbSAnQC9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnQC9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IFN0YXJ0U2NyZWVuIGZyb20gJ0AvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbic7XG5pbXBvcnQgR2FtZVNjcmVlbiBmcm9tICcuLi9HYW1lU2NyZWVuL0dhbWVTY3JlZW4nO1xuaW1wb3J0IFNldHRpbmdzU2NyZWVuIGZyb20gJy4uL1NldHRpbmdzU2NyZWVuL1NldHRpbmdzU2NyZWVuJztcbmltcG9ydCBSZXN1bHRzU2NyZWVuIGZyb20gJy4uL1Jlc3VsdHNTY3JlZW4vUmVzdWx0c1NjcmVlbic7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQXBwLm1vZHVsZSc7XG5pbXBvcnQgJ0Avc3R5bGVzL2dsb2JhbCc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEFwcCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHtcbiAgICAgIC4uLnByb3BzLFxuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmFwcCwgJ2hpZGRlbiddLFxuICAgICAgLy8gcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW1xuICAgICAgdGhpcy5oYW5kbGVTaG93U3RhcnRTY3JlZW4sXG4gICAgICB0aGlzLmhhbmRsZVNob3dHYW1lU2NyZWVuLFxuICAgICAgdGhpcy5oYW5kbGVTaG93U2V0dGluZ3NTY3JlZW4sXG4gICAgICB0aGlzLmhhbmRsZVNob3dSZXN1bHRzU2NyZWVuLFxuICAgICAgdGhpcy5oYW5kbGVLZXlQcmVzcyxcbiAgICBdKTtcblxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgdGhpcy5oYW5kbGVLZXlQcmVzcyk7XG4gIH1cblxuICBoYW5kbGVLZXlQcmVzcyA9IChldmVudCkgPT4ge1xuICAgIGlmIChldmVudC5rZXkgPT09ICdFc2NhcGUnKSB7XG4gICAgICBjb25zdCB7IHNjcmVlbiB9ID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcbiAgICAgIGlmIChzY3JlZW4gIT09ICdTVEFSVCcpIHtcbiAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiAnc2NyZWVuX1NUQVJUJywgZnJvbTogJ0VzY2FwZScsIGV2ZW50IH0pO1xuICAgICAgfVxuICAgIH1cbiAgfTtcblxuICBoYW5kbGVTaG93U3RhcnRTY3JlZW4gPSAoeyBzY3JlZW4gfSwgeyBmcm9tIH0gPSB7fSkgPT4ge1xuICAgIGNvbnN0IGJsb2NrZWRTZW5kZXJzID0gW1xuICAgICAgJ1RpbWVyJyxcbiAgICAgICdHcmlkJyxcbiAgICAgICdHYW1lTW9kZUJ0bicsXG4gICAgICAnTmV3R2FtZUJ0bicsXG4gICAgICAnTmV3R2FtZUJ0blJlc2V0JyxcbiAgICBdO1xuICAgIGlmIChzY3JlZW4gIT09ICdTVEFSVCcgfHwgYmxvY2tlZFNlbmRlcnMuaW5jbHVkZXMoZnJvbSkpIHJldHVybjtcblxuICAgIGNvbnNvbGUubG9nKCdTaG93U3RhcnRTY3JlZW4nKTtcbiAgICBjb25zdCBzdGFydFNjcmVlbiA9IG5ldyBTdGFydFNjcmVlbih7IHBhcmVudDogdGhpcyB9KTtcbiAgICBpZiAoIXRoaXMuY2hpbGRyZW4ubGVuZ3RoKSB7XG4gICAgICB0aGlzLnNldENoaWxkcmVuKFtzdGFydFNjcmVlbl0pO1xuICAgICAgc3RhcnRTY3JlZW4uc2hvdygpO1xuICAgIH0gZWxzZSBpZiAoZnJvbSA9PT0gJ0VzY2FwZScgfHwgZnJvbSA9PT0gJ0JhY2snKSB7XG4gICAgICB0aGlzLnN3aXRjaFNjcmVlbihzdGFydFNjcmVlbik7XG4gICAgfVxuICB9O1xuXG4gIGhhbmRsZVNob3dHYW1lU2NyZWVuID0gKHsgc2NyZWVuIH0sIHsgZnJvbSB9ID0ge30pID0+IHtcbiAgICBjb25zdCBibG9ja2VkU2VuZGVycyA9IFtcbiAgICAgICdUaW1lcicsXG4gICAgICAnR3JpZCcsXG4gICAgICAnTmV3R2FtZUJ0blJlc2V0JyxcbiAgICAgICdBZGQnLFxuICAgICAgJ0VyYXNlcicsXG4gICAgXTtcbiAgICBpZiAoc2NyZWVuICE9PSAnR0FNRScgfHwgYmxvY2tlZFNlbmRlcnMuaW5jbHVkZXMoZnJvbSkpIHJldHVybjtcbiAgICBjb25zb2xlLmxvZygnU2hvd0dhbWVTY3JlZW4nKTtcblxuICAgIGlmICghdGhpcy5jaGlsZHJlbi5sZW5ndGgpIHtcbiAgICAgIGNvbnN0IGdhbWVTY3JlZW4gPSBuZXcgR2FtZVNjcmVlbih7IHBhcmNlbnQ6IHRoaXMgfSk7XG4gICAgICB0aGlzLnNldENoaWxkcmVuKFtnYW1lU2NyZWVuXSk7XG4gICAgICBnYW1lU2NyZWVuLnNob3coKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgZ2FtZVNjcmVlbiA9IG5ldyBHYW1lU2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgICAgdGhpcy5zd2l0Y2hTY3JlZW4oZ2FtZVNjcmVlbik7XG4gICAgfVxuICB9O1xuXG4gIGhhbmRsZVNob3dTZXR0aW5nc1NjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgY29uc3QgYmxvY2tlZFNlbmRlcnMgPSBbJ1RpbWVyJywgJ1NldHRpbmdzU291bmQnLCAnU2V0dGluZ3NUaGVtZSddO1xuICAgIGlmIChzY3JlZW4gIT09ICdTRVRUSU5HUycgfHwgYmxvY2tlZFNlbmRlcnMuaW5jbHVkZXMoZnJvbSkpIHJldHVybjtcbiAgICBjb25zb2xlLmxvZygnU2hvd1NldHRpbmdzU2NyZWVuJyk7XG4gICAgY29uc3Qgc2V0dGluZ3NTY3JlZW4gPSBuZXcgU2V0dGluZ3NTY3JlZW4oeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgaWYgKCF0aGlzLmNoaWxkcmVuLmxlbmd0aCkge1xuICAgICAgdGhpcy5zZXRDaGlsZHJlbihbc2V0dGluZ3NTY3JlZW5dKTtcbiAgICAgIHNldHRpbmdzU2NyZWVuLnNob3coKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zd2l0Y2hTY3JlZW4oc2V0dGluZ3NTY3JlZW4pO1xuICAgIH1cbiAgfTtcblxuICBoYW5kbGVTaG93UmVzdWx0c1NjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgY29uc3QgYmxvY2tlZFNlbmRlcnMgPSBbJ1RpbWVyJ107XG4gICAgaWYgKHNjcmVlbiAhPT0gJ1JFU1VMVFMnIHx8IGJsb2NrZWRTZW5kZXJzLmluY2x1ZGVzKGZyb20pKSByZXR1cm47XG4gICAgY29uc29sZS5sb2coJ1Nob3dSZXN1bHRzU2NyZWVuJyk7XG4gICAgY29uc3QgcmVzdWx0c1NjcmVlbiA9IG5ldyBSZXN1bHRzU2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgIGlmICghdGhpcy5jaGlsZHJlbi5sZW5ndGgpIHtcbiAgICAgIHRoaXMuc2V0Q2hpbGRyZW4oW3Jlc3VsdHNTY3JlZW5dKTtcbiAgICAgIHJlc3VsdHNTY3JlZW4uc2hvdygpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN3aXRjaFNjcmVlbihyZXN1bHRzU2NyZWVuKTtcbiAgICB9XG4gIH07XG5cbiAgc3dpdGNoU2NyZWVuKHNjcmVlbikge1xuICAgIHRoaXMuY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IHtcbiAgICAgIGNoaWxkLmhpZGUoKTtcbiAgICAgIGNvbnN0IGVsZW1lbnQgPSBjaGlsZC5lbGVtZW50O1xuICAgICAgY29uc3Qgb25UcmFuc2l0aW9uRW5kID0gKGUpID0+IHtcbiAgICAgICAgaWYgKGUudGFyZ2V0ID09PSBlbGVtZW50ICYmIGUucHJvcGVydHlOYW1lID09PSAnb3BhY2l0eScpIHtcbiAgICAgICAgICBlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RyYW5zaXRpb25lbmQnLCBvblRyYW5zaXRpb25FbmQpO1xuICAgICAgICAgIGNoaWxkLnJlbW92ZSgpO1xuICAgICAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLnNldENoaWxkcmVuKFtzY3JlZW5dKTtcbiAgICAgICAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB7XG4gICAgICAgICAgICAgIHRoaXMuY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnNob3coKSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfTtcblxuICAgICAgZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKCd0cmFuc2l0aW9uZW5kJywgb25UcmFuc2l0aW9uRW5kKTtcbiAgICB9KTtcbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJhcHBcIjpcInNyYy1jb21wb25lbnRzLUFwcC1hcHBcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0JhY2subW9kdWxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi9jb3JlL2FwcFN0b3JlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQmFjayBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuYmFja10sXG4gICAgICBjb250ZW50OiAnPC0gQmFjayB0byAuLi4nLFxuICAgICAgYXR0cmlidXRlczogeyAnZGF0YS1idG4nOiAnYmFjay1idG4nIH0sXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4ge1xuICAgICAgICAgIGNvbnN0IHByZXZTY3JlZW4gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLnByZXZTY3JlZW47XG4gICAgICAgICAgZGlzcGF0Y2goe1xuICAgICAgICAgICAgdHlwZTogYHNjcmVlbl8ke3ByZXZTY3JlZW4gPT09ICdHQU1FJyA/ICdHQU1FJyA6ICdTVEFSVCd9YCxcbiAgICAgICAgICAgIGZyb206ICdCYWNrJyxcbiAgICAgICAgICAgIGV2ZW50LFxuICAgICAgICAgIH0pO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJiYWNrXCI6XCJzcmMtY29tcG9uZW50cy1CYWNrLWJhY2tcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0FkZC5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBZGQgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmFkZF0sXG4gICAgICBjb250ZW50OiAnQWRkJyxcbiAgICAgIHBhcmVudCxcbiAgICAgIGlkOiAnYWRkJyxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKCkgPT4gdGhpcy5yZW5ld0dyaWQoKSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICB0aGlzLmNvdW50ID0gdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICBjb250ZW50OlxuICAgICAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZCxcbiAgICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICB9KSxcbiAgICBdKTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZVVwZGF0ZUFkZE51bXNMaW1pdF0pO1xuICB9XG5cbiAgcmVuZXdHcmlkKCkge1xuICAgIGNvbnN0IGdyaWQgPSB0aGlzLmFkZE51bWJlcnMoKTtcbiAgICBjb25zdCBhZGROdW1zVXNlZCA9XG4gICAgICBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWQgPiAwXG4gICAgICAgID8gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZCArIDFcbiAgICAgICAgOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkICsgMDtcbiAgICBkaXNwYXRjaCh7IHR5cGU6ICdncmlkX1VQREFURScsIGZyb206ICdBZGQnLCBncmlkLCBhZGROdW1zVXNlZCB9KTtcbiAgfVxuXG4gIGFkZE51bWJlcnMoKSB7XG4gICAgY29uc3QgeyBnYW1lTW9kZSwgZ3JpZCB9ID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcblxuICAgIGNvbnN0IE1BWF9ST1dTID0gNTA7XG4gICAgY29uc3QgUk9XX1NJWkUgPSA5O1xuICAgIGNvbnN0IE1BWF9DRUxMUyA9IE1BWF9ST1dTICogUk9XX1NJWkU7IC8vID09PSA0NTAgPT09XG5cbiAgICAvLyDQkdC10YDRkdC8INGC0L7Qu9GM0LrQviDQsNC60YLQuNCy0L3Ri9C1L9C+0YHRgtCw0LLRiNC40LXRgdGPINGH0LjRgdC70LAgKHZhbHVlID4gMClcbiAgICBjb25zdCByZW1haW5pbmdWYWx1ZXMgPSBncmlkLmZpbHRlcigoYykgPT4gYy52YWx1ZSkubWFwKChjKSA9PiBjLnZhbHVlKTtcblxuICAgIGxldCBhZGRWYWx1ZXM7XG5cbiAgICBzd2l0Y2ggKGdhbWVNb2RlKSB7XG4gICAgICBjYXNlICdDTEFTU0lDJzpcbiAgICAgICAgYWRkVmFsdWVzID0gcmVtYWluaW5nVmFsdWVzLnNsaWNlKCk7XG4gICAgICAgIGJyZWFrO1xuXG4gICAgICBjYXNlICdSQU5ET00nOlxuICAgICAgICBhZGRWYWx1ZXMgPSB0aGlzLnNodWZmbGUocmVtYWluaW5nVmFsdWVzKTtcbiAgICAgICAgYnJlYWs7XG5cbiAgICAgIGNhc2UgJ0NIQU9USUMnOlxuICAgICAgICBhZGRWYWx1ZXMgPSByZW1haW5pbmdWYWx1ZXMubWFwKCgpID0+IHRoaXMucmFuZG9tRGlnaXQoKSk7XG4gICAgICAgIGJyZWFrO1xuXG4gICAgICBkZWZhdWx0OlxuICAgICAgICByZXR1cm4gZ3JpZDtcbiAgICB9XG5cbiAgICAvLyDQodC+0LfQtNCw0ZHQvCDQvdC+0LLRi9C1INC+0LHRitC10LrRgtGLINGP0YfQtdC10LpcbiAgICBjb25zdCBhZGRpdGlvbnMgPSBhZGRWYWx1ZXMubWFwKCh2YWx1ZSkgPT4gKHtcbiAgICAgIGlkOiAwLCAvLyDQstGA0LXQvNC10L3QvdC+LCDQv9C10YDQtdC90LDQt9C90LDRh9C40Lwg0L3QuNC20LVcbiAgICAgIHZhbHVlLFxuICAgICAgc2VsZWN0ZWQ6IGZhbHNlLFxuICAgICAgYWN0aXZlOiB0cnVlLFxuICAgIH0pKTtcblxuICAgIC8vINCh0LrQu9C10LjQstCw0LXQvCDRgdGC0LDRgNGL0LUg0Lgg0L3QvtCy0YvQtVxuICAgIGNvbnN0IGNvbWJpbmVkID0gZ3JpZC5jb25jYXQoYWRkaXRpb25zKTtcblxuICAgIC8vINCe0LPRgNCw0L3QuNGH0LjQstCw0LXQvCDQvNCw0LrRgdC40LzRg9C80L7QvCA0NTAg0Y/Rh9C10LXQulxuICAgIGNvbnN0IGxpbWl0ZWQgPSBjb21iaW5lZC5zbGljZSgwLCBNQVhfQ0VMTFMpO1xuXG4gICAgLy8g0J/QtdGA0LXQvdCw0LfQvdCw0YfQsNC10LwgaWRcbiAgICBjb25zdCBuZXdHcmlkID0gbGltaXRlZC5tYXAoKGNlbGwsIGkpID0+ICh7XG4gICAgICAuLi5jZWxsLFxuICAgICAgaWQ6IGksXG4gICAgfSkpO1xuXG4gICAgcmV0dXJuIG5ld0dyaWQ7XG4gIH1cblxuICBzaHVmZmxlKGFycikge1xuICAgIHJldHVybiBhcnIuc2xpY2UoKS5zb3J0KCgpID0+IE1hdGgucmFuZG9tKCkgLSAwLjUpO1xuICB9XG5cbiAgcmFuZG9tRGlnaXQoKSB7XG4gICAgcmV0dXJuIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDkpICsgMTtcbiAgfVxuXG4gIGhhbmRsZVVwZGF0ZUFkZE51bXNMaW1pdCA9IChfLCB7IGZyb20gfSkgPT4ge1xuICAgIGlmIChmcm9tICE9PSAnQWRkJykgcmV0dXJuO1xuICAgIHRoaXMuY2hpbGRyZW5bMF0uc2V0Q29udGVudChcbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZFxuICAgICk7XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImFkZFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1BZGQtYWRkXCIsXCJjb3VudFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1BZGQtY291bnRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0Fzc2lzdFBhbmVsLm1vZHVsZSc7XG5pbXBvcnQgQWRkTnVtYmVycyBmcm9tICcuL0FkZC9BZGQnO1xuaW1wb3J0IEVyYXNlciBmcm9tICcuL0VyYXNlci9FcmFzZXInO1xuaW1wb3J0IEhpbnRzIGZyb20gJy4vSGludHMvSGludHMnO1xuaW1wb3J0IFJldmVydHMgZnJvbSAnLi9SZXZlcnRzL1JldmVydHMnO1xuaW1wb3J0IFNodWZmbGUgZnJvbSAnLi9TaHVmZmxlL1NodWZmbGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBc3Npc3RQYW5lbCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMucGFuZWxdLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBBZGROdW1iZXJzKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IEVyYXNlcih7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBIaW50cyh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBSZXZlcnRzKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IFNodWZmbGUoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicGFuZWxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtcGFuZWxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0VyYXNlci5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBFcmFzZXIgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmVyYXNlcl0sXG4gICAgICBjb250ZW50OiAnRXJhc2VyJyxcbiAgICAgIHBhcmVudCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKCkgPT4gdGhpcy50cnlBY3RpdmF0ZUVyYXNlcigpLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgKHRoaXMuY291bnQgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICBjb250ZW50OlxuICAgICAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlclVzZWQsXG4gICAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgICAgcGFyZW50OiB0aGlzLFxuICAgICAgfSkpLFxuICAgIF0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlVXBkYXRlRXJhc2VDb3VudF0pO1xuICB9XG5cbiAgdHJ5QWN0aXZhdGVFcmFzZXIoKSB7XG4gICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuXG4gICAgLy8g0L/RgNC+0LLQtdGA0LrQsCDQu9C40LzQuNGC0LBcbiAgICBpZiAoc3RhdGUuZXJhc2VyVXNlZCA+PSBzdGF0ZS5lcmFzZXJMaW1pdCkge1xuICAgICAgY29uc29sZS53YXJuKCfQm9Cw0YHRgtC40Log0LHQvtC70YzRiNC1INC90LUg0LTQvtGB0YLRg9C/0LXQvScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vINCy0LrQu9GO0YfQsNC10Lwg0LLQuNC30YPQsNC70YzQvdC+XG4gICAgdGhpcy5hY3RpdmF0ZUVyYXNlcigpO1xuICB9XG5cbiAgYWN0aXZhdGVFcmFzZXIoKSB7XG4gICAgaWYgKCF0aGlzLnJvb3QpIHJldHVybjtcbiAgICB0aGlzLnJvb3QudG9nZ2xlQ2xhc3NlcygnZXJhc2VyLW1vZGUtbm9uZScpO1xuICAgIHRoaXMudG9nZ2xlQ2xhc3Nlcygnc2VsZWN0ZWQtaGludCcpO1xuICAgIHRoaXMudG9nZ2xlQ2xhc3NlcygnZXJhc2VyLW1vZGUtYWxsJyk7XG5cbiAgICBjb25zdCBncmlkID0gdGhpcy5yb290LmZpbmRDaGlsZCgnR2FtZUdyaWQnKTtcbiAgICBpZiAoIWdyaWQpIHJldHVybjtcbiAgICBncmlkLmNoaWxkcmVuLmZvckVhY2goKGUpID0+IGUudG9nZ2xlQ2xhc3NlcygnZXJhc2VyLW1vZGUtYWxsJykpO1xuXG4gICAgZGlzcGF0Y2goeyB0eXBlOiAnZXJhc2VyX1RPR0dMRScsIGZyb206ICdFcmFzZXInIH0pO1xuICB9XG5cbiAgZGVhY3RpdmF0ZUVyYXNlcigpIHtcbiAgICBpZiAoIXRoaXMucm9vdCkgcmV0dXJuO1xuICAgIGNvbnN0IGdyaWQgPSB0aGlzLnJvb3QuZmluZENoaWxkKCdHYW1lR3JpZCcpO1xuICAgIGlmICghZ3JpZCkgcmV0dXJuO1xuICAgIGdyaWQuY2hpbGRyZW4uZm9yRWFjaCgoZSkgPT4gZS5yZW1vdmVDbGFzc2VzKCdlcmFzZXItbW9kZS1hbGwnKSk7XG5cbiAgICB0aGlzLnJvb3QucmVtb3ZlQ2xhc3NlcygnZXJhc2VyLW1vZGUtbm9uZScpO1xuICAgIHRoaXMucmVtb3ZlQ2xhc3Nlcygnc2VsZWN0ZWQtaGludCcpO1xuICAgIHRoaXMucmVtb3ZlQ2xhc3NlcygnZXJhc2VyLW1vZGUtYWxsJyk7XG4gIH1cblxuICBoYW5kbGVVcGRhdGVFcmFzZUNvdW50ID0gKHN0YXRlLCB7IGFjdGlvbiB9KSA9PiB7XG4gICAgaWYgKGFjdGlvbiAhPT0gJ1VwZGF0ZUVyYXNlQ291bnQnKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLnJvb3QpIHJldHVybjtcblxuICAgIGlmIChzdGF0ZS5lcmFzZXIgPT09ICdPTicpIHRoaXMuYWN0aXZhdGVFcmFzZXIoKTtcbiAgICBlbHNlIHRoaXMuZGVhY3RpdmF0ZUVyYXNlcigpO1xuXG4gICAgLy8g0YPQstC10LTQvtC80LvRj9C10Lwg0YDQtdC00Y7RgdC10YAsINGH0YLQviDQuNGB0L/QvtC70YzQt9C+0LLQsNC70Lgg0LvQsNGB0YLQuNC6XG4gICAgZGlzcGF0Y2goe1xuICAgICAgdHlwZTogJ0VSQVNFUl9VU0UnLFxuICAgICAgZnJvbTogJ0VyYXNlcicsXG4gICAgfSk7XG5cbiAgICAvLyDRgdGH0ZHRgtGH0LjQuiDQsdC10YDRkdC8INC40Lcgc3RvcmVcbiAgICBjb25zdCBjb3VudENvbXBvbmVudCA9IHRoaXMuY291bnQ7XG4gICAgaWYgKGNvdW50Q29tcG9uZW50KSB7XG4gICAgICBjb3VudENvbXBvbmVudC5zZXRDb250ZW50KFxuICAgICAgICBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlckxpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJVc2VkXG4gICAgICApO1xuICAgIH1cbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImVyYXNlclwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1FcmFzZXItZXJhc2VyXCIsXCJjb3VudFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1FcmFzZXItY291bnRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0hpbnRzLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEhpbnRzIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5oaW50c10sXG4gICAgICBjb250ZW50OiAnSGludHMnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5jb3VudCA9IHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgY29udGVudDogJzUrJyxcbiAgICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICB9KSxcbiAgICBdKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJoaW50c1wiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1IaW50cy1oaW50c1wiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtSGludHMtY291bnRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1JldmVydHMubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmV2ZXJ0cyBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMucmV2ZXJ0c10sXG4gICAgICBjb250ZW50OiAnUmV2ZXJ0JyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuY291bnQgPSB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgIGNvbnRlbnQ6ICcwJyxcbiAgICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICB9KSxcbiAgICBdKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJyZXZlcnRzXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLVJldmVydHMtcmV2ZXJ0c1wiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtUmV2ZXJ0cy1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2h1ZmZsZS5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTaHVmZmxlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zaHVmZmxlXSxcbiAgICAgIGNvbnRlbnQ6ICdTdWZmbGUnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5jb3VudCA9IHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgY29udGVudDogJzUnLFxuICAgICAgICBjbGFzc2VzOiBzdHlsZXMuY291bnQsXG4gICAgICAgIHBhcmVudDogdGhpcyxcbiAgICAgIH0pLFxuICAgIF0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNodWZmbGVcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtU2h1ZmZsZS1zaHVmZmxlXCIsXCJjb3VudFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1TaHVmZmxlLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9Db250aW51ZS5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDb250aW51ZSBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuY29udGludWVdLFxuICAgICAgY29udGVudDogJ0NvbnRpbnVlJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJjb250aW51ZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtQ29udGludWUtY29udGludWVcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0NvbnRyb2xQYW5lbC5tb2R1bGUnO1xuaW1wb3J0IFNldHRpbmdzIGZyb20gJy4vU2V0dGluZ3MvU2V0dGluZ3MnO1xuaW1wb3J0IENvbnRpbnVlIGZyb20gJy4vQ29udGludWUvQ29udGludWUnO1xuaW1wb3J0IFJlc2V0IGZyb20gJy4vUmVzZXQvUmVzZXQnO1xuaW1wb3J0IFNhdmVHYW1lIGZyb20gJy4vU2F2ZUdhbWUvU2F2ZUdhbWUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDb250cm9sUGFuZWwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnBhbmVsXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBuZXcgU2V0dGluZ3MoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgQ29udGludWUoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgUmVzZXQoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgU2F2ZUdhbWUoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicGFuZWxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQ29udHJvbFBhbmVsLXBhbmVsXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9SZXNldC5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZXNldCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMucmVzZXRdLFxuICAgICAgY29udGVudDogJ1Jlc2V0JyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJyZXNldFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtUmVzZXQtcmVzZXRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1NhdmVHYW1lLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNhdmVHYW1lIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zYXZlXSxcbiAgICAgIGNvbnRlbnQ6ICdTYXZlIGdhbWUnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNhdmVcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQ29udHJvbFBhbmVsLVNhdmVHYW1lLXNhdmVcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1NldHRpbmdzLm1vZHVsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNldHRpbmdzIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zZXR0aW5nc10sXG4gICAgICBjb250ZW50OiAnU2V0dGluZ3MnLFxuICAgICAgYXR0cmlidXRlczogeyAnZGF0YS1idG4nOiAnYmFjay1idG4nIH0sXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT5cbiAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fU0VUVElOR1NgLCBmcm9tOiAnSW5nYW1lU2V0dGluZ3MnLCBldmVudCB9KSxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2V0dGluZ3NcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQ29udHJvbFBhbmVsLVNldHRpbmdzLXNldHRpbmdzXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9DZWxsLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENlbGwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmNlbGxdLFxuICAgICAgY29udGVudDogJzAnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImNlbGxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tR2FtZUdyaWQtQ2VsbC1jZWxsXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9HYW1lR3JpZC5tb2R1bGUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IENlbGwgZnJvbSAnLi9DZWxsL0NlbGwnO1xuaW1wb3J0IGNyZWF0ZUdyaWQgZnJvbSAnLi4vLi4vLi4vdXRpbHMvY3JlYXRlR3JpZCc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgZ2FtZUxvZ2ljIGZyb20gJy4uLy4uLy4uL3V0aWxzL2dhbWVMb2dpYyc7XG5pbXBvcnQgZXJhc2VTb3VuZCBmcm9tICdAL2Fzc2V0cy9zb3VuZHMvZGVzZWxlY3QubXAzJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgR2FtZUdyaWQgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAvLyBjbGFzc2VzOiBbJ2dyaWQnXSxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuZ3JpZF0sXG4gICAgICBwYXJlbnQsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4ge1xuICAgICAgICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlciA9PT0gJ09GRicpIHtcbiAgICAgICAgICAgIGNvbnN0IG5ld1N0YXRlID0gdGhpcy5jaGVja1VzZXJDbGljayhldmVudCk7XG4gICAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6ICd1cGRhdGVfR0FNRVNUQVRFJywgZnJvbTogJ0dyaWQnLCBuZXdTdGF0ZSB9KTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5oYW5kbGVFcmFzZXJDbGljayhldmVudCk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFtcbiAgICAgIHRoaXMuaGFuZGxlQ2VsbENsaWNrLFxuICAgICAgdGhpcy5oYW5kbGVBZGRDZWxsc0luR3JpZCxcbiAgICBdKTtcblxuICAgIHRoaXMuZ2V0R3JpZCgpO1xuICB9XG5cbiAgZ2V0R3JpZCgpIHtcbiAgICBjb25zdCBncmlkID0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5ncmlkLmxlbmd0aFxuICAgICAgPyBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWRcbiAgICAgIDogY3JlYXRlR3JpZCgpO1xuICAgIHRoaXMucmVuZGVyR3JpZChncmlkKTtcbiAgICBkaXNwYXRjaCh7IHR5cGU6ICdncmlkX1VQREFURScsIGZyb206ICdHcmlkJywgZ3JpZCB9KTtcbiAgfVxuXG4gIHJlbmRlckdyaWQoZ3JpZCkge1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4oXG4gICAgICBncmlkLm1hcCgoeyB2YWx1ZSwgaWQsIHNlbGVjdGVkIH0pID0+IHtcbiAgICAgICAgY29uc3QgY2VsbCA9IG5ldyBDZWxsKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgICAgICBpZiAoc2VsZWN0ZWQpIGNlbGwuc2V0Q2xhc3NlcyhbJ3NlbGVjdGVkJ10pO1xuICAgICAgICBjZWxsLnNldENvbnRlbnQodmFsdWUpO1xuICAgICAgICBjZWxsLnNldElkKGlkKTtcbiAgICAgICAgY2VsbC5lbGVtZW50LmRhdGFzZXQuaWQgPSBpZDtcbiAgICAgICAgcmV0dXJuIGNlbGw7XG4gICAgICB9KVxuICAgICk7XG4gICAgLy8gZGlzcGF0Y2goeyB0eXBlOiAnZ3JpZF9VUERBVEUnLCBmcm9tOiAnR3JpZCcsIGdyaWQgfSk7XG4gIH1cblxuICBjaGVja1VzZXJDbGljayhldmVudCkge1xuICAgIGNvbnN0IGNlbGxFbGVtZW50ID0gZXZlbnQudGFyZ2V0LmNsb3Nlc3QoJ1tkYXRhLWlkXScpO1xuICAgIGlmICghY2VsbEVsZW1lbnQpIHJldHVybjtcbiAgICByZXR1cm4gZ2FtZUxvZ2ljKGV2ZW50LCBhcHBTdG9yZS5nZXRTdGF0ZSgpKTtcbiAgfVxuXG4gIGhhbmRsZUNlbGxDbGljayA9IChzdGF0ZSwgeyBmcm9tIH0pID0+IHtcbiAgICAvLyBjb25zdCB0ZXN0ID0gey4uLnN0cnVjdHVyZWRDbG9uZShzdGF0ZSl9XG4gICAgLy8gY29uc29sZS5sb2codGVzdCk7XG5cbiAgICBpZiAoZnJvbSAhPT0gJ0dyaWQnKSByZXR1cm47XG5cbiAgICBjb25zdCB7IGdyaWQgfSA9IHN0YXRlO1xuICAgIGlmICghZ3JpZCB8fCBncmlkLmxlbmd0aCA9PT0gMCkgcmV0dXJuOyAvLyA8LS0tINC30LDRidC40YLQsCDQvtGCINC/0YPRgdGC0L7Qs9C+INCz0YDQuNC00LBcbiAgICAvLyB0aGlzLnJlbW92ZSgpO1xuICAgIC8vIHRoaXMucmVuZGVyR3JpZChncmlkKTtcblxuICAgIHRoaXMuY2hpbGRyZW4uZm9yRWFjaCgoY2VsbCwgaSkgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGdyaWRbaV07XG4gICAgICBpZiAoIWRhdGEpIHJldHVybjsgLy8gPC0tLSDQt9Cw0YnQuNGC0LBcbiAgICAgIGNlbGwuc2V0Q29udGVudChncmlkW2ldLnZhbHVlKTtcblxuICAgICAgaWYgKCFncmlkW2ldLmFjdGl2ZSkge1xuICAgICAgICBjZWxsLnNldENsYXNzZXMoJ2luYWN0aXZlJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjZWxsLnJlbW92ZUNsYXNzZXMoJ2luYWN0aXZlJyk7XG4gICAgICB9XG5cbiAgICAgIGlmIChncmlkW2ldLnNlbGVjdGVkKSB7XG4gICAgICAgIGNlbGwuc2V0Q2xhc3Nlcygnc2VsZWN0ZWQnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNlbGwucmVtb3ZlQ2xhc3Nlcygnc2VsZWN0ZWQnKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfTtcblxuICBoYW5kbGVBZGRDZWxsc0luR3JpZCA9IChfLCB7IGZyb20sIGdyaWQgfSkgPT4ge1xuICAgIGlmIChmcm9tICE9PSAnQWRkJykgcmV0dXJuO1xuXG4gICAgdGhpcy5yb290LnNldENsYXNzZXMoJ2Jsb2NrZWQnKTtcbiAgICBjb25zdCBuZXdJbmRleGVzID0gZ3JpZFxuICAgICAgLm1hcCgoZSwgaSkgPT4gKCF0aGlzLmNoaWxkcmVuW2ldID8gaSA6IG51bGwpKVxuICAgICAgLmZpbHRlcigoaSkgPT4gaSAhPT0gbnVsbCk7XG5cbiAgICBpZiAobmV3SW5kZXhlcy5sZW5ndGggPT09IDApIHtcbiAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgYWRkTmV4dCA9ICgpID0+IHtcbiAgICAgIGNvbnN0IGkgPSBuZXdJbmRleGVzLnNoaWZ0KCk7XG4gICAgICBpZiAoaSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgY29uc3QgZGF0YSA9IGdyaWRbaV07XG4gICAgICBpZiAoIWRhdGEpIHtcbiAgICAgICAgdGhpcy5yb290LnJlbW92ZUNsYXNzZXMoJ2Jsb2NrZWQnKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgY2VsbCA9IG5ldyBDZWxsKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgICAgY2VsbC5zZXRDb250ZW50KGRhdGEudmFsdWUpO1xuICAgICAgY2VsbC5zZXRJZChkYXRhLmlkKTtcbiAgICAgIGNlbGwuZWxlbWVudC5kYXRhc2V0LmlkID0gZGF0YS5pZDtcblxuICAgICAgdGhpcy5zZXRDaGlsZHJlbihbY2VsbF0pO1xuXG4gICAgICBzZXRUaW1lb3V0KGFkZE5leHQsIDEwKTtcbiAgICB9O1xuXG4gICAgYWRkTmV4dCgpO1xuICB9O1xuXG4gIGhhbmRsZUVyYXNlckNsaWNrID0gKGV2ZW50KSA9PiB7XG4gICAgY29uc3QgY2VsbEVsZW1lbnQgPSBldmVudC50YXJnZXQuY2xvc2VzdCgnW2RhdGEtaWRdJyk7XG4gICAgaWYgKCFjZWxsRWxlbWVudCkgcmV0dXJuOyAvLyDQt9Cw0YnQuNGC0LBcblxuICAgIGNvbnN0IGNlbGxJZCA9IGNlbGxFbGVtZW50LmRhdGFzZXQuaWQ7XG4gICAgY29uc3QgZ3JpZCA9IGFwcFN0b3JlLmdldFN0YXRlKCkuZ3JpZDtcbiAgICBjb25zdCBjZWxsSW5HcmlkID0gZ3JpZC5maW5kKChjKSA9PiBTdHJpbmcoYy5pZCkgPT09IFN0cmluZyhjZWxsSWQpKTtcbiAgICBpZiAoIWNlbGxJbkdyaWQpIHJldHVybjsgLy8g0LfQsNGJ0LjRgtCwINC+0YIgbnVsbFxuXG4gICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvKGVyYXNlU291bmQpO1xuICAgICAgYXVkaW8ucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9XG5cbiAgICBjZWxsSW5HcmlkLnZhbHVlID0gJyc7XG4gICAgY2VsbEluR3JpZC5zZWxlY3RlZCA9IGZhbHNlO1xuICAgIGNlbGxJbkdyaWQuYWN0aXZlID0gZmFsc2U7XG5cbiAgICBkaXNwYXRjaCh7XG4gICAgICB0eXBlOiAnZ3JpZF9VUERBVEUnLFxuICAgICAgZnJvbTogJ0dyaWQnLFxuICAgICAgYWN0aW9uOiAnVXBkYXRlRXJhc2VDb3VudCcsXG4gICAgICBncmlkLFxuICAgIH0pO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJncmlkXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUdhbWVHcmlkLWdyaWRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0dhbWVTY3JlZW4ubW9kdWxlJztcbmltcG9ydCBBc3Npc3RQYW5lbCBmcm9tICcuL0Fzc2lzdFBhbmVsL0Fzc2lzdFBhbmVsJztcbmltcG9ydCBDb250cm9sUGFuZWwgZnJvbSAnLi9Db250cm9sUGFuZWwvQ29udHJvbFBhbmVsJztcbmltcG9ydCBJbmZvUGFuZWwgZnJvbSAnLi9JbmZvUGFuZWwvSW5mb1BhbmVsJztcbmltcG9ydCBHYW1lR3JpZCBmcm9tICcuL0dhbWVHcmlkL0dhbWVHcmlkJztcbmltcG9ydCBCYWNrIGZyb20gJy4uL0JhY2svQmFjayc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEdhbWVTY3JlZW4gZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBJbmZvUGFuZWwoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgQ29udHJvbFBhbmVsKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IEFzc2lzdFBhbmVsKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IEdhbWVHcmlkKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IEJhY2soeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLXNjcmVlblwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vSW5mb1BhbmVsLm1vZHVsZSc7XG5pbXBvcnQgTW9kZSBmcm9tICcuL01vZGUvTW9kZSc7XG5pbXBvcnQgUG9pbnRzIGZyb20gJy4vU2NvcmUvU2NvcmUnO1xuaW1wb3J0IFRpbWVyIGZyb20gJy4vVGltZXIvVGltZXInO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBJbmZvUGFuZWwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnBhbmVsXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBuZXcgTW9kZSh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBQb2ludHMoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgVGltZXIoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicGFuZWxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tSW5mb1BhbmVsLXBhbmVsXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9Nb2RlLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE1vZGUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLm1vZGVdLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5nYW1lTW9kZSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJtb2RlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1Nb2RlLW1vZGVcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1Njb3JlLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNjb3JlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY29yZV0sXG4gICAgICBjb250ZW50OiBgJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnNjb3JlfS8xMDBgLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlQ2hlY2tTY29yZV0pO1xuICB9XG5cbiAgaGFuZGxlQ2hlY2tTY29yZSA9IChzdGF0ZSwgeyBmcm9tIH0pID0+IHtcbiAgICBpZiAoZnJvbSAhPT0gJ0dyaWQnKSByZXR1cm47XG4gICAgdGhpcy5zZXRDb250ZW50KGAke2FwcFN0b3JlLmdldFN0YXRlKCkuc2NvcmV9LzEwMGApO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJwb2ludHNcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tSW5mb1BhbmVsLVNjb3JlLXBvaW50c1wifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vVGltZXIubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGltZXIgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnRpbWVyXSxcbiAgICAgIGNvbnRlbnQ6ICcwMDowMCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVTdG9yZVVwZGF0ZV0pO1xuXG4gICAgY29uc3QgeyB0aW1lID0gMCwgc2NyZWVuIH0gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgIHRoaXMudXBkYXRlRGlzcGxheSh0aW1lKTtcbiAgICBpZiAoc2NyZWVuID09PSAnR0FNRScpIHRoaXMuc3RhcnRUaW1lcigpO1xuICB9XG5cbiAgaGFuZGxlU3RvcmVVcGRhdGUgPSAoc3RhdGUpID0+IHtcbiAgICBjb25zdCB7IHNjcmVlbiwgdGltZSA9IDAgfSA9IHN0YXRlO1xuICAgIHRoaXMudXBkYXRlRGlzcGxheSh0aW1lKTtcbiAgICBpZiAoc2NyZWVuID09PSAnR0FNRScpIHtcbiAgICAgIGlmICghdGhpcy50aW1lcikgdGhpcy5zdGFydFRpbWVyKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICh0aGlzLnRpbWVyKSB0aGlzLnN0b3BUaW1lcigpO1xuICAgIH1cbiAgfTtcblxuICB1cGRhdGVEaXNwbGF5KHNlY29uZHMgPSAwKSB7XG4gICAgaWYgKCF0aGlzLmVsZW1lbnQpIHJldHVybjsgLy8g0Y3Qu9C10LzQtdC90YIg0YPQttC1INGD0LTQsNC70ZHQvSwg0L/RgNC+0YHRgtC+INCy0YvRhdC+0LTQuNC8XG4gICAgY29uc3QgbSA9IFN0cmluZyhNYXRoLmZsb29yKHNlY29uZHMgLyA2MCkpLnBhZFN0YXJ0KDIsICcwJyk7XG4gICAgY29uc3QgcyA9IFN0cmluZyhzZWNvbmRzICUgNjApLnBhZFN0YXJ0KDIsICcwJyk7XG4gICAgdGhpcy5zZXRDb250ZW50KGAke219OiR7c31gKTtcbiAgfVxuXG4gIHN0YXJ0VGltZXIoKSB7XG4gICAgdGhpcy5zdG9wVGltZXIoKTtcbiAgICB0aGlzLnRpbWVyID0gc2V0SW50ZXJ2YWwoKGV2ZW50KSA9PiB7XG4gICAgICBkaXNwYXRjaCh7IHR5cGU6ICd0aW1lcl9USUNLJywgZnJvbTogJ1RpbWVyJywgZXZlbnQgfSk7XG4gICAgfSwgMTAwMCk7XG4gIH1cblxuICBzdG9wVGltZXIoKSB7XG4gICAgaWYgKHRoaXMudGltZXIpIHtcbiAgICAgIGNsZWFySW50ZXJ2YWwodGhpcy50aW1lcik7XG4gICAgICB0aGlzLnRpbWVyID0gbnVsbDtcbiAgICB9XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkodGhpcy51bnN1YnNjcmliZXMpKSB7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcy5mb3JFYWNoKCh1KSA9PiB0eXBlb2YgdSA9PT0gJ2Z1bmN0aW9uJyAmJiB1KCkpO1xuICAgIH0gZWxzZSBpZiAodHlwZW9mIHRoaXMudW5zdWJzY3JpYmVzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcygpO1xuICAgIH1cbiAgICB0aGlzLnN0b3BUaW1lcigpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInRpbWVyXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1UaW1lci10aW1lclwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vUmVzdWx0c1NjcmVlbi5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZXN1bHRzU2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIC8vIHRoaXMuc2V0Q2hpbGRyZW4oW25ldyBTdGFydFNjcmVlbih7IHBhcmVudDogdGhpcyB9KV0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNjcmVlblwiOlwic3JjLWNvbXBvbmVudHMtUmVzdWx0c1NjcmVlbi1zY3JlZW5cIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IFRpdGxlIGZyb20gJy4uL1RpdGxlL1RpdGxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TZXR0aW5nc1NjcmVlbi5tb2R1bGUnO1xuaW1wb3J0IEJhY2sgZnJvbSAnLi4vQmFjay9CYWNrJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi9jb3JlL2FwcFN0b3JlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2V0dGluZ3NTY3JlZW4gZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW1xuICAgICAgdGhpcy5oYW5kbGVDaGFuZ2VTb3VuZCxcbiAgICAgIHRoaXMuaGFuZGxlQ2hhbmdlVGhlbWUsXG4gICAgXSk7XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnN0IHNvdW5kID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgU09VTkQ6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZH1gLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT5cbiAgICAgICAgICBkaXNwYXRjaCh7XG4gICAgICAgICAgICB0eXBlOiBgc291bmRfVE9HR0xFYCxcbiAgICAgICAgICAgIGZyb206ICdTZXR0aW5nc1NvdW5kJyxcbiAgICAgICAgICAgIGV2ZW50LFxuICAgICAgICAgIH0pLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IHRoZW1lID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgVEhFTUU6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS50aGVtZX1gLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT5cbiAgICAgICAgICBkaXNwYXRjaCh7XG4gICAgICAgICAgICB0eXBlOiBgdGhlbWVfVE9HR0xFYCxcbiAgICAgICAgICAgIGZyb206ICdTZXR0aW5nc1RoZW1lJyxcbiAgICAgICAgICAgIGV2ZW50LFxuICAgICAgICAgIH0pLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgY29udGFpbmVyLnNldENoaWxkcmVuKFtzb3VuZCwgdGhlbWVdKSxcbiAgICAgIG5ldyBCYWNrKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgIF0pO1xuICB9XG5cbiAgaGFuZGxlQ2hhbmdlU291bmQoXywgeyBmcm9tLCBldmVudCB9ID0ge30pIHtcbiAgICBpZiAoZnJvbSA9PT0gJ1NldHRpbmdzU291bmQnKSB7XG4gICAgICBldmVudC50YXJnZXQudGV4dENvbnRlbnQgPSBgU09VTkQ6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS5zb3VuZH1gO1xuICAgIH1cbiAgfVxuXG4gIGhhbmRsZUNoYW5nZVRoZW1lKF8sIHsgZnJvbSwgZXZlbnQgfSA9IHt9KSB7XG4gICAgaWYgKGZyb20gPT09ICdTZXR0aW5nc1RoZW1lJykge1xuICAgICAgZXZlbnQudGFyZ2V0LnRleHRDb250ZW50ID0gYFRIRU1FOiAke2FwcFN0b3JlLmdldFN0YXRlKCkudGhlbWV9YDtcbiAgICAgIGNvbnN0IGN1cnJlbnQgPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuZ2V0QXR0cmlidXRlKCdkYXRhLXRoZW1lJyk7XG4gICAgICBpZiAoY3VycmVudCA9PT0gJ2RhcmsnKSB7XG4gICAgICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zZXRBdHRyaWJ1dGUoJ2RhdGEtdGhlbWUnLCAnbGlnaHQnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zZXRBdHRyaWJ1dGUoJ2RhdGEtdGhlbWUnLCAnZGFyaycpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLVNldHRpbmdzU2NyZWVuLXNjcmVlblwiLFwiY29udGFpbmVyXCI6XCJzcmMtY29tcG9uZW50cy1TZXR0aW5nc1NjcmVlbi1jb250YWluZXJcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IFRpdGxlIGZyb20gJy4uL1RpdGxlL1RpdGxlJztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TdGFydFNjcmVlbi5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHsgY29uc3RhbnRzIH0gZnJvbSAnLi4vLi4vY29uc3RhbnRzL2dhbWVDb25zdGFudHMnO1xuLy8gaW1wb3J0IGNyZWF0ZUdyaWQgZnJvbSAnLi4vLi4vdXRpbHMvY3JlYXRlR3JpZCc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIHN0YXJ0U2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgLi4ucHJvcHMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NyZWVuLCAnaGlkZGVuJ10sXG4gICAgfSk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVDaGFuZ2VHYW1lTW9kZV0pO1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4odGhpcy5yZW5kZXIoKSk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgcmV0dXJuIFt0aGlzLnJlbmRlclRpdGxlKCksIHRoaXMucmVuZGVyTWVudSgpXTtcbiAgfVxuXG4gIHJlbmRlclRpdGxlKCkge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnN0IHRpdGxlID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMScsXG4gICAgICBjb250ZW50OiBgUGFpciAnZW0gVXBgLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBsaW5rID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgZWxlbWVudDogJ2EnLFxuICAgICAgaHJlZjogJ2h0dHBzOi8vZ2l0aHViLmNvbS9QZWNjb3BhJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHsgdGFyZ2V0OiAnX2JsYW5saycgfSxcbiAgICAgIGNvbnRlbnQ6ICdieSBQZWNjb3BhJyxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgcmV0dXJuIGNvbnRhaW5lci5zZXRDaGlsZHJlbihbdGl0bGUsIGxpbmtdKTtcbiAgfVxuXG4gIHJlbmRlck1lbnUoKSB7XG4gICAgY29uc3QgY29udGFpbmVyID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgcGFyZW50OiB0aGlzLFxuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgdGhpcy5yZXN1bWVHYW1lID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgUkVTVU1FYCxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgICAgY2xhc3NlczogYXBwU3RvcmUuZ2V0U3RhdGUoKS50aW1lID8gW10gOiBzdHlsZXMuZGlzYWJsZWQsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4ge1xuICAgICAgICAgIGNvbnNvbGUubG9nKGFwcFN0b3JlLmdldFN0YXRlKCkpO1xuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9HQU1FYCwgZnJvbTogJ1Jlc3VtZUdhbWVCdG4nLCBldmVudCB9KTtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBjb25zdCBuZXdHYW1lID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgTkVXIEdBTUVgLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4ge1xuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYGdyaWRfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0blJlc2V0JywgZXZlbnQgfSk7XG4gICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NvcmVfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHRpbWVyX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG4nLCBldmVudCB9KTtcbiAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGBhZGROdW1zX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG4nLCBldmVudCB9KTtcbiAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fR0FNRWAsIGZyb206ICdOZXdHYW1lQnRuJywgZXZlbnQgfSk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgY29uc3QgY29udGludWVHYW1lID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgQ09OVElOVUVgLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBjbGFzc2VzOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmhhc1NhdmUgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PlxuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9HQU1FYCwgZnJvbTogJ0NvbnRpbnVlQnRuJywgZXZlbnQgfSksXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgY29uc3QgZ2FtZVNldHRpbmdzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgU0VUVElOR1NgLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT5cbiAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fU0VUVElOR1NgLCBmcm9tOiAnU2V0dGluZ3NCdG4nLCBldmVudCB9KSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBjb25zdCBnYW1lUmVzdWx0cyA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYFJFU1VMVFNgLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBjbGFzc2VzOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmhhc1Jlc3VsdHMgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PlxuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9SRVNVTFRTYCwgZnJvbTogJ1Jlc3VsdHNCdG4nLCBldmVudCB9KSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBjb25zdCBnYW1lTW9kZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYXBwU3RvcmUuZ2V0U3RhdGUoKS5nYW1lTW9kZSxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBjb25zdCBtb2RlcyA9IGNvbnN0YW50cy5tb2RlcztcbiAgICAgICAgICBsZXQgY3VycmVudE1vZGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdhbWVNb2RlO1xuICAgICAgICAgIGNvbnN0IG5leHRNb2RlID1cbiAgICAgICAgICAgIG1vZGVzWyhtb2Rlcy5pbmRleE9mKGN1cnJlbnRNb2RlKSArIDEpICUgbW9kZXMubGVuZ3RoXTtcbiAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGBncmlkX1JFU0VUYCwgZnJvbTogJ0dhbWVNb2RlQnRuJywgZXZlbnQgfSk7XG4gICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NvcmVfUkVTRVRgLCBmcm9tOiAnR2FtZU1vZGVCdG4nLCBldmVudCB9KTtcbiAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGB0aW1lcl9SRVNFVGAsIGZyb206ICdHYW1lTW9kZUJ0bicsIGV2ZW50IH0pO1xuICAgICAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgICAgIHR5cGU6IGBnYW1lTW9kZV8ke25leHRNb2RlfWAsXG4gICAgICAgICAgICBmcm9tOiAnR2FtZU1vZGVCdG4nLFxuICAgICAgICAgICAgZXZlbnQsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgcmV0dXJuIGNvbnRhaW5lci5zZXRDaGlsZHJlbihbXG4gICAgICB0aGlzLnJlc3VtZUdhbWUsXG4gICAgICBuZXdHYW1lLFxuICAgICAgY29udGludWVHYW1lLFxuICAgICAgZ2FtZU1vZGUsXG4gICAgICBnYW1lU2V0dGluZ3MsXG4gICAgICBnYW1lUmVzdWx0cyxcbiAgICBdKTtcbiAgfVxuXG4gIGhhbmRsZUNoYW5nZUdhbWVNb2RlID0gKHsgZ2FtZU1vZGUgfSwgeyBmcm9tLCBldmVudCB9KSA9PiB7XG4gICAgaWYgKCFldmVudCkgcmV0dXJuO1xuICAgIGlmICghZnJvbSA9PT0gJ0dhbWVNb2RlQnRuJykge1xuICAgICAgcmV0dXJuO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBjb250ZW50ID0gZXZlbnQudGFyZ2V0LnRleHRDb250ZW50O1xuICAgICAgaWYgKGNvbnN0YW50cy5tb2Rlcy5pbmNsdWRlcyhjb250ZW50KSlcbiAgICAgICAgZXZlbnQudGFyZ2V0LnRleHRDb250ZW50ID0gZ2FtZU1vZGU7XG4gICAgICB0aGlzLnJlc3VtZUdhbWUuc2V0Q2xhc3NlcyhcbiAgICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS50aW1lID8gW10gOiBzdHlsZXMuZGlzYWJsZWRcbiAgICAgICk7XG4gICAgfVxuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLVN0YXJ0U2NyZWVuLXNjcmVlblwiLFwiY29udGFpbmVyXCI6XCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1jb250YWluZXJcIixcImRpc2FibGVkXCI6XCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1kaXNhYmxlZFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGUgZnJvbSAnLi9UaXRsZS5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBUaXRsZSBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHtcbiAgICAgIGNsYXNzZXM6IHN0eWxlW3Byb3BzLmVsZW1lbnRdLFxuICAgICAgLi4ucHJvcHMsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiaDFcIjpcInNyYy1jb21wb25lbnRzLVRpdGxlLWgxXCIsXCJoMlwiOlwic3JjLWNvbXBvbmVudHMtVGl0bGUtaDJcIn07IiwiZXhwb3J0IGNvbnN0IGNvbnN0YW50cyA9IHtcbiAgbW9kZXM6IFsnQ0xBU1NJQycsICdSQU5ET00nLCAnQ0hBT1RJQyddLFxuICBjbGFzc2ljR3JpZDogW1xuICAgIDEsIDIsIDMsIDQsIDUsIDYsIDcsIDgsIDksIDEsIDEsIDEsIDIsIDEsIDMsIDEsIDQsIDEsIDUsIDEsIDYsIDEsIDcsIDEsIDgsXG4gICAgMSwgOSxcbiAgXSxcbn07XG4iLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBCYXNlQ29tcG9uZW50IHtcbiAgI2VsZW1lbnQgPSBudWxsO1xuICAjY2hpbGRyZW4gPSBbXTtcbiAgI3BhcmVudCA9IG51bGw7XG4gICNsaXN0ZW5lcnMgPSBbXTtcblxuICBjb25zdHJ1Y3Rvcih7IGVsZW1lbnQsIG5hbWVzcGFjZSwgcGFyZW50LCAuLi5yZXN0IH0pIHtcbiAgICBpZiAoIWVsZW1lbnQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignUHJvdmlkZSBhIHZhbGlkIGBlbGVtZW50YC4nKTtcbiAgICB9XG5cbiAgICB0aGlzLmNyZWF0ZUVsZW1lbnQoZWxlbWVudCwgbmFtZXNwYWNlKTtcbiAgICBpZiAocGFyZW50KSB0aGlzLiNwYXJlbnQgPSBwYXJlbnQ7XG5cbiAgICAvLyDQkNCy0YLQvtC80LDRgtC40YfQtdGB0LrQuNC5INCy0YvQt9C+0LIgc2V0WCDQtNC70Y8gcHJvcHNcbiAgICBPYmplY3QuZW50cmllcyhyZXN0KS5mb3JFYWNoKChba2V5LCB2YWx1ZV0pID0+IHtcbiAgICAgIGNvbnN0IG1ldGhvZCA9IGBzZXQke2tleVswXS50b1VwcGVyQ2FzZSgpfSR7a2V5LnNsaWNlKDEpfWA7XG4gICAgICBpZiAodHlwZW9mIHRoaXNbbWV0aG9kXSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICB0aGlzW21ldGhvZF0odmFsdWUpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgLy8gPT09IEdFVFRFUlMgPT09XG4gIGdldCBlbGVtZW50KCkge1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG4gIGdldCBjaGlsZHJlbigpIHtcbiAgICByZXR1cm4gdGhpcy4jY2hpbGRyZW47XG4gIH1cbiAgZ2V0IHBhcmVudCgpIHtcbiAgICByZXR1cm4gdGhpcy4jcGFyZW50O1xuICB9XG4gIGdldCByb290KCkge1xuICAgIHJldHVybiB0aGlzLiNwYXJlbnQgPyB0aGlzLiNwYXJlbnQucm9vdCA6IHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ1JFQVRJT04gPT09XG4gIGNyZWF0ZUVsZW1lbnQoZWxlbWVudCwgbmFtZXNwYWNlKSB7XG4gICAgdGhpcy4jZWxlbWVudCA9IG5hbWVzcGFjZVxuICAgICAgPyBkb2N1bWVudC5jcmVhdGVFbGVtZW50TlMobmFtZXNwYWNlLCBlbGVtZW50KVxuICAgICAgOiBkb2N1bWVudC5jcmVhdGVFbGVtZW50KGVsZW1lbnQpO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgLy8gPT09IExJU1RFTkVSUyA9PT1cbiAgc2V0TGlzdGVuZXJzKGxpc3RlbmVycykge1xuICAgIGNvbnN0IGVudHJpZXMgPSBPYmplY3QuZW50cmllcyhsaXN0ZW5lcnMpO1xuICAgIGVudHJpZXMuZm9yRWFjaCgoW2V2ZW50LCBoYW5kbGVyXSkgPT4ge1xuICAgICAgdGhpcy4jZWxlbWVudD8uYWRkRXZlbnRMaXN0ZW5lcihldmVudCwgaGFuZGxlcik7XG4gICAgICB0aGlzLiNsaXN0ZW5lcnMucHVzaCh7IGV2ZW50LCBoYW5kbGVyIH0pO1xuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlTGlzdGVuZXJzKCkge1xuICAgIHRoaXMuI2xpc3RlbmVycy5mb3JFYWNoKCh7IGV2ZW50LCBoYW5kbGVyIH0pID0+XG4gICAgICB0aGlzLiNlbGVtZW50Py5yZW1vdmVFdmVudExpc3RlbmVyKGV2ZW50LCBoYW5kbGVyKVxuICAgICk7XG4gICAgdGhpcy4jbGlzdGVuZXJzID0gW107XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ0xBU1NFUyA9PT1cbiAgc2V0Q2xhc3NlcyhjbGFzc2VzKSB7XG4gICAgdGhpcy4jZWxlbWVudD8uY2xhc3NMaXN0LmFkZCguLi50aGlzLiNub3JtYWxpemVBcnJheShjbGFzc2VzKSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZW1vdmVDbGFzc2VzKGNsYXNzZXMpIHtcbiAgICB0aGlzLiNlbGVtZW50Py5jbGFzc0xpc3QucmVtb3ZlKC4uLnRoaXMuI25vcm1hbGl6ZUFycmF5KGNsYXNzZXMpKTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHRvZ2dsZUNsYXNzZXMoY2xhc3Nlcykge1xuICAgIHRoaXMuI25vcm1hbGl6ZUFycmF5KGNsYXNzZXMpLmZvckVhY2goKGNscykgPT4ge1xuICAgICAgdGhpcy4jZWxlbWVudD8uY2xhc3NMaXN0LnRvZ2dsZShjbHMpO1xuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IEFUVFJJQlVURVMgPT09XG4gIHNldEF0dHJpYnV0ZXMoYXR0cmlidXRlcykge1xuICAgIGlmICghYXR0cmlidXRlcykgcmV0dXJuIHRoaXM7XG4gICAgT2JqZWN0LmVudHJpZXMoYXR0cmlidXRlcykuZm9yRWFjaCgoW2tleSwgdmFsdWVdKSA9PiB7XG4gICAgICBpZiAodmFsdWUgPT09IGZhbHNlIHx8IHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgdGhpcy4jZWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUoa2V5KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuI2VsZW1lbnQuc2V0QXR0cmlidXRlKGtleSwgdmFsdWUpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENISUxEUkVOID09PVxuICBzZXRDaGlsZHJlbihjaGlsZHJlbikge1xuICAgIGNvbnN0IGZyYWdtZW50ID0gZG9jdW1lbnQuY3JlYXRlRG9jdW1lbnRGcmFnbWVudCgpO1xuICAgIGNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiB7XG4gICAgICBmcmFnbWVudC5hcHBlbmRDaGlsZChjaGlsZC5lbGVtZW50KTtcbiAgICAgIHRoaXMuI2NoaWxkcmVuLnB1c2goY2hpbGQpO1xuICAgICAgY2hpbGQuI3BhcmVudCA9IHRoaXM7XG4gICAgfSk7XG4gICAgdGhpcy4jZWxlbWVudC5hcHBlbmRDaGlsZChmcmFnbWVudCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICBzZXRDaGlsZChjaGlsZCkge1xuICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kKGNoaWxkLmVsZW1lbnQpO1xuICAgIHRoaXMuI2NoaWxkcmVuLnB1c2goY2hpbGQpO1xuICAgIGNoaWxkLiNwYXJlbnQgPSB0aGlzO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlQ2hpbGQoY2hpbGQpIHtcbiAgICBjb25zdCBpbmRleCA9IHRoaXMuI2NoaWxkcmVuLmluZGV4T2YoY2hpbGQpO1xuICAgIGlmIChpbmRleCAhPT0gLTEpIHtcbiAgICAgIGNoaWxkLnJlbW92ZSgpO1xuICAgICAgdGhpcy4jY2hpbGRyZW4uc3BsaWNlKGluZGV4LCAxKTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ09OVEVOVCA9PT1cbiAgc2V0Q29udGVudChjb250ZW50KSB7XG4gICAgaWYgKHR5cGVvZiBjb250ZW50ID09PSAnc3RyaW5nJyB8fCB0eXBlb2YgY29udGVudCA9PT0gJ251bWJlcicpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQudGV4dENvbnRlbnQgPSBjb250ZW50O1xuICAgIH0gZWxzZSBpZiAoY29udGVudCBpbnN0YW5jZW9mIE5vZGUpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQudGV4dENvbnRlbnQgPSAnJztcbiAgICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kQ2hpbGQoY29udGVudCk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IFNIT1JUQ1VUIFNFVFRFUlMgPT09XG4gIHNldElkKGlkKSB7XG4gICAgdGhpcy4jZWxlbWVudC5pZCA9IGlkO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFRpdGxlKHRpdGxlKSB7XG4gICAgdGhpcy4jZWxlbWVudC50aXRsZSA9IHRpdGxlO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFNyYyhzcmMpIHtcbiAgICB0aGlzLiNlbGVtZW50LnNyYyA9IHNyYztcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRIcmVmKGhyZWYpIHtcbiAgICB0aGlzLiNlbGVtZW50LmhyZWYgPSBocmVmO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFR5cGUodHlwZSkge1xuICAgIHRoaXMuI2VsZW1lbnQudHlwZSA9IHR5cGU7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0QWx0KGFsdCkge1xuICAgIHRoaXMuI2VsZW1lbnQuYWx0ID0gYWx0O1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldE5hbWUobmFtZSkge1xuICAgIHRoaXMuI2VsZW1lbnQubmFtZSA9IG5hbWU7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0UGxhY2Vob2xkZXIocCkge1xuICAgIHRoaXMuI2VsZW1lbnQucGxhY2Vob2xkZXIgPSBwO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IFNFQVJDSCA9PT1cbiAgZmluZFBhcmVudChjbGFzc05hbWUpIHtcbiAgICBsZXQgY3VycmVudCA9IHRoaXMucGFyZW50O1xuICAgIHdoaWxlIChjdXJyZW50KSB7XG4gICAgICBpZiAoY3VycmVudC5jb25zdHJ1Y3Rvci5uYW1lID09PSBjbGFzc05hbWUpIHJldHVybiBjdXJyZW50O1xuICAgICAgY3VycmVudCA9IGN1cnJlbnQucGFyZW50O1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIGZpbmRDaGlsZChjbGFzc05hbWUpIHtcbiAgICBmb3IgKGNvbnN0IGNoaWxkIG9mIHRoaXMuI2NoaWxkcmVuKSB7XG4gICAgICBpZiAoY2hpbGQuY29uc3RydWN0b3IubmFtZSA9PT0gY2xhc3NOYW1lKSByZXR1cm4gY2hpbGQ7XG4gICAgICBjb25zdCBmb3VuZCA9IGNoaWxkLmZpbmRDaGlsZChjbGFzc05hbWUpO1xuICAgICAgaWYgKGZvdW5kKSByZXR1cm4gZm91bmQ7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgLy8gPT09IExJRkVDWUNMRSA9PT1cbiAgb25Nb3VudCgpIHt9XG4gIG9uVW5tb3VudCgpIHt9XG5cbiAgcmVtb3ZlKCkge1xuICAgIHRoaXMub25Vbm1vdW50Py4oKTsgLy8g0LLRi9C30L7QsiDQtNC+INGD0LTQsNC70LXQvdC40Y8gZWxlbWVudFxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG5cbiAgICAvLyDRgdC90LDRh9Cw0LvQsCDRg9Cx0LjRgNCw0LXQvCDQv9C+0LTQv9C40YHQutC4INC90LAgU3RvcmVcbiAgICBpZiAoQXJyYXkuaXNBcnJheSh0aGlzLnVuc3Vic2NyaWJlcykpIHtcbiAgICAgIHRoaXMudW5zdWJzY3JpYmVzLmZvckVhY2goKHUpID0+IHR5cGVvZiB1ID09PSAnZnVuY3Rpb24nICYmIHUoKSk7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gICAgfVxuXG4gICAgLy8g0YLQtdC/0LXRgNGMINC80L7QttC90L4g0YPQtNCw0LvRj9GC0YwgRE9NINC4INC00LXRgtC10LlcbiAgICBpZiAodGhpcy4jZWxlbWVudD8ucGFyZW50Tm9kZSkge1xuICAgICAgdGhpcy4jZWxlbWVudC5wYXJlbnROb2RlLnJlbW92ZUNoaWxkKHRoaXMuI2VsZW1lbnQpO1xuICAgIH1cbiAgICB0aGlzLiNjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuI2NoaWxkcmVuID0gW107XG5cbiAgICBpZiAodGhpcy4jcGFyZW50Py5jaGlsZHJlbikge1xuICAgICAgY29uc3QgaW5kZXggPSB0aGlzLiNwYXJlbnQuY2hpbGRyZW4uaW5kZXhPZih0aGlzKTtcbiAgICAgIGlmIChpbmRleCAhPT0gLTEpIHRoaXMuI3BhcmVudC5jaGlsZHJlbi5zcGxpY2UoaW5kZXgsIDEpO1xuICAgIH1cblxuICAgIHRoaXMuI3BhcmVudCA9IG51bGw7XG4gICAgdGhpcy4jZWxlbWVudCA9IG51bGw7XG4gIH1cblxuICAvLyA9PT0gVklTSUJJTElUWSA9PT1cblxuICBzaG93KCkge1xuICAgIHRoaXMucmVtb3ZlQ2xhc3NlcygnaGlkZGVuJyk7XG4gICAgdGhpcy5zZXRDbGFzc2VzKCd2aXNpYmxlJyk7XG4gIH1cblxuICBoaWRlKCkge1xuICAgIHRoaXMucmVtb3ZlQ2xhc3NlcygndmlzaWJsZScpO1xuICAgIHRoaXMuc2V0Q2xhc3NlcygnaGlkZGVuJyk7XG4gIH1cblxuICB0b2dnbGUoKSB7XG4gICAgaWYgKHRoaXMuZWxlbWVudC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICB0aGlzLnNob3coKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5oaWRlKCk7XG4gICAgfVxuICB9XG5cbiAgLy8gPT09IFVUSUxTID09PVxuICAjbm9ybWFsaXplQXJyYXkodmFsdWUpIHtcbiAgICByZXR1cm4gQXJyYXkuaXNBcnJheSh2YWx1ZSkgPyB2YWx1ZSA6IFt2YWx1ZV07XG4gIH1cbn1cbiIsImV4cG9ydCBkZWZhdWx0IGNsYXNzIFN0b3JlIHtcbiAgI3N0YXRlO1xuICAjbGlzdGVuZXJzID0gbmV3IFNldCgpO1xuXG4gIGNvbnN0cnVjdG9yKGluaXRpYWxTdGF0ZSA9IHt9KSB7XG4gICAgdGhpcy4jc3RhdGUgPSBzdHJ1Y3R1cmVkQ2xvbmUoaW5pdGlhbFN0YXRlKTtcbiAgfVxuXG4gIGdldFN0YXRlKCkge1xuICAgIHJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUodGhpcy4jc3RhdGUpO1xuICB9XG5cbiAgc2V0U3RhdGUocGFydGlhbFN0YXRlLCBzaWduYWwgPSB7fSkge1xuICAgIHRoaXMuI3N0YXRlID0geyAuLi50aGlzLiNzdGF0ZSwgLi4uc3RydWN0dXJlZENsb25lKHBhcnRpYWxTdGF0ZSkgfTtcbiAgICB0aGlzLiNub3RpZnkoc2lnbmFsKTtcbiAgfVxuXG4gIHN1YnNjcmliZShsaXN0ZW5lcnMpIHtcbiAgICByZXR1cm4gbGlzdGVuZXJzLm1hcCgobGlzdGVuZXIpID0+IHtcbiAgICAgIGNvbnN0IHNpZ25hbCA9IHt9O1xuICAgICAgdGhpcy4jbGlzdGVuZXJzLmFkZChsaXN0ZW5lcik7XG4gICAgICBsaXN0ZW5lcih0aGlzLmdldFN0YXRlKCksIHNpZ25hbCk7XG4gICAgICByZXR1cm4gKCkgPT4gdGhpcy4jbGlzdGVuZXJzLmRlbGV0ZShsaXN0ZW5lcik7XG4gICAgfSk7XG4gIH1cblxuICAvLyAjbm90aWZ5KHNpZ25hbCkge1xuICAvLyAgIGZvciAoY29uc3QgbGlzdGVuZXIgb2YgdGhpcy4jbGlzdGVuZXJzKSB7XG4gIC8vICAgICB0cnkge1xuICAvLyAgICAgICBsaXN0ZW5lcih0aGlzLmdldFN0YXRlKCksIHNpZ25hbCk7XG4gIC8vICAgICB9IGNhdGNoIChlcnIpIHtcbiAgLy8gICAgICAgdGhyb3cgbmV3IEVycm9yKGVycik7XG4gIC8vICAgICB9XG4gIC8vICAgfVxuICAvLyB9XG5cbiAgI25vdGlmeShzaWduYWwpIHtcbiAgICAvLyDQv9GA0LXQstGA0LDRidCw0LXQvCBTZXQg0LIg0LzQsNGB0YHQuNCyLCDRh9GC0L7QsdGLINC40LzQtdGC0Ywg0YHRgtCw0LHQuNC70YzQvdC+ZSDQv9C10YDQtdGH0LjRgdC70LXQvdC40LVcbiAgICBbLi4udGhpcy4jbGlzdGVuZXJzXS5mb3JFYWNoKChsaXN0ZW5lcikgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgbGlzdGVuZXIodGhpcy5nZXRTdGF0ZSgpLCBzaWduYWwpO1xuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIC8vINCy0YvQstC+0LTQuNC8INC40L3RhNC+0YDQvNCw0YbQuNGOINC+INC/0YDQvtCx0LvQtdC80L3QvtC8INGB0LvRg9GI0LDRgtC10LvQtVxuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IG5hbWUgPSBsaXN0ZW5lci5uYW1lIHx8IGxpc3RlbmVyLnRvU3RyaW5nKCkuc2xpY2UoMCwgMTIwKTtcbiAgICAgICAgICBjb25zb2xlLmVycm9yKFxuICAgICAgICAgICAgJ1N0b3JlIGxpc3RlbmVyIGVycm9yIGluOicsXG4gICAgICAgICAgICBuYW1lLFxuICAgICAgICAgICAgJ1xcbnNpZ25hbDonLFxuICAgICAgICAgICAgc2lnbmFsLFxuICAgICAgICAgICAgJ1xcbmVycm9yOicsXG4gICAgICAgICAgICBlcnJcbiAgICAgICAgICApO1xuICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICBjb25zb2xlLmVycm9yKFxuICAgICAgICAgICAgJ1N0b3JlIGxpc3RlbmVyIGVycm9yIChjb3VsZCBub3Qgc3RyaW5naWZ5IGxpc3RlbmVyKS4nLFxuICAgICAgICAgICAgZXJyXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuICB9XG59XG4iLCJpbXBvcnQgU3RvcmUgZnJvbSAnLi9TdG9yZSc7XG5cbmNvbnN0IGluaXRpYWwgPSB7XG4gIGdhbWVNb2RlOiAnQ0xBU1NJQycsXG4gIHNjcmVlbjogJ1NUQVJUJyxcbiAgcHJldlNjcmVlbjogJ1NUQVJUJyxcbiAgaGFzU2F2ZTogZmFsc2UsXG4gIHRpbWU6IDAsXG4gIHNvdW5kOiAnT04nLFxuICB0aGVtZTogJ0xJR0hUJyxcblxuICBncmlkOiBbXSxcbiAgc2NvcmU6IDAsXG5cbiAgYWRkTnVtc0xpbWl0OiAxMCxcbiAgYWRkTnVtc1VzZWQ6IDAsXG5cbiAgZXJhc2VyOiAnT0ZGJyxcbiAgZXJhc2VyTGltaXQ6IDUsXG4gIGVyYXNlclVzZWQ6IDAsXG59O1xuXG5jb25zdCBhcHBTdG9yZSA9IG5ldyBTdG9yZShpbml0aWFsKTtcbmV4cG9ydCBkZWZhdWx0IGFwcFN0b3JlO1xuIiwiaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4vYXBwU3RvcmUnO1xuaW1wb3J0IHsgYXBwUmVkdWNlciB9IGZyb20gJy4vcmVkdWNlcic7XG4vLyDQtNC+0LHRgNGL0Lkg0LLQtdGH0LXRgCwg0Y8g0LTQuNGB0L/QtdGC0YfQtdGALCDQtNC10YDQttC40YLQtSDQvtCx0YrQtdC60YIg0YEg0YLQuNC/0L7QvCDQtNC10LnRgdGC0LLQuNGPXG5leHBvcnQgZnVuY3Rpb24gZGlzcGF0Y2goc2lnbmFsKSB7XG4gIC8vIHsgdHlwZTogJ1NIT1dfQVBQJyB9XG4gIGNvbnN0IG5ld1N0YXRlID0gYXBwUmVkdWNlcihhcHBTdG9yZS5nZXRTdGF0ZSgpLCBzaWduYWwpOyAvLyDQstGL0LfQvtCyINGA0LXQtNGO0YHQtdGA0LAg0YEg0YLQtdC60YPRidC40Lwg0YHQvtGB0YLQvtGP0L3QuNC10Lwg0Lgg0L7QsdGK0LXQutGC0L7QvCDRgtC40L/QsCDQtNC10LnRgdGC0LLQuNGPXG4gIC8vINGA0LXQtNGO0YHQtdGAINC60L7Qu9C00YPQtdGCIC0+INGB0LzQvtGA0YLQuCDRgNC10LTRjtGB0LXRgFxuXG4gIGFwcFN0b3JlLnNldFN0YXRlKG5ld1N0YXRlLCBzaWduYWwpOyAvLyDQv9GA0LjRgdCy0LDQuNCy0LDQtdGCINC90L7QstGL0Lkg0L7QsdGK0LXQutGCINGB0L7RgdGC0L7Rj9C90LxcbiAgLy/QtNCw0LvQtdC1INC/0YDQvtC40YHRhdC+0LTQuNGCINC+0L/QvtCy0LXRidC10L3QuNC1INC/0L7QtNC/0LjRgdC+0YLRi1xuICAvLyDRgdC70L7QttC90LDQsNCw0LDQsNCwXG59XG4iLCJleHBvcnQgZnVuY3Rpb24gYXBwUmVkdWNlcihzdGF0ZSwgc2lnbmFsKSB7XG4gIGNvbnN0IHsgdHlwZSB9ID0gc2lnbmFsO1xuXG4gIC8vINCh0LzQtdC90LAg0Y3QutGA0LDQvdCwXG4gIGlmICh0eXBlLnN0YXJ0c1dpdGgoJ3NjcmVlbl8nKSkge1xuICAgIGNvbnN0IG5ld1N0YXRlID0ge1xuICAgICAgLi4uc3RhdGUsXG4gICAgICBwcmV2U2NyZWVuOiBzdGF0ZS5zY3JlZW4sXG4gICAgICBzY3JlZW46IHR5cGUuc3BsaXQoJ18nKS5hdCgtMSksXG4gICAgfTtcblxuICAgIHJldHVybiBuZXdTdGF0ZTtcbiAgfVxuXG4gIHN3aXRjaCAodHlwZSkge1xuICAgIC8vINCh0LzQtdC90LAg0YDQtdC20LjQvNCwINC40LPRgNGLIOKAlCDRgtC10L/QtdGA0Ywg0YLQsNC60LbQtSDQvtCx0L3Rg9C70Y/QtdC8INCz0YDQuNC0XG4gICAgY2FzZSAnZ2FtZU1vZGVfQ0xBU1NJQyc6XG4gICAgY2FzZSAnZ2FtZU1vZGVfUkFORE9NJzpcbiAgICBjYXNlICdnYW1lTW9kZV9DSEFPVElDJzpcbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICBnYW1lTW9kZTogdHlwZS5zcGxpdCgnXycpWzFdLCAvLyAnQ0xBU1NJQycsICdSQU5ET00nLCAnQ0hBT1RJQydcbiAgICAgICAgZ3JpZDogW10sIC8vINGB0LHRgNC+0YEg0LPRgNC40LTQsCDQv9GA0Lgg0YHQvNC10L3QtSDRgNC10LbQuNC80LBcbiAgICAgIH07XG5cbiAgICBjYXNlICd0aW1lcl9USUNLJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCB0aW1lOiBzdGF0ZS50aW1lICsgMSB9O1xuICAgIGNhc2UgJ3RpbWVyX1JFU0VUJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCB0aW1lOiAwIH07XG4gICAgY2FzZSAnc2NvcmVfUkVTRVQnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHNjb3JlOiAwIH07XG4gICAgY2FzZSAnYWRkTnVtc19SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgYWRkTnVtc1VzZWQ6IDAgfTtcbiAgICBjYXNlICdncmlkX1JFU0VUJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBncmlkOiBbXSB9O1xuICAgIGNhc2UgJ3NvdW5kX1RPR0dMRSc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgc291bmQ6IHN0YXRlLnNvdW5kID09PSAnT04nID8gJ09GRicgOiAnT04nIH07XG4gICAgY2FzZSAnZXJhc2VyX1RPR0dMRSc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgZXJhc2VyOiBzdGF0ZS5lcmFzZXIgPT09ICdPTicgPyAnT0ZGJyA6ICdPTicgfTtcbiAgICBjYXNlICd0aGVtZV9UT0dHTEUnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHRoZW1lOiBzdGF0ZS50aGVtZSA9PT0gJ0xJR0hUJyA/ICdEQVJLJyA6ICdMSUdIVCcgfTtcbiAgICBjYXNlICdncmlkX1VQREFURSc6XG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgZ3JpZDogWy4uLnNpZ25hbC5ncmlkXSxcbiAgICAgICAgYWRkTnVtc1VzZWQ6IHNpZ25hbC5hZGROdW1zVXNlZCA/PyBzdGF0ZS5hZGROdW1zVXNlZCxcbiAgICAgIH07XG4gICAgY2FzZSAndXBkYXRlX0dBTUVTVEFURSc6XG4gICAgICByZXR1cm4gc3RydWN0dXJlZENsb25lKHNpZ25hbC5uZXdTdGF0ZSk7XG4gICAgY2FzZSAnRVJBU0VSX1VTRSc6XG4gICAgICBpZiAoc3RhdGUuZXJhc2VyVXNlZCA+PSBzdGF0ZS5lcmFzZXJMaW1pdCkgcmV0dXJuIHN0YXRlOyAvLyDQu9C40LzQuNGCINC00L7RgdGC0LjQs9C90YPRglxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIGVyYXNlclVzZWQ6IHN0YXRlLmVyYXNlclVzZWQgKyAxLFxuICAgICAgfTtcblxuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gc3RhdGU7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IHt9OyIsImltcG9ydCB7IGNvbnN0YW50cyB9IGZyb20gJ0AvY29uc3RhbnRzL2dhbWVDb25zdGFudHMnO1xuaW1wb3J0IGdldFJhbmRvbUludCBmcm9tICdAL3V0aWxzL2dldFJhbmRvbUludCc7XG5pbXBvcnQgc2h1ZmZsZUFycmF5IGZyb20gJ0AvdXRpbHMvc2h1ZmZsZUFycmF5JztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBjcmVhdGVHcmlkKCkge1xuICBjb25zdCB7IGdhbWVNb2RlIH0gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICBjb25zdCBiYXNlID0gY29uc3RhbnRzLmNsYXNzaWNHcmlkO1xuICBjb25zdCBhcnIgPSB7XG4gICAgQ0xBU1NJQzogYmFzZSxcbiAgICBSQU5ET006IHNodWZmbGVBcnJheShiYXNlKSxcbiAgICBDSEFPVElDOiBBcnJheS5mcm9tKHsgbGVuZ3RoOiAyNyB9LCAoKSA9PiBnZXRSYW5kb21JbnQoMSwgOSkpLFxuICB9W2dhbWVNb2RlXTtcblxuICByZXR1cm4gYXJyLm1hcCgodmFsdWUsIGlkKSA9PiAoeyBpZCwgdmFsdWUsIHNlbGVjdGVkOiBmYWxzZSwgYWN0aXZlOiB0cnVlIH0pKTtcbn1cbiIsImltcG9ydCBzZWxlY3RTb3VuZCBmcm9tICcuLi9hc3NldHMvc291bmRzL3NlbGVjdC5tcDMnO1xuaW1wb3J0IGRlc2VsZWN0U291bmQgZnJvbSAnLi4vYXNzZXRzL3NvdW5kcy9kZXNlbGVjdC5tcDMnO1xuaW1wb3J0IHN1Y2Nlc3NTb3VuZCBmcm9tICcuLi9hc3NldHMvc291bmRzL3N1Y2Nlc3MubXAzJztcblxuLy8gY2VsbFN0YXRlID0geyBpZCwgdmFsdWUsIHNlbGVjdGVkOiBmYWxzZSwgYWN0aXZlOiB0cnVlIH1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gZ2FtZUxvZ2ljKGV2ZW50LCBhcHBTdG9yZUNvcHkpIHtcbiAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZUNvcHk7XG4gIGNvbnN0IGNlbGwgPSBldmVudC50YXJnZXQ7XG4gIGNvbnN0IGNlbGxJZCA9IGNlbGw/LmRhdGFzZXQ/LmlkO1xuICBpZiAoY2VsbElkID09IG51bGwpIHJldHVybiBzdGF0ZTtcblxuICBjb25zdCBjZWxsU3RhdGUgPSBzdGF0ZS5ncmlkLmZpbmQoKGUpID0+IFN0cmluZyhjZWxsSWQpID09PSBTdHJpbmcoZS5pZCkpO1xuICBpZiAoIWNlbGxTdGF0ZSkgcmV0dXJuIHN0YXRlO1xuXG4gIGNoZWNrU2VsZWN0aW9uKHN0YXRlLCBjZWxsLCBjZWxsU3RhdGUpO1xuXG4gIHJldHVybiBzdGF0ZTtcbn1cblxuZnVuY3Rpb24gY2hlY2tTZWxlY3Rpb24oc3RhdGUsIGNlbGwsIGNlbGxTdGF0ZSkge1xuICBjb25zdCBpc0ZpcnN0U2VsZWN0aW9uID0gIXN0YXRlLmdyaWQuc29tZSgoZSkgPT4gZS5zZWxlY3RlZCk7XG4gIGlmIChpc0ZpcnN0U2VsZWN0aW9uIHx8IGNlbGxTdGF0ZS5zZWxlY3RlZCkge1xuICAgIGNlbGxTdGF0ZS5zZWxlY3RlZFxuICAgICAgPyBkZXNlbGVjdENlbGwoc3RhdGUsIGNlbGxTdGF0ZSlcbiAgICAgIDogc2VsZWN0Q2VsbChzdGF0ZSwgY2VsbFN0YXRlKTtcbiAgfSBlbHNlIHtcbiAgICBjaGVja01hdGNoZXMoc3RhdGUsIGNlbGwsIGNlbGxTdGF0ZSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gc2VsZWN0Q2VsbChzdGF0ZSwgY2VsbFN0YXRlKSB7XG4gIGNlbGxTdGF0ZS5zZWxlY3RlZCA9IHRydWU7XG4gIGlmIChzdGF0ZS5zb3VuZCA9PT0gJ09OJykge1xuICAgIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvKHNlbGVjdFNvdW5kKTtcbiAgICBhdWRpb1xuICAgICAgLnBsYXkoKVxuICAgICAgLmNhdGNoKChlcnIpID0+IGNvbnNvbGUuZXJyb3IoJ9Ce0YjQuNCx0LrQsCDQv9GA0Lgg0LLQvtGB0L/RgNC+0LjQt9Cy0LXQtNC10L3QuNC4INC30LLRg9C60LA6JywgZXJyKSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gZGVzZWxlY3RDZWxsKHN0YXRlLCBjZWxsU3RhdGUpIHtcbiAgY2VsbFN0YXRlLnNlbGVjdGVkID0gZmFsc2U7XG4gIGlmIChzdGF0ZS5zb3VuZCA9PT0gJ09OJykge1xuICAgIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvKGRlc2VsZWN0U291bmQpO1xuICAgIGF1ZGlvXG4gICAgICAucGxheSgpXG4gICAgICAuY2F0Y2goKGVycikgPT4gY29uc29sZS5lcnJvcign0J7RiNC40LHQutCwINC/0YDQuCDQstC+0YHQv9GA0L7QuNC30LLQtdC00LXQvdC40Lgg0LfQstGD0LrQsDonLCBlcnIpKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBjaGVja01hdGNoZXMoc3RhdGUsIGNlbGwsIGNlbGxTdGF0ZSkge1xuICAvLyDQndCw0YXQvtC00LjQvCDQv9C10YDQstGD0Y4g0LLRi9C00LXQu9C10L3QvdGD0Y4g0LrQu9C10YLQutGDXG4gIGNvbnN0IGZpcnN0Q2VsbFN0YXRlID0gc3RhdGUuZ3JpZC5maW5kKChjKSA9PiBjLnNlbGVjdGVkICYmIGMgIT09IGNlbGxTdGF0ZSk7XG4gIGlmICghZmlyc3RDZWxsU3RhdGUpIHJldHVybjsgLy8g0LXRgdC70Lgg0Y3RgtC+INC/0LXRgNCy0LDRjyDQutC70LXRgtC60LAg4oCUINCy0YvRhdC+0LTQuNC8XG4gIGNvbnN0IHNlY29uZENlbGxTdGF0ZSA9IGNlbGxTdGF0ZTsgLy8g0LLRgtC+0YDQsNGPINC60LvQtdGC0LrQsFxuXG4gIGNvbnN0IGZpcnN0SW5kZXggPSBzdGF0ZS5ncmlkLmluZGV4T2YoZmlyc3RDZWxsU3RhdGUpO1xuICBjb25zdCBzZWNvbmRJbmRleCA9IHN0YXRlLmdyaWQuaW5kZXhPZihzZWNvbmRDZWxsU3RhdGUpO1xuXG4gIC8vINCX0LDRidC40YLQsDog0LXRgdC70Lgg0LrRgtC+LdGC0L4g0LrQu9C40LrQsNC10YIg0L/QviDQv9GD0YHRgtC+0Lkg0LrQu9C10YLQutC1IOKAlCDQvtGC0LzQtdC90Y/QtdC8XG4gIGlmIChmaXJzdENlbGxTdGF0ZS52YWx1ZSA9PT0gJycgfHwgc2Vjb25kQ2VsbFN0YXRlLnZhbHVlID09PSAnJykge1xuICAgIGZpcnN0Q2VsbFN0YXRlLnNlbGVjdGVkID0gZmFsc2U7XG4gICAgc2Vjb25kQ2VsbFN0YXRlLnNlbGVjdGVkID0gZmFsc2U7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgY29uc3QgZmlyc3RWYWx1ZSA9IGZpcnN0Q2VsbFN0YXRlLnZhbHVlO1xuICBjb25zdCBzZWNvbmRWYWx1ZSA9IHNlY29uZENlbGxTdGF0ZS52YWx1ZTtcblxuICBjb25zdCBjb2xzID0gOTsgLy8g0YjQuNGA0LjQvdCwINCz0YDQuNC00LBcblxuICAvLyDQkdGL0YHRgtGA0LDRjyDQv9GA0L7QstC10YDQutCwINGB0L7RgdC10LTRgdGC0LLQsCAo0LPQvtGA0LjQt9C+0L3RgtCw0LvRjC/QstC10YDRgtC40LrQsNC70Ywv0LPRgNCw0L3QuNGG0LAg0YHRgtGA0L7QuilcbiAgY29uc3QgaXNBZGphY2VudCA9XG4gICAgTWF0aC5hYnMoZmlyc3RJbmRleCAtIHNlY29uZEluZGV4KSA9PT0gMSB8fCAvLyDQs9C+0YDQuNC30L7QvdGC0LDQu9GMICjQstC60LvRjtGH0LDRjyBsYXN0LT5maXJzdCBuZXh0IHJvdywg0L/QvtGC0L7QvNGDINGH0YLQviBkaWZmPTEg0L/QvtC60YDRi9Cy0LDQtdGCINGN0YLQvilcbiAgICBNYXRoLmFicyhmaXJzdEluZGV4IC0gc2Vjb25kSW5kZXgpID09PSBjb2xzOyAvLyDQstC10YDRgtC40LrQsNC70YxcblxuICAvLyDQn9GA0L7QstC10YDRj9C10Lwg0L3QsNC70LjRh9C40LUg0L/Rg9GC0Lgg0YfQtdGA0LXQtyDQv9GD0YHRgtGL0LUg0LrQu9C10YLQutC4ICjQstC60LvRjtGH0LDRjyDQv9C10YDQtdGF0L7QtNGLINGH0LXRgNC10Lcg0LPRgNCw0L3QuNGG0YMg0YHRgtGA0L7QuilcbiAgY29uc3QgcGF0aENsZWFyID1cbiAgICBpc0FkamFjZW50IHx8IGlzUGF0aENsZWFyKHN0YXRlLmdyaWQsIGZpcnN0SW5kZXgsIHNlY29uZEluZGV4LCBjb2xzKTtcblxuICAvLyDQn9GA0L7QstC10YDQutCwINGB0L7QvtGC0LLQtdGC0YHRgtCy0LjRjyDQt9C90LDRh9C10L3QuNC5Li4uXG4gIGNvbnN0IGlzVmFsaWRQYWlyID1cbiAgICBmaXJzdFZhbHVlID09PSBzZWNvbmRWYWx1ZSB8fCAvLyDQvtC00LjQvdCw0LrQvtCy0YvQtSA9PT1cbiAgICBmaXJzdFZhbHVlICsgc2Vjb25kVmFsdWUgPT09IDEwIHx8IC8vINGB0YPQvNC80LAgMTBcbiAgICAoZmlyc3RWYWx1ZSA9PT0gNSAmJiBzZWNvbmRWYWx1ZSA9PT0gNSk7IC8vINC00LLQvtC50L3QsNGPINC/0Y/RgtGR0YDQutCwINCx0L7QvdGD0YFcblxuICBpZiAocGF0aENsZWFyICYmIGlzVmFsaWRQYWlyKSB7XG4gICAgLy8g0KPQsdC40YDQsNC10Lwg0YfQuNGB0LvQsCDQuNC3INCz0YDQuNC00LBcbiAgICBmaXJzdENlbGxTdGF0ZS52YWx1ZSA9ICcnO1xuICAgIHNlY29uZENlbGxTdGF0ZS52YWx1ZSA9ICcnO1xuICAgIGZpcnN0Q2VsbFN0YXRlLnNlbGVjdGVkID0gZmFsc2U7XG4gICAgc2Vjb25kQ2VsbFN0YXRlLnNlbGVjdGVkID0gZmFsc2U7XG4gICAgZmlyc3RDZWxsU3RhdGUuYWN0aXZlID0gZmFsc2U7XG4gICAgc2Vjb25kQ2VsbFN0YXRlLmFjdGl2ZSA9IGZhbHNlO1xuXG4gICAgLy8g0J3QsNGH0LjRgdC70LXQvdC40LUg0L7Rh9C60L7QslxuICAgIGlmIChmaXJzdFZhbHVlID09PSA1ICYmIHNlY29uZFZhbHVlID09PSA1KSB7XG4gICAgICBzdGF0ZS5zY29yZSArPSAzO1xuICAgIH0gZWxzZSBpZiAoZmlyc3RWYWx1ZSArIHNlY29uZFZhbHVlID09PSAxMCkge1xuICAgICAgc3RhdGUuc2NvcmUgKz0gMjtcbiAgICB9IGVsc2Uge1xuICAgICAgc3RhdGUuc2NvcmUgKz0gMTtcbiAgICB9XG5cbiAgICBpZiAoc3RhdGUuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvKHN1Y2Nlc3NTb3VuZCk7XG4gICAgICBhdWRpby5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICAvLyDQndC10LLQsNC70LjQtNC90LDRjyDQv9Cw0YDQsCDigJQg0YHQvdC40LzQsNC10Lwg0LLRi9C00LXQu9C10L3QuNC1XG4gICAgZmlyc3RDZWxsU3RhdGUuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgICBzZWNvbmRDZWxsU3RhdGUuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgICBpZiAoc3RhdGUuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvKGRlc2VsZWN0U291bmQpO1xuICAgICAgYXVkaW8ucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9XG4gIH1cbn1cblxuLyoqXG4gKiDQn9GA0L7QstC10YDRj9C10YIsINGB0YPRidC10YHRgtCy0YPQtdGCINC70Lgg0L/Rg9GC0Ywg0L/QviA0LdC90LDQv9GA0LDQstC70LXQvdC40Y/QvCDQvNC10LbQtNGDIHN0YXJ0SWR4INC4IGVuZElkeCxcbiAqINC/0YDQvtGF0L7QtNGP0YnQuNC5INGC0L7Qu9GM0LrQviDRh9C10YDQtdC3INC/0YPRgdGC0YvQtSDQutC70LXRgtC60LggKHZhbHVlID09PSAnJykuXG4gKiDQoNCw0LfRgNC10YjQsNC10YIg0L/QtdGA0LXRhdC+0LQg0YfQtdGA0LXQtyDQs9GA0LDQvdC40YbRgyDRgdGC0YDQvtC6OiDQv9C+0YHQu9C10LTQvdC40Lkg0YHRgtC+0LvQsdC10YYgLT4g0L/QtdGA0LLRi9C5INGB0LvQtdC00YPRjtGJ0LXQuSDRgdGC0YDQvtC60LguXG4gKlxuICogQHBhcmFtIHtBcnJheX0gZ3JpZCAtINC80LDRgdGB0LjQsiDQutC70LXRgtC+0LogeyBpZCwgdmFsdWUsIC4uLiB9XG4gKiBAcGFyYW0ge251bWJlcn0gc3RhcnRJZHhcbiAqIEBwYXJhbSB7bnVtYmVyfSBlbmRJZHhcbiAqIEBwYXJhbSB7bnVtYmVyfSBjb2xzIC0g0YjQuNGA0LjQvdCwINCz0YDQuNC00LAgKNC60L7Quy3QstC+INC60L7Qu9C+0L3QvtC6KVxuICogQHJldHVybnMge2Jvb2xlYW59XG4gKi9cbmZ1bmN0aW9uIGlzUGF0aENsZWFyKGdyaWQsIHN0YXJ0SWR4LCBlbmRJZHgsIGNvbHMpIHtcbiAgaWYgKHN0YXJ0SWR4ID09PSBlbmRJZHgpIHJldHVybiB0cnVlO1xuXG4gIGNvbnN0IG4gPSBncmlkLmxlbmd0aDtcbiAgY29uc3QgdmlzaXRlZCA9IG5ldyBBcnJheShuKS5maWxsKGZhbHNlKTtcbiAgY29uc3QgcXVldWUgPSBbc3RhcnRJZHhdO1xuICB2aXNpdGVkW3N0YXJ0SWR4XSA9IHRydWU7XG5cbiAgd2hpbGUgKHF1ZXVlLmxlbmd0aCkge1xuICAgIGNvbnN0IGlkeCA9IHF1ZXVlLnNoaWZ0KCk7XG5cbiAgICAvLyDRgdC+0LHRgNCw0YLRjCDRgdC+0YHQtdC00LXQuSAoNCDQvdCw0L/RgNCw0LLQu9C10L3QuNGPKVxuICAgIGNvbnN0IG5laWdoYm9ycyA9IFtdO1xuXG4gICAgLy8gbGVmdFxuICAgIGlmIChpZHggJSBjb2xzICE9PSAwKSBuZWlnaGJvcnMucHVzaChpZHggLSAxKTtcbiAgICAvLyByaWdodFxuICAgIGlmIChpZHggJSBjb2xzICE9PSBjb2xzIC0gMSkgbmVpZ2hib3JzLnB1c2goaWR4ICsgMSk7XG4gICAgLy8gdXBcbiAgICBpZiAoaWR4IC0gY29scyA+PSAwKSBuZWlnaGJvcnMucHVzaChpZHggLSBjb2xzKTtcbiAgICAvLyBkb3duXG4gICAgaWYgKGlkeCArIGNvbHMgPCBuKSBuZWlnaGJvcnMucHVzaChpZHggKyBjb2xzKTtcblxuICAgIC8vINC/0LXRgNC10YXQvtC0INGH0LXRgNC10Lcg0LPRgNCw0L3QuNGG0YMg0YHRgtGA0L7QuiAobGFzdCAtPiBmaXJzdCBuZXh0IHJvdykg0Lgg0L7QsdGA0LDRgtC90L4gKGZpcnN0IC0+IGxhc3QgcHJldiByb3cpXG4gICAgLy8g0L/RgNCw0LLQuNC70L46INGA0LDQt9GA0LXRiNC10L3QviDRgdC+0LXQtNC40L3QtdC90LjQtSDQv9C+0YHQu9C10LTQvdC10Lkg0Y/Rh9C10LnQutC4INGB0YLRgNC+0LrQuCDRgSDQv9C10YDQstC+0Lkg0LIg0YHQu9C10LTRg9GO0YnQtdC5INGB0YLRgNC+0LrQtVxuICAgIGlmIChpZHggJSBjb2xzID09PSBjb2xzIC0gMSAmJiBpZHggKyAxIDwgbikge1xuICAgICAgbmVpZ2hib3JzLnB1c2goaWR4ICsgMSk7XG4gICAgfVxuICAgIGlmIChpZHggJSBjb2xzID09PSAwICYmIGlkeCAtIDEgPj0gMCkge1xuICAgICAgbmVpZ2hib3JzLnB1c2goaWR4IC0gMSk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBuYiBvZiBuZWlnaGJvcnMpIHtcbiAgICAgIGlmIChuYiA8IDAgfHwgbmIgPj0gbikgY29udGludWU7XG4gICAgICBpZiAodmlzaXRlZFtuYl0pIGNvbnRpbnVlO1xuXG4gICAgICAvLyDQvdCw0Lwg0YDQsNC30YDQtdGI0LXQvdC+INC/0YDQvtC50YLQuCDRh9C10YDQtdC3INC/0YPRgdGC0YPRjiDQutC70LXRgtC60YMgKHZhbHVlID09PSAnJykuXG4gICAgICAvLyDQndC+INC90YPQttC90L4g0L/QvtC30LLQvtC70LjRgtGMINC00L7QsdGA0LDRgtGM0YHRjyDQuCDQtNC+INC60L7QvdC10YfQvdC+0Lkg0L3QtdC/0YPRgdGC0L7QuSDQutC70LXRgtC60LggKGVuZElkeCkuXG4gICAgICBjb25zdCBpc0VtcHR5ID1cbiAgICAgICAgZ3JpZFtuYl0/LnZhbHVlID09PSAnJyB8fFxuICAgICAgICBncmlkW25iXT8udmFsdWUgPT09IG51bGwgfHxcbiAgICAgICAgZ3JpZFtuYl0gPT09IHVuZGVmaW5lZDtcbiAgICAgIGNvbnN0IGlzRW5kID0gbmIgPT09IGVuZElkeDtcblxuICAgICAgaWYgKGlzRW5kIHx8IGlzRW1wdHkpIHtcbiAgICAgICAgaWYgKG5iID09PSBlbmRJZHgpIHJldHVybiB0cnVlOyAvLyDQvdCw0YjQu9C4INC/0YPRgtGMINC00L4g0YbQtdC70LhcbiAgICAgICAgdmlzaXRlZFtuYl0gPSB0cnVlO1xuICAgICAgICBxdWV1ZS5wdXNoKG5iKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gZmFsc2U7XG59XG4iLCIvKipcbiAqINCS0L7Qt9Cy0YDQsNGJ0LDQtdGCINGB0LvRg9GH0LDQudC90L7QtSDRhtC10LvQvtC1INGH0LjRgdC70L4g0LIg0LTQuNCw0L/QsNC30L7QvdC1IFttaW4sIG1heF0g0LLQutC70Y7Rh9C40YLQtdC70YzQvdC+LlxuICogQHBhcmFtIHtudW1iZXJ9IG1pbiAtINCd0LjQttC90Y/RjyDQs9GA0LDQvdC40YbQsCAo0LLQutC70Y7Rh9C40YLQtdC70YzQvdC+KVxuICogQHBhcmFtIHtudW1iZXJ9IG1heCAtINCS0LXRgNGF0L3Rj9GPINCz0YDQsNC90LjRhtCwICjQstC60LvRjtGH0LjRgtC10LvRjNC90L4pXG4gKiBAcmV0dXJucyB7bnVtYmVyfSDQodC70YPRh9Cw0LnQvdC+0LUg0YbQtdC70L7QtSDRh9C40YHQu9C+XG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGdldFJhbmRvbUludChtaW4sIG1heCkge1xuICBjb25zdCBsb3dlciA9IE1hdGguY2VpbChtaW4pO1xuICBjb25zdCB1cHBlciA9IE1hdGguZmxvb3IobWF4KTtcbiAgcmV0dXJuIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqICh1cHBlciAtIGxvd2VyICsgMSkpICsgbG93ZXI7XG59XG4iLCIvKipcbiAqINCf0LXRgNC10LzQtdGI0LjQstCw0LXRgiDQvNCw0YHRgdC40LIg0L/QviDQsNC70LPQvtGA0LjRgtC80YMg0KTQuNGI0LXRgNCw4oCT0JnQtdGC0YHQsC5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gc2h1ZmZsZUFycmF5KGFycmF5KSB7XG4gIGNvbnN0IHJlc3VsdCA9IFsuLi5hcnJheV07XG4gIGZvciAobGV0IGkgPSByZXN1bHQubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuICAgIGNvbnN0IGogPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAoaSArIDEpKTtcbiAgICBbcmVzdWx0W2ldLCByZXN1bHRbal1dID0gW3Jlc3VsdFtqXSwgcmVzdWx0W2ldXTtcbiAgfVxuICByZXR1cm4gcmVzdWx0O1xufVxuIiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18uZyA9IChmdW5jdGlvbigpIHtcblx0aWYgKHR5cGVvZiBnbG9iYWxUaGlzID09PSAnb2JqZWN0JykgcmV0dXJuIGdsb2JhbFRoaXM7XG5cdHRyeSB7XG5cdFx0cmV0dXJuIHRoaXMgfHwgbmV3IEZ1bmN0aW9uKCdyZXR1cm4gdGhpcycpKCk7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHRpZiAodHlwZW9mIHdpbmRvdyA9PT0gJ29iamVjdCcpIHJldHVybiB3aW5kb3c7XG5cdH1cbn0pKCk7IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsInZhciBzY3JpcHRVcmw7XG5pZiAoX193ZWJwYWNrX3JlcXVpcmVfXy5nLmltcG9ydFNjcmlwdHMpIHNjcmlwdFVybCA9IF9fd2VicGFja19yZXF1aXJlX18uZy5sb2NhdGlvbiArIFwiXCI7XG52YXIgZG9jdW1lbnQgPSBfX3dlYnBhY2tfcmVxdWlyZV9fLmcuZG9jdW1lbnQ7XG5pZiAoIXNjcmlwdFVybCAmJiBkb2N1bWVudCkge1xuXHRpZiAoZG9jdW1lbnQuY3VycmVudFNjcmlwdCAmJiBkb2N1bWVudC5jdXJyZW50U2NyaXB0LnRhZ05hbWUudG9VcHBlckNhc2UoKSA9PT0gJ1NDUklQVCcpXG5cdFx0c2NyaXB0VXJsID0gZG9jdW1lbnQuY3VycmVudFNjcmlwdC5zcmM7XG5cdGlmICghc2NyaXB0VXJsKSB7XG5cdFx0dmFyIHNjcmlwdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZShcInNjcmlwdFwiKTtcblx0XHRpZihzY3JpcHRzLmxlbmd0aCkge1xuXHRcdFx0dmFyIGkgPSBzY3JpcHRzLmxlbmd0aCAtIDE7XG5cdFx0XHR3aGlsZSAoaSA+IC0xICYmICghc2NyaXB0VXJsIHx8ICEvXmh0dHAocz8pOi8udGVzdChzY3JpcHRVcmwpKSkgc2NyaXB0VXJsID0gc2NyaXB0c1tpLS1dLnNyYztcblx0XHR9XG5cdH1cbn1cbi8vIFdoZW4gc3VwcG9ydGluZyBicm93c2VycyB3aGVyZSBhbiBhdXRvbWF0aWMgcHVibGljUGF0aCBpcyBub3Qgc3VwcG9ydGVkIHlvdSBtdXN0IHNwZWNpZnkgYW4gb3V0cHV0LnB1YmxpY1BhdGggbWFudWFsbHkgdmlhIGNvbmZpZ3VyYXRpb25cbi8vIG9yIHBhc3MgYW4gZW1wdHkgc3RyaW5nIChcIlwiKSBhbmQgc2V0IHRoZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB2YXJpYWJsZSBmcm9tIHlvdXIgY29kZSB0byB1c2UgeW91ciBvd24gbG9naWMuXG5pZiAoIXNjcmlwdFVybCkgdGhyb3cgbmV3IEVycm9yKFwiQXV0b21hdGljIHB1YmxpY1BhdGggaXMgbm90IHN1cHBvcnRlZCBpbiB0aGlzIGJyb3dzZXJcIik7XG5zY3JpcHRVcmwgPSBzY3JpcHRVcmwucmVwbGFjZSgvXmJsb2I6LywgXCJcIikucmVwbGFjZSgvIy4qJC8sIFwiXCIpLnJlcGxhY2UoL1xcPy4qJC8sIFwiXCIpLnJlcGxhY2UoL1xcL1teXFwvXSskLywgXCIvXCIpO1xuX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gc2NyaXB0VXJsOyIsImltcG9ydCBBcHAgZnJvbSAnQC9jb21wb25lbnRzL0FwcC9BcHAnO1xuXG5jb25zdCBhcHAgPSBuZXcgQXBwKCk7XG5kb2N1bWVudC5ib2R5LmFwcGVuZChhcHAuZWxlbWVudCk7XG5cbndpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdsb2FkJywgKCkgPT4ge1xuICBhcHAuc2hvdygpO1xufSk7XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=