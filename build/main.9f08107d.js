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

    const count =
      _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed;
    if (count == 0) this.setClasses('inactive-dark');

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].subscribe([this.handleUpdateAddNumsLimit]);
  }

  renewGrid() {
    const grid = this.addNumbers();
    const addNumsUsed =
      _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed > 0
        ? _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed + 1
        : _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed + 0;
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_3__.dispatch)({ type: 'grid_UPDATE', from: 'Add', grid, addNumsUsed });
    const count =
      _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().addNumsUsed;
    if (count == 0) this.setClasses('inactive-dark');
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

    const count =
      _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().eraserLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().eraserUsed;
    if (count == 0) this.setClasses('inactive-dark');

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
    // dispatch({
    //   type: 'ERASER_USE',
    //   from: 'Eraser',
    // });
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

  // deactivateEraser() {
  //   if (!this.root) return;
  //   const grid = this.root.findChild('GameGrid');
  //   if (!grid) return;
  //   grid.children.forEach((e) => e.removeClasses('eraser-mode-all'));

  //   this.root.removeClasses('eraser-mode-none');
  //   this.removeClasses('selected-hint');
  //   this.removeClasses('eraser-mode-all');
  // }

  handleUpdateEraseCount = (state, { from, action }) => {
    if (action !== 'UpdateEraseCount') return;
    console.log(from);

    if (!this.root) return;

    if (state.eraser === 'ON') this.activateEraser();
    else this.deactivateEraser();

    // уведомляем редюсер, что использовали ластик
    // dispatch({
    //   type: 'ERASER_USE',
    //   from: 'Eraser',
    // });

    // счётчик берём из store
    const countComponent = this.count;
    if (countComponent) {
      const count =
        _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().eraserLimit - _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().eraserUsed;
      if (count == 0) this.setClasses('inactive-dark');

      countComponent.setContent(count);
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

    this.setChildren([
      (this.count = new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'div',
        content: _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().hints,
        classes: _Hints_module__WEBPACK_IMPORTED_MODULE_3__["default"].count,
        parent: this,
      })),
    ]);

    this.unsubscribes = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].subscribe([this.handleUpdateHintsCount]);
  }

  handleUpdateHintsCount = (_, { action, from }) => {
    if (
      action === 'UpdateGrid' ||
      action === 'UpdateEraseCount' ||
      action === 'OneUpdateGrid' ||
      from === 'Add'
    ) {
      const grid = _core_appStore__WEBPACK_IMPORTED_MODULE_2__["default"].getState().grid;
      const pairs = (0,_utils_countPairs__WEBPACK_IMPORTED_MODULE_1__.countPairs)(grid);
      console.log(pairs); // оставить для проверяющих
      if (!pairs) return;
      const hints = pairs.length > 5 ? '5+' : pairs.length;
      this.count.setContent(hints);
    }
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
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
            (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
              type: 'update_GAMESTATE',
              from: 'Grid',
              action: 'UpdateGrid',
              newState,
            });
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
    (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({
      type: 'grid_UPDATE',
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
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_4__.dispatch)({ type: `eraser_RESET`, from: 'NewGameBtn' });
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
    if (from !== 'GameModeBtn') {
      // if (!from === 'GameModeBtn') {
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
    case 'eraser_RESET':
      return { ...state, eraserUsed: 0 };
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

/***/ "./src/utils/countPairs.js":
/*!*********************************!*\
  !*** ./src/utils/countPairs.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   countPairs: () => (/* binding */ countPairs)
/* harmony export */ });
function countPairs(grid) {
  const cols = 9;
  const pairs = [];
  const usedIndices = new Set();

  for (let i = 0; i < grid.length; i++) {
    if (usedIndices.has(i) || grid[i].value === '') continue;

    const currentVal = Number(grid[i].value);
    if (isNaN(currentVal)) continue;

    // Горизонталь: ищем справа
    for (let j = i + 1; j < i + cols && j < grid.length; j++) {
      if (usedIndices.has(j)) continue;
      if (grid[j].value === '') continue;

      const nextVal = Number(grid[j].value);
      if (isNaN(nextVal)) break;

      if (currentVal === nextVal || currentVal + nextVal === 10) {
        pairs.push([i, j]);
        usedIndices.add(i);
        usedIndices.add(j);
      }
      break; // после первой непустой ячейки останавливаем поиск
    }

    // Вертикаль: ищем вниз
    for (let j = i + cols; j < grid.length; j += cols) {
      if (usedIndices.has(j)) continue;
      if (grid[j].value === '') continue;

      const nextVal = Number(grid[j].value);
      if (isNaN(nextVal)) break;

      if (currentVal === nextVal || currentVal + nextVal === 10) {
        pairs.push([i, j]);
        usedIndices.add(i);
        usedIndices.add(j);
      }
      break; // после первой непустой ячейки останавливаем поиск
    }
  }

  return pairs;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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YTtBQUNsQztBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUNqSUE7QUFDQTtBQUNBLFdBQVcsUUFBUTtBQUNuQixXQUFXLFFBQVE7QUFDbkIsYUFBYSxRQUFRO0FBQ3JCO0FBQ2U7QUFDZjtBQUNBO0FBQ0E7QUFDQTs7Ozs7Ozs7Ozs7Ozs7O0FDVkE7QUFDQTtBQUNBO0FBQ2U7QUFDZjtBQUNBLGtDQUFrQyxPQUFPO0FBQ3pDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7VUNWQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBOztVQUVBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBOzs7OztXQ3RCQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLHlDQUF5Qyx3Q0FBd0M7V0FDakY7V0FDQTtXQUNBLEU7Ozs7O1dDUEE7V0FDQTtXQUNBO1dBQ0E7V0FDQSxHQUFHO1dBQ0g7V0FDQTtXQUNBLENBQUMsSTs7Ozs7V0NQRCx3Rjs7Ozs7V0NBQTtXQUNBO1dBQ0E7V0FDQSx1REFBdUQsaUJBQWlCO1dBQ3hFO1dBQ0EsZ0RBQWdELGFBQWE7V0FDN0QsRTs7Ozs7V0NOQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQSxrQzs7Ozs7Ozs7Ozs7O0FDbEJ1Qzs7QUFFdkMsZ0JBQWdCLDJEQUFHO0FBQ25COztBQUVBO0FBQ0E7QUFDQSxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvQXBwL0FwcC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9BcHAvQXBwLm1vZHVsZS5zY3NzPzZmMmEiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvQmFjay9CYWNrLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0JhY2svQmFjay5tb2R1bGUuc2Nzcz9kYWE2Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvQWRkL0FkZC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0FkZC9BZGQubW9kdWxlLnNjc3M/ZWEyMyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0Fzc2lzdFBhbmVsLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvQXNzaXN0UGFuZWwubW9kdWxlLnNjc3M/NzYwNSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0VyYXNlci9FcmFzZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9FcmFzZXIvRXJhc2VyLm1vZHVsZS5zY3NzPzAyZjUiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9IaW50cy9IaW50cy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0hpbnRzL0hpbnRzLm1vZHVsZS5zY3NzPzkyY2MiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9SZXZlcnRzL1JldmVydHMuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9SZXZlcnRzL1JldmVydHMubW9kdWxlLnNjc3M/ZjA2OSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL1NodWZmbGUvU2h1ZmZsZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL1NodWZmbGUvU2h1ZmZsZS5tb2R1bGUuc2Nzcz82YTExIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL0NvbnRpbnVlL0NvbnRpbnVlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL0NvbnRpbnVlL0NvbnRpbnVlLm1vZHVsZS5zY3NzP2MxMmQiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvQ29udHJvbFBhbmVsLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL0NvbnRyb2xQYW5lbC5tb2R1bGUuc2Nzcz9iY2QxIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1Jlc2V0L1Jlc2V0LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1Jlc2V0L1Jlc2V0Lm1vZHVsZS5zY3NzPzM3MTgiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvU2F2ZUdhbWUvU2F2ZUdhbWUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvU2F2ZUdhbWUvU2F2ZUdhbWUubW9kdWxlLnNjc3M/MDg5NCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9TZXR0aW5ncy9TZXR0aW5ncy5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9TZXR0aW5ncy9TZXR0aW5ncy5tb2R1bGUuc2Nzcz80MDVkIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vR2FtZUdyaWQvQ2VsbC9DZWxsLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vR2FtZUdyaWQvQ2VsbC9DZWxsLm1vZHVsZS5zY3NzPzk3MWEiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9HYW1lR3JpZC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVHcmlkL0dhbWVHcmlkLm1vZHVsZS5zY3NzP2E2NTIiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lU2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vR2FtZVNjcmVlbi5tb2R1bGUuc2Nzcz8wNTU3Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL0luZm9QYW5lbC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9JbmZvUGFuZWwubW9kdWxlLnNjc3M/MTM0NiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9Nb2RlL01vZGUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvTW9kZS9Nb2RlLm1vZHVsZS5zY3NzPzc0ZjUiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvU2NvcmUvU2NvcmUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvU2NvcmUvU2NvcmUubW9kdWxlLnNjc3M/ZjBhZiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9UaW1lci9UaW1lci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9UaW1lci9UaW1lci5tb2R1bGUuc2Nzcz85ODQ5Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1Jlc3VsdHNTY3JlZW4vUmVzdWx0c1NjcmVlbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9SZXN1bHRzU2NyZWVuL1Jlc3VsdHNTY3JlZW4ubW9kdWxlLnNjc3M/YWQxOSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9TZXR0aW5nc1NjcmVlbi9TZXR0aW5nc1NjcmVlbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9TZXR0aW5nc1NjcmVlbi9TZXR0aW5nc1NjcmVlbi5tb2R1bGUuc2Nzcz9iOWY4Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1N0YXJ0U2NyZWVuL1N0YXJ0U2NyZWVuLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1N0YXJ0U2NyZWVuL1N0YXJ0U2NyZWVuLm1vZHVsZS5zY3NzPzE5ZGUiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvVGl0bGUvVGl0bGUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvVGl0bGUvVGl0bGUubW9kdWxlLnNjc3M/NzFmOSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29uc3RhbnRzL2dhbWVDb25zdGFudHMuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvQmFzZUNvbXBvbmVudC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9TdG9yZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9hcHBTdG9yZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9kaXNwYXRjaGVyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL3JlZHVjZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3N0eWxlcy9nbG9iYWwuc2Nzcz84MTMyIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy91dGlscy9jb3VudFBhaXJzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy91dGlscy9jcmVhdGVHcmlkLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy91dGlscy9nYW1lTG9naWMuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL2dldFJhbmRvbUludC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvc2h1ZmZsZUFycmF5LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvZ2xvYmFsIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGFwcFN0b3JlIGZyb20gJ0AvY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJ0AvY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBTdGFydFNjcmVlbiBmcm9tICdAL2NvbXBvbmVudHMvU3RhcnRTY3JlZW4vU3RhcnRTY3JlZW4nO1xuaW1wb3J0IEdhbWVTY3JlZW4gZnJvbSAnLi4vR2FtZVNjcmVlbi9HYW1lU2NyZWVuJztcbmltcG9ydCBTZXR0aW5nc1NjcmVlbiBmcm9tICcuLi9TZXR0aW5nc1NjcmVlbi9TZXR0aW5nc1NjcmVlbic7XG5pbXBvcnQgUmVzdWx0c1NjcmVlbiBmcm9tICcuLi9SZXN1bHRzU2NyZWVuL1Jlc3VsdHNTY3JlZW4nO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0FwcC5tb2R1bGUnO1xuaW1wb3J0ICdAL3N0eWxlcy9nbG9iYWwnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBcHAgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcih7XG4gICAgICAuLi5wcm9wcyxcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5hcHAsICdoaWRkZW4nXSxcbiAgICAgIC8vIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFtcbiAgICAgIHRoaXMuaGFuZGxlU2hvd1N0YXJ0U2NyZWVuLFxuICAgICAgdGhpcy5oYW5kbGVTaG93R2FtZVNjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd1NldHRpbmdzU2NyZWVuLFxuICAgICAgdGhpcy5oYW5kbGVTaG93UmVzdWx0c1NjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlS2V5UHJlc3MsXG4gICAgXSk7XG5cbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdrZXl1cCcsIHRoaXMuaGFuZGxlS2V5UHJlc3MpO1xuICB9XG5cbiAgaGFuZGxlS2V5UHJlc3MgPSAoZXZlbnQpID0+IHtcbiAgICBpZiAoZXZlbnQua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgY29uc3QgeyBzY3JlZW4gfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgICBpZiAoc2NyZWVuICE9PSAnU1RBUlQnKSB7XG4gICAgICAgIGRpc3BhdGNoKHsgdHlwZTogJ3NjcmVlbl9TVEFSVCcsIGZyb206ICdFc2NhcGUnLCBldmVudCB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgaGFuZGxlU2hvd1N0YXJ0U2NyZWVuID0gKHsgc2NyZWVuIH0sIHsgZnJvbSB9ID0ge30pID0+IHtcbiAgICBjb25zdCBibG9ja2VkU2VuZGVycyA9IFtcbiAgICAgICdUaW1lcicsXG4gICAgICAnR3JpZCcsXG4gICAgICAnR2FtZU1vZGVCdG4nLFxuICAgICAgJ05ld0dhbWVCdG4nLFxuICAgICAgJ05ld0dhbWVCdG5SZXNldCcsXG4gICAgXTtcbiAgICBpZiAoc2NyZWVuICE9PSAnU1RBUlQnIHx8IGJsb2NrZWRTZW5kZXJzLmluY2x1ZGVzKGZyb20pKSByZXR1cm47XG5cbiAgICBjb25zb2xlLmxvZygnU2hvd1N0YXJ0U2NyZWVuJyk7XG4gICAgY29uc3Qgc3RhcnRTY3JlZW4gPSBuZXcgU3RhcnRTY3JlZW4oeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgaWYgKCF0aGlzLmNoaWxkcmVuLmxlbmd0aCkge1xuICAgICAgdGhpcy5zZXRDaGlsZHJlbihbc3RhcnRTY3JlZW5dKTtcbiAgICAgIHN0YXJ0U2NyZWVuLnNob3coKTtcbiAgICB9IGVsc2UgaWYgKGZyb20gPT09ICdFc2NhcGUnIHx8IGZyb20gPT09ICdCYWNrJykge1xuICAgICAgdGhpcy5zd2l0Y2hTY3JlZW4oc3RhcnRTY3JlZW4pO1xuICAgIH1cbiAgfTtcblxuICBoYW5kbGVTaG93R2FtZVNjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgY29uc3QgYmxvY2tlZFNlbmRlcnMgPSBbXG4gICAgICAnVGltZXInLFxuICAgICAgJ0dyaWQnLFxuICAgICAgJ05ld0dhbWVCdG5SZXNldCcsXG4gICAgICAnQWRkJyxcbiAgICAgICdFcmFzZXInLFxuICAgIF07XG4gICAgaWYgKHNjcmVlbiAhPT0gJ0dBTUUnIHx8IGJsb2NrZWRTZW5kZXJzLmluY2x1ZGVzKGZyb20pKSByZXR1cm47XG4gICAgY29uc29sZS5sb2coJ1Nob3dHYW1lU2NyZWVuJyk7XG5cbiAgICBpZiAoIXRoaXMuY2hpbGRyZW4ubGVuZ3RoKSB7XG4gICAgICBjb25zdCBnYW1lU2NyZWVuID0gbmV3IEdhbWVTY3JlZW4oeyBwYXJjZW50OiB0aGlzIH0pO1xuICAgICAgdGhpcy5zZXRDaGlsZHJlbihbZ2FtZVNjcmVlbl0pO1xuICAgICAgZ2FtZVNjcmVlbi5zaG93KCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGdhbWVTY3JlZW4gPSBuZXcgR2FtZVNjcmVlbih7IHBhcmVudDogdGhpcyB9KTtcbiAgICAgIHRoaXMuc3dpdGNoU2NyZWVuKGdhbWVTY3JlZW4pO1xuICAgIH1cbiAgfTtcblxuICBoYW5kbGVTaG93U2V0dGluZ3NTY3JlZW4gPSAoeyBzY3JlZW4gfSwgeyBmcm9tIH0gPSB7fSkgPT4ge1xuICAgIGNvbnN0IGJsb2NrZWRTZW5kZXJzID0gWydUaW1lcicsICdTZXR0aW5nc1NvdW5kJywgJ1NldHRpbmdzVGhlbWUnXTtcbiAgICBpZiAoc2NyZWVuICE9PSAnU0VUVElOR1MnIHx8IGJsb2NrZWRTZW5kZXJzLmluY2x1ZGVzKGZyb20pKSByZXR1cm47XG4gICAgY29uc29sZS5sb2coJ1Nob3dTZXR0aW5nc1NjcmVlbicpO1xuICAgIGNvbnN0IHNldHRpbmdzU2NyZWVuID0gbmV3IFNldHRpbmdzU2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgIGlmICghdGhpcy5jaGlsZHJlbi5sZW5ndGgpIHtcbiAgICAgIHRoaXMuc2V0Q2hpbGRyZW4oW3NldHRpbmdzU2NyZWVuXSk7XG4gICAgICBzZXR0aW5nc1NjcmVlbi5zaG93KCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc3dpdGNoU2NyZWVuKHNldHRpbmdzU2NyZWVuKTtcbiAgICB9XG4gIH07XG5cbiAgaGFuZGxlU2hvd1Jlc3VsdHNTY3JlZW4gPSAoeyBzY3JlZW4gfSwgeyBmcm9tIH0gPSB7fSkgPT4ge1xuICAgIGNvbnN0IGJsb2NrZWRTZW5kZXJzID0gWydUaW1lciddO1xuICAgIGlmIChzY3JlZW4gIT09ICdSRVNVTFRTJyB8fCBibG9ja2VkU2VuZGVycy5pbmNsdWRlcyhmcm9tKSkgcmV0dXJuO1xuICAgIGNvbnNvbGUubG9nKCdTaG93UmVzdWx0c1NjcmVlbicpO1xuICAgIGNvbnN0IHJlc3VsdHNTY3JlZW4gPSBuZXcgUmVzdWx0c1NjcmVlbih7IHBhcmVudDogdGhpcyB9KTtcbiAgICBpZiAoIXRoaXMuY2hpbGRyZW4ubGVuZ3RoKSB7XG4gICAgICB0aGlzLnNldENoaWxkcmVuKFtyZXN1bHRzU2NyZWVuXSk7XG4gICAgICByZXN1bHRzU2NyZWVuLnNob3coKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zd2l0Y2hTY3JlZW4ocmVzdWx0c1NjcmVlbik7XG4gICAgfVxuICB9O1xuXG4gIHN3aXRjaFNjcmVlbihzY3JlZW4pIHtcbiAgICB0aGlzLmNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiB7XG4gICAgICBjaGlsZC5oaWRlKCk7XG4gICAgICBjb25zdCBlbGVtZW50ID0gY2hpbGQuZWxlbWVudDtcbiAgICAgIGNvbnN0IG9uVHJhbnNpdGlvbkVuZCA9IChlKSA9PiB7XG4gICAgICAgIGlmIChlLnRhcmdldCA9PT0gZWxlbWVudCAmJiBlLnByb3BlcnR5TmFtZSA9PT0gJ29wYWNpdHknKSB7XG4gICAgICAgICAgZWxlbWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCd0cmFuc2l0aW9uZW5kJywgb25UcmFuc2l0aW9uRW5kKTtcbiAgICAgICAgICBjaGlsZC5yZW1vdmUoKTtcbiAgICAgICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5zZXRDaGlsZHJlbihbc2NyZWVuXSk7XG4gICAgICAgICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuICAgICAgICAgICAgICB0aGlzLmNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5zaG93KCkpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH07XG5cbiAgICAgIGVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigndHJhbnNpdGlvbmVuZCcsIG9uVHJhbnNpdGlvbkVuZCk7XG4gICAgfSk7XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiYXBwXCI6XCJzcmMtY29tcG9uZW50cy1BcHAtYXBwXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9CYWNrLm1vZHVsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEJhY2sgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmJhY2tdLFxuICAgICAgY29udGVudDogJzwtIEJhY2sgdG8gLi4uJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHsgJ2RhdGEtYnRuJzogJ2JhY2stYnRuJyB9LFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBjb25zdCBwcmV2U2NyZWVuID0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5wcmV2U2NyZWVuO1xuICAgICAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgICAgIHR5cGU6IGBzY3JlZW5fJHtwcmV2U2NyZWVuID09PSAnR0FNRScgPyAnR0FNRScgOiAnU1RBUlQnfWAsXG4gICAgICAgICAgICBmcm9tOiAnQmFjaycsXG4gICAgICAgICAgICBldmVudCxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiYmFja1wiOlwic3JjLWNvbXBvbmVudHMtQmFjay1iYWNrXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9BZGQubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQWRkIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5hZGRdLFxuICAgICAgY29udGVudDogJ0FkZCcsXG4gICAgICBwYXJlbnQsXG4gICAgICBpZDogJ2FkZCcsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6ICgpID0+IHRoaXMucmVuZXdHcmlkKCksXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgdGhpcy5jb3VudCA9IHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgY29udGVudDpcbiAgICAgICAgICBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWQsXG4gICAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgICAgcGFyZW50OiB0aGlzLFxuICAgICAgfSksXG4gICAgXSk7XG5cbiAgICBjb25zdCBjb3VudCA9XG4gICAgICBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWQ7XG4gICAgaWYgKGNvdW50ID09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlVXBkYXRlQWRkTnVtc0xpbWl0XSk7XG4gIH1cblxuICByZW5ld0dyaWQoKSB7XG4gICAgY29uc3QgZ3JpZCA9IHRoaXMuYWRkTnVtYmVycygpO1xuICAgIGNvbnN0IGFkZE51bXNVc2VkID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZCA+IDBcbiAgICAgICAgPyBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkICsgMVxuICAgICAgICA6IGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWQgKyAwO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogJ2dyaWRfVVBEQVRFJywgZnJvbTogJ0FkZCcsIGdyaWQsIGFkZE51bXNVc2VkIH0pO1xuICAgIGNvbnN0IGNvdW50ID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZDtcbiAgICBpZiAoY291bnQgPT0gMCkgdGhpcy5zZXRDbGFzc2VzKCdpbmFjdGl2ZS1kYXJrJyk7XG4gIH1cblxuICBhZGROdW1iZXJzKCkge1xuICAgIGNvbnN0IHsgZ2FtZU1vZGUsIGdyaWQgfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG5cbiAgICBjb25zdCBNQVhfUk9XUyA9IDUwO1xuICAgIGNvbnN0IFJPV19TSVpFID0gOTtcbiAgICBjb25zdCBNQVhfQ0VMTFMgPSBNQVhfUk9XUyAqIFJPV19TSVpFOyAvLyA9PT0gNDUwID09PVxuXG4gICAgLy8g0JHQtdGA0ZHQvCDRgtC+0LvRjNC60L4g0LDQutGC0LjQstC90YvQtS/QvtGB0YLQsNCy0YjQuNC10YHRjyDRh9C40YHQu9CwICh2YWx1ZSA+IDApXG4gICAgY29uc3QgcmVtYWluaW5nVmFsdWVzID0gZ3JpZC5maWx0ZXIoKGMpID0+IGMudmFsdWUpLm1hcCgoYykgPT4gYy52YWx1ZSk7XG5cbiAgICBsZXQgYWRkVmFsdWVzO1xuXG4gICAgc3dpdGNoIChnYW1lTW9kZSkge1xuICAgICAgY2FzZSAnQ0xBU1NJQyc6XG4gICAgICAgIGFkZFZhbHVlcyA9IHJlbWFpbmluZ1ZhbHVlcy5zbGljZSgpO1xuICAgICAgICBicmVhaztcblxuICAgICAgY2FzZSAnUkFORE9NJzpcbiAgICAgICAgYWRkVmFsdWVzID0gdGhpcy5zaHVmZmxlKHJlbWFpbmluZ1ZhbHVlcyk7XG4gICAgICAgIGJyZWFrO1xuXG4gICAgICBjYXNlICdDSEFPVElDJzpcbiAgICAgICAgYWRkVmFsdWVzID0gcmVtYWluaW5nVmFsdWVzLm1hcCgoKSA9PiB0aGlzLnJhbmRvbURpZ2l0KCkpO1xuICAgICAgICBicmVhaztcblxuICAgICAgZGVmYXVsdDpcbiAgICAgICAgcmV0dXJuIGdyaWQ7XG4gICAgfVxuXG4gICAgLy8g0KHQvtC30LTQsNGR0Lwg0L3QvtCy0YvQtSDQvtCx0YrQtdC60YLRiyDRj9GH0LXQtdC6XG4gICAgY29uc3QgYWRkaXRpb25zID0gYWRkVmFsdWVzLm1hcCgodmFsdWUpID0+ICh7XG4gICAgICBpZDogMCwgLy8g0LLRgNC10LzQtdC90L3Qviwg0L/QtdGA0LXQvdCw0LfQvdCw0YfQuNC8INC90LjQttC1XG4gICAgICB2YWx1ZSxcbiAgICAgIHNlbGVjdGVkOiBmYWxzZSxcbiAgICAgIGFjdGl2ZTogdHJ1ZSxcbiAgICB9KSk7XG5cbiAgICAvLyDQodC60LvQtdC40LLQsNC10Lwg0YHRgtCw0YDRi9C1INC4INC90L7QstGL0LVcbiAgICBjb25zdCBjb21iaW5lZCA9IGdyaWQuY29uY2F0KGFkZGl0aW9ucyk7XG5cbiAgICAvLyDQntCz0YDQsNC90LjRh9C40LLQsNC10Lwg0LzQsNC60YHQuNC80YPQvNC+0LwgNDUwINGP0YfQtdC10LpcbiAgICBjb25zdCBsaW1pdGVkID0gY29tYmluZWQuc2xpY2UoMCwgTUFYX0NFTExTKTtcblxuICAgIC8vINCf0LXRgNC10L3QsNC30L3QsNGH0LDQtdC8IGlkXG4gICAgY29uc3QgbmV3R3JpZCA9IGxpbWl0ZWQubWFwKChjZWxsLCBpKSA9PiAoe1xuICAgICAgLi4uY2VsbCxcbiAgICAgIGlkOiBpLFxuICAgIH0pKTtcblxuICAgIHJldHVybiBuZXdHcmlkO1xuICB9XG5cbiAgc2h1ZmZsZShhcnIpIHtcbiAgICByZXR1cm4gYXJyLnNsaWNlKCkuc29ydCgoKSA9PiBNYXRoLnJhbmRvbSgpIC0gMC41KTtcbiAgfVxuXG4gIHJhbmRvbURpZ2l0KCkge1xuICAgIHJldHVybiBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiA5KSArIDE7XG4gIH1cblxuICBoYW5kbGVVcGRhdGVBZGROdW1zTGltaXQgPSAoXywgeyBmcm9tIH0pID0+IHtcbiAgICBpZiAoZnJvbSAhPT0gJ0FkZCcpIHJldHVybjtcbiAgICB0aGlzLmNoaWxkcmVuWzBdLnNldENvbnRlbnQoXG4gICAgICBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWRcbiAgICApO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJhZGRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtQWRkLWFkZFwiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtQWRkLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9Bc3Npc3RQYW5lbC5tb2R1bGUnO1xuaW1wb3J0IEFkZE51bWJlcnMgZnJvbSAnLi9BZGQvQWRkJztcbmltcG9ydCBFcmFzZXIgZnJvbSAnLi9FcmFzZXIvRXJhc2VyJztcbmltcG9ydCBIaW50cyBmcm9tICcuL0hpbnRzL0hpbnRzJztcbmltcG9ydCBSZXZlcnRzIGZyb20gJy4vUmV2ZXJ0cy9SZXZlcnRzJztcbmltcG9ydCBTaHVmZmxlIGZyb20gJy4vU2h1ZmZsZS9TaHVmZmxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXNzaXN0UGFuZWwgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnBhbmVsXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBuZXcgQWRkTnVtYmVycyh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBFcmFzZXIoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgSGludHMoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgUmV2ZXJ0cyh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBTaHVmZmxlKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgIF0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInBhbmVsXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLXBhbmVsXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9FcmFzZXIubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRXJhc2VyIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5lcmFzZXJdLFxuICAgICAgY29udGVudDogJ0VyYXNlcicsXG4gICAgICBwYXJlbnQsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6ICgpID0+IHRoaXMudHJ5QWN0aXZhdGVFcmFzZXIoKSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgICh0aGlzLmNvdW50ID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgY29udGVudDpcbiAgICAgICAgICBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlckxpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJVc2VkLFxuICAgICAgICBjbGFzc2VzOiBzdHlsZXMuY291bnQsXG4gICAgICAgIHBhcmVudDogdGhpcyxcbiAgICAgIH0pKSxcbiAgICBdKTtcblxuICAgIGNvbnN0IGNvdW50ID1cbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyTGltaXQgLSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmVyYXNlclVzZWQ7XG4gICAgaWYgKGNvdW50ID09IDApIHRoaXMuc2V0Q2xhc3NlcygnaW5hY3RpdmUtZGFyaycpO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlVXBkYXRlRXJhc2VDb3VudF0pO1xuICB9XG5cbiAgdHJ5QWN0aXZhdGVFcmFzZXIoKSB7XG4gICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuXG4gICAgLy8g0L/RgNC+0LLQtdGA0LrQsCDQu9C40LzQuNGC0LBcbiAgICBpZiAoc3RhdGUuZXJhc2VyVXNlZCA+PSBzdGF0ZS5lcmFzZXJMaW1pdCkge1xuICAgICAgY29uc29sZS53YXJuKCfQm9Cw0YHRgtC40Log0LHQvtC70YzRiNC1INC90LUg0LTQvtGB0YLRg9C/0LXQvScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vINCy0LrQu9GO0YfQsNC10Lwg0LLQuNC30YPQsNC70YzQvdC+XG4gICAgdGhpcy5hY3RpdmF0ZUVyYXNlcigpO1xuICAgIC8vIGRpc3BhdGNoKHtcbiAgICAvLyAgIHR5cGU6ICdFUkFTRVJfVVNFJyxcbiAgICAvLyAgIGZyb206ICdFcmFzZXInLFxuICAgIC8vIH0pO1xuICB9XG5cbiAgYWN0aXZhdGVFcmFzZXIoKSB7XG4gICAgaWYgKCF0aGlzLnJvb3QpIHJldHVybjtcbiAgICB0aGlzLnJvb3QudG9nZ2xlQ2xhc3NlcygnZXJhc2VyLW1vZGUtbm9uZScpO1xuICAgIHRoaXMudG9nZ2xlQ2xhc3Nlcygnc2VsZWN0ZWQtaGludCcpO1xuICAgIHRoaXMudG9nZ2xlQ2xhc3NlcygnZXJhc2VyLW1vZGUtYWxsJyk7XG5cbiAgICBjb25zdCBncmlkID0gdGhpcy5yb290LmZpbmRDaGlsZCgnR2FtZUdyaWQnKTtcbiAgICBpZiAoIWdyaWQpIHJldHVybjtcbiAgICBncmlkLmNoaWxkcmVuLmZvckVhY2goKGUpID0+IGUudG9nZ2xlQ2xhc3NlcygnZXJhc2VyLW1vZGUtYWxsJykpO1xuXG4gICAgZGlzcGF0Y2goeyB0eXBlOiAnZXJhc2VyX1RPR0dMRScsIGZyb206ICdFcmFzZXInIH0pO1xuICB9XG5cbiAgLy8gZGVhY3RpdmF0ZUVyYXNlcigpIHtcbiAgLy8gICBpZiAoIXRoaXMucm9vdCkgcmV0dXJuO1xuICAvLyAgIGNvbnN0IGdyaWQgPSB0aGlzLnJvb3QuZmluZENoaWxkKCdHYW1lR3JpZCcpO1xuICAvLyAgIGlmICghZ3JpZCkgcmV0dXJuO1xuICAvLyAgIGdyaWQuY2hpbGRyZW4uZm9yRWFjaCgoZSkgPT4gZS5yZW1vdmVDbGFzc2VzKCdlcmFzZXItbW9kZS1hbGwnKSk7XG5cbiAgLy8gICB0aGlzLnJvb3QucmVtb3ZlQ2xhc3NlcygnZXJhc2VyLW1vZGUtbm9uZScpO1xuICAvLyAgIHRoaXMucmVtb3ZlQ2xhc3Nlcygnc2VsZWN0ZWQtaGludCcpO1xuICAvLyAgIHRoaXMucmVtb3ZlQ2xhc3NlcygnZXJhc2VyLW1vZGUtYWxsJyk7XG4gIC8vIH1cblxuICBoYW5kbGVVcGRhdGVFcmFzZUNvdW50ID0gKHN0YXRlLCB7IGZyb20sIGFjdGlvbiB9KSA9PiB7XG4gICAgaWYgKGFjdGlvbiAhPT0gJ1VwZGF0ZUVyYXNlQ291bnQnKSByZXR1cm47XG4gICAgY29uc29sZS5sb2coZnJvbSk7XG5cbiAgICBpZiAoIXRoaXMucm9vdCkgcmV0dXJuO1xuXG4gICAgaWYgKHN0YXRlLmVyYXNlciA9PT0gJ09OJykgdGhpcy5hY3RpdmF0ZUVyYXNlcigpO1xuICAgIGVsc2UgdGhpcy5kZWFjdGl2YXRlRXJhc2VyKCk7XG5cbiAgICAvLyDRg9Cy0LXQtNC+0LzQu9GP0LXQvCDRgNC10LTRjtGB0LXRgCwg0YfRgtC+INC40YHQv9C+0LvRjNC30L7QstCw0LvQuCDQu9Cw0YHRgtC40LpcbiAgICAvLyBkaXNwYXRjaCh7XG4gICAgLy8gICB0eXBlOiAnRVJBU0VSX1VTRScsXG4gICAgLy8gICBmcm9tOiAnRXJhc2VyJyxcbiAgICAvLyB9KTtcblxuICAgIC8vINGB0YfRkdGC0YfQuNC6INCx0LXRgNGR0Lwg0LjQtyBzdG9yZVxuICAgIGNvbnN0IGNvdW50Q29tcG9uZW50ID0gdGhpcy5jb3VudDtcbiAgICBpZiAoY291bnRDb21wb25lbnQpIHtcbiAgICAgIGNvbnN0IGNvdW50ID1cbiAgICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS5lcmFzZXJMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyVXNlZDtcbiAgICAgIGlmIChjb3VudCA9PSAwKSB0aGlzLnNldENsYXNzZXMoJ2luYWN0aXZlLWRhcmsnKTtcblxuICAgICAgY291bnRDb21wb25lbnQuc2V0Q29udGVudChjb3VudCk7XG4gICAgfVxuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiZXJhc2VyXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUVyYXNlci1lcmFzZXJcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUVyYXNlci1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgeyBjb3VudFBhaXJzIH0gZnJvbSAnQC91dGlscy9jb3VudFBhaXJzJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0hpbnRzLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEhpbnRzIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5oaW50c10sXG4gICAgICBjb250ZW50OiAnSGludHMnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICAodGhpcy5jb3VudCA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgIGNvbnRlbnQ6IGFwcFN0b3JlLmdldFN0YXRlKCkuaGludHMsXG4gICAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgICAgcGFyZW50OiB0aGlzLFxuICAgICAgfSkpLFxuICAgIF0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlVXBkYXRlSGludHNDb3VudF0pO1xuICB9XG5cbiAgaGFuZGxlVXBkYXRlSGludHNDb3VudCA9IChfLCB7IGFjdGlvbiwgZnJvbSB9KSA9PiB7XG4gICAgaWYgKFxuICAgICAgYWN0aW9uID09PSAnVXBkYXRlR3JpZCcgfHxcbiAgICAgIGFjdGlvbiA9PT0gJ1VwZGF0ZUVyYXNlQ291bnQnIHx8XG4gICAgICBhY3Rpb24gPT09ICdPbmVVcGRhdGVHcmlkJyB8fFxuICAgICAgZnJvbSA9PT0gJ0FkZCdcbiAgICApIHtcbiAgICAgIGNvbnN0IGdyaWQgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQ7XG4gICAgICBjb25zdCBwYWlycyA9IGNvdW50UGFpcnMoZ3JpZCk7XG4gICAgICBjb25zb2xlLmxvZyhwYWlycyk7IC8vINC+0YHRgtCw0LLQuNGC0Ywg0LTQu9GPINC/0YDQvtCy0LXRgNGP0Y7RidC40YVcbiAgICAgIGlmICghcGFpcnMpIHJldHVybjtcbiAgICAgIGNvbnN0IGhpbnRzID0gcGFpcnMubGVuZ3RoID4gNSA/ICc1KycgOiBwYWlycy5sZW5ndGg7XG4gICAgICB0aGlzLmNvdW50LnNldENvbnRlbnQoaGludHMpO1xuICAgIH1cbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBudWxsO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImhpbnRzXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUhpbnRzLWhpbnRzXCIsXCJjb3VudFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1IaW50cy1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vUmV2ZXJ0cy5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZXZlcnRzIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5yZXZlcnRzXSxcbiAgICAgIGNvbnRlbnQ6ICdSZXZlcnQnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5jb3VudCA9IHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgICAgY29udGVudDogJzAnLFxuICAgICAgICBjbGFzc2VzOiBzdHlsZXMuY291bnQsXG4gICAgICAgIHBhcmVudDogdGhpcyxcbiAgICAgIH0pLFxuICAgIF0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInJldmVydHNcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtUmV2ZXJ0cy1yZXZlcnRzXCIsXCJjb3VudFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1SZXZlcnRzLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TaHVmZmxlLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNodWZmbGUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNodWZmbGVdLFxuICAgICAgY29udGVudDogJ1N1ZmZsZScsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNvdW50ID0gdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICBjb250ZW50OiAnNScsXG4gICAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgICAgcGFyZW50OiB0aGlzLFxuICAgICAgfSksXG4gICAgXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2h1ZmZsZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1TaHVmZmxlLXNodWZmbGVcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLVNodWZmbGUtY291bnRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0NvbnRpbnVlLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbnRpbnVlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5jb250aW51ZV0sXG4gICAgICBjb250ZW50OiAnQ29udGludWUnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImNvbnRpbnVlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUNvbnRyb2xQYW5lbC1Db250aW51ZS1jb250aW51ZVwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQ29udHJvbFBhbmVsLm1vZHVsZSc7XG5pbXBvcnQgU2V0dGluZ3MgZnJvbSAnLi9TZXR0aW5ncy9TZXR0aW5ncyc7XG5pbXBvcnQgQ29udGludWUgZnJvbSAnLi9Db250aW51ZS9Db250aW51ZSc7XG5pbXBvcnQgUmVzZXQgZnJvbSAnLi9SZXNldC9SZXNldCc7XG5pbXBvcnQgU2F2ZUdhbWUgZnJvbSAnLi9TYXZlR2FtZS9TYXZlR2FtZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbnRyb2xQYW5lbCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMucGFuZWxdLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBTZXR0aW5ncyh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBDb250aW51ZSh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBSZXNldCh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBTYXZlR2FtZSh7IHBhcmVudDogdGhpcyB9KSxcbiAgICBdKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJwYW5lbFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtcGFuZWxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1Jlc2V0Lm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlc2V0IGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5yZXNldF0sXG4gICAgICBjb250ZW50OiAnUmVzZXQnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInJlc2V0XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUNvbnRyb2xQYW5lbC1SZXNldC1yZXNldFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2F2ZUdhbWUubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2F2ZUdhbWUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNhdmVdLFxuICAgICAgY29udGVudDogJ1NhdmUgZ2FtZScsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2F2ZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtU2F2ZUdhbWUtc2F2ZVwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2V0dGluZ3MubW9kdWxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2V0dGluZ3MgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNldHRpbmdzXSxcbiAgICAgIGNvbnRlbnQ6ICdTZXR0aW5ncycsXG4gICAgICBhdHRyaWJ1dGVzOiB7ICdkYXRhLWJ0bic6ICdiYWNrLWJ0bicgfSxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PlxuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9TRVRUSU5HU2AsIGZyb206ICdJbmdhbWVTZXR0aW5ncycsIGV2ZW50IH0pLFxuICAgICAgfSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzZXR0aW5nc1wiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Db250cm9sUGFuZWwtU2V0dGluZ3Mtc2V0dGluZ3NcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0NlbGwubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ2VsbCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuY2VsbF0sXG4gICAgICBjb250ZW50OiAnMCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiY2VsbFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1HYW1lR3JpZC1DZWxsLWNlbGxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0dhbWVHcmlkLm1vZHVsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgQ2VsbCBmcm9tICcuL0NlbGwvQ2VsbCc7XG5pbXBvcnQgY3JlYXRlR3JpZCBmcm9tICcuLi8uLi8uLi91dGlscy9jcmVhdGVHcmlkJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCBnYW1lTG9naWMgZnJvbSAnLi4vLi4vLi4vdXRpbHMvZ2FtZUxvZ2ljJztcbmltcG9ydCBlcmFzZVNvdW5kIGZyb20gJ0AvYXNzZXRzL3NvdW5kcy9kZXNlbGVjdC5tcDMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBHYW1lR3JpZCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIC8vIGNsYXNzZXM6IFsnZ3JpZCddLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5ncmlkXSxcbiAgICAgIHBhcmVudCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PiB7XG4gICAgICAgICAgaWYgKGFwcFN0b3JlLmdldFN0YXRlKCkuZXJhc2VyID09PSAnT0ZGJykge1xuICAgICAgICAgICAgY29uc3QgbmV3U3RhdGUgPSB0aGlzLmNoZWNrVXNlckNsaWNrKGV2ZW50KTtcbiAgICAgICAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgICAgICAgdHlwZTogJ3VwZGF0ZV9HQU1FU1RBVEUnLFxuICAgICAgICAgICAgICBmcm9tOiAnR3JpZCcsXG4gICAgICAgICAgICAgIGFjdGlvbjogJ1VwZGF0ZUdyaWQnLFxuICAgICAgICAgICAgICBuZXdTdGF0ZSxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmhhbmRsZUVyYXNlckNsaWNrKGV2ZW50KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW1xuICAgICAgdGhpcy5oYW5kbGVDZWxsQ2xpY2ssXG4gICAgICB0aGlzLmhhbmRsZUFkZENlbGxzSW5HcmlkLFxuICAgIF0pO1xuXG4gICAgdGhpcy5nZXRHcmlkKCk7XG4gIH1cblxuICBnZXRHcmlkKCkge1xuICAgIGNvbnN0IGdyaWQgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQubGVuZ3RoXG4gICAgICA/IGFwcFN0b3JlLmdldFN0YXRlKCkuZ3JpZFxuICAgICAgOiBjcmVhdGVHcmlkKCk7XG4gICAgdGhpcy5yZW5kZXJHcmlkKGdyaWQpO1xuICAgIGRpc3BhdGNoKHtcbiAgICAgIHR5cGU6ICdncmlkX1VQREFURScsXG4gICAgICBmcm9tOiAnR3JpZCcsXG4gICAgICBhY3Rpb246ICdPbmVVcGRhdGVHcmlkJyxcbiAgICAgIGdyaWQsXG4gICAgfSk7XG4gIH1cblxuICByZW5kZXJHcmlkKGdyaWQpIHtcbiAgICB0aGlzLnNldENoaWxkcmVuKFxuICAgICAgZ3JpZC5tYXAoKHsgdmFsdWUsIGlkLCBzZWxlY3RlZCB9KSA9PiB7XG4gICAgICAgIGNvbnN0IGNlbGwgPSBuZXcgQ2VsbCh7IHBhcmVudDogdGhpcyB9KTtcbiAgICAgICAgaWYgKHNlbGVjdGVkKSBjZWxsLnNldENsYXNzZXMoWydzZWxlY3RlZCddKTtcbiAgICAgICAgY2VsbC5zZXRDb250ZW50KHZhbHVlKTtcbiAgICAgICAgY2VsbC5zZXRJZChpZCk7XG4gICAgICAgIGNlbGwuZWxlbWVudC5kYXRhc2V0LmlkID0gaWQ7XG4gICAgICAgIHJldHVybiBjZWxsO1xuICAgICAgfSlcbiAgICApO1xuICAgIC8vIGRpc3BhdGNoKHsgdHlwZTogJ2dyaWRfVVBEQVRFJywgZnJvbTogJ0dyaWQnLCBncmlkIH0pO1xuICB9XG5cbiAgY2hlY2tVc2VyQ2xpY2soZXZlbnQpIHtcbiAgICBjb25zdCBjZWxsRWxlbWVudCA9IGV2ZW50LnRhcmdldC5jbG9zZXN0KCdbZGF0YS1pZF0nKTtcbiAgICBpZiAoIWNlbGxFbGVtZW50KSByZXR1cm47XG4gICAgcmV0dXJuIGdhbWVMb2dpYyhldmVudCwgYXBwU3RvcmUuZ2V0U3RhdGUoKSk7XG4gIH1cblxuICBoYW5kbGVDZWxsQ2xpY2sgPSAoc3RhdGUsIHsgZnJvbSB9KSA9PiB7XG4gICAgLy8gY29uc3QgdGVzdCA9IHsuLi5zdHJ1Y3R1cmVkQ2xvbmUoc3RhdGUpfVxuICAgIC8vIGNvbnNvbGUubG9nKHRlc3QpO1xuXG4gICAgaWYgKGZyb20gIT09ICdHcmlkJykgcmV0dXJuO1xuXG4gICAgY29uc3QgeyBncmlkIH0gPSBzdGF0ZTtcbiAgICBpZiAoIWdyaWQgfHwgZ3JpZC5sZW5ndGggPT09IDApIHJldHVybjsgLy8gPC0tLSDQt9Cw0YnQuNGC0LAg0L7RgiDQv9GD0YHRgtC+0LPQviDQs9GA0LjQtNCwXG4gICAgLy8gdGhpcy5yZW1vdmUoKTtcbiAgICAvLyB0aGlzLnJlbmRlckdyaWQoZ3JpZCk7XG5cbiAgICB0aGlzLmNoaWxkcmVuLmZvckVhY2goKGNlbGwsIGkpID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBncmlkW2ldO1xuICAgICAgaWYgKCFkYXRhKSByZXR1cm47IC8vIDwtLS0g0LfQsNGJ0LjRgtCwXG4gICAgICBjZWxsLnNldENvbnRlbnQoZ3JpZFtpXS52YWx1ZSk7XG5cbiAgICAgIGlmICghZ3JpZFtpXS5hY3RpdmUpIHtcbiAgICAgICAgY2VsbC5zZXRDbGFzc2VzKCdpbmFjdGl2ZScpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2VsbC5yZW1vdmVDbGFzc2VzKCdpbmFjdGl2ZScpO1xuICAgICAgfVxuXG4gICAgICBpZiAoZ3JpZFtpXS5zZWxlY3RlZCkge1xuICAgICAgICBjZWxsLnNldENsYXNzZXMoJ3NlbGVjdGVkJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjZWxsLnJlbW92ZUNsYXNzZXMoJ3NlbGVjdGVkJyk7XG4gICAgICB9XG4gICAgfSk7XG4gIH07XG5cbiAgaGFuZGxlQWRkQ2VsbHNJbkdyaWQgPSAoXywgeyBmcm9tLCBncmlkIH0pID0+IHtcbiAgICBpZiAoZnJvbSAhPT0gJ0FkZCcpIHJldHVybjtcblxuICAgIHRoaXMucm9vdC5zZXRDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgY29uc3QgbmV3SW5kZXhlcyA9IGdyaWRcbiAgICAgIC5tYXAoKGUsIGkpID0+ICghdGhpcy5jaGlsZHJlbltpXSA/IGkgOiBudWxsKSlcbiAgICAgIC5maWx0ZXIoKGkpID0+IGkgIT09IG51bGwpO1xuXG4gICAgaWYgKG5ld0luZGV4ZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICB0aGlzLnJvb3QucmVtb3ZlQ2xhc3NlcygnYmxvY2tlZCcpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGFkZE5leHQgPSAoKSA9PiB7XG4gICAgICBjb25zdCBpID0gbmV3SW5kZXhlcy5zaGlmdCgpO1xuICAgICAgaWYgKGkgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICB0aGlzLnJvb3QucmVtb3ZlQ2xhc3NlcygnYmxvY2tlZCcpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGRhdGEgPSBncmlkW2ldO1xuICAgICAgaWYgKCFkYXRhKSB7XG4gICAgICAgIHRoaXMucm9vdC5yZW1vdmVDbGFzc2VzKCdibG9ja2VkJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGNlbGwgPSBuZXcgQ2VsbCh7IHBhcmVudDogdGhpcyB9KTtcbiAgICAgIGNlbGwuc2V0Q29udGVudChkYXRhLnZhbHVlKTtcbiAgICAgIGNlbGwuc2V0SWQoZGF0YS5pZCk7XG4gICAgICBjZWxsLmVsZW1lbnQuZGF0YXNldC5pZCA9IGRhdGEuaWQ7XG5cbiAgICAgIHRoaXMuc2V0Q2hpbGRyZW4oW2NlbGxdKTtcblxuICAgICAgc2V0VGltZW91dChhZGROZXh0LCAxMCk7XG4gICAgfTtcblxuICAgIGFkZE5leHQoKTtcbiAgfTtcblxuICBoYW5kbGVFcmFzZXJDbGljayA9IChldmVudCkgPT4ge1xuICAgIGNvbnN0IGNlbGxFbGVtZW50ID0gZXZlbnQudGFyZ2V0LmNsb3Nlc3QoJ1tkYXRhLWlkXScpO1xuICAgIGlmICghY2VsbEVsZW1lbnQpIHJldHVybjsgLy8g0LfQsNGJ0LjRgtCwXG5cbiAgICBjb25zdCBjZWxsSWQgPSBjZWxsRWxlbWVudC5kYXRhc2V0LmlkO1xuICAgIGNvbnN0IGdyaWQgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQ7XG4gICAgY29uc3QgY2VsbEluR3JpZCA9IGdyaWQuZmluZCgoYykgPT4gU3RyaW5nKGMuaWQpID09PSBTdHJpbmcoY2VsbElkKSk7XG4gICAgaWYgKCFjZWxsSW5HcmlkKSByZXR1cm47IC8vINC30LDRidC40YLQsCDQvtGCIG51bGxcblxuICAgIGlmIChhcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kID09PSAnT04nKSB7XG4gICAgICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpbyhlcmFzZVNvdW5kKTtcbiAgICAgIGF1ZGlvLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuXG4gICAgY2VsbEluR3JpZC52YWx1ZSA9ICcnO1xuICAgIGNlbGxJbkdyaWQuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgICBjZWxsSW5HcmlkLmFjdGl2ZSA9IGZhbHNlO1xuXG4gICAgZGlzcGF0Y2goe1xuICAgICAgdHlwZTogJ0VSQVNFUl9VU0UnLFxuICAgICAgZnJvbTogJ0VyYXNlcicsXG4gICAgfSk7XG5cbiAgICBkaXNwYXRjaCh7XG4gICAgICB0eXBlOiAnZ3JpZF9VUERBVEUnLFxuICAgICAgZnJvbTogJ0dyaWQnLFxuICAgICAgYWN0aW9uOiAnVXBkYXRlRXJhc2VDb3VudCcsXG4gICAgICBncmlkLFxuICAgIH0pO1xuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJncmlkXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUdhbWVHcmlkLWdyaWRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0dhbWVTY3JlZW4ubW9kdWxlJztcbmltcG9ydCBBc3Npc3RQYW5lbCBmcm9tICcuL0Fzc2lzdFBhbmVsL0Fzc2lzdFBhbmVsJztcbmltcG9ydCBDb250cm9sUGFuZWwgZnJvbSAnLi9Db250cm9sUGFuZWwvQ29udHJvbFBhbmVsJztcbmltcG9ydCBJbmZvUGFuZWwgZnJvbSAnLi9JbmZvUGFuZWwvSW5mb1BhbmVsJztcbmltcG9ydCBHYW1lR3JpZCBmcm9tICcuL0dhbWVHcmlkL0dhbWVHcmlkJztcbmltcG9ydCBCYWNrIGZyb20gJy4uL0JhY2svQmFjayc7XG5cblxuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBHYW1lU2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBuZXcgSW5mb1BhbmVsKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IENvbnRyb2xQYW5lbCh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBBc3Npc3RQYW5lbCh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBHYW1lR3JpZCh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBCYWNrKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgIF0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNjcmVlblwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1zY3JlZW5cIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0luZm9QYW5lbC5tb2R1bGUnO1xuaW1wb3J0IE1vZGUgZnJvbSAnLi9Nb2RlL01vZGUnO1xuaW1wb3J0IFBvaW50cyBmcm9tICcuL1Njb3JlL1Njb3JlJztcbmltcG9ydCBUaW1lciBmcm9tICcuL1RpbWVyL1RpbWVyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgSW5mb1BhbmVsIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5wYW5lbF0sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgbmV3IE1vZGUoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgUG9pbnRzKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IFRpbWVyKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgIF0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInBhbmVsXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1wYW5lbFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vTW9kZS5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBNb2RlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5tb2RlXSxcbiAgICAgIGNvbnRlbnQ6IGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZU1vZGUsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wibW9kZVwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1JbmZvUGFuZWwtTW9kZS1tb2RlXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TY29yZS5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTY29yZSBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NvcmVdLFxuICAgICAgY29udGVudDogYCR7YXBwU3RvcmUuZ2V0U3RhdGUoKS5zY29yZX0vMTAwYCxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZUNoZWNrU2NvcmVdKTtcbiAgfVxuXG4gIGhhbmRsZUNoZWNrU2NvcmUgPSAoc3RhdGUsIHsgZnJvbSB9KSA9PiB7XG4gICAgaWYgKGZyb20gIT09ICdHcmlkJykgcmV0dXJuO1xuICAgIHRoaXMuc2V0Q29udGVudChgJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnNjb3JlfS8xMDBgKTtcbiAgfTtcblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicG9pbnRzXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUluZm9QYW5lbC1TY29yZS1wb2ludHNcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1RpbWVyLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRpbWVyIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy50aW1lcl0sXG4gICAgICBjb250ZW50OiAnMDA6MDAnLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlU3RvcmVVcGRhdGVdKTtcblxuICAgIGNvbnN0IHsgdGltZSA9IDAsIHNjcmVlbiB9ID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcbiAgICB0aGlzLnVwZGF0ZURpc3BsYXkodGltZSk7XG4gICAgaWYgKHNjcmVlbiA9PT0gJ0dBTUUnKSB0aGlzLnN0YXJ0VGltZXIoKTtcbiAgfVxuXG4gIGhhbmRsZVN0b3JlVXBkYXRlID0gKHN0YXRlKSA9PiB7XG4gICAgY29uc3QgeyBzY3JlZW4sIHRpbWUgPSAwIH0gPSBzdGF0ZTtcbiAgICB0aGlzLnVwZGF0ZURpc3BsYXkodGltZSk7XG4gICAgaWYgKHNjcmVlbiA9PT0gJ0dBTUUnKSB7XG4gICAgICBpZiAoIXRoaXMudGltZXIpIHRoaXMuc3RhcnRUaW1lcigpO1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAodGhpcy50aW1lcikgdGhpcy5zdG9wVGltZXIoKTtcbiAgICB9XG4gIH07XG5cbiAgdXBkYXRlRGlzcGxheShzZWNvbmRzID0gMCkge1xuICAgIGlmICghdGhpcy5lbGVtZW50KSByZXR1cm47IC8vINGN0LvQtdC80LXQvdGCINGD0LbQtSDRg9C00LDQu9GR0L0sINC/0YDQvtGB0YLQviDQstGL0YXQvtC00LjQvFxuICAgIGNvbnN0IG0gPSBTdHJpbmcoTWF0aC5mbG9vcihzZWNvbmRzIC8gNjApKS5wYWRTdGFydCgyLCAnMCcpO1xuICAgIGNvbnN0IHMgPSBTdHJpbmcoc2Vjb25kcyAlIDYwKS5wYWRTdGFydCgyLCAnMCcpO1xuICAgIHRoaXMuc2V0Q29udGVudChgJHttfToke3N9YCk7XG4gIH1cblxuICBzdGFydFRpbWVyKCkge1xuICAgIHRoaXMuc3RvcFRpbWVyKCk7XG4gICAgdGhpcy50aW1lciA9IHNldEludGVydmFsKChldmVudCkgPT4ge1xuICAgICAgZGlzcGF0Y2goeyB0eXBlOiAndGltZXJfVElDSycsIGZyb206ICdUaW1lcicsIGV2ZW50IH0pO1xuICAgIH0sIDEwMDApO1xuICB9XG5cbiAgc3RvcFRpbWVyKCkge1xuICAgIGlmICh0aGlzLnRpbWVyKSB7XG4gICAgICBjbGVhckludGVydmFsKHRoaXMudGltZXIpO1xuICAgICAgdGhpcy50aW1lciA9IG51bGw7XG4gICAgfVxuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIGlmIChBcnJheS5pc0FycmF5KHRoaXMudW5zdWJzY3JpYmVzKSkge1xuICAgICAgdGhpcy51bnN1YnNjcmliZXMuZm9yRWFjaCgodSkgPT4gdHlwZW9mIHUgPT09ICdmdW5jdGlvbicgJiYgdSgpKTtcbiAgICB9IGVsc2UgaWYgKHR5cGVvZiB0aGlzLnVuc3Vic2NyaWJlcyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgdGhpcy51bnN1YnNjcmliZXMoKTtcbiAgICB9XG4gICAgdGhpcy5zdG9wVGltZXIoKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJ0aW1lclwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1JbmZvUGFuZWwtVGltZXItdGltZXJcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1Jlc3VsdHNTY3JlZW4ubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmVzdWx0c1NjcmVlbiBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NyZWVuLCAnaGlkZGVuJ10sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICAvLyB0aGlzLnNldENoaWxkcmVuKFtuZXcgU3RhcnRTY3JlZW4oeyBwYXJlbnQ6IHRoaXMgfSldKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLVJlc3VsdHNTY3JlZW4tc2NyZWVuXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBUaXRsZSBmcm9tICcuLi9UaXRsZS9UaXRsZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2V0dGluZ3NTY3JlZW4ubW9kdWxlJztcbmltcG9ydCBCYWNrIGZyb20gJy4uL0JhY2svQmFjayc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNldHRpbmdzU2NyZWVuIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFtcbiAgICAgIHRoaXMuaGFuZGxlQ2hhbmdlU291bmQsXG4gICAgICB0aGlzLmhhbmRsZUNoYW5nZVRoZW1lLFxuICAgIF0pO1xuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCBzb3VuZCA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYFNPVU5EOiAke2FwcFN0b3JlLmdldFN0YXRlKCkuc291bmR9YCxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+XG4gICAgICAgICAgZGlzcGF0Y2goe1xuICAgICAgICAgICAgdHlwZTogYHNvdW5kX1RPR0dMRWAsXG4gICAgICAgICAgICBmcm9tOiAnU2V0dGluZ3NTb3VuZCcsXG4gICAgICAgICAgICBldmVudCxcbiAgICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBjb25zdCB0aGVtZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYFRIRU1FOiAke2FwcFN0b3JlLmdldFN0YXRlKCkudGhlbWV9YCxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+XG4gICAgICAgICAgZGlzcGF0Y2goe1xuICAgICAgICAgICAgdHlwZTogYHRoZW1lX1RPR0dMRWAsXG4gICAgICAgICAgICBmcm9tOiAnU2V0dGluZ3NUaGVtZScsXG4gICAgICAgICAgICBldmVudCxcbiAgICAgICAgICB9KSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIGNvbnRhaW5lci5zZXRDaGlsZHJlbihbc291bmQsIHRoZW1lXSksXG4gICAgICBuZXcgQmFjayh7IHBhcmVudDogdGhpcyB9KSxcbiAgICBdKTtcbiAgfVxuXG4gIGhhbmRsZUNoYW5nZVNvdW5kKF8sIHsgZnJvbSwgZXZlbnQgfSA9IHt9KSB7XG4gICAgaWYgKGZyb20gPT09ICdTZXR0aW5nc1NvdW5kJykge1xuICAgICAgZXZlbnQudGFyZ2V0LnRleHRDb250ZW50ID0gYFNPVU5EOiAke2FwcFN0b3JlLmdldFN0YXRlKCkuc291bmR9YDtcbiAgICB9XG4gIH1cblxuICBoYW5kbGVDaGFuZ2VUaGVtZShfLCB7IGZyb20sIGV2ZW50IH0gPSB7fSkge1xuICAgIGlmIChmcm9tID09PSAnU2V0dGluZ3NUaGVtZScpIHtcbiAgICAgIGV2ZW50LnRhcmdldC50ZXh0Q29udGVudCA9IGBUSEVNRTogJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnRoZW1lfWA7XG4gICAgICBjb25zdCBjdXJyZW50ID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmdldEF0dHJpYnV0ZSgnZGF0YS10aGVtZScpO1xuICAgICAgaWYgKGN1cnJlbnQgPT09ICdkYXJrJykge1xuICAgICAgICBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc2V0QXR0cmlidXRlKCdkYXRhLXRoZW1lJywgJ2xpZ2h0Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc2V0QXR0cmlidXRlKCdkYXRhLXRoZW1lJywgJ2RhcmsnKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBvblVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZXM/LmZvckVhY2goKHUpID0+IHUoKSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1TZXR0aW5nc1NjcmVlbi1zY3JlZW5cIixcImNvbnRhaW5lclwiOlwic3JjLWNvbXBvbmVudHMtU2V0dGluZ3NTY3JlZW4tY29udGFpbmVyXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBUaXRsZSBmcm9tICcuLi9UaXRsZS9UaXRsZSc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU3RhcnRTY3JlZW4ubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi9jb3JlL2FwcFN0b3JlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCB7IGNvbnN0YW50cyB9IGZyb20gJy4uLy4uL2NvbnN0YW50cy9nYW1lQ29uc3RhbnRzJztcbi8vIGltcG9ydCBjcmVhdGVHcmlkIGZyb20gJy4uLy4uL3V0aWxzL2NyZWF0ZUdyaWQnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBzdGFydFNjcmVlbiBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHtcbiAgICAgIC4uLnByb3BzLFxuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW3RoaXMuaGFuZGxlQ2hhbmdlR2FtZU1vZGVdKTtcbiAgICB0aGlzLnNldENoaWxkcmVuKHRoaXMucmVuZGVyKCkpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIHJldHVybiBbdGhpcy5yZW5kZXJUaXRsZSgpLCB0aGlzLnJlbmRlck1lbnUoKV07XG4gIH1cblxuICByZW5kZXJUaXRsZSgpIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb250YWluZXIsXG4gICAgfSk7XG5cbiAgICBjb25zdCB0aXRsZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDEnLFxuICAgICAgY29udGVudDogYFBhaXIgJ2VtIFVwYCxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgY29uc3QgbGluayA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIGVsZW1lbnQ6ICdhJyxcbiAgICAgIGhyZWY6ICdodHRwczovL2dpdGh1Yi5jb20vUGVjY29wYScsXG4gICAgICBhdHRyaWJ1dGVzOiB7IHRhcmdldDogJ19ibGFubGsnIH0sXG4gICAgICBjb250ZW50OiAnYnkgUGVjY29wYScsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIHJldHVybiBjb250YWluZXIuc2V0Q2hpbGRyZW4oW3RpdGxlLCBsaW5rXSk7XG4gIH1cblxuICByZW5kZXJNZW51KCkge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgIHBhcmVudDogdGhpcyxcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3Nlczogc3R5bGVzLmNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIHRoaXMucmVzdW1lR2FtZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYFJFU1VNRWAsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGNsYXNzZXM6IGFwcFN0b3JlLmdldFN0YXRlKCkudGltZSA/IFtdIDogc3R5bGVzLmRpc2FibGVkLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY3JlZW5fR0FNRWAsIGZyb206ICdSZXN1bWVHYW1lQnRuJywgZXZlbnQgfSk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgY29uc3QgbmV3R2FtZSA9IG5ldyBUaXRsZSh7XG4gICAgICBlbGVtZW50OiAnaDInLFxuICAgICAgY29udGVudDogYE5FVyBHQU1FYCxcbiAgICAgIHBhcmVudDogY29udGFpbmVyLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+IHtcbiAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGBncmlkX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG5SZXNldCcsIGV2ZW50IH0pO1xuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjb3JlX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG4nLCBldmVudCB9KTtcbiAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGB0aW1lcl9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuJywgZXZlbnQgfSk7XG4gICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgZXJhc2VyX1JFU0VUYCwgZnJvbTogJ05ld0dhbWVCdG4nIH0pO1xuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYGFkZE51bXNfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9HQU1FYCwgZnJvbTogJ05ld0dhbWVCdG4nLCBldmVudCB9KTtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBjb25zdCBjb250aW51ZUdhbWUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBDT05USU5VRWAsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGNsYXNzZXM6IGFwcFN0b3JlLmdldFN0YXRlKCkuaGFzU2F2ZSA/IFtdIDogc3R5bGVzLmRpc2FibGVkLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+XG4gICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnQ29udGludWVCdG4nLCBldmVudCB9KSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBjb25zdCBnYW1lU2V0dGluZ3MgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBTRVRUSU5HU2AsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PlxuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9TRVRUSU5HU2AsIGZyb206ICdTZXR0aW5nc0J0bicsIGV2ZW50IH0pLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IGdhbWVSZXN1bHRzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgUkVTVUxUU2AsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGNsYXNzZXM6IGFwcFN0b3JlLmdldFN0YXRlKCkuaGFzUmVzdWx0cyA/IFtdIDogc3R5bGVzLmRpc2FibGVkLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+XG4gICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX1JFU1VMVFNgLCBmcm9tOiAnUmVzdWx0c0J0bicsIGV2ZW50IH0pLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IGdhbWVNb2RlID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdhbWVNb2RlLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4ge1xuICAgICAgICAgIGNvbnN0IG1vZGVzID0gY29uc3RhbnRzLm1vZGVzO1xuICAgICAgICAgIGxldCBjdXJyZW50TW9kZSA9IGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZU1vZGU7XG4gICAgICAgICAgY29uc3QgbmV4dE1vZGUgPVxuICAgICAgICAgICAgbW9kZXNbKG1vZGVzLmluZGV4T2YoY3VycmVudE1vZGUpICsgMSkgJSBtb2Rlcy5sZW5ndGhdO1xuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYGdyaWRfUkVTRVRgLCBmcm9tOiAnR2FtZU1vZGVCdG4nLCBldmVudCB9KTtcbiAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY29yZV9SRVNFVGAsIGZyb206ICdHYW1lTW9kZUJ0bicsIGV2ZW50IH0pO1xuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHRpbWVyX1JFU0VUYCwgZnJvbTogJ0dhbWVNb2RlQnRuJywgZXZlbnQgfSk7XG4gICAgICAgICAgZGlzcGF0Y2goe1xuICAgICAgICAgICAgdHlwZTogYGdhbWVNb2RlXyR7bmV4dE1vZGV9YCxcbiAgICAgICAgICAgIGZyb206ICdHYW1lTW9kZUJ0bicsXG4gICAgICAgICAgICBldmVudCxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICByZXR1cm4gY29udGFpbmVyLnNldENoaWxkcmVuKFtcbiAgICAgIHRoaXMucmVzdW1lR2FtZSxcbiAgICAgIG5ld0dhbWUsXG4gICAgICBjb250aW51ZUdhbWUsXG4gICAgICBnYW1lTW9kZSxcbiAgICAgIGdhbWVTZXR0aW5ncyxcbiAgICAgIGdhbWVSZXN1bHRzLFxuICAgIF0pO1xuICB9XG5cbiAgaGFuZGxlQ2hhbmdlR2FtZU1vZGUgPSAoeyBnYW1lTW9kZSB9LCB7IGZyb20sIGV2ZW50IH0pID0+IHtcbiAgICBpZiAoIWV2ZW50KSByZXR1cm47XG4gICAgaWYgKGZyb20gIT09ICdHYW1lTW9kZUJ0bicpIHtcbiAgICAgIC8vIGlmICghZnJvbSA9PT0gJ0dhbWVNb2RlQnRuJykge1xuICAgICAgcmV0dXJuO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBjb250ZW50ID0gZXZlbnQudGFyZ2V0LnRleHRDb250ZW50O1xuICAgICAgaWYgKGNvbnN0YW50cy5tb2Rlcy5pbmNsdWRlcyhjb250ZW50KSlcbiAgICAgICAgZXZlbnQudGFyZ2V0LnRleHRDb250ZW50ID0gZ2FtZU1vZGU7XG4gICAgICB0aGlzLnJlc3VtZUdhbWUuc2V0Q2xhc3NlcyhcbiAgICAgICAgYXBwU3RvcmUuZ2V0U3RhdGUoKS50aW1lID8gW10gOiBzdHlsZXMuZGlzYWJsZWRcbiAgICAgICk7XG4gICAgfVxuICB9O1xuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLVN0YXJ0U2NyZWVuLXNjcmVlblwiLFwiY29udGFpbmVyXCI6XCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1jb250YWluZXJcIixcImRpc2FibGVkXCI6XCJzcmMtY29tcG9uZW50cy1TdGFydFNjcmVlbi1kaXNhYmxlZFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGUgZnJvbSAnLi9UaXRsZS5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBUaXRsZSBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHN1cGVyKHtcbiAgICAgIGNsYXNzZXM6IHN0eWxlW3Byb3BzLmVsZW1lbnRdLFxuICAgICAgLi4ucHJvcHMsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiaDFcIjpcInNyYy1jb21wb25lbnRzLVRpdGxlLWgxXCIsXCJoMlwiOlwic3JjLWNvbXBvbmVudHMtVGl0bGUtaDJcIn07IiwiZXhwb3J0IGNvbnN0IGNvbnN0YW50cyA9IHtcbiAgbW9kZXM6IFsnQ0xBU1NJQycsICdSQU5ET00nLCAnQ0hBT1RJQyddLFxuICBjbGFzc2ljR3JpZDogW1xuICAgIDEsIDIsIDMsIDQsIDUsIDYsIDcsIDgsIDksIDEsIDEsIDEsIDIsIDEsIDMsIDEsIDQsIDEsIDUsIDEsIDYsIDEsIDcsIDEsIDgsXG4gICAgMSwgOSxcbiAgXSxcbn07XG4iLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBCYXNlQ29tcG9uZW50IHtcbiAgI2VsZW1lbnQgPSBudWxsO1xuICAjY2hpbGRyZW4gPSBbXTtcbiAgI3BhcmVudCA9IG51bGw7XG4gICNsaXN0ZW5lcnMgPSBbXTtcblxuICBjb25zdHJ1Y3Rvcih7IGVsZW1lbnQsIG5hbWVzcGFjZSwgcGFyZW50LCAuLi5yZXN0IH0pIHtcbiAgICBpZiAoIWVsZW1lbnQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignUHJvdmlkZSBhIHZhbGlkIGBlbGVtZW50YC4nKTtcbiAgICB9XG5cbiAgICB0aGlzLmNyZWF0ZUVsZW1lbnQoZWxlbWVudCwgbmFtZXNwYWNlKTtcbiAgICBpZiAocGFyZW50KSB0aGlzLiNwYXJlbnQgPSBwYXJlbnQ7XG5cbiAgICAvLyDQkNCy0YLQvtC80LDRgtC40YfQtdGB0LrQuNC5INCy0YvQt9C+0LIgc2V0WCDQtNC70Y8gcHJvcHNcbiAgICBPYmplY3QuZW50cmllcyhyZXN0KS5mb3JFYWNoKChba2V5LCB2YWx1ZV0pID0+IHtcbiAgICAgIGNvbnN0IG1ldGhvZCA9IGBzZXQke2tleVswXS50b1VwcGVyQ2FzZSgpfSR7a2V5LnNsaWNlKDEpfWA7XG4gICAgICBpZiAodHlwZW9mIHRoaXNbbWV0aG9kXSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICB0aGlzW21ldGhvZF0odmFsdWUpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgLy8gPT09IEdFVFRFUlMgPT09XG4gIGdldCBlbGVtZW50KCkge1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG4gIGdldCBjaGlsZHJlbigpIHtcbiAgICByZXR1cm4gdGhpcy4jY2hpbGRyZW47XG4gIH1cbiAgZ2V0IHBhcmVudCgpIHtcbiAgICByZXR1cm4gdGhpcy4jcGFyZW50O1xuICB9XG4gIGdldCByb290KCkge1xuICAgIHJldHVybiB0aGlzLiNwYXJlbnQgPyB0aGlzLiNwYXJlbnQucm9vdCA6IHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ1JFQVRJT04gPT09XG4gIGNyZWF0ZUVsZW1lbnQoZWxlbWVudCwgbmFtZXNwYWNlKSB7XG4gICAgdGhpcy4jZWxlbWVudCA9IG5hbWVzcGFjZVxuICAgICAgPyBkb2N1bWVudC5jcmVhdGVFbGVtZW50TlMobmFtZXNwYWNlLCBlbGVtZW50KVxuICAgICAgOiBkb2N1bWVudC5jcmVhdGVFbGVtZW50KGVsZW1lbnQpO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgLy8gPT09IExJU1RFTkVSUyA9PT1cbiAgc2V0TGlzdGVuZXJzKGxpc3RlbmVycykge1xuICAgIGNvbnN0IGVudHJpZXMgPSBPYmplY3QuZW50cmllcyhsaXN0ZW5lcnMpO1xuICAgIGVudHJpZXMuZm9yRWFjaCgoW2V2ZW50LCBoYW5kbGVyXSkgPT4ge1xuICAgICAgdGhpcy4jZWxlbWVudD8uYWRkRXZlbnRMaXN0ZW5lcihldmVudCwgaGFuZGxlcik7XG4gICAgICB0aGlzLiNsaXN0ZW5lcnMucHVzaCh7IGV2ZW50LCBoYW5kbGVyIH0pO1xuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlTGlzdGVuZXJzKCkge1xuICAgIHRoaXMuI2xpc3RlbmVycy5mb3JFYWNoKCh7IGV2ZW50LCBoYW5kbGVyIH0pID0+XG4gICAgICB0aGlzLiNlbGVtZW50Py5yZW1vdmVFdmVudExpc3RlbmVyKGV2ZW50LCBoYW5kbGVyKVxuICAgICk7XG4gICAgdGhpcy4jbGlzdGVuZXJzID0gW107XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ0xBU1NFUyA9PT1cbiAgc2V0Q2xhc3NlcyhjbGFzc2VzKSB7XG4gICAgdGhpcy4jZWxlbWVudD8uY2xhc3NMaXN0LmFkZCguLi50aGlzLiNub3JtYWxpemVBcnJheShjbGFzc2VzKSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZW1vdmVDbGFzc2VzKGNsYXNzZXMpIHtcbiAgICB0aGlzLiNlbGVtZW50Py5jbGFzc0xpc3QucmVtb3ZlKC4uLnRoaXMuI25vcm1hbGl6ZUFycmF5KGNsYXNzZXMpKTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHRvZ2dsZUNsYXNzZXMoY2xhc3Nlcykge1xuICAgIHRoaXMuI25vcm1hbGl6ZUFycmF5KGNsYXNzZXMpLmZvckVhY2goKGNscykgPT4ge1xuICAgICAgdGhpcy4jZWxlbWVudD8uY2xhc3NMaXN0LnRvZ2dsZShjbHMpO1xuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IEFUVFJJQlVURVMgPT09XG4gIHNldEF0dHJpYnV0ZXMoYXR0cmlidXRlcykge1xuICAgIGlmICghYXR0cmlidXRlcykgcmV0dXJuIHRoaXM7XG4gICAgT2JqZWN0LmVudHJpZXMoYXR0cmlidXRlcykuZm9yRWFjaCgoW2tleSwgdmFsdWVdKSA9PiB7XG4gICAgICBpZiAodmFsdWUgPT09IGZhbHNlIHx8IHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgdGhpcy4jZWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUoa2V5KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuI2VsZW1lbnQuc2V0QXR0cmlidXRlKGtleSwgdmFsdWUpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IENISUxEUkVOID09PVxuICBzZXRDaGlsZHJlbihjaGlsZHJlbikge1xuICAgIGNvbnN0IGZyYWdtZW50ID0gZG9jdW1lbnQuY3JlYXRlRG9jdW1lbnRGcmFnbWVudCgpO1xuICAgIGNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiB7XG4gICAgICBmcmFnbWVudC5hcHBlbmRDaGlsZChjaGlsZC5lbGVtZW50KTtcbiAgICAgIHRoaXMuI2NoaWxkcmVuLnB1c2goY2hpbGQpO1xuICAgICAgY2hpbGQuI3BhcmVudCA9IHRoaXM7XG4gICAgfSk7XG4gICAgdGhpcy4jZWxlbWVudC5hcHBlbmRDaGlsZChmcmFnbWVudCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICBzZXRDaGlsZChjaGlsZCkge1xuICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kKGNoaWxkLmVsZW1lbnQpO1xuICAgIHRoaXMuI2NoaWxkcmVuLnB1c2goY2hpbGQpO1xuICAgIGNoaWxkLiNwYXJlbnQgPSB0aGlzO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlQ2hpbGQoY2hpbGQpIHtcbiAgICBjb25zdCBpbmRleCA9IHRoaXMuI2NoaWxkcmVuLmluZGV4T2YoY2hpbGQpO1xuICAgIGlmIChpbmRleCAhPT0gLTEpIHtcbiAgICAgIGNoaWxkLnJlbW92ZSgpO1xuICAgICAgdGhpcy4jY2hpbGRyZW4uc3BsaWNlKGluZGV4LCAxKTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ09OVEVOVCA9PT1cbiAgc2V0Q29udGVudChjb250ZW50KSB7XG4gICAgaWYgKHR5cGVvZiBjb250ZW50ID09PSAnc3RyaW5nJyB8fCB0eXBlb2YgY29udGVudCA9PT0gJ251bWJlcicpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQudGV4dENvbnRlbnQgPSBjb250ZW50O1xuICAgIH0gZWxzZSBpZiAoY29udGVudCBpbnN0YW5jZW9mIE5vZGUpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQudGV4dENvbnRlbnQgPSAnJztcbiAgICAgIHRoaXMuI2VsZW1lbnQuYXBwZW5kQ2hpbGQoY29udGVudCk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IFNIT1JUQ1VUIFNFVFRFUlMgPT09XG4gIHNldElkKGlkKSB7XG4gICAgdGhpcy4jZWxlbWVudC5pZCA9IGlkO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFRpdGxlKHRpdGxlKSB7XG4gICAgdGhpcy4jZWxlbWVudC50aXRsZSA9IHRpdGxlO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFNyYyhzcmMpIHtcbiAgICB0aGlzLiNlbGVtZW50LnNyYyA9IHNyYztcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRIcmVmKGhyZWYpIHtcbiAgICB0aGlzLiNlbGVtZW50LmhyZWYgPSBocmVmO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldFR5cGUodHlwZSkge1xuICAgIHRoaXMuI2VsZW1lbnQudHlwZSA9IHR5cGU7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0QWx0KGFsdCkge1xuICAgIHRoaXMuI2VsZW1lbnQuYWx0ID0gYWx0O1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldE5hbWUobmFtZSkge1xuICAgIHRoaXMuI2VsZW1lbnQubmFtZSA9IG5hbWU7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0UGxhY2Vob2xkZXIocCkge1xuICAgIHRoaXMuI2VsZW1lbnQucGxhY2Vob2xkZXIgPSBwO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgLy8gPT09IFNFQVJDSCA9PT1cbiAgZmluZFBhcmVudChjbGFzc05hbWUpIHtcbiAgICBsZXQgY3VycmVudCA9IHRoaXMucGFyZW50O1xuICAgIHdoaWxlIChjdXJyZW50KSB7XG4gICAgICBpZiAoY3VycmVudC5jb25zdHJ1Y3Rvci5uYW1lID09PSBjbGFzc05hbWUpIHJldHVybiBjdXJyZW50O1xuICAgICAgY3VycmVudCA9IGN1cnJlbnQucGFyZW50O1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIGZpbmRDaGlsZChjbGFzc05hbWUpIHtcbiAgICBmb3IgKGNvbnN0IGNoaWxkIG9mIHRoaXMuI2NoaWxkcmVuKSB7XG4gICAgICBpZiAoY2hpbGQuY29uc3RydWN0b3IubmFtZSA9PT0gY2xhc3NOYW1lKSByZXR1cm4gY2hpbGQ7XG4gICAgICBjb25zdCBmb3VuZCA9IGNoaWxkLmZpbmRDaGlsZChjbGFzc05hbWUpO1xuICAgICAgaWYgKGZvdW5kKSByZXR1cm4gZm91bmQ7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgLy8gPT09IExJRkVDWUNMRSA9PT1cbiAgb25Nb3VudCgpIHt9XG4gIG9uVW5tb3VudCgpIHt9XG5cbiAgcmVtb3ZlKCkge1xuICAgIHRoaXMub25Vbm1vdW50Py4oKTsgLy8g0LLRi9C30L7QsiDQtNC+INGD0LTQsNC70LXQvdC40Y8gZWxlbWVudFxuICAgIHRoaXMucmVtb3ZlTGlzdGVuZXJzKCk7XG5cbiAgICAvLyDRgdC90LDRh9Cw0LvQsCDRg9Cx0LjRgNCw0LXQvCDQv9C+0LTQv9C40YHQutC4INC90LAgU3RvcmVcbiAgICBpZiAoQXJyYXkuaXNBcnJheSh0aGlzLnVuc3Vic2NyaWJlcykpIHtcbiAgICAgIHRoaXMudW5zdWJzY3JpYmVzLmZvckVhY2goKHUpID0+IHR5cGVvZiB1ID09PSAnZnVuY3Rpb24nICYmIHUoKSk7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IG51bGw7XG4gICAgfVxuXG4gICAgLy8g0YLQtdC/0LXRgNGMINC80L7QttC90L4g0YPQtNCw0LvRj9GC0YwgRE9NINC4INC00LXRgtC10LlcbiAgICBpZiAodGhpcy4jZWxlbWVudD8ucGFyZW50Tm9kZSkge1xuICAgICAgdGhpcy4jZWxlbWVudC5wYXJlbnROb2RlLnJlbW92ZUNoaWxkKHRoaXMuI2VsZW1lbnQpO1xuICAgIH1cbiAgICB0aGlzLiNjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuI2NoaWxkcmVuID0gW107XG5cbiAgICBpZiAodGhpcy4jcGFyZW50Py5jaGlsZHJlbikge1xuICAgICAgY29uc3QgaW5kZXggPSB0aGlzLiNwYXJlbnQuY2hpbGRyZW4uaW5kZXhPZih0aGlzKTtcbiAgICAgIGlmIChpbmRleCAhPT0gLTEpIHRoaXMuI3BhcmVudC5jaGlsZHJlbi5zcGxpY2UoaW5kZXgsIDEpO1xuICAgIH1cblxuICAgIHRoaXMuI3BhcmVudCA9IG51bGw7XG4gICAgdGhpcy4jZWxlbWVudCA9IG51bGw7XG4gIH1cblxuICAvLyA9PT0gVklTSUJJTElUWSA9PT1cblxuICBzaG93KCkge1xuICAgIHRoaXMucmVtb3ZlQ2xhc3NlcygnaGlkZGVuJyk7XG4gICAgdGhpcy5zZXRDbGFzc2VzKCd2aXNpYmxlJyk7XG4gIH1cblxuICBoaWRlKCkge1xuICAgIHRoaXMucmVtb3ZlQ2xhc3NlcygndmlzaWJsZScpO1xuICAgIHRoaXMuc2V0Q2xhc3NlcygnaGlkZGVuJyk7XG4gIH1cblxuICB0b2dnbGUoKSB7XG4gICAgaWYgKHRoaXMuZWxlbWVudC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICB0aGlzLnNob3coKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5oaWRlKCk7XG4gICAgfVxuICB9XG5cbiAgLy8gPT09IFVUSUxTID09PVxuICAjbm9ybWFsaXplQXJyYXkodmFsdWUpIHtcbiAgICByZXR1cm4gQXJyYXkuaXNBcnJheSh2YWx1ZSkgPyB2YWx1ZSA6IFt2YWx1ZV07XG4gIH1cbn1cbiIsImV4cG9ydCBkZWZhdWx0IGNsYXNzIFN0b3JlIHtcbiAgI3N0YXRlO1xuICAjbGlzdGVuZXJzID0gbmV3IFNldCgpO1xuXG4gIGNvbnN0cnVjdG9yKGluaXRpYWxTdGF0ZSA9IHt9KSB7XG4gICAgdGhpcy4jc3RhdGUgPSBzdHJ1Y3R1cmVkQ2xvbmUoaW5pdGlhbFN0YXRlKTtcbiAgfVxuXG4gIGdldFN0YXRlKCkge1xuICAgIHJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUodGhpcy4jc3RhdGUpO1xuICB9XG5cbiAgc2V0U3RhdGUocGFydGlhbFN0YXRlLCBzaWduYWwgPSB7fSkge1xuICAgIHRoaXMuI3N0YXRlID0geyAuLi50aGlzLiNzdGF0ZSwgLi4uc3RydWN0dXJlZENsb25lKHBhcnRpYWxTdGF0ZSkgfTtcbiAgICB0aGlzLiNub3RpZnkoc2lnbmFsKTtcbiAgfVxuXG4gIHN1YnNjcmliZShsaXN0ZW5lcnMpIHtcbiAgICByZXR1cm4gbGlzdGVuZXJzLm1hcCgobGlzdGVuZXIpID0+IHtcbiAgICAgIGNvbnN0IHNpZ25hbCA9IHt9O1xuICAgICAgdGhpcy4jbGlzdGVuZXJzLmFkZChsaXN0ZW5lcik7XG4gICAgICBsaXN0ZW5lcih0aGlzLmdldFN0YXRlKCksIHNpZ25hbCk7XG4gICAgICByZXR1cm4gKCkgPT4gdGhpcy4jbGlzdGVuZXJzLmRlbGV0ZShsaXN0ZW5lcik7XG4gICAgfSk7XG4gIH1cblxuICAvLyAjbm90aWZ5KHNpZ25hbCkge1xuICAvLyAgIGZvciAoY29uc3QgbGlzdGVuZXIgb2YgdGhpcy4jbGlzdGVuZXJzKSB7XG4gIC8vICAgICB0cnkge1xuICAvLyAgICAgICBsaXN0ZW5lcih0aGlzLmdldFN0YXRlKCksIHNpZ25hbCk7XG4gIC8vICAgICB9IGNhdGNoIChlcnIpIHtcbiAgLy8gICAgICAgdGhyb3cgbmV3IEVycm9yKGVycik7XG4gIC8vICAgICB9XG4gIC8vICAgfVxuICAvLyB9XG5cbiAgI25vdGlmeShzaWduYWwpIHtcbiAgICAvLyDQv9GA0LXQstGA0LDRidCw0LXQvCBTZXQg0LIg0LzQsNGB0YHQuNCyLCDRh9GC0L7QsdGLINC40LzQtdGC0Ywg0YHRgtCw0LHQuNC70YzQvdC+ZSDQv9C10YDQtdGH0LjRgdC70LXQvdC40LVcbiAgICBbLi4udGhpcy4jbGlzdGVuZXJzXS5mb3JFYWNoKChsaXN0ZW5lcikgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgbGlzdGVuZXIodGhpcy5nZXRTdGF0ZSgpLCBzaWduYWwpO1xuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIC8vINCy0YvQstC+0LTQuNC8INC40L3RhNC+0YDQvNCw0YbQuNGOINC+INC/0YDQvtCx0LvQtdC80L3QvtC8INGB0LvRg9GI0LDRgtC10LvQtVxuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IG5hbWUgPSBsaXN0ZW5lci5uYW1lIHx8IGxpc3RlbmVyLnRvU3RyaW5nKCkuc2xpY2UoMCwgMTIwKTtcbiAgICAgICAgICBjb25zb2xlLmVycm9yKFxuICAgICAgICAgICAgJ1N0b3JlIGxpc3RlbmVyIGVycm9yIGluOicsXG4gICAgICAgICAgICBuYW1lLFxuICAgICAgICAgICAgJ1xcbnNpZ25hbDonLFxuICAgICAgICAgICAgc2lnbmFsLFxuICAgICAgICAgICAgJ1xcbmVycm9yOicsXG4gICAgICAgICAgICBlcnJcbiAgICAgICAgICApO1xuICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICBjb25zb2xlLmVycm9yKFxuICAgICAgICAgICAgJ1N0b3JlIGxpc3RlbmVyIGVycm9yIChjb3VsZCBub3Qgc3RyaW5naWZ5IGxpc3RlbmVyKS4nLFxuICAgICAgICAgICAgZXJyXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuICB9XG59XG4iLCJpbXBvcnQgU3RvcmUgZnJvbSAnLi9TdG9yZSc7XG5cbmNvbnN0IGluaXRpYWwgPSB7XG4gIGdhbWVNb2RlOiAnQ0xBU1NJQycsXG4gIHNjcmVlbjogJ1NUQVJUJyxcbiAgcHJldlNjcmVlbjogJ1NUQVJUJyxcbiAgaGFzU2F2ZTogZmFsc2UsXG4gIHRpbWU6IDAsXG4gIHNvdW5kOiAnT04nLFxuICB0aGVtZTogJ0xJR0hUJyxcblxuICBncmlkOiBbXSxcbiAgc2NvcmU6IDAsXG5cbiAgYWRkTnVtc0xpbWl0OiAxMCxcbiAgYWRkTnVtc1VzZWQ6IDAsXG5cbiAgZXJhc2VyOiAnT0ZGJyxcbiAgZXJhc2VyTGltaXQ6IDUsXG4gIGVyYXNlclVzZWQ6IDAsXG59O1xuXG5jb25zdCBhcHBTdG9yZSA9IG5ldyBTdG9yZShpbml0aWFsKTtcbmV4cG9ydCBkZWZhdWx0IGFwcFN0b3JlO1xuIiwiaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4vYXBwU3RvcmUnO1xuaW1wb3J0IHsgYXBwUmVkdWNlciB9IGZyb20gJy4vcmVkdWNlcic7XG4vLyDQtNC+0LHRgNGL0Lkg0LLQtdGH0LXRgCwg0Y8g0LTQuNGB0L/QtdGC0YfQtdGALCDQtNC10YDQttC40YLQtSDQvtCx0YrQtdC60YIg0YEg0YLQuNC/0L7QvCDQtNC10LnRgdGC0LLQuNGPXG5leHBvcnQgZnVuY3Rpb24gZGlzcGF0Y2goc2lnbmFsKSB7XG4gIC8vIHsgdHlwZTogJ1NIT1dfQVBQJyB9XG4gIGNvbnN0IG5ld1N0YXRlID0gYXBwUmVkdWNlcihhcHBTdG9yZS5nZXRTdGF0ZSgpLCBzaWduYWwpOyAvLyDQstGL0LfQvtCyINGA0LXQtNGO0YHQtdGA0LAg0YEg0YLQtdC60YPRidC40Lwg0YHQvtGB0YLQvtGP0L3QuNC10Lwg0Lgg0L7QsdGK0LXQutGC0L7QvCDRgtC40L/QsCDQtNC10LnRgdGC0LLQuNGPXG4gIC8vINGA0LXQtNGO0YHQtdGAINC60L7Qu9C00YPQtdGCIC0+INGB0LzQvtGA0YLQuCDRgNC10LTRjtGB0LXRgFxuXG4gIGFwcFN0b3JlLnNldFN0YXRlKG5ld1N0YXRlLCBzaWduYWwpOyAvLyDQv9GA0LjRgdCy0LDQuNCy0LDQtdGCINC90L7QstGL0Lkg0L7QsdGK0LXQutGCINGB0L7RgdGC0L7Rj9C90LxcbiAgLy/QtNCw0LvQtdC1INC/0YDQvtC40YHRhdC+0LTQuNGCINC+0L/QvtCy0LXRidC10L3QuNC1INC/0L7QtNC/0LjRgdC+0YLRi1xuICAvLyDRgdC70L7QttC90LDQsNCw0LDQsNCwXG59XG4iLCJleHBvcnQgZnVuY3Rpb24gYXBwUmVkdWNlcihzdGF0ZSwgc2lnbmFsKSB7XG4gIGNvbnN0IHsgdHlwZSB9ID0gc2lnbmFsO1xuXG4gIC8vINCh0LzQtdC90LAg0Y3QutGA0LDQvdCwXG4gIGlmICh0eXBlLnN0YXJ0c1dpdGgoJ3NjcmVlbl8nKSkge1xuICAgIGNvbnN0IG5ld1N0YXRlID0ge1xuICAgICAgLi4uc3RhdGUsXG4gICAgICBwcmV2U2NyZWVuOiBzdGF0ZS5zY3JlZW4sXG4gICAgICBzY3JlZW46IHR5cGUuc3BsaXQoJ18nKS5hdCgtMSksXG4gICAgfTtcblxuICAgIHJldHVybiBuZXdTdGF0ZTtcbiAgfVxuXG4gIHN3aXRjaCAodHlwZSkge1xuICAgIC8vINCh0LzQtdC90LAg0YDQtdC20LjQvNCwINC40LPRgNGLIOKAlCDRgtC10L/QtdGA0Ywg0YLQsNC60LbQtSDQvtCx0L3Rg9C70Y/QtdC8INCz0YDQuNC0XG4gICAgY2FzZSAnZ2FtZU1vZGVfQ0xBU1NJQyc6XG4gICAgY2FzZSAnZ2FtZU1vZGVfUkFORE9NJzpcbiAgICBjYXNlICdnYW1lTW9kZV9DSEFPVElDJzpcbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICBnYW1lTW9kZTogdHlwZS5zcGxpdCgnXycpWzFdLCAvLyAnQ0xBU1NJQycsICdSQU5ET00nLCAnQ0hBT1RJQydcbiAgICAgICAgZ3JpZDogW10sIC8vINGB0LHRgNC+0YEg0LPRgNC40LTQsCDQv9GA0Lgg0YHQvNC10L3QtSDRgNC10LbQuNC80LBcbiAgICAgIH07XG5cbiAgICBjYXNlICd0aW1lcl9USUNLJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCB0aW1lOiBzdGF0ZS50aW1lICsgMSB9O1xuICAgIGNhc2UgJ3RpbWVyX1JFU0VUJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCB0aW1lOiAwIH07XG4gICAgY2FzZSAnc2NvcmVfUkVTRVQnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHNjb3JlOiAwIH07XG4gICAgY2FzZSAnYWRkTnVtc19SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgYWRkTnVtc1VzZWQ6IDAgfTtcbiAgICBjYXNlICdlcmFzZXJfUkVTRVQnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIGVyYXNlclVzZWQ6IDAgfTtcbiAgICBjYXNlICdncmlkX1JFU0VUJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBncmlkOiBbXSB9O1xuICAgIGNhc2UgJ3NvdW5kX1RPR0dMRSc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgc291bmQ6IHN0YXRlLnNvdW5kID09PSAnT04nID8gJ09GRicgOiAnT04nIH07XG4gICAgY2FzZSAnZXJhc2VyX1RPR0dMRSc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgZXJhc2VyOiBzdGF0ZS5lcmFzZXIgPT09ICdPTicgPyAnT0ZGJyA6ICdPTicgfTtcbiAgICBjYXNlICd0aGVtZV9UT0dHTEUnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHRoZW1lOiBzdGF0ZS50aGVtZSA9PT0gJ0xJR0hUJyA/ICdEQVJLJyA6ICdMSUdIVCcgfTtcbiAgICBjYXNlICdncmlkX1VQREFURSc6XG4gICAgICByZXR1cm4ge1xuICAgICAgICAuLi5zdGF0ZSxcbiAgICAgICAgZ3JpZDogWy4uLnNpZ25hbC5ncmlkXSxcbiAgICAgICAgYWRkTnVtc1VzZWQ6IHNpZ25hbC5hZGROdW1zVXNlZCA/PyBzdGF0ZS5hZGROdW1zVXNlZCxcbiAgICAgIH07XG4gICAgY2FzZSAndXBkYXRlX0dBTUVTVEFURSc6XG4gICAgICByZXR1cm4gc3RydWN0dXJlZENsb25lKHNpZ25hbC5uZXdTdGF0ZSk7XG4gICAgY2FzZSAnRVJBU0VSX1VTRSc6XG4gICAgICBpZiAoc3RhdGUuZXJhc2VyVXNlZCA+PSBzdGF0ZS5lcmFzZXJMaW1pdCkgcmV0dXJuIHN0YXRlOyAvLyDQu9C40LzQuNGCINC00L7RgdGC0LjQs9C90YPRglxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIGVyYXNlclVzZWQ6IHN0YXRlLmVyYXNlclVzZWQgKyAxLFxuICAgICAgfTtcblxuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gc3RhdGU7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IHt9OyIsImV4cG9ydCBmdW5jdGlvbiBjb3VudFBhaXJzKGdyaWQpIHtcbiAgY29uc3QgY29scyA9IDk7XG4gIGNvbnN0IHBhaXJzID0gW107XG4gIGNvbnN0IHVzZWRJbmRpY2VzID0gbmV3IFNldCgpO1xuXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgZ3JpZC5sZW5ndGg7IGkrKykge1xuICAgIGlmICh1c2VkSW5kaWNlcy5oYXMoaSkgfHwgZ3JpZFtpXS52YWx1ZSA9PT0gJycpIGNvbnRpbnVlO1xuXG4gICAgY29uc3QgY3VycmVudFZhbCA9IE51bWJlcihncmlkW2ldLnZhbHVlKTtcbiAgICBpZiAoaXNOYU4oY3VycmVudFZhbCkpIGNvbnRpbnVlO1xuXG4gICAgLy8g0JPQvtGA0LjQt9C+0L3RgtCw0LvRjDog0LjRidC10Lwg0YHQv9GA0LDQstCwXG4gICAgZm9yIChsZXQgaiA9IGkgKyAxOyBqIDwgaSArIGNvbHMgJiYgaiA8IGdyaWQubGVuZ3RoOyBqKyspIHtcbiAgICAgIGlmICh1c2VkSW5kaWNlcy5oYXMoaikpIGNvbnRpbnVlO1xuICAgICAgaWYgKGdyaWRbal0udmFsdWUgPT09ICcnKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgbmV4dFZhbCA9IE51bWJlcihncmlkW2pdLnZhbHVlKTtcbiAgICAgIGlmIChpc05hTihuZXh0VmFsKSkgYnJlYWs7XG5cbiAgICAgIGlmIChjdXJyZW50VmFsID09PSBuZXh0VmFsIHx8IGN1cnJlbnRWYWwgKyBuZXh0VmFsID09PSAxMCkge1xuICAgICAgICBwYWlycy5wdXNoKFtpLCBqXSk7XG4gICAgICAgIHVzZWRJbmRpY2VzLmFkZChpKTtcbiAgICAgICAgdXNlZEluZGljZXMuYWRkKGopO1xuICAgICAgfVxuICAgICAgYnJlYWs7IC8vINC/0L7RgdC70LUg0L/QtdGA0LLQvtC5INC90LXQv9GD0YHRgtC+0Lkg0Y/Rh9C10LnQutC4INC+0YHRgtCw0L3QsNCy0LvQuNCy0LDQtdC8INC/0L7QuNGB0LpcbiAgICB9XG5cbiAgICAvLyDQktC10YDRgtC40LrQsNC70Yw6INC40YnQtdC8INCy0L3QuNC3XG4gICAgZm9yIChsZXQgaiA9IGkgKyBjb2xzOyBqIDwgZ3JpZC5sZW5ndGg7IGogKz0gY29scykge1xuICAgICAgaWYgKHVzZWRJbmRpY2VzLmhhcyhqKSkgY29udGludWU7XG4gICAgICBpZiAoZ3JpZFtqXS52YWx1ZSA9PT0gJycpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBuZXh0VmFsID0gTnVtYmVyKGdyaWRbal0udmFsdWUpO1xuICAgICAgaWYgKGlzTmFOKG5leHRWYWwpKSBicmVhaztcblxuICAgICAgaWYgKGN1cnJlbnRWYWwgPT09IG5leHRWYWwgfHwgY3VycmVudFZhbCArIG5leHRWYWwgPT09IDEwKSB7XG4gICAgICAgIHBhaXJzLnB1c2goW2ksIGpdKTtcbiAgICAgICAgdXNlZEluZGljZXMuYWRkKGkpO1xuICAgICAgICB1c2VkSW5kaWNlcy5hZGQoaik7XG4gICAgICB9XG4gICAgICBicmVhazsgLy8g0L/QvtGB0LvQtSDQv9C10YDQstC+0Lkg0L3QtdC/0YPRgdGC0L7QuSDRj9GH0LXQudC60Lgg0L7RgdGC0LDQvdCw0LLQu9C40LLQsNC10Lwg0L/QvtC40YHQulxuICAgIH1cbiAgfVxuXG4gIHJldHVybiBwYWlycztcbn1cbiIsImltcG9ydCB7IGNvbnN0YW50cyB9IGZyb20gJ0AvY29uc3RhbnRzL2dhbWVDb25zdGFudHMnO1xuaW1wb3J0IGdldFJhbmRvbUludCBmcm9tICdAL3V0aWxzL2dldFJhbmRvbUludCc7XG5pbXBvcnQgc2h1ZmZsZUFycmF5IGZyb20gJ0AvdXRpbHMvc2h1ZmZsZUFycmF5JztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBjcmVhdGVHcmlkKCkge1xuICBjb25zdCB7IGdhbWVNb2RlIH0gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICBjb25zdCBiYXNlID0gY29uc3RhbnRzLmNsYXNzaWNHcmlkO1xuICBjb25zdCBhcnIgPSB7XG4gICAgQ0xBU1NJQzogYmFzZSxcbiAgICBSQU5ET006IHNodWZmbGVBcnJheShiYXNlKSxcbiAgICBDSEFPVElDOiBBcnJheS5mcm9tKHsgbGVuZ3RoOiAyNyB9LCAoKSA9PiBnZXRSYW5kb21JbnQoMSwgOSkpLFxuICB9W2dhbWVNb2RlXTtcblxuICByZXR1cm4gYXJyLm1hcCgodmFsdWUsIGlkKSA9PiAoeyBpZCwgdmFsdWUsIHNlbGVjdGVkOiBmYWxzZSwgYWN0aXZlOiB0cnVlIH0pKTtcbn1cbiIsImltcG9ydCBzZWxlY3RTb3VuZCBmcm9tICcuLi9hc3NldHMvc291bmRzL3NlbGVjdC5tcDMnO1xuaW1wb3J0IGRlc2VsZWN0U291bmQgZnJvbSAnLi4vYXNzZXRzL3NvdW5kcy9kZXNlbGVjdC5tcDMnO1xuaW1wb3J0IHN1Y2Nlc3NTb3VuZCBmcm9tICcuLi9hc3NldHMvc291bmRzL3N1Y2Nlc3MubXAzJztcblxuLy8gY2VsbFN0YXRlID0geyBpZCwgdmFsdWUsIHNlbGVjdGVkOiBmYWxzZSwgYWN0aXZlOiB0cnVlIH1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gZ2FtZUxvZ2ljKGV2ZW50LCBhcHBTdG9yZUNvcHkpIHtcbiAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZUNvcHk7XG4gIGNvbnN0IGNlbGwgPSBldmVudC50YXJnZXQ7XG4gIGNvbnN0IGNlbGxJZCA9IGNlbGw/LmRhdGFzZXQ/LmlkO1xuICBpZiAoY2VsbElkID09IG51bGwpIHJldHVybiBzdGF0ZTtcblxuICBjb25zdCBjZWxsU3RhdGUgPSBzdGF0ZS5ncmlkLmZpbmQoKGUpID0+IFN0cmluZyhjZWxsSWQpID09PSBTdHJpbmcoZS5pZCkpO1xuICBpZiAoIWNlbGxTdGF0ZSkgcmV0dXJuIHN0YXRlO1xuXG4gIGhhbmRsZVNlbGVjdGlvbihzdGF0ZSwgY2VsbFN0YXRlKTtcblxuICByZXR1cm4gc3RhdGU7XG59XG5cbmZ1bmN0aW9uIGhhbmRsZVNlbGVjdGlvbihzdGF0ZSwgY2VsbFN0YXRlKSB7XG4gIGNvbnN0IGZpcnN0U2VsZWN0ZWQgPSBzdGF0ZS5ncmlkLmZpbmQoKGMpID0+IGMuc2VsZWN0ZWQgJiYgYyAhPT0gY2VsbFN0YXRlKTtcblxuICBpZiAoIWZpcnN0U2VsZWN0ZWQgfHwgY2VsbFN0YXRlLnNlbGVjdGVkKSB7XG4gICAgY2VsbFN0YXRlLnNlbGVjdGVkXG4gICAgICA/IGRlc2VsZWN0Q2VsbChzdGF0ZSwgY2VsbFN0YXRlKVxuICAgICAgOiBzZWxlY3RDZWxsKHN0YXRlLCBjZWxsU3RhdGUpO1xuICB9IGVsc2Uge1xuICAgIGNoZWNrUGFpcihzdGF0ZSwgZmlyc3RTZWxlY3RlZCwgY2VsbFN0YXRlKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBzZWxlY3RDZWxsKHN0YXRlLCBjZWxsU3RhdGUpIHtcbiAgY2VsbFN0YXRlLnNlbGVjdGVkID0gdHJ1ZTtcbiAgcGxheVNvdW5kKHN0YXRlLCBzZWxlY3RTb3VuZCk7XG59XG5cbmZ1bmN0aW9uIGRlc2VsZWN0Q2VsbChzdGF0ZSwgY2VsbFN0YXRlKSB7XG4gIGNlbGxTdGF0ZS5zZWxlY3RlZCA9IGZhbHNlO1xuICBwbGF5U291bmQoc3RhdGUsIGRlc2VsZWN0U291bmQpO1xufVxuXG5mdW5jdGlvbiBwbGF5U291bmQoc3RhdGUsIHNvdW5kRmlsZSkge1xuICBpZiAoc3RhdGUuc291bmQgPT09ICdPTicpIHtcbiAgICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpbyhzb3VuZEZpbGUpO1xuICAgIGF1ZGlvXG4gICAgICAucGxheSgpXG4gICAgICAuY2F0Y2goKGVycikgPT4gY29uc29sZS5lcnJvcign0J7RiNC40LHQutCwINCy0L7RgdC/0YDQvtC40LfQstC10LTQtdC90LjRjyDQt9Cy0YPQutCwOicsIGVycikpO1xuICB9XG59XG5cbmZ1bmN0aW9uIGNoZWNrUGFpcihzdGF0ZSwgZmlyc3RDZWxsLCBzZWNvbmRDZWxsKSB7XG4gIGNvbnN0IGZpcnN0SW5kZXggPSBzdGF0ZS5ncmlkLmluZGV4T2YoZmlyc3RDZWxsKTtcbiAgY29uc3Qgc2Vjb25kSW5kZXggPSBzdGF0ZS5ncmlkLmluZGV4T2Yoc2Vjb25kQ2VsbCk7XG4gIGNvbnN0IGZpcnN0VmFsdWUgPSBmaXJzdENlbGwudmFsdWU7XG4gIGNvbnN0IHNlY29uZFZhbHVlID0gc2Vjb25kQ2VsbC52YWx1ZTtcblxuICBjb25zdCBjb2xzID0gOTsgLy8g0YjQuNGA0LjQvdCwINCz0YDQuNC00LBcblxuICBsZXQgcGF0aENsZWFyID0gZmFsc2U7XG5cbiAgaWYgKGZpcnN0SW5kZXggPT09IHNlY29uZEluZGV4KSByZXR1cm47XG5cbiAgY29uc3QgZmlyc3RSb3cgPSBNYXRoLmZsb29yKGZpcnN0SW5kZXggLyBjb2xzKTtcbiAgY29uc3Qgc2Vjb25kUm93ID0gTWF0aC5mbG9vcihzZWNvbmRJbmRleCAvIGNvbHMpO1xuXG4gIGNvbnN0IGZpcnN0Q29sID0gZmlyc3RJbmRleCAlIGNvbHM7XG4gIGNvbnN0IHNlY29uZENvbCA9IHNlY29uZEluZGV4ICUgY29scztcblxuICBpZiAoZmlyc3RSb3cgPT09IHNlY29uZFJvdykge1xuICAgIC8vINCT0L7RgNC40LfQvtC90YLQsNC70Yw6INC/0YDQvtCy0LXRgNGP0LXQvCDQstGB0LUg0LrQu9C10YLQutC4INC80LXQttC00YNcbiAgICBjb25zdCBzdGFydCA9IE1hdGgubWluKGZpcnN0SW5kZXgsIHNlY29uZEluZGV4KSArIDE7XG4gICAgY29uc3QgZW5kID0gTWF0aC5tYXgoZmlyc3RJbmRleCwgc2Vjb25kSW5kZXgpO1xuICAgIHBhdGhDbGVhciA9IHN0YXRlLmdyaWQuc2xpY2Uoc3RhcnQsIGVuZCkuZXZlcnkoKGMpID0+IGMudmFsdWUgPT09ICcnKTtcbiAgfSBlbHNlIGlmIChmaXJzdENvbCA9PT0gc2Vjb25kQ29sKSB7XG4gICAgLy8g0JLQtdGA0YLQuNC60LDQu9GMOiDQv9GA0L7QstC10YDRj9C10Lwg0LLRgdC1INC60LvQtdGC0LrQuCDQvNC10LbQtNGDXG4gICAgY29uc3Qgc3RhcnRSb3cgPSBNYXRoLm1pbihmaXJzdFJvdywgc2Vjb25kUm93KSArIDE7XG4gICAgY29uc3QgZW5kUm93ID0gTWF0aC5tYXgoZmlyc3RSb3csIHNlY29uZFJvdyk7XG4gICAgcGF0aENsZWFyID0gdHJ1ZTtcbiAgICBmb3IgKGxldCByID0gc3RhcnRSb3c7IHIgPCBlbmRSb3c7IHIrKykge1xuICAgICAgY29uc3QgaWR4ID0gciAqIGNvbHMgKyBmaXJzdENvbDtcbiAgICAgIGlmIChzdGF0ZS5ncmlkW2lkeF0/LnZhbHVlICE9PSAnJykge1xuICAgICAgICBwYXRoQ2xlYXIgPSBmYWxzZTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuICB9IGVsc2UgaWYgKE1hdGguYWJzKGZpcnN0Um93IC0gc2Vjb25kUm93KSA9PT0gMSkge1xuICAgIC8vINCf0YDQvtCy0LXRgNC60LAg0L/QtdGA0LXRhdC+0LTQsCDRh9C10YDQtdC3INCz0YDQsNC90LjRhtGDINGB0YLRgNC+0LogKNC/0L7RgdC70LXQtNC90Y/RjyDQutC70LXRgtC60LAg0L7QtNC90L7QuSDRgdGC0YDQvtC60Lgg0Lgg0L/QtdGA0LLQsNGPINC00YDRg9Cz0L7QuSlcbiAgICBjb25zdCB0b3BJbmRleCA9IE1hdGgubWluKGZpcnN0SW5kZXgsIHNlY29uZEluZGV4KTtcbiAgICBjb25zdCBib3R0b21JbmRleCA9IE1hdGgubWF4KGZpcnN0SW5kZXgsIHNlY29uZEluZGV4KTtcblxuICAgIGNvbnN0IHRvcFJvd0VuZCA9IE1hdGguZmxvb3IodG9wSW5kZXggLyBjb2xzKSAqIGNvbHMgKyAoY29scyAtIDEpO1xuICAgIGNvbnN0IGJvdHRvbVJvd1N0YXJ0ID0gTWF0aC5mbG9vcihib3R0b21JbmRleCAvIGNvbHMpICogY29scztcblxuICAgIGNvbnN0IHBhcnQxID0gc3RhdGUuZ3JpZC5zbGljZSh0b3BJbmRleCArIDEsIHRvcFJvd0VuZCArIDEpO1xuICAgIGNvbnN0IHBhcnQyID0gc3RhdGUuZ3JpZC5zbGljZShib3R0b21Sb3dTdGFydCwgYm90dG9tSW5kZXgpO1xuXG4gICAgcGF0aENsZWFyID0gWy4uLnBhcnQxLCAuLi5wYXJ0Ml0uZXZlcnkoKGMpID0+IGMudmFsdWUgPT09ICcnKTtcbiAgfVxuXG4gIC8vINCf0YDQvtCy0LXRgNC60LAg0L3QsCDQstCw0LvQuNC00L3Rg9GOINC/0LDRgNGDXG4gIGNvbnN0IGlzVmFsaWRQYWlyID1cbiAgICBmaXJzdFZhbHVlID09PSBzZWNvbmRWYWx1ZSB8fCAvLyDQvtC00LjQvdCw0LrQvtCy0YvQtSDRh9C40YHQu9CwXG4gICAgZmlyc3RWYWx1ZSArIHNlY29uZFZhbHVlID09PSAxMCB8fCAvLyDRgdGD0LzQvNCwIDEwXG4gICAgKGZpcnN0VmFsdWUgPT09IDUgJiYgc2Vjb25kVmFsdWUgPT09IDUpOyAvLyDQtNCy0L7QudC90LDRjyDQv9GP0YLRkdGA0LrQsCDQsdC+0L3Rg9GBXG5cbiAgaWYgKHBhdGhDbGVhciAmJiBpc1ZhbGlkUGFpcikge1xuICAgIC8vINCj0LHQuNGA0LDQtdC8INGH0LjRgdC70LAg0LjQtyDQs9GA0LjQtNCwXG4gICAgW2ZpcnN0Q2VsbCwgc2Vjb25kQ2VsbF0uZm9yRWFjaCgoYykgPT4ge1xuICAgICAgYy52YWx1ZSA9ICcnO1xuICAgICAgYy5zZWxlY3RlZCA9IGZhbHNlO1xuICAgICAgYy5hY3RpdmUgPSBmYWxzZTtcbiAgICB9KTtcblxuICAgIC8vINCd0LDRh9C40YHQu9C10L3QuNC1INC+0YfQutC+0LJcbiAgICBpZiAoZmlyc3RWYWx1ZSA9PT0gNSAmJiBzZWNvbmRWYWx1ZSA9PT0gNSkge1xuICAgICAgc3RhdGUuc2NvcmUgKz0gMztcbiAgICB9IGVsc2UgaWYgKGZpcnN0VmFsdWUgKyBzZWNvbmRWYWx1ZSA9PT0gMTApIHtcbiAgICAgIHN0YXRlLnNjb3JlICs9IDI7XG4gICAgfSBlbHNlIHtcbiAgICAgIHN0YXRlLnNjb3JlICs9IDE7XG4gICAgfVxuXG4gICAgcGxheVNvdW5kKHN0YXRlLCBzdWNjZXNzU291bmQpO1xuICB9IGVsc2Uge1xuICAgIC8vINCd0LXQstCw0LvQuNC00L3QsNGPINC/0LDRgNCwIOKAlCDRgdC90LjQvNCw0LXQvCDQstGL0LTQtdC70LXQvdC40LVcbiAgICBbZmlyc3RDZWxsLCBzZWNvbmRDZWxsXS5mb3JFYWNoKChjKSA9PiAoYy5zZWxlY3RlZCA9IGZhbHNlKSk7XG4gICAgcGxheVNvdW5kKHN0YXRlLCBkZXNlbGVjdFNvdW5kKTtcbiAgfVxufVxuIiwiLyoqXG4gKiDQktC+0LfQstGA0LDRidCw0LXRgiDRgdC70YPRh9Cw0LnQvdC+0LUg0YbQtdC70L7QtSDRh9C40YHQu9C+INCyINC00LjQsNC/0LDQt9C+0L3QtSBbbWluLCBtYXhdINCy0LrQu9GO0YfQuNGC0LXQu9GM0L3Qvi5cbiAqIEBwYXJhbSB7bnVtYmVyfSBtaW4gLSDQndC40LbQvdGP0Y8g0LPRgNCw0L3QuNGG0LAgKNCy0LrQu9GO0YfQuNGC0LXQu9GM0L3QvilcbiAqIEBwYXJhbSB7bnVtYmVyfSBtYXggLSDQktC10YDRhdC90Y/RjyDQs9GA0LDQvdC40YbQsCAo0LLQutC70Y7Rh9C40YLQtdC70YzQvdC+KVxuICogQHJldHVybnMge251bWJlcn0g0KHQu9GD0YfQsNC50L3QvtC1INGG0LXQu9C+0LUg0YfQuNGB0LvQvlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBnZXRSYW5kb21JbnQobWluLCBtYXgpIHtcbiAgY29uc3QgbG93ZXIgPSBNYXRoLmNlaWwobWluKTtcbiAgY29uc3QgdXBwZXIgPSBNYXRoLmZsb29yKG1heCk7XG4gIHJldHVybiBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAodXBwZXIgLSBsb3dlciArIDEpKSArIGxvd2VyO1xufVxuIiwiLyoqXG4gKiDQn9C10YDQtdC80LXRiNC40LLQsNC10YIg0LzQsNGB0YHQuNCyINC/0L4g0LDQu9Cz0L7RgNC40YLQvNGDINCk0LjRiNC10YDQsOKAk9CZ0LXRgtGB0LAuXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHNodWZmbGVBcnJheShhcnJheSkge1xuICBjb25zdCByZXN1bHQgPSBbLi4uYXJyYXldO1xuICBmb3IgKGxldCBpID0gcmVzdWx0Lmxlbmd0aCAtIDE7IGkgPiAwOyBpLS0pIHtcbiAgICBjb25zdCBqID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogKGkgKyAxKSk7XG4gICAgW3Jlc3VsdFtpXSwgcmVzdWx0W2pdXSA9IFtyZXN1bHRbal0sIHJlc3VsdFtpXV07XG4gIH1cbiAgcmV0dXJuIHJlc3VsdDtcbn1cbiIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLmcgPSAoZnVuY3Rpb24oKSB7XG5cdGlmICh0eXBlb2YgZ2xvYmFsVGhpcyA9PT0gJ29iamVjdCcpIHJldHVybiBnbG9iYWxUaGlzO1xuXHR0cnkge1xuXHRcdHJldHVybiB0aGlzIHx8IG5ldyBGdW5jdGlvbigncmV0dXJuIHRoaXMnKSgpO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0aWYgKHR5cGVvZiB3aW5kb3cgPT09ICdvYmplY3QnKSByZXR1cm4gd2luZG93O1xuXHR9XG59KSgpOyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJ2YXIgc2NyaXB0VXJsO1xuaWYgKF9fd2VicGFja19yZXF1aXJlX18uZy5pbXBvcnRTY3JpcHRzKSBzY3JpcHRVcmwgPSBfX3dlYnBhY2tfcmVxdWlyZV9fLmcubG9jYXRpb24gKyBcIlwiO1xudmFyIGRvY3VtZW50ID0gX193ZWJwYWNrX3JlcXVpcmVfXy5nLmRvY3VtZW50O1xuaWYgKCFzY3JpcHRVcmwgJiYgZG9jdW1lbnQpIHtcblx0aWYgKGRvY3VtZW50LmN1cnJlbnRTY3JpcHQgJiYgZG9jdW1lbnQuY3VycmVudFNjcmlwdC50YWdOYW1lLnRvVXBwZXJDYXNlKCkgPT09ICdTQ1JJUFQnKVxuXHRcdHNjcmlwdFVybCA9IGRvY3VtZW50LmN1cnJlbnRTY3JpcHQuc3JjO1xuXHRpZiAoIXNjcmlwdFVybCkge1xuXHRcdHZhciBzY3JpcHRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUoXCJzY3JpcHRcIik7XG5cdFx0aWYoc2NyaXB0cy5sZW5ndGgpIHtcblx0XHRcdHZhciBpID0gc2NyaXB0cy5sZW5ndGggLSAxO1xuXHRcdFx0d2hpbGUgKGkgPiAtMSAmJiAoIXNjcmlwdFVybCB8fCAhL15odHRwKHM/KTovLnRlc3Qoc2NyaXB0VXJsKSkpIHNjcmlwdFVybCA9IHNjcmlwdHNbaS0tXS5zcmM7XG5cdFx0fVxuXHR9XG59XG4vLyBXaGVuIHN1cHBvcnRpbmcgYnJvd3NlcnMgd2hlcmUgYW4gYXV0b21hdGljIHB1YmxpY1BhdGggaXMgbm90IHN1cHBvcnRlZCB5b3UgbXVzdCBzcGVjaWZ5IGFuIG91dHB1dC5wdWJsaWNQYXRoIG1hbnVhbGx5IHZpYSBjb25maWd1cmF0aW9uXG4vLyBvciBwYXNzIGFuIGVtcHR5IHN0cmluZyAoXCJcIikgYW5kIHNldCB0aGUgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gdmFyaWFibGUgZnJvbSB5b3VyIGNvZGUgdG8gdXNlIHlvdXIgb3duIGxvZ2ljLlxuaWYgKCFzY3JpcHRVcmwpIHRocm93IG5ldyBFcnJvcihcIkF1dG9tYXRpYyBwdWJsaWNQYXRoIGlzIG5vdCBzdXBwb3J0ZWQgaW4gdGhpcyBicm93c2VyXCIpO1xuc2NyaXB0VXJsID0gc2NyaXB0VXJsLnJlcGxhY2UoL15ibG9iOi8sIFwiXCIpLnJlcGxhY2UoLyMuKiQvLCBcIlwiKS5yZXBsYWNlKC9cXD8uKiQvLCBcIlwiKS5yZXBsYWNlKC9cXC9bXlxcL10rJC8sIFwiL1wiKTtcbl9fd2VicGFja19yZXF1aXJlX18ucCA9IHNjcmlwdFVybDsiLCJpbXBvcnQgQXBwIGZyb20gJ0AvY29tcG9uZW50cy9BcHAvQXBwJztcblxuY29uc3QgYXBwID0gbmV3IEFwcCgpO1xuZG9jdW1lbnQuYm9keS5hcHBlbmQoYXBwLmVsZW1lbnQpO1xuXG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignbG9hZCcsICgpID0+IHtcbiAgYXBwLnNob3coKTtcbn0pO1xuXG5cbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==