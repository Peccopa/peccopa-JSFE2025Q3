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
    const blockedSenders = ['Timer', 'Grid', 'NewGameBtnReset', 'Add'];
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



class Eraser extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_Eraser_module__WEBPACK_IMPORTED_MODULE_1__["default"].eraser],
      content: 'Eraser',
      parent,
    });

    this.count = this.setChildren([
      new _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"]({
        element: 'div',
        content: '5',
        classes: _Eraser_module__WEBPACK_IMPORTED_MODULE_1__["default"].count,
        parent: this,
      }),
    ]);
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








class GameGrid extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(parent) {
    super({
      element: 'div',
      classes: [_GameGrid_module__WEBPACK_IMPORTED_MODULE_1__["default"].grid],
      parent,
      listeners: {
        click: (event) => {
          const newState = this.checkUserClick(event);
          (0,_core_dispatcher__WEBPACK_IMPORTED_MODULE_2__.dispatch)({ type: 'update_GAMESTATE', from: 'Grid', newState });
          // console.log(appStore.getState());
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
    console.log(from);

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

  #notify(signal) {
    for (const listener of this.#listeners) {
      try {
        listener(this.getState(), signal);
      } catch (err) {
        throw new Error(err);
      }
    }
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
    console.log(newState);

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
    case 'theme_TOGGLE':
      return { ...state, theme: state.theme === 'LIGHT' ? 'DARK' : 'LIGHT' };
    // case 'grid_UPDATE':
    //   return { ...state, grid: [...signal.grid] };
    case 'grid_UPDATE':
      return {
        ...state,
        grid: [...signal.grid],
        addNumsUsed: signal.addNumsUsed ?? state.addNumsUsed,
      };
    case 'update_GAMESTATE':
      return structuredClone(signal.newState);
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
  const cellId = cell.dataset.id;
  const cellState = state.grid.find((e) => cellId == e.id);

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
  const firstValue = firstCellState.value;
  const secondValue = secondCellState.value;

  const cols = 9; // ширина грида
  // const rows = Math.ceil(state.grid.length / cols);

  // Проверка валидности соединения
  const isAdjacent =
    Math.abs(firstIndex - secondIndex) === 1 || // горизонталь
    Math.abs(firstIndex - secondIndex) === cols; // вертикаль

  // Проверка пустых клеток между
  const isSameRow =
    Math.floor(firstIndex / cols) === Math.floor(secondIndex / cols);
  const isSameCol = firstIndex % cols === secondIndex % cols;

  let pathClear = false;

  if (isAdjacent) {
    pathClear = true;
  } else if (isSameRow) {
    // горизонтальная проверка пустых клеток между
    const start = Math.min(firstIndex, secondIndex) + 1;
    const end = Math.max(firstIndex, secondIndex);
    pathClear = state.grid.slice(start, end).every((c) => c.value === null);
  } else if (isSameCol) {
    // вертикальная проверка пустых клеток между
    const startRow =
      Math.min(Math.floor(firstIndex / cols), Math.floor(secondIndex / cols)) +
      1;
    const endRow = Math.max(
      Math.floor(firstIndex / cols),
      Math.floor(secondIndex / cols)
    );
    const col = firstIndex % cols;
    pathClear = true;
    for (let r = startRow; r < endRow; r++) {
      const idx = r * cols + col;
      if (state.grid[idx]?.value !== null) {
        pathClear = false;
        break;
      }
    }
  } else {
    // проверка перехода через границу строк
    const firstRow = Math.floor(firstIndex / cols);
    const secondRow = Math.floor(secondIndex / cols);
    if (
      secondRow - firstRow === 1 &&
      firstIndex % cols === cols - 1 &&
      secondIndex % cols === 0
    ) {
      pathClear = true;
    }
  }

  // Проверка соответствия значений
  const isValidPair =
    firstValue === secondValue || // одинаковые
    firstValue + secondValue === 10 || // сумма 10
    (firstValue === 5 && secondValue === 5); // двойная пятёрка бонус

  // ===================================================================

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
      const audio = new Audio(_assets_sounds_success_mp3__WEBPACK_IMPORTED_MODULE_2__); // импорт successSound
      audio.play().catch(() => {});
    }
  } else {
    // Невалидная пара — снимаем выделение через небольшой timeout
    firstCellState.selected = false;
    secondCellState.selected = false;
    if (state.sound === 'ON') {
      const audio = new Audio(_assets_sounds_deselect_mp3__WEBPACK_IMPORTED_MODULE_1__); // импорт errorSound
      audio.play().catch(() => {});
    }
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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Ozs7Ozs7Ozs7QUNOZTtBQUNmO0FBQ0E7QUFDQTtBQUNBOztBQUVBLGdCQUFnQixxQ0FBcUM7QUFDckQ7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBLDJCQUEyQixxQkFBcUIsRUFBRSxhQUFhO0FBQy9EO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsNkJBQTZCLGdCQUFnQjtBQUM3QyxLQUFLO0FBQ0w7QUFDQTs7QUFFQTtBQUNBLCtCQUErQixnQkFBZ0I7QUFDL0M7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFFBQVE7QUFDUjtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNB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QUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0Esa0M7Ozs7Ozs7Ozs7OztBQ2xCdUM7O0FBRXZDLGdCQUFnQiwyREFBRztBQUNuQjs7QUFFQTtBQUNBO0FBQ0EsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0FwcC9BcHAuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvQXBwL0FwcC5tb2R1bGUuc2Nzcz82ZjJhIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0JhY2svQmFjay5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9CYWNrL0JhY2subW9kdWxlLnNjc3M/ZGFhNiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0FkZC9BZGQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9BZGQvQWRkLm1vZHVsZS5zY3NzP2VhMjMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9Bc3Npc3RQYW5lbC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0Fzc2lzdFBhbmVsL0Fzc2lzdFBhbmVsLm1vZHVsZS5zY3NzPzc2MDUiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9FcmFzZXIvRXJhc2VyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvRXJhc2VyL0VyYXNlci5tb2R1bGUuc2Nzcz8wMmY1Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvSGludHMvSGludHMuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9IaW50cy9IaW50cy5tb2R1bGUuc2Nzcz85MmNjIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvUmV2ZXJ0cy9SZXZlcnRzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQXNzaXN0UGFuZWwvUmV2ZXJ0cy9SZXZlcnRzLm1vZHVsZS5zY3NzP2YwNjkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9TaHVmZmxlL1NodWZmbGUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Bc3Npc3RQYW5lbC9TaHVmZmxlL1NodWZmbGUubW9kdWxlLnNjc3M/NmExMSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9Db250aW51ZS9Db250aW51ZS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9Db250aW51ZS9Db250aW51ZS5tb2R1bGUuc2Nzcz9jMTJkIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL0NvbnRyb2xQYW5lbC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9Db250cm9sUGFuZWwubW9kdWxlLnNjc3M/YmNkMSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9SZXNldC9SZXNldC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0NvbnRyb2xQYW5lbC9SZXNldC9SZXNldC5tb2R1bGUuc2Nzcz8zNzE4Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NhdmVHYW1lL1NhdmVHYW1lLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vQ29udHJvbFBhbmVsL1NhdmVHYW1lL1NhdmVHYW1lLm1vZHVsZS5zY3NzPzA4OTQiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvU2V0dGluZ3MvU2V0dGluZ3MuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9Db250cm9sUGFuZWwvU2V0dGluZ3MvU2V0dGluZ3MubW9kdWxlLnNjc3M/NDA1ZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVHcmlkL0NlbGwvQ2VsbC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVHcmlkL0NlbGwvQ2VsbC5tb2R1bGUuc2Nzcz85NzFhIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vR2FtZUdyaWQvR2FtZUdyaWQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lR3JpZC9HYW1lR3JpZC5tb2R1bGUuc2Nzcz9hNjUyIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vR2FtZVNjcmVlbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0dhbWVTY3JlZW4ubW9kdWxlLnNjc3M/MDU1NyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9HYW1lU2NyZWVuL0luZm9QYW5lbC9JbmZvUGFuZWwuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvSW5mb1BhbmVsLm1vZHVsZS5zY3NzPzEzNDYiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvTW9kZS9Nb2RlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL01vZGUvTW9kZS5tb2R1bGUuc2Nzcz83NGY1Iiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1Njb3JlL1Njb3JlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0dhbWVTY3JlZW4vSW5mb1BhbmVsL1Njb3JlL1Njb3JlLm1vZHVsZS5zY3NzP2YwYWYiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvVGltZXIvVGltZXIuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9JbmZvUGFuZWwvVGltZXIvVGltZXIubW9kdWxlLnNjc3M/OTg0OSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9SZXN1bHRzU2NyZWVuL1Jlc3VsdHNTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvUmVzdWx0c1NjcmVlbi9SZXN1bHRzU2NyZWVuLm1vZHVsZS5zY3NzP2FkMTkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU2V0dGluZ3NTY3JlZW4vU2V0dGluZ3NTY3JlZW4uanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbXBvbmVudHMvU2V0dGluZ3NTY3JlZW4vU2V0dGluZ3NTY3JlZW4ubW9kdWxlLnNjc3M/YjlmOCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbi5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbi5tb2R1bGUuc2Nzcz8xOWRlIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1RpdGxlL1RpdGxlLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL1RpdGxlL1RpdGxlLm1vZHVsZS5zY3NzPzcxZjkiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvbnN0YW50cy9nYW1lQ29uc3RhbnRzLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb3JlL0Jhc2VDb21wb25lbnQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvU3RvcmUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvYXBwU3RvcmUuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2NvcmUvZGlzcGF0Y2hlci5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9yZWR1Y2VyLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9zdHlsZXMvZ2xvYmFsLnNjc3M/ODEzMiIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvY3JlYXRlR3JpZC5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvdXRpbHMvZ2FtZUxvZ2ljLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy91dGlscy9nZXRSYW5kb21JbnQuanMiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL3V0aWxzL3NodWZmbGVBcnJheS5qcyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2dsb2JhbCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL3B1YmxpY1BhdGgiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzLy4vc3JjL2luZGV4LmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBhcHBTdG9yZSBmcm9tICdAL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICdAL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgU3RhcnRTY3JlZW4gZnJvbSAnQC9jb21wb25lbnRzL1N0YXJ0U2NyZWVuL1N0YXJ0U2NyZWVuJztcbmltcG9ydCBHYW1lU2NyZWVuIGZyb20gJy4uL0dhbWVTY3JlZW4vR2FtZVNjcmVlbic7XG5pbXBvcnQgU2V0dGluZ3NTY3JlZW4gZnJvbSAnLi4vU2V0dGluZ3NTY3JlZW4vU2V0dGluZ3NTY3JlZW4nO1xuaW1wb3J0IFJlc3VsdHNTY3JlZW4gZnJvbSAnLi4vUmVzdWx0c1NjcmVlbi9SZXN1bHRzU2NyZWVuJztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9BcHAubW9kdWxlJztcbmltcG9ydCAnQC9zdHlsZXMvZ2xvYmFsJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXBwIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgLi4ucHJvcHMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuYXBwLCAnaGlkZGVuJ10sXG4gICAgICAvLyBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbXG4gICAgICB0aGlzLmhhbmRsZVNob3dTdGFydFNjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd0dhbWVTY3JlZW4sXG4gICAgICB0aGlzLmhhbmRsZVNob3dTZXR0aW5nc1NjcmVlbixcbiAgICAgIHRoaXMuaGFuZGxlU2hvd1Jlc3VsdHNTY3JlZW4sXG4gICAgICB0aGlzLmhhbmRsZUtleVByZXNzLFxuICAgIF0pO1xuXG4gICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigna2V5dXAnLCB0aGlzLmhhbmRsZUtleVByZXNzKTtcbiAgfVxuXG4gIGhhbmRsZUtleVByZXNzID0gKGV2ZW50KSA9PiB7XG4gICAgaWYgKGV2ZW50LmtleSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgIGNvbnN0IHsgc2NyZWVuIH0gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgICAgaWYgKHNjcmVlbiAhPT0gJ1NUQVJUJykge1xuICAgICAgICBkaXNwYXRjaCh7IHR5cGU6ICdzY3JlZW5fU1RBUlQnLCBmcm9tOiAnRXNjYXBlJywgZXZlbnQgfSk7XG4gICAgICB9XG4gICAgfVxuICB9O1xuXG4gIGhhbmRsZVNob3dTdGFydFNjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgY29uc3QgYmxvY2tlZFNlbmRlcnMgPSBbXG4gICAgICAnVGltZXInLFxuICAgICAgJ0dyaWQnLFxuICAgICAgJ0dhbWVNb2RlQnRuJyxcbiAgICAgICdOZXdHYW1lQnRuJyxcbiAgICAgICdOZXdHYW1lQnRuUmVzZXQnLFxuICAgIF07XG4gICAgaWYgKHNjcmVlbiAhPT0gJ1NUQVJUJyB8fCBibG9ja2VkU2VuZGVycy5pbmNsdWRlcyhmcm9tKSkgcmV0dXJuO1xuXG4gICAgY29uc29sZS5sb2coJ1Nob3dTdGFydFNjcmVlbicpO1xuICAgIGNvbnN0IHN0YXJ0U2NyZWVuID0gbmV3IFN0YXJ0U2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgIGlmICghdGhpcy5jaGlsZHJlbi5sZW5ndGgpIHtcbiAgICAgIHRoaXMuc2V0Q2hpbGRyZW4oW3N0YXJ0U2NyZWVuXSk7XG4gICAgICBzdGFydFNjcmVlbi5zaG93KCk7XG4gICAgfSBlbHNlIGlmIChmcm9tID09PSAnRXNjYXBlJyB8fCBmcm9tID09PSAnQmFjaycpIHtcbiAgICAgIHRoaXMuc3dpdGNoU2NyZWVuKHN0YXJ0U2NyZWVuKTtcbiAgICB9XG4gIH07XG5cbiAgaGFuZGxlU2hvd0dhbWVTY3JlZW4gPSAoeyBzY3JlZW4gfSwgeyBmcm9tIH0gPSB7fSkgPT4ge1xuICAgIGNvbnN0IGJsb2NrZWRTZW5kZXJzID0gWydUaW1lcicsICdHcmlkJywgJ05ld0dhbWVCdG5SZXNldCcsICdBZGQnXTtcbiAgICBpZiAoc2NyZWVuICE9PSAnR0FNRScgfHwgYmxvY2tlZFNlbmRlcnMuaW5jbHVkZXMoZnJvbSkpIHJldHVybjtcbiAgICBjb25zb2xlLmxvZygnU2hvd0dhbWVTY3JlZW4nKTtcblxuICAgIGlmICghdGhpcy5jaGlsZHJlbi5sZW5ndGgpIHtcbiAgICAgIGNvbnN0IGdhbWVTY3JlZW4gPSBuZXcgR2FtZVNjcmVlbih7IHBhcmNlbnQ6IHRoaXMgfSk7XG4gICAgICB0aGlzLnNldENoaWxkcmVuKFtnYW1lU2NyZWVuXSk7XG4gICAgICBnYW1lU2NyZWVuLnNob3coKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgZ2FtZVNjcmVlbiA9IG5ldyBHYW1lU2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgICAgdGhpcy5zd2l0Y2hTY3JlZW4oZ2FtZVNjcmVlbik7XG4gICAgfVxuICB9O1xuXG4gIGhhbmRsZVNob3dTZXR0aW5nc1NjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgY29uc3QgYmxvY2tlZFNlbmRlcnMgPSBbJ1RpbWVyJywgJ1NldHRpbmdzU291bmQnLCAnU2V0dGluZ3NUaGVtZSddO1xuICAgIGlmIChzY3JlZW4gIT09ICdTRVRUSU5HUycgfHwgYmxvY2tlZFNlbmRlcnMuaW5jbHVkZXMoZnJvbSkpIHJldHVybjtcbiAgICBjb25zb2xlLmxvZygnU2hvd1NldHRpbmdzU2NyZWVuJyk7XG4gICAgY29uc3Qgc2V0dGluZ3NTY3JlZW4gPSBuZXcgU2V0dGluZ3NTY3JlZW4oeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgaWYgKCF0aGlzLmNoaWxkcmVuLmxlbmd0aCkge1xuICAgICAgdGhpcy5zZXRDaGlsZHJlbihbc2V0dGluZ3NTY3JlZW5dKTtcbiAgICAgIHNldHRpbmdzU2NyZWVuLnNob3coKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zd2l0Y2hTY3JlZW4oc2V0dGluZ3NTY3JlZW4pO1xuICAgIH1cbiAgfTtcblxuICBoYW5kbGVTaG93UmVzdWx0c1NjcmVlbiA9ICh7IHNjcmVlbiB9LCB7IGZyb20gfSA9IHt9KSA9PiB7XG4gICAgY29uc3QgYmxvY2tlZFNlbmRlcnMgPSBbJ1RpbWVyJ107XG4gICAgaWYgKHNjcmVlbiAhPT0gJ1JFU1VMVFMnIHx8IGJsb2NrZWRTZW5kZXJzLmluY2x1ZGVzKGZyb20pKSByZXR1cm47XG4gICAgY29uc29sZS5sb2coJ1Nob3dSZXN1bHRzU2NyZWVuJyk7XG4gICAgY29uc3QgcmVzdWx0c1NjcmVlbiA9IG5ldyBSZXN1bHRzU2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgIGlmICghdGhpcy5jaGlsZHJlbi5sZW5ndGgpIHtcbiAgICAgIHRoaXMuc2V0Q2hpbGRyZW4oW3Jlc3VsdHNTY3JlZW5dKTtcbiAgICAgIHJlc3VsdHNTY3JlZW4uc2hvdygpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN3aXRjaFNjcmVlbihyZXN1bHRzU2NyZWVuKTtcbiAgICB9XG4gIH07XG5cbiAgc3dpdGNoU2NyZWVuKHNjcmVlbikge1xuICAgIHRoaXMuY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IHtcbiAgICAgIGNoaWxkLmhpZGUoKTtcbiAgICAgIGNvbnN0IGVsZW1lbnQgPSBjaGlsZC5lbGVtZW50O1xuICAgICAgY29uc3Qgb25UcmFuc2l0aW9uRW5kID0gKGUpID0+IHtcbiAgICAgICAgaWYgKGUudGFyZ2V0ID09PSBlbGVtZW50ICYmIGUucHJvcGVydHlOYW1lID09PSAnb3BhY2l0eScpIHtcbiAgICAgICAgICBlbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RyYW5zaXRpb25lbmQnLCBvblRyYW5zaXRpb25FbmQpO1xuICAgICAgICAgIGNoaWxkLnJlbW92ZSgpO1xuICAgICAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLnNldENoaWxkcmVuKFtzY3JlZW5dKTtcbiAgICAgICAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB7XG4gICAgICAgICAgICAgIHRoaXMuY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IGNoaWxkLnNob3coKSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfTtcblxuICAgICAgZWxlbWVudC5hZGRFdmVudExpc3RlbmVyKCd0cmFuc2l0aW9uZW5kJywgb25UcmFuc2l0aW9uRW5kKTtcbiAgICB9KTtcbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlcz8uZm9yRWFjaCgodSkgPT4gdSgpKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJhcHBcIjpcInNyYy1jb21wb25lbnRzLUFwcC1hcHBcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0JhY2subW9kdWxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi9jb3JlL2FwcFN0b3JlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQmFjayBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuYmFja10sXG4gICAgICBjb250ZW50OiAnPC0gQmFjayB0byAuLi4nLFxuICAgICAgYXR0cmlidXRlczogeyAnZGF0YS1idG4nOiAnYmFjay1idG4nIH0sXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4ge1xuICAgICAgICAgIGNvbnN0IHByZXZTY3JlZW4gPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLnByZXZTY3JlZW47XG4gICAgICAgICAgZGlzcGF0Y2goe1xuICAgICAgICAgICAgdHlwZTogYHNjcmVlbl8ke3ByZXZTY3JlZW4gPT09ICdHQU1FJyA/ICdHQU1FJyA6ICdTVEFSVCd9YCxcbiAgICAgICAgICAgIGZyb206ICdCYWNrJyxcbiAgICAgICAgICAgIGV2ZW50LFxuICAgICAgICAgIH0pO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJiYWNrXCI6XCJzcmMtY29tcG9uZW50cy1CYWNrLWJhY2tcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0FkZC5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBZGQgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmFkZF0sXG4gICAgICBjb250ZW50OiAnQWRkJyxcbiAgICAgIHBhcmVudCxcbiAgICAgIGlkOiAnYWRkJyxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKCkgPT4gdGhpcy5yZW5ld0dyaWQoKSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICB0aGlzLmNvdW50ID0gdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICBjb250ZW50OlxuICAgICAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZCxcbiAgICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICB9KSxcbiAgICBdKTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZVVwZGF0ZUFkZE51bXNMaW1pdF0pO1xuICB9XG5cbiAgcmVuZXdHcmlkKCkge1xuICAgIGNvbnN0IGdyaWQgPSB0aGlzLmFkZE51bWJlcnMoKTtcbiAgICBjb25zdCBhZGROdW1zVXNlZCA9XG4gICAgICBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNMaW1pdCAtIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc1VzZWQgPiAwXG4gICAgICAgID8gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZCArIDFcbiAgICAgICAgOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmFkZE51bXNVc2VkICsgMDtcbiAgICBkaXNwYXRjaCh7IHR5cGU6ICdncmlkX1VQREFURScsIGZyb206ICdBZGQnLCBncmlkLCBhZGROdW1zVXNlZCB9KTtcbiAgfVxuXG4gIGFkZE51bWJlcnMoKSB7XG4gICAgY29uc3QgeyBnYW1lTW9kZSwgZ3JpZCB9ID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcblxuICAgIGNvbnN0IE1BWF9ST1dTID0gNTA7XG4gICAgY29uc3QgUk9XX1NJWkUgPSA5O1xuICAgIGNvbnN0IE1BWF9DRUxMUyA9IE1BWF9ST1dTICogUk9XX1NJWkU7IC8vID09PSA0NTAgPT09XG5cbiAgICAvLyDQkdC10YDRkdC8INGC0L7Qu9GM0LrQviDQsNC60YLQuNCy0L3Ri9C1L9C+0YHRgtCw0LLRiNC40LXRgdGPINGH0LjRgdC70LAgKHZhbHVlID4gMClcbiAgICBjb25zdCByZW1haW5pbmdWYWx1ZXMgPSBncmlkLmZpbHRlcigoYykgPT4gYy52YWx1ZSkubWFwKChjKSA9PiBjLnZhbHVlKTtcblxuICAgIGxldCBhZGRWYWx1ZXM7XG5cbiAgICBzd2l0Y2ggKGdhbWVNb2RlKSB7XG4gICAgICBjYXNlICdDTEFTU0lDJzpcbiAgICAgICAgYWRkVmFsdWVzID0gcmVtYWluaW5nVmFsdWVzLnNsaWNlKCk7XG4gICAgICAgIGJyZWFrO1xuXG4gICAgICBjYXNlICdSQU5ET00nOlxuICAgICAgICBhZGRWYWx1ZXMgPSB0aGlzLnNodWZmbGUocmVtYWluaW5nVmFsdWVzKTtcbiAgICAgICAgYnJlYWs7XG5cbiAgICAgIGNhc2UgJ0NIQU9USUMnOlxuICAgICAgICBhZGRWYWx1ZXMgPSByZW1haW5pbmdWYWx1ZXMubWFwKCgpID0+IHRoaXMucmFuZG9tRGlnaXQoKSk7XG4gICAgICAgIGJyZWFrO1xuXG4gICAgICBkZWZhdWx0OlxuICAgICAgICByZXR1cm4gZ3JpZDtcbiAgICB9XG5cbiAgICAvLyDQodC+0LfQtNCw0ZHQvCDQvdC+0LLRi9C1INC+0LHRitC10LrRgtGLINGP0YfQtdC10LpcbiAgICBjb25zdCBhZGRpdGlvbnMgPSBhZGRWYWx1ZXMubWFwKCh2YWx1ZSkgPT4gKHtcbiAgICAgIGlkOiAwLCAvLyDQstGA0LXQvNC10L3QvdC+LCDQv9C10YDQtdC90LDQt9C90LDRh9C40Lwg0L3QuNC20LVcbiAgICAgIHZhbHVlLFxuICAgICAgc2VsZWN0ZWQ6IGZhbHNlLFxuICAgICAgYWN0aXZlOiB0cnVlLFxuICAgIH0pKTtcblxuICAgIC8vINCh0LrQu9C10LjQstCw0LXQvCDRgdGC0LDRgNGL0LUg0Lgg0L3QvtCy0YvQtVxuICAgIGNvbnN0IGNvbWJpbmVkID0gZ3JpZC5jb25jYXQoYWRkaXRpb25zKTtcblxuICAgIC8vINCe0LPRgNCw0L3QuNGH0LjQstCw0LXQvCDQvNCw0LrRgdC40LzRg9C80L7QvCA0NTAg0Y/Rh9C10LXQulxuICAgIGNvbnN0IGxpbWl0ZWQgPSBjb21iaW5lZC5zbGljZSgwLCBNQVhfQ0VMTFMpO1xuXG4gICAgLy8g0J/QtdGA0LXQvdCw0LfQvdCw0YfQsNC10LwgaWRcbiAgICBjb25zdCBuZXdHcmlkID0gbGltaXRlZC5tYXAoKGNlbGwsIGkpID0+ICh7XG4gICAgICAuLi5jZWxsLFxuICAgICAgaWQ6IGksXG4gICAgfSkpO1xuXG4gICAgcmV0dXJuIG5ld0dyaWQ7XG4gIH1cblxuICBzaHVmZmxlKGFycikge1xuICAgIHJldHVybiBhcnIuc2xpY2UoKS5zb3J0KCgpID0+IE1hdGgucmFuZG9tKCkgLSAwLjUpO1xuICB9XG5cbiAgcmFuZG9tRGlnaXQoKSB7XG4gICAgcmV0dXJuIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDkpICsgMTtcbiAgfVxuXG4gIGhhbmRsZVVwZGF0ZUFkZE51bXNMaW1pdCA9IChfLCB7IGZyb20gfSkgPT4ge1xuICAgIGlmIChmcm9tICE9PSAnQWRkJykgcmV0dXJuO1xuICAgIHRoaXMuY2hpbGRyZW5bMF0uc2V0Q29udGVudChcbiAgICAgIGFwcFN0b3JlLmdldFN0YXRlKCkuYWRkTnVtc0xpbWl0IC0gYXBwU3RvcmUuZ2V0U3RhdGUoKS5hZGROdW1zVXNlZFxuICAgICk7XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImFkZFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1BZGQtYWRkXCIsXCJjb3VudFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1BZGQtY291bnRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0Fzc2lzdFBhbmVsLm1vZHVsZSc7XG5pbXBvcnQgQWRkTnVtYmVycyBmcm9tICcuL0FkZC9BZGQnO1xuaW1wb3J0IEVyYXNlciBmcm9tICcuL0VyYXNlci9FcmFzZXInO1xuaW1wb3J0IEhpbnRzIGZyb20gJy4vSGludHMvSGludHMnO1xuaW1wb3J0IFJldmVydHMgZnJvbSAnLi9SZXZlcnRzL1JldmVydHMnO1xuaW1wb3J0IFNodWZmbGUgZnJvbSAnLi9TaHVmZmxlL1NodWZmbGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBc3Npc3RQYW5lbCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMucGFuZWxdLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBBZGROdW1iZXJzKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IEVyYXNlcih7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBIaW50cyh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBSZXZlcnRzKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IFNodWZmbGUoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicGFuZWxcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtcGFuZWxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL0VyYXNlci5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBFcmFzZXIgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmVyYXNlcl0sXG4gICAgICBjb250ZW50OiAnRXJhc2VyJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuY291bnQgPSB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgIGNvbnRlbnQ6ICc1JyxcbiAgICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICB9KSxcbiAgICBdKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJlcmFzZXJcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtRXJhc2VyLWVyYXNlclwiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtRXJhc2VyLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9IaW50cy5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBIaW50cyBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuaGludHNdLFxuICAgICAgY29udGVudDogJ0hpbnRzJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuY291bnQgPSB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgIGNvbnRlbnQ6ICc1KycsXG4gICAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgICAgcGFyZW50OiB0aGlzLFxuICAgICAgfSksXG4gICAgXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiaGludHNcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtSGludHMtaGludHNcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLUhpbnRzLWNvdW50XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9SZXZlcnRzLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJldmVydHMgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnJldmVydHNdLFxuICAgICAgY29udGVudDogJ1JldmVydCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmNvdW50ID0gdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgICBjb250ZW50OiAnMCcsXG4gICAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb3VudCxcbiAgICAgICAgcGFyZW50OiB0aGlzLFxuICAgICAgfSksXG4gICAgXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicmV2ZXJ0c1wiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1Bc3Npc3RQYW5lbC1SZXZlcnRzLXJldmVydHNcIixcImNvdW50XCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLVJldmVydHMtY291bnRcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1NodWZmbGUubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2h1ZmZsZSBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2h1ZmZsZV0sXG4gICAgICBjb250ZW50OiAnU3VmZmxlJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMuY291bnQgPSB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBCYXNlQ29tcG9uZW50KHtcbiAgICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICAgIGNvbnRlbnQ6ICc1JyxcbiAgICAgICAgY2xhc3Nlczogc3R5bGVzLmNvdW50LFxuICAgICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICB9KSxcbiAgICBdKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzaHVmZmxlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUFzc2lzdFBhbmVsLVNodWZmbGUtc2h1ZmZsZVwiLFwiY291bnRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQXNzaXN0UGFuZWwtU2h1ZmZsZS1jb3VudFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQ29udGludWUubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ29udGludWUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLmNvbnRpbnVlXSxcbiAgICAgIGNvbnRlbnQ6ICdDb250aW51ZScsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wiY29udGludWVcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQ29udHJvbFBhbmVsLUNvbnRpbnVlLWNvbnRpbnVlXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9Db250cm9sUGFuZWwubW9kdWxlJztcbmltcG9ydCBTZXR0aW5ncyBmcm9tICcuL1NldHRpbmdzL1NldHRpbmdzJztcbmltcG9ydCBDb250aW51ZSBmcm9tICcuL0NvbnRpbnVlL0NvbnRpbnVlJztcbmltcG9ydCBSZXNldCBmcm9tICcuL1Jlc2V0L1Jlc2V0JztcbmltcG9ydCBTYXZlR2FtZSBmcm9tICcuL1NhdmVHYW1lL1NhdmVHYW1lJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ29udHJvbFBhbmVsIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5wYW5lbF0sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgbmV3IFNldHRpbmdzKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IENvbnRpbnVlKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IFJlc2V0KHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IFNhdmVHYW1lKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgIF0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInBhbmVsXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUNvbnRyb2xQYW5lbC1wYW5lbFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vUmVzZXQubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmVzZXQgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnJlc2V0XSxcbiAgICAgIGNvbnRlbnQ6ICdSZXNldCcsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wicmVzZXRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tQ29udHJvbFBhbmVsLVJlc2V0LXJlc2V0XCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TYXZlR2FtZS5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTYXZlR2FtZSBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2F2ZV0sXG4gICAgICBjb250ZW50OiAnU2F2ZSBnYW1lJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzYXZlXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUNvbnRyb2xQYW5lbC1TYXZlR2FtZS1zYXZlXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9TZXR0aW5ncy5tb2R1bGUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTZXR0aW5ncyBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2V0dGluZ3NdLFxuICAgICAgY29udGVudDogJ1NldHRpbmdzJyxcbiAgICAgIGF0dHJpYnV0ZXM6IHsgJ2RhdGEtYnRuJzogJ2JhY2stYnRuJyB9LFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+XG4gICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX1NFVFRJTkdTYCwgZnJvbTogJ0luZ2FtZVNldHRpbmdzJywgZXZlbnQgfSksXG4gICAgICB9LFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNldHRpbmdzXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUNvbnRyb2xQYW5lbC1TZXR0aW5ncy1zZXR0aW5nc1wifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vQ2VsbC5tb2R1bGUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDZWxsIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHBhcmVudCkge1xuICAgIHN1cGVyKHtcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5jZWxsXSxcbiAgICAgIGNvbnRlbnQ6ICcwJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJjZWxsXCI6XCJzcmMtY29tcG9uZW50cy1HYW1lU2NyZWVuLUdhbWVHcmlkLUNlbGwtY2VsbFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vR2FtZUdyaWQubW9kdWxlJztcbmltcG9ydCB7IGRpc3BhdGNoIH0gZnJvbSAnLi4vLi4vLi4vY29yZS9kaXNwYXRjaGVyJztcbmltcG9ydCBDZWxsIGZyb20gJy4vQ2VsbC9DZWxsJztcbmltcG9ydCBjcmVhdGVHcmlkIGZyb20gJy4uLy4uLy4uL3V0aWxzL2NyZWF0ZUdyaWQnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IGdhbWVMb2dpYyBmcm9tICcuLi8uLi8uLi91dGlscy9nYW1lTG9naWMnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBHYW1lR3JpZCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuZ3JpZF0sXG4gICAgICBwYXJlbnQsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4ge1xuICAgICAgICAgIGNvbnN0IG5ld1N0YXRlID0gdGhpcy5jaGVja1VzZXJDbGljayhldmVudCk7XG4gICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiAndXBkYXRlX0dBTUVTVEFURScsIGZyb206ICdHcmlkJywgbmV3U3RhdGUgfSk7XG4gICAgICAgICAgLy8gY29uc29sZS5sb2coYXBwU3RvcmUuZ2V0U3RhdGUoKSk7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZXMgPSBhcHBTdG9yZS5zdWJzY3JpYmUoW1xuICAgICAgdGhpcy5oYW5kbGVDZWxsQ2xpY2ssXG4gICAgICB0aGlzLmhhbmRsZUFkZENlbGxzSW5HcmlkLFxuICAgIF0pO1xuXG4gICAgdGhpcy5nZXRHcmlkKCk7XG4gIH1cblxuICBnZXRHcmlkKCkge1xuICAgIGNvbnN0IGdyaWQgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdyaWQubGVuZ3RoXG4gICAgICA/IGFwcFN0b3JlLmdldFN0YXRlKCkuZ3JpZFxuICAgICAgOiBjcmVhdGVHcmlkKCk7XG4gICAgdGhpcy5yZW5kZXJHcmlkKGdyaWQpO1xuICAgIGRpc3BhdGNoKHsgdHlwZTogJ2dyaWRfVVBEQVRFJywgZnJvbTogJ0dyaWQnLCBncmlkIH0pO1xuICB9XG5cbiAgcmVuZGVyR3JpZChncmlkKSB7XG4gICAgdGhpcy5zZXRDaGlsZHJlbihcbiAgICAgIGdyaWQubWFwKCh7IHZhbHVlLCBpZCwgc2VsZWN0ZWQgfSkgPT4ge1xuICAgICAgICBjb25zdCBjZWxsID0gbmV3IENlbGwoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgICAgIGlmIChzZWxlY3RlZCkgY2VsbC5zZXRDbGFzc2VzKFsnc2VsZWN0ZWQnXSk7XG4gICAgICAgIGNlbGwuc2V0Q29udGVudCh2YWx1ZSk7XG4gICAgICAgIGNlbGwuc2V0SWQoaWQpO1xuICAgICAgICBjZWxsLmVsZW1lbnQuZGF0YXNldC5pZCA9IGlkO1xuICAgICAgICByZXR1cm4gY2VsbDtcbiAgICAgIH0pXG4gICAgKTtcbiAgICAvLyBkaXNwYXRjaCh7IHR5cGU6ICdncmlkX1VQREFURScsIGZyb206ICdHcmlkJywgZ3JpZCB9KTtcbiAgfVxuXG4gIGNoZWNrVXNlckNsaWNrKGV2ZW50KSB7XG4gICAgY29uc3QgY2VsbEVsZW1lbnQgPSBldmVudC50YXJnZXQuY2xvc2VzdCgnW2RhdGEtaWRdJyk7XG4gICAgaWYgKCFjZWxsRWxlbWVudCkgcmV0dXJuO1xuICAgIHJldHVybiBnYW1lTG9naWMoZXZlbnQsIGFwcFN0b3JlLmdldFN0YXRlKCkpO1xuICB9XG5cbiAgaGFuZGxlQ2VsbENsaWNrID0gKHN0YXRlLCB7IGZyb20gfSkgPT4ge1xuICAgIC8vIGNvbnN0IHRlc3QgPSB7Li4uc3RydWN0dXJlZENsb25lKHN0YXRlKX1cbiAgICAvLyBjb25zb2xlLmxvZyh0ZXN0KTtcblxuICAgIGlmIChmcm9tICE9PSAnR3JpZCcpIHJldHVybjtcbiAgICBjb25zb2xlLmxvZyhmcm9tKTtcblxuICAgIGNvbnN0IHsgZ3JpZCB9ID0gc3RhdGU7XG4gICAgaWYgKCFncmlkIHx8IGdyaWQubGVuZ3RoID09PSAwKSByZXR1cm47IC8vIDwtLS0g0LfQsNGJ0LjRgtCwINC+0YIg0L/Rg9GB0YLQvtCz0L4g0LPRgNC40LTQsFxuICAgIC8vIHRoaXMucmVtb3ZlKCk7XG4gICAgLy8gdGhpcy5yZW5kZXJHcmlkKGdyaWQpO1xuXG4gICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjZWxsLCBpKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gZ3JpZFtpXTtcbiAgICAgIGlmICghZGF0YSkgcmV0dXJuOyAvLyA8LS0tINC30LDRidC40YLQsFxuICAgICAgY2VsbC5zZXRDb250ZW50KGdyaWRbaV0udmFsdWUpO1xuXG4gICAgICBpZiAoIWdyaWRbaV0uYWN0aXZlKSB7XG4gICAgICAgIGNlbGwuc2V0Q2xhc3NlcygnaW5hY3RpdmUnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNlbGwucmVtb3ZlQ2xhc3NlcygnaW5hY3RpdmUnKTtcbiAgICAgIH1cblxuICAgICAgaWYgKGdyaWRbaV0uc2VsZWN0ZWQpIHtcbiAgICAgICAgY2VsbC5zZXRDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2VsbC5yZW1vdmVDbGFzc2VzKCdzZWxlY3RlZCcpO1xuICAgICAgfVxuICAgIH0pO1xuICB9O1xuXG4gIGhhbmRsZUFkZENlbGxzSW5HcmlkID0gKF8sIHsgZnJvbSwgZ3JpZCB9KSA9PiB7XG4gICAgaWYgKGZyb20gIT09ICdBZGQnKSByZXR1cm47XG5cbiAgICB0aGlzLnJvb3Quc2V0Q2xhc3NlcygnYmxvY2tlZCcpO1xuICAgIGNvbnN0IG5ld0luZGV4ZXMgPSBncmlkXG4gICAgICAubWFwKChlLCBpKSA9PiAoIXRoaXMuY2hpbGRyZW5baV0gPyBpIDogbnVsbCkpXG4gICAgICAuZmlsdGVyKChpKSA9PiBpICE9PSBudWxsKTtcblxuICAgIGlmIChuZXdJbmRleGVzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgdGhpcy5yb290LnJlbW92ZUNsYXNzZXMoJ2Jsb2NrZWQnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBhZGROZXh0ID0gKCkgPT4ge1xuICAgICAgY29uc3QgaSA9IG5ld0luZGV4ZXMuc2hpZnQoKTtcbiAgICAgIGlmIChpID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgdGhpcy5yb290LnJlbW92ZUNsYXNzZXMoJ2Jsb2NrZWQnKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBkYXRhID0gZ3JpZFtpXTtcbiAgICAgIGlmICghZGF0YSkge1xuICAgICAgICB0aGlzLnJvb3QucmVtb3ZlQ2xhc3NlcygnYmxvY2tlZCcpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBjZWxsID0gbmV3IENlbGwoeyBwYXJlbnQ6IHRoaXMgfSk7XG4gICAgICBjZWxsLnNldENvbnRlbnQoZGF0YS52YWx1ZSk7XG4gICAgICBjZWxsLnNldElkKGRhdGEuaWQpO1xuICAgICAgY2VsbC5lbGVtZW50LmRhdGFzZXQuaWQgPSBkYXRhLmlkO1xuXG4gICAgICB0aGlzLnNldENoaWxkcmVuKFtjZWxsXSk7XG5cbiAgICAgIHNldFRpbWVvdXQoYWRkTmV4dCwgMTApO1xuICAgIH07XG5cbiAgICBhZGROZXh0KCk7XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcImdyaWRcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tR2FtZUdyaWQtZ3JpZFwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vR2FtZVNjcmVlbi5tb2R1bGUnO1xuaW1wb3J0IEFzc2lzdFBhbmVsIGZyb20gJy4vQXNzaXN0UGFuZWwvQXNzaXN0UGFuZWwnO1xuaW1wb3J0IENvbnRyb2xQYW5lbCBmcm9tICcuL0NvbnRyb2xQYW5lbC9Db250cm9sUGFuZWwnO1xuaW1wb3J0IEluZm9QYW5lbCBmcm9tICcuL0luZm9QYW5lbC9JbmZvUGFuZWwnO1xuaW1wb3J0IEdhbWVHcmlkIGZyb20gJy4vR2FtZUdyaWQvR2FtZUdyaWQnO1xuaW1wb3J0IEJhY2sgZnJvbSAnLi4vQmFjay9CYWNrJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgR2FtZVNjcmVlbiBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NyZWVuLCAnaGlkZGVuJ10sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIHRoaXMuc2V0Q2hpbGRyZW4oW1xuICAgICAgbmV3IEluZm9QYW5lbCh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBDb250cm9sUGFuZWwoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgQXNzaXN0UGFuZWwoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgR2FtZUdyaWQoeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgICBuZXcgQmFjayh7IHBhcmVudDogdGhpcyB9KSxcbiAgICBdKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJzY3JlZW5cIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tc2NyZWVuXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9JbmZvUGFuZWwubW9kdWxlJztcbmltcG9ydCBNb2RlIGZyb20gJy4vTW9kZS9Nb2RlJztcbmltcG9ydCBQb2ludHMgZnJvbSAnLi9TY29yZS9TY29yZSc7XG5pbXBvcnQgVGltZXIgZnJvbSAnLi9UaW1lci9UaW1lcic7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEluZm9QYW5lbCBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMucGFuZWxdLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICB0aGlzLnNldENoaWxkcmVuKFtcbiAgICAgIG5ldyBNb2RlKHsgcGFyZW50OiB0aGlzIH0pLFxuICAgICAgbmV3IFBvaW50cyh7IHBhcmVudDogdGhpcyB9KSxcbiAgICAgIG5ldyBUaW1lcih7IHBhcmVudDogdGhpcyB9KSxcbiAgICBdKTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJwYW5lbFwiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1JbmZvUGFuZWwtcGFuZWxcIn07IiwiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL01vZGUubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTW9kZSBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMubW9kZV0sXG4gICAgICBjb250ZW50OiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdhbWVNb2RlLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcIm1vZGVcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tSW5mb1BhbmVsLU1vZGUtbW9kZVwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgc3R5bGVzIGZyb20gJy4vU2NvcmUubW9kdWxlJztcbmltcG9ydCBhcHBTdG9yZSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2FwcFN0b3JlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgU2NvcmUgZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjb3JlXSxcbiAgICAgIGNvbnRlbnQ6IGAke2FwcFN0b3JlLmdldFN0YXRlKCkuc2NvcmV9LzEwMGAsXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbdGhpcy5oYW5kbGVDaGVja1Njb3JlXSk7XG4gIH1cblxuICBoYW5kbGVDaGVja1Njb3JlID0gKHN0YXRlLCB7IGZyb20gfSkgPT4ge1xuICAgIGlmIChmcm9tICE9PSAnR3JpZCcpIHJldHVybjtcbiAgICB0aGlzLnNldENvbnRlbnQoYCR7YXBwU3RvcmUuZ2V0U3RhdGUoKS5zY29yZX0vMTAwYCk7XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInBvaW50c1wiOlwic3JjLWNvbXBvbmVudHMtR2FtZVNjcmVlbi1JbmZvUGFuZWwtU2NvcmUtcG9pbnRzXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9UaW1lci5tb2R1bGUnO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uLy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi8uLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBUaW1lciBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMudGltZXJdLFxuICAgICAgY29udGVudDogJzAwOjAwJyxcbiAgICAgIHBhcmVudCxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZVN0b3JlVXBkYXRlXSk7XG5cbiAgICBjb25zdCB7IHRpbWUgPSAwLCBzY3JlZW4gfSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgdGhpcy51cGRhdGVEaXNwbGF5KHRpbWUpO1xuICAgIGlmIChzY3JlZW4gPT09ICdHQU1FJykgdGhpcy5zdGFydFRpbWVyKCk7XG4gIH1cblxuICBoYW5kbGVTdG9yZVVwZGF0ZSA9IChzdGF0ZSkgPT4ge1xuICAgIGNvbnN0IHsgc2NyZWVuLCB0aW1lID0gMCB9ID0gc3RhdGU7XG4gICAgdGhpcy51cGRhdGVEaXNwbGF5KHRpbWUpO1xuICAgIGlmIChzY3JlZW4gPT09ICdHQU1FJykge1xuICAgICAgaWYgKCF0aGlzLnRpbWVyKSB0aGlzLnN0YXJ0VGltZXIoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKHRoaXMudGltZXIpIHRoaXMuc3RvcFRpbWVyKCk7XG4gICAgfVxuICB9O1xuXG4gIHVwZGF0ZURpc3BsYXkoc2Vjb25kcyA9IDApIHtcbiAgICBpZiAoIXRoaXMuZWxlbWVudCkgcmV0dXJuOyAvLyDRjdC70LXQvNC10L3RgiDRg9C20LUg0YPQtNCw0LvRkdC9LCDQv9GA0L7RgdGC0L4g0LLRi9GF0L7QtNC40LxcbiAgICBjb25zdCBtID0gU3RyaW5nKE1hdGguZmxvb3Ioc2Vjb25kcyAvIDYwKSkucGFkU3RhcnQoMiwgJzAnKTtcbiAgICBjb25zdCBzID0gU3RyaW5nKHNlY29uZHMgJSA2MCkucGFkU3RhcnQoMiwgJzAnKTtcbiAgICB0aGlzLnNldENvbnRlbnQoYCR7bX06JHtzfWApO1xuICB9XG5cbiAgc3RhcnRUaW1lcigpIHtcbiAgICB0aGlzLnN0b3BUaW1lcigpO1xuICAgIHRoaXMudGltZXIgPSBzZXRJbnRlcnZhbCgoZXZlbnQpID0+IHtcbiAgICAgIGRpc3BhdGNoKHsgdHlwZTogJ3RpbWVyX1RJQ0snLCBmcm9tOiAnVGltZXInLCBldmVudCB9KTtcbiAgICB9LCAxMDAwKTtcbiAgfVxuXG4gIHN0b3BUaW1lcigpIHtcbiAgICBpZiAodGhpcy50aW1lcikge1xuICAgICAgY2xlYXJJbnRlcnZhbCh0aGlzLnRpbWVyKTtcbiAgICAgIHRoaXMudGltZXIgPSBudWxsO1xuICAgIH1cbiAgfVxuXG4gIG9uVW5tb3VudCgpIHtcbiAgICBpZiAoQXJyYXkuaXNBcnJheSh0aGlzLnVuc3Vic2NyaWJlcykpIHtcbiAgICAgIHRoaXMudW5zdWJzY3JpYmVzLmZvckVhY2goKHUpID0+IHR5cGVvZiB1ID09PSAnZnVuY3Rpb24nICYmIHUoKSk7XG4gICAgfSBlbHNlIGlmICh0eXBlb2YgdGhpcy51bnN1YnNjcmliZXMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIHRoaXMudW5zdWJzY3JpYmVzKCk7XG4gICAgfVxuICAgIHRoaXMuc3RvcFRpbWVyKCk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1widGltZXJcIjpcInNyYy1jb21wb25lbnRzLUdhbWVTY3JlZW4tSW5mb1BhbmVsLVRpbWVyLXRpbWVyXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZXMgZnJvbSAnLi9SZXN1bHRzU2NyZWVuLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlc3VsdHNTY3JlZW4gZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocGFyZW50KSB7XG4gICAgc3VwZXIoe1xuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBbc3R5bGVzLnNjcmVlbiwgJ2hpZGRlbiddLFxuICAgICAgcGFyZW50LFxuICAgIH0pO1xuXG4gICAgLy8gdGhpcy5zZXRDaGlsZHJlbihbbmV3IFN0YXJ0U2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pXSk7XG4gIH1cbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IGRlZmF1bHQge1wic2NyZWVuXCI6XCJzcmMtY29tcG9uZW50cy1SZXN1bHRzU2NyZWVuLXNjcmVlblwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnLi4vVGl0bGUvVGl0bGUnO1xuaW1wb3J0IHsgZGlzcGF0Y2ggfSBmcm9tICcuLi8uLi9jb3JlL2Rpc3BhdGNoZXInO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1NldHRpbmdzU2NyZWVuLm1vZHVsZSc7XG5pbXBvcnQgQmFjayBmcm9tICcuLi9CYWNrL0JhY2snO1xuaW1wb3J0IGFwcFN0b3JlIGZyb20gJy4uLy4uL2NvcmUvYXBwU3RvcmUnO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTZXR0aW5nc1NjcmVlbiBleHRlbmRzIEJhc2VDb21wb25lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJlbnQpIHtcbiAgICBzdXBlcih7XG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IFtzdHlsZXMuc2NyZWVuLCAnaGlkZGVuJ10sXG4gICAgICBwYXJlbnQsXG4gICAgfSk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlcyA9IGFwcFN0b3JlLnN1YnNjcmliZShbXG4gICAgICB0aGlzLmhhbmRsZUNoYW5nZVNvdW5kLFxuICAgICAgdGhpcy5oYW5kbGVDaGFuZ2VUaGVtZSxcbiAgICBdKTtcblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgY29uc3QgY29udGFpbmVyID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgcGFyZW50OiB0aGlzLFxuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgY29uc3Qgc291bmQgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBTT1VORDogJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kfWAsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PlxuICAgICAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgICAgIHR5cGU6IGBzb3VuZF9UT0dHTEVgLFxuICAgICAgICAgICAgZnJvbTogJ1NldHRpbmdzU291bmQnLFxuICAgICAgICAgICAgZXZlbnQsXG4gICAgICAgICAgfSksXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgY29uc3QgdGhlbWUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBUSEVNRTogJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnRoZW1lfWAsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PlxuICAgICAgICAgIGRpc3BhdGNoKHtcbiAgICAgICAgICAgIHR5cGU6IGB0aGVtZV9UT0dHTEVgLFxuICAgICAgICAgICAgZnJvbTogJ1NldHRpbmdzVGhlbWUnLFxuICAgICAgICAgICAgZXZlbnQsXG4gICAgICAgICAgfSksXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgdGhpcy5zZXRDaGlsZHJlbihbXG4gICAgICBjb250YWluZXIuc2V0Q2hpbGRyZW4oW3NvdW5kLCB0aGVtZV0pLFxuICAgICAgbmV3IEJhY2soeyBwYXJlbnQ6IHRoaXMgfSksXG4gICAgXSk7XG4gIH1cblxuICBoYW5kbGVDaGFuZ2VTb3VuZChfLCB7IGZyb20sIGV2ZW50IH0gPSB7fSkge1xuICAgIGlmIChmcm9tID09PSAnU2V0dGluZ3NTb3VuZCcpIHtcbiAgICAgIGV2ZW50LnRhcmdldC50ZXh0Q29udGVudCA9IGBTT1VORDogJHthcHBTdG9yZS5nZXRTdGF0ZSgpLnNvdW5kfWA7XG4gICAgfVxuICB9XG5cbiAgaGFuZGxlQ2hhbmdlVGhlbWUoXywgeyBmcm9tLCBldmVudCB9ID0ge30pIHtcbiAgICBpZiAoZnJvbSA9PT0gJ1NldHRpbmdzVGhlbWUnKSB7XG4gICAgICBldmVudC50YXJnZXQudGV4dENvbnRlbnQgPSBgVEhFTUU6ICR7YXBwU3RvcmUuZ2V0U3RhdGUoKS50aGVtZX1gO1xuICAgICAgY29uc3QgY3VycmVudCA9IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5nZXRBdHRyaWJ1dGUoJ2RhdGEtdGhlbWUnKTtcbiAgICAgIGlmIChjdXJyZW50ID09PSAnZGFyaycpIHtcbiAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnNldEF0dHJpYnV0ZSgnZGF0YS10aGVtZScsICdsaWdodCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnNldEF0dHJpYnV0ZSgnZGF0YS10aGVtZScsICdkYXJrJyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNjcmVlblwiOlwic3JjLWNvbXBvbmVudHMtU2V0dGluZ3NTY3JlZW4tc2NyZWVuXCIsXCJjb250YWluZXJcIjpcInNyYy1jb21wb25lbnRzLVNldHRpbmdzU2NyZWVuLWNvbnRhaW5lclwifTsiLCJpbXBvcnQgQmFzZUNvbXBvbmVudCBmcm9tICdAL2NvcmUvQmFzZUNvbXBvbmVudCc7XG5pbXBvcnQgVGl0bGUgZnJvbSAnLi4vVGl0bGUvVGl0bGUnO1xuaW1wb3J0IHN0eWxlcyBmcm9tICcuL1N0YXJ0U2NyZWVuLm1vZHVsZSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi4vLi4vY29yZS9hcHBTdG9yZSc7XG5pbXBvcnQgeyBkaXNwYXRjaCB9IGZyb20gJy4uLy4uL2NvcmUvZGlzcGF0Y2hlcic7XG5pbXBvcnQgeyBjb25zdGFudHMgfSBmcm9tICcuLi8uLi9jb25zdGFudHMvZ2FtZUNvbnN0YW50cyc7XG4vLyBpbXBvcnQgY3JlYXRlR3JpZCBmcm9tICcuLi8uLi91dGlscy9jcmVhdGVHcmlkJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3Mgc3RhcnRTY3JlZW4gZXh0ZW5kcyBCYXNlQ29tcG9uZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcih7XG4gICAgICAuLi5wcm9wcyxcbiAgICAgIGVsZW1lbnQ6ICdkaXYnLFxuICAgICAgY2xhc3NlczogW3N0eWxlcy5zY3JlZW4sICdoaWRkZW4nXSxcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJzY3JpYmVzID0gYXBwU3RvcmUuc3Vic2NyaWJlKFt0aGlzLmhhbmRsZUNoYW5nZUdhbWVNb2RlXSk7XG4gICAgdGhpcy5zZXRDaGlsZHJlbih0aGlzLnJlbmRlcigpKTtcbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICByZXR1cm4gW3RoaXMucmVuZGVyVGl0bGUoKSwgdGhpcy5yZW5kZXJNZW51KCldO1xuICB9XG5cbiAgcmVuZGVyVGl0bGUoKSB7XG4gICAgY29uc3QgY29udGFpbmVyID0gbmV3IEJhc2VDb21wb25lbnQoe1xuICAgICAgcGFyZW50OiB0aGlzLFxuICAgICAgZWxlbWVudDogJ2RpdicsXG4gICAgICBjbGFzc2VzOiBzdHlsZXMuY29udGFpbmVyLFxuICAgIH0pO1xuXG4gICAgY29uc3QgdGl0bGUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gxJyxcbiAgICAgIGNvbnRlbnQ6IGBQYWlyICdlbSBVcGAsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICB9KTtcblxuICAgIGNvbnN0IGxpbmsgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBlbGVtZW50OiAnYScsXG4gICAgICBocmVmOiAnaHR0cHM6Ly9naXRodWIuY29tL1BlY2NvcGEnLFxuICAgICAgYXR0cmlidXRlczogeyB0YXJnZXQ6ICdfYmxhbmxrJyB9LFxuICAgICAgY29udGVudDogJ2J5IFBlY2NvcGEnLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgfSk7XG5cbiAgICByZXR1cm4gY29udGFpbmVyLnNldENoaWxkcmVuKFt0aXRsZSwgbGlua10pO1xuICB9XG5cbiAgcmVuZGVyTWVudSgpIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBuZXcgQmFzZUNvbXBvbmVudCh7XG4gICAgICBwYXJlbnQ6IHRoaXMsXG4gICAgICBlbGVtZW50OiAnZGl2JyxcbiAgICAgIGNsYXNzZXM6IHN0eWxlcy5jb250YWluZXIsXG4gICAgfSk7XG5cbiAgICB0aGlzLnJlc3VtZUdhbWUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBSRVNVTUVgLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBjbGFzc2VzOiBhcHBTdG9yZS5nZXRTdGF0ZSgpLnRpbWUgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZCxcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PiB7XG4gICAgICAgICAgY29uc29sZS5sb2coYXBwU3RvcmUuZ2V0U3RhdGUoKSk7XG4gICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnUmVzdW1lR2FtZUJ0bicsIGV2ZW50IH0pO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IG5ld0dhbWUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBORVcgR0FNRWAsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PiB7XG4gICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgZ3JpZF9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuUmVzZXQnLCBldmVudCB9KTtcbiAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY29yZV9SRVNFVGAsIGZyb206ICdOZXdHYW1lQnRuJywgZXZlbnQgfSk7XG4gICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgdGltZXJfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYGFkZE51bXNfUkVTRVRgLCBmcm9tOiAnTmV3R2FtZUJ0bicsIGV2ZW50IH0pO1xuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9HQU1FYCwgZnJvbTogJ05ld0dhbWVCdG4nLCBldmVudCB9KTtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBjb25zdCBjb250aW51ZUdhbWUgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBDT05USU5VRWAsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGNsYXNzZXM6IGFwcFN0b3JlLmdldFN0YXRlKCkuaGFzU2F2ZSA/IFtdIDogc3R5bGVzLmRpc2FibGVkLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+XG4gICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX0dBTUVgLCBmcm9tOiAnQ29udGludWVCdG4nLCBldmVudCB9KSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICBjb25zdCBnYW1lU2V0dGluZ3MgPSBuZXcgVGl0bGUoe1xuICAgICAgZWxlbWVudDogJ2gyJyxcbiAgICAgIGNvbnRlbnQ6IGBTRVRUSU5HU2AsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGxpc3RlbmVyczoge1xuICAgICAgICBjbGljazogKGV2ZW50KSA9PlxuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHNjcmVlbl9TRVRUSU5HU2AsIGZyb206ICdTZXR0aW5nc0J0bicsIGV2ZW50IH0pLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IGdhbWVSZXN1bHRzID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBgUkVTVUxUU2AsXG4gICAgICBwYXJlbnQ6IGNvbnRhaW5lcixcbiAgICAgIGNsYXNzZXM6IGFwcFN0b3JlLmdldFN0YXRlKCkuaGFzUmVzdWx0cyA/IFtdIDogc3R5bGVzLmRpc2FibGVkLFxuICAgICAgbGlzdGVuZXJzOiB7XG4gICAgICAgIGNsaWNrOiAoZXZlbnQpID0+XG4gICAgICAgICAgZGlzcGF0Y2goeyB0eXBlOiBgc2NyZWVuX1JFU1VMVFNgLCBmcm9tOiAnUmVzdWx0c0J0bicsIGV2ZW50IH0pLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IGdhbWVNb2RlID0gbmV3IFRpdGxlKHtcbiAgICAgIGVsZW1lbnQ6ICdoMicsXG4gICAgICBjb250ZW50OiBhcHBTdG9yZS5nZXRTdGF0ZSgpLmdhbWVNb2RlLFxuICAgICAgcGFyZW50OiBjb250YWluZXIsXG4gICAgICBsaXN0ZW5lcnM6IHtcbiAgICAgICAgY2xpY2s6IChldmVudCkgPT4ge1xuICAgICAgICAgIGNvbnN0IG1vZGVzID0gY29uc3RhbnRzLm1vZGVzO1xuICAgICAgICAgIGxldCBjdXJyZW50TW9kZSA9IGFwcFN0b3JlLmdldFN0YXRlKCkuZ2FtZU1vZGU7XG4gICAgICAgICAgY29uc3QgbmV4dE1vZGUgPVxuICAgICAgICAgICAgbW9kZXNbKG1vZGVzLmluZGV4T2YoY3VycmVudE1vZGUpICsgMSkgJSBtb2Rlcy5sZW5ndGhdO1xuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYGdyaWRfUkVTRVRgLCBmcm9tOiAnR2FtZU1vZGVCdG4nLCBldmVudCB9KTtcbiAgICAgICAgICBkaXNwYXRjaCh7IHR5cGU6IGBzY29yZV9SRVNFVGAsIGZyb206ICdHYW1lTW9kZUJ0bicsIGV2ZW50IH0pO1xuICAgICAgICAgIGRpc3BhdGNoKHsgdHlwZTogYHRpbWVyX1JFU0VUYCwgZnJvbTogJ0dhbWVNb2RlQnRuJywgZXZlbnQgfSk7XG4gICAgICAgICAgZGlzcGF0Y2goe1xuICAgICAgICAgICAgdHlwZTogYGdhbWVNb2RlXyR7bmV4dE1vZGV9YCxcbiAgICAgICAgICAgIGZyb206ICdHYW1lTW9kZUJ0bicsXG4gICAgICAgICAgICBldmVudCxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSk7XG5cbiAgICByZXR1cm4gY29udGFpbmVyLnNldENoaWxkcmVuKFtcbiAgICAgIHRoaXMucmVzdW1lR2FtZSxcbiAgICAgIG5ld0dhbWUsXG4gICAgICBjb250aW51ZUdhbWUsXG4gICAgICBnYW1lTW9kZSxcbiAgICAgIGdhbWVTZXR0aW5ncyxcbiAgICAgIGdhbWVSZXN1bHRzLFxuICAgIF0pO1xuICB9XG5cbiAgaGFuZGxlQ2hhbmdlR2FtZU1vZGUgPSAoeyBnYW1lTW9kZSB9LCB7IGZyb20sIGV2ZW50IH0pID0+IHtcbiAgICBpZiAoIWV2ZW50KSByZXR1cm47XG4gICAgaWYgKCFmcm9tID09PSAnR2FtZU1vZGVCdG4nKSB7XG4gICAgICByZXR1cm47XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGNvbnRlbnQgPSBldmVudC50YXJnZXQudGV4dENvbnRlbnQ7XG4gICAgICBpZiAoY29uc3RhbnRzLm1vZGVzLmluY2x1ZGVzKGNvbnRlbnQpKVxuICAgICAgICBldmVudC50YXJnZXQudGV4dENvbnRlbnQgPSBnYW1lTW9kZTtcbiAgICAgIHRoaXMucmVzdW1lR2FtZS5zZXRDbGFzc2VzKFxuICAgICAgICBhcHBTdG9yZS5nZXRTdGF0ZSgpLnRpbWUgPyBbXSA6IHN0eWxlcy5kaXNhYmxlZFxuICAgICAgKTtcbiAgICB9XG4gIH07XG5cbiAgb25Vbm1vdW50KCkge1xuICAgIHRoaXMudW5zdWJzY3JpYmVzPy5mb3JFYWNoKCh1KSA9PiB1KCkpO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCBkZWZhdWx0IHtcInNjcmVlblwiOlwic3JjLWNvbXBvbmVudHMtU3RhcnRTY3JlZW4tc2NyZWVuXCIsXCJjb250YWluZXJcIjpcInNyYy1jb21wb25lbnRzLVN0YXJ0U2NyZWVuLWNvbnRhaW5lclwiLFwiZGlzYWJsZWRcIjpcInNyYy1jb21wb25lbnRzLVN0YXJ0U2NyZWVuLWRpc2FibGVkXCJ9OyIsImltcG9ydCBCYXNlQ29tcG9uZW50IGZyb20gJ0AvY29yZS9CYXNlQ29tcG9uZW50JztcbmltcG9ydCBzdHlsZSBmcm9tICcuL1RpdGxlLm1vZHVsZSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRpdGxlIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XG4gICAgc3VwZXIoe1xuICAgICAgY2xhc3Nlczogc3R5bGVbcHJvcHMuZWxlbWVudF0sXG4gICAgICAuLi5wcm9wcyxcbiAgICB9KTtcbiAgfVxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQgZGVmYXVsdCB7XCJoMVwiOlwic3JjLWNvbXBvbmVudHMtVGl0bGUtaDFcIixcImgyXCI6XCJzcmMtY29tcG9uZW50cy1UaXRsZS1oMlwifTsiLCJleHBvcnQgY29uc3QgY29uc3RhbnRzID0ge1xuICBtb2RlczogWydDTEFTU0lDJywgJ1JBTkRPTScsICdDSEFPVElDJ10sXG4gIGNsYXNzaWNHcmlkOiBbXG4gICAgMSwgMiwgMywgNCwgNSwgNiwgNywgOCwgOSwgMSwgMSwgMSwgMiwgMSwgMywgMSwgNCwgMSwgNSwgMSwgNiwgMSwgNywgMSwgOCxcbiAgICAxLCA5LFxuICBdLFxufTtcbiIsImV4cG9ydCBkZWZhdWx0IGNsYXNzIEJhc2VDb21wb25lbnQge1xuICAjZWxlbWVudCA9IG51bGw7XG4gICNjaGlsZHJlbiA9IFtdO1xuICAjcGFyZW50ID0gbnVsbDtcbiAgI2xpc3RlbmVycyA9IFtdO1xuXG4gIGNvbnN0cnVjdG9yKHsgZWxlbWVudCwgbmFtZXNwYWNlLCBwYXJlbnQsIC4uLnJlc3QgfSkge1xuICAgIGlmICghZWxlbWVudCkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdQcm92aWRlIGEgdmFsaWQgYGVsZW1lbnRgLicpO1xuICAgIH1cblxuICAgIHRoaXMuY3JlYXRlRWxlbWVudChlbGVtZW50LCBuYW1lc3BhY2UpO1xuICAgIGlmIChwYXJlbnQpIHRoaXMuI3BhcmVudCA9IHBhcmVudDtcblxuICAgIC8vINCQ0LLRgtC+0LzQsNGC0LjRh9C10YHQutC40Lkg0LLRi9C30L7QsiBzZXRYINC00LvRjyBwcm9wc1xuICAgIE9iamVjdC5lbnRyaWVzKHJlc3QpLmZvckVhY2goKFtrZXksIHZhbHVlXSkgPT4ge1xuICAgICAgY29uc3QgbWV0aG9kID0gYHNldCR7a2V5WzBdLnRvVXBwZXJDYXNlKCl9JHtrZXkuc2xpY2UoMSl9YDtcbiAgICAgIGlmICh0eXBlb2YgdGhpc1ttZXRob2RdID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHRoaXNbbWV0aG9kXSh2YWx1ZSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICAvLyA9PT0gR0VUVEVSUyA9PT1cbiAgZ2V0IGVsZW1lbnQoKSB7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cbiAgZ2V0IGNoaWxkcmVuKCkge1xuICAgIHJldHVybiB0aGlzLiNjaGlsZHJlbjtcbiAgfVxuICBnZXQgcGFyZW50KCkge1xuICAgIHJldHVybiB0aGlzLiNwYXJlbnQ7XG4gIH1cbiAgZ2V0IHJvb3QoKSB7XG4gICAgcmV0dXJuIHRoaXMuI3BhcmVudCA/IHRoaXMuI3BhcmVudC5yb290IDogdGhpcztcbiAgfVxuXG4gIC8vID09PSBDUkVBVElPTiA9PT1cbiAgY3JlYXRlRWxlbWVudChlbGVtZW50LCBuYW1lc3BhY2UpIHtcbiAgICB0aGlzLiNlbGVtZW50ID0gbmFtZXNwYWNlXG4gICAgICA/IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnROUyhuYW1lc3BhY2UsIGVsZW1lbnQpXG4gICAgICA6IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoZWxlbWVudCk7XG4gICAgcmV0dXJuIHRoaXMuI2VsZW1lbnQ7XG4gIH1cblxuICAvLyA9PT0gTElTVEVORVJTID09PVxuICBzZXRMaXN0ZW5lcnMobGlzdGVuZXJzKSB7XG4gICAgY29uc3QgZW50cmllcyA9IE9iamVjdC5lbnRyaWVzKGxpc3RlbmVycyk7XG4gICAgZW50cmllcy5mb3JFYWNoKChbZXZlbnQsIGhhbmRsZXJdKSA9PiB7XG4gICAgICB0aGlzLiNlbGVtZW50Py5hZGRFdmVudExpc3RlbmVyKGV2ZW50LCBoYW5kbGVyKTtcbiAgICAgIHRoaXMuI2xpc3RlbmVycy5wdXNoKHsgZXZlbnQsIGhhbmRsZXIgfSk7XG4gICAgfSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZW1vdmVMaXN0ZW5lcnMoKSB7XG4gICAgdGhpcy4jbGlzdGVuZXJzLmZvckVhY2goKHsgZXZlbnQsIGhhbmRsZXIgfSkgPT5cbiAgICAgIHRoaXMuI2VsZW1lbnQ/LnJlbW92ZUV2ZW50TGlzdGVuZXIoZXZlbnQsIGhhbmRsZXIpXG4gICAgKTtcbiAgICB0aGlzLiNsaXN0ZW5lcnMgPSBbXTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBDTEFTU0VTID09PVxuICBzZXRDbGFzc2VzKGNsYXNzZXMpIHtcbiAgICB0aGlzLiNlbGVtZW50Py5jbGFzc0xpc3QuYWRkKC4uLnRoaXMuI25vcm1hbGl6ZUFycmF5KGNsYXNzZXMpKTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHJlbW92ZUNsYXNzZXMoY2xhc3Nlcykge1xuICAgIHRoaXMuI2VsZW1lbnQ/LmNsYXNzTGlzdC5yZW1vdmUoLi4udGhpcy4jbm9ybWFsaXplQXJyYXkoY2xhc3NlcykpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdG9nZ2xlQ2xhc3NlcyhjbGFzc2VzKSB7XG4gICAgdGhpcy4jbm9ybWFsaXplQXJyYXkoY2xhc3NlcykuZm9yRWFjaCgoY2xzKSA9PiB7XG4gICAgICB0aGlzLiNlbGVtZW50Py5jbGFzc0xpc3QudG9nZ2xlKGNscyk7XG4gICAgfSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQVRUUklCVVRFUyA9PT1cbiAgc2V0QXR0cmlidXRlcyhhdHRyaWJ1dGVzKSB7XG4gICAgaWYgKCFhdHRyaWJ1dGVzKSByZXR1cm4gdGhpcztcbiAgICBPYmplY3QuZW50cmllcyhhdHRyaWJ1dGVzKS5mb3JFYWNoKChba2V5LCB2YWx1ZV0pID0+IHtcbiAgICAgIGlmICh2YWx1ZSA9PT0gZmFsc2UgfHwgdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICB0aGlzLiNlbGVtZW50LnJlbW92ZUF0dHJpYnV0ZShrZXkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy4jZWxlbWVudC5zZXRBdHRyaWJ1dGUoa2V5LCB2YWx1ZSk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ0hJTERSRU4gPT09XG4gIHNldENoaWxkcmVuKGNoaWxkcmVuKSB7XG4gICAgY29uc3QgZnJhZ21lbnQgPSBkb2N1bWVudC5jcmVhdGVEb2N1bWVudEZyYWdtZW50KCk7XG4gICAgY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IHtcbiAgICAgIGZyYWdtZW50LmFwcGVuZENoaWxkKGNoaWxkLmVsZW1lbnQpO1xuICAgICAgdGhpcy4jY2hpbGRyZW4ucHVzaChjaGlsZCk7XG4gICAgICBjaGlsZC4jcGFyZW50ID0gdGhpcztcbiAgICB9KTtcbiAgICB0aGlzLiNlbGVtZW50LmFwcGVuZENoaWxkKGZyYWdtZW50KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHNldENoaWxkKGNoaWxkKSB7XG4gICAgdGhpcy4jZWxlbWVudC5hcHBlbmQoY2hpbGQuZWxlbWVudCk7XG4gICAgdGhpcy4jY2hpbGRyZW4ucHVzaChjaGlsZCk7XG4gICAgY2hpbGQuI3BhcmVudCA9IHRoaXM7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZW1vdmVDaGlsZChjaGlsZCkge1xuICAgIGNvbnN0IGluZGV4ID0gdGhpcy4jY2hpbGRyZW4uaW5kZXhPZihjaGlsZCk7XG4gICAgaWYgKGluZGV4ICE9PSAtMSkge1xuICAgICAgY2hpbGQucmVtb3ZlKCk7XG4gICAgICB0aGlzLiNjaGlsZHJlbi5zcGxpY2UoaW5kZXgsIDEpO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBDT05URU5UID09PVxuICBzZXRDb250ZW50KGNvbnRlbnQpIHtcbiAgICBpZiAodHlwZW9mIGNvbnRlbnQgPT09ICdzdHJpbmcnIHx8IHR5cGVvZiBjb250ZW50ID09PSAnbnVtYmVyJykge1xuICAgICAgdGhpcy4jZWxlbWVudC50ZXh0Q29udGVudCA9IGNvbnRlbnQ7XG4gICAgfSBlbHNlIGlmIChjb250ZW50IGluc3RhbmNlb2YgTm9kZSkge1xuICAgICAgdGhpcy4jZWxlbWVudC50ZXh0Q29udGVudCA9ICcnO1xuICAgICAgdGhpcy4jZWxlbWVudC5hcHBlbmRDaGlsZChjb250ZW50KTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gU0hPUlRDVVQgU0VUVEVSUyA9PT1cbiAgc2V0SWQoaWQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmlkID0gaWQ7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0VGl0bGUodGl0bGUpIHtcbiAgICB0aGlzLiNlbGVtZW50LnRpdGxlID0gdGl0bGU7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0U3JjKHNyYykge1xuICAgIHRoaXMuI2VsZW1lbnQuc3JjID0gc3JjO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldEhyZWYoaHJlZikge1xuICAgIHRoaXMuI2VsZW1lbnQuaHJlZiA9IGhyZWY7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0VHlwZSh0eXBlKSB7XG4gICAgdGhpcy4jZWxlbWVudC50eXBlID0gdHlwZTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRBbHQoYWx0KSB7XG4gICAgdGhpcy4jZWxlbWVudC5hbHQgPSBhbHQ7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0TmFtZShuYW1lKSB7XG4gICAgdGhpcy4jZWxlbWVudC5uYW1lID0gbmFtZTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRQbGFjZWhvbGRlcihwKSB7XG4gICAgdGhpcy4jZWxlbWVudC5wbGFjZWhvbGRlciA9IHA7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gU0VBUkNIID09PVxuICBmaW5kUGFyZW50KGNsYXNzTmFtZSkge1xuICAgIGxldCBjdXJyZW50ID0gdGhpcy5wYXJlbnQ7XG4gICAgd2hpbGUgKGN1cnJlbnQpIHtcbiAgICAgIGlmIChjdXJyZW50LmNvbnN0cnVjdG9yLm5hbWUgPT09IGNsYXNzTmFtZSkgcmV0dXJuIGN1cnJlbnQ7XG4gICAgICBjdXJyZW50ID0gY3VycmVudC5wYXJlbnQ7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgZmluZENoaWxkKGNsYXNzTmFtZSkge1xuICAgIGZvciAoY29uc3QgY2hpbGQgb2YgdGhpcy4jY2hpbGRyZW4pIHtcbiAgICAgIGlmIChjaGlsZC5jb25zdHJ1Y3Rvci5uYW1lID09PSBjbGFzc05hbWUpIHJldHVybiBjaGlsZDtcbiAgICAgIGNvbnN0IGZvdW5kID0gY2hpbGQuZmluZENoaWxkKGNsYXNzTmFtZSk7XG4gICAgICBpZiAoZm91bmQpIHJldHVybiBmb3VuZDtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICAvLyA9PT0gTElGRUNZQ0xFID09PVxuICBvbk1vdW50KCkge31cbiAgb25Vbm1vdW50KCkge31cblxuICByZW1vdmUoKSB7XG4gICAgdGhpcy5vblVubW91bnQ/LigpOyAvLyDQstGL0LfQvtCyINC00L4g0YPQtNCw0LvQtdC90LjRjyBlbGVtZW50XG4gICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcblxuICAgIC8vINGB0L3QsNGH0LDQu9CwINGD0LHQuNGA0LDQtdC8INC/0L7QtNC/0LjRgdC60Lgg0L3QsCBTdG9yZVxuICAgIGlmIChBcnJheS5pc0FycmF5KHRoaXMudW5zdWJzY3JpYmVzKSkge1xuICAgICAgdGhpcy51bnN1YnNjcmliZXMuZm9yRWFjaCgodSkgPT4gdHlwZW9mIHUgPT09ICdmdW5jdGlvbicgJiYgdSgpKTtcbiAgICAgIHRoaXMudW5zdWJzY3JpYmVzID0gbnVsbDtcbiAgICB9XG5cbiAgICAvLyDRgtC10L/QtdGA0Ywg0LzQvtC20L3QviDRg9C00LDQu9GP0YLRjCBET00g0Lgg0LTQtdGC0LXQuVxuICAgIGlmICh0aGlzLiNlbGVtZW50Py5wYXJlbnROb2RlKSB7XG4gICAgICB0aGlzLiNlbGVtZW50LnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQodGhpcy4jZWxlbWVudCk7XG4gICAgfVxuICAgIHRoaXMuI2NoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiBjaGlsZC5yZW1vdmUoKSk7XG4gICAgdGhpcy4jY2hpbGRyZW4gPSBbXTtcblxuICAgIGlmICh0aGlzLiNwYXJlbnQ/LmNoaWxkcmVuKSB7XG4gICAgICBjb25zdCBpbmRleCA9IHRoaXMuI3BhcmVudC5jaGlsZHJlbi5pbmRleE9mKHRoaXMpO1xuICAgICAgaWYgKGluZGV4ICE9PSAtMSkgdGhpcy4jcGFyZW50LmNoaWxkcmVuLnNwbGljZShpbmRleCwgMSk7XG4gICAgfVxuXG4gICAgdGhpcy4jcGFyZW50ID0gbnVsbDtcbiAgICB0aGlzLiNlbGVtZW50ID0gbnVsbDtcbiAgfVxuXG4gIC8vID09PSBWSVNJQklMSVRZID09PVxuXG4gIHNob3coKSB7XG4gICAgdGhpcy5yZW1vdmVDbGFzc2VzKCdoaWRkZW4nKTtcbiAgICB0aGlzLnNldENsYXNzZXMoJ3Zpc2libGUnKTtcbiAgfVxuXG4gIGhpZGUoKSB7XG4gICAgdGhpcy5yZW1vdmVDbGFzc2VzKCd2aXNpYmxlJyk7XG4gICAgdGhpcy5zZXRDbGFzc2VzKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHRvZ2dsZSgpIHtcbiAgICBpZiAodGhpcy5lbGVtZW50LmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHtcbiAgICAgIHRoaXMuc2hvdygpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmhpZGUoKTtcbiAgICB9XG4gIH1cblxuICAvLyA9PT0gVVRJTFMgPT09XG4gICNub3JtYWxpemVBcnJheSh2YWx1ZSkge1xuICAgIHJldHVybiBBcnJheS5pc0FycmF5KHZhbHVlKSA/IHZhbHVlIDogW3ZhbHVlXTtcbiAgfVxufVxuIiwiZXhwb3J0IGRlZmF1bHQgY2xhc3MgU3RvcmUge1xuICAjc3RhdGU7XG4gICNsaXN0ZW5lcnMgPSBuZXcgU2V0KCk7XG5cbiAgY29uc3RydWN0b3IoaW5pdGlhbFN0YXRlID0ge30pIHtcbiAgICB0aGlzLiNzdGF0ZSA9IHN0cnVjdHVyZWRDbG9uZShpbml0aWFsU3RhdGUpO1xuICB9XG5cbiAgZ2V0U3RhdGUoKSB7XG4gICAgcmV0dXJuIHN0cnVjdHVyZWRDbG9uZSh0aGlzLiNzdGF0ZSk7XG4gIH1cblxuICBzZXRTdGF0ZShwYXJ0aWFsU3RhdGUsIHNpZ25hbCA9IHt9KSB7XG4gICAgdGhpcy4jc3RhdGUgPSB7IC4uLnRoaXMuI3N0YXRlLCAuLi5zdHJ1Y3R1cmVkQ2xvbmUocGFydGlhbFN0YXRlKSB9O1xuICAgIHRoaXMuI25vdGlmeShzaWduYWwpO1xuICB9XG5cbiAgc3Vic2NyaWJlKGxpc3RlbmVycykge1xuICAgIHJldHVybiBsaXN0ZW5lcnMubWFwKChsaXN0ZW5lcikgPT4ge1xuICAgICAgY29uc3Qgc2lnbmFsID0ge307XG4gICAgICB0aGlzLiNsaXN0ZW5lcnMuYWRkKGxpc3RlbmVyKTtcbiAgICAgIGxpc3RlbmVyKHRoaXMuZ2V0U3RhdGUoKSwgc2lnbmFsKTtcbiAgICAgIHJldHVybiAoKSA9PiB0aGlzLiNsaXN0ZW5lcnMuZGVsZXRlKGxpc3RlbmVyKTtcbiAgICB9KTtcbiAgfVxuXG4gICNub3RpZnkoc2lnbmFsKSB7XG4gICAgZm9yIChjb25zdCBsaXN0ZW5lciBvZiB0aGlzLiNsaXN0ZW5lcnMpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGxpc3RlbmVyKHRoaXMuZ2V0U3RhdGUoKSwgc2lnbmFsKTtcbiAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoZXJyKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsImltcG9ydCBTdG9yZSBmcm9tICcuL1N0b3JlJztcblxuY29uc3QgaW5pdGlhbCA9IHtcbiAgZ2FtZU1vZGU6ICdDTEFTU0lDJyxcbiAgc2NyZWVuOiAnU1RBUlQnLFxuICBwcmV2U2NyZWVuOiAnU1RBUlQnLFxuICBoYXNTYXZlOiBmYWxzZSxcbiAgdGltZTogMCxcbiAgc291bmQ6ICdPTicsXG4gIHRoZW1lOiAnTElHSFQnLFxuXG4gIGdyaWQ6IFtdLFxuICBzY29yZTogMCxcblxuICBhZGROdW1zTGltaXQ6IDEwLFxuICBhZGROdW1zVXNlZDogMCxcbn07XG5cbmNvbnN0IGFwcFN0b3JlID0gbmV3IFN0b3JlKGluaXRpYWwpO1xuZXhwb3J0IGRlZmF1bHQgYXBwU3RvcmU7XG4iLCJpbXBvcnQgYXBwU3RvcmUgZnJvbSAnLi9hcHBTdG9yZSc7XG5pbXBvcnQgeyBhcHBSZWR1Y2VyIH0gZnJvbSAnLi9yZWR1Y2VyJztcbi8vINC00L7QsdGA0YvQuSDQstC10YfQtdGALCDRjyDQtNC40YHQv9C10YLRh9C10YAsINC00LXRgNC20LjRgtC1INC+0LHRitC10LrRgiDRgSDRgtC40L/QvtC8INC00LXQudGB0YLQstC40Y9cbmV4cG9ydCBmdW5jdGlvbiBkaXNwYXRjaChzaWduYWwpIHtcbiAgLy8geyB0eXBlOiAnU0hPV19BUFAnIH1cbiAgY29uc3QgbmV3U3RhdGUgPSBhcHBSZWR1Y2VyKGFwcFN0b3JlLmdldFN0YXRlKCksIHNpZ25hbCk7IC8vINCy0YvQt9C+0LIg0YDQtdC00Y7RgdC10YDQsCDRgSDRgtC10LrRg9GJ0LjQvCDRgdC+0YHRgtC+0Y/QvdC40LXQvCDQuCDQvtCx0YrQtdC60YLQvtC8INGC0LjQv9CwINC00LXQudGB0YLQstC40Y9cbiAgLy8g0YDQtdC00Y7RgdC10YAg0LrQvtC70LTRg9C10YIgLT4g0YHQvNC+0YDRgtC4INGA0LXQtNGO0YHQtdGAXG4gIFxuICBhcHBTdG9yZS5zZXRTdGF0ZShuZXdTdGF0ZSwgc2lnbmFsKTsgLy8g0L/RgNC40YHQstCw0LjQstCw0LXRgiDQvdC+0LLRi9C5INC+0LHRitC10LrRgiDRgdC+0YHRgtC+0Y/QvdC8XG4gIC8v0LTQsNC70LXQtSDQv9GA0L7QuNGB0YXQvtC00LjRgiDQvtC/0L7QstC10YnQtdC90LjQtSDQv9C+0LTQv9C40YHQvtGC0YtcbiAgLy8g0YHQu9C+0LbQvdCw0LDQsNCw0LDQsFxufVxuIiwiZXhwb3J0IGZ1bmN0aW9uIGFwcFJlZHVjZXIoc3RhdGUsIHNpZ25hbCkge1xuICBjb25zdCB7IHR5cGUgfSA9IHNpZ25hbDtcblxuICAvLyDQodC80LXQvdCwINGN0LrRgNCw0L3QsFxuICBpZiAodHlwZS5zdGFydHNXaXRoKCdzY3JlZW5fJykpIHtcbiAgICBjb25zdCBuZXdTdGF0ZSA9IHtcbiAgICAgIC4uLnN0YXRlLFxuICAgICAgcHJldlNjcmVlbjogc3RhdGUuc2NyZWVuLFxuICAgICAgc2NyZWVuOiB0eXBlLnNwbGl0KCdfJykuYXQoLTEpLFxuICAgIH07XG4gICAgY29uc29sZS5sb2cobmV3U3RhdGUpO1xuXG4gICAgcmV0dXJuIG5ld1N0YXRlO1xuICB9XG5cbiAgc3dpdGNoICh0eXBlKSB7XG4gICAgLy8g0KHQvNC10L3QsCDRgNC10LbQuNC80LAg0LjQs9GA0Ysg4oCUINGC0LXQv9C10YDRjCDRgtCw0LrQttC1INC+0LHQvdGD0LvRj9C10Lwg0LPRgNC40LRcbiAgICBjYXNlICdnYW1lTW9kZV9DTEFTU0lDJzpcbiAgICBjYXNlICdnYW1lTW9kZV9SQU5ET00nOlxuICAgIGNhc2UgJ2dhbWVNb2RlX0NIQU9USUMnOlxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uc3RhdGUsXG4gICAgICAgIGdhbWVNb2RlOiB0eXBlLnNwbGl0KCdfJylbMV0sIC8vICdDTEFTU0lDJywgJ1JBTkRPTScsICdDSEFPVElDJ1xuICAgICAgICBncmlkOiBbXSwgLy8g0YHQsdGA0L7RgSDQs9GA0LjQtNCwINC/0YDQuCDRgdC80LXQvdC1INGA0LXQttC40LzQsFxuICAgICAgfTtcblxuICAgIGNhc2UgJ3RpbWVyX1RJQ0snOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHRpbWU6IHN0YXRlLnRpbWUgKyAxIH07XG4gICAgY2FzZSAndGltZXJfUkVTRVQnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHRpbWU6IDAgfTtcbiAgICBjYXNlICdzY29yZV9SRVNFVCc6XG4gICAgICByZXR1cm4geyAuLi5zdGF0ZSwgc2NvcmU6IDAgfTtcbiAgICBjYXNlICdhZGROdW1zX1JFU0VUJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBhZGROdW1zVXNlZDogMCB9O1xuICAgIGNhc2UgJ2dyaWRfUkVTRVQnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIGdyaWQ6IFtdIH07XG4gICAgY2FzZSAnc291bmRfVE9HR0xFJzpcbiAgICAgIHJldHVybiB7IC4uLnN0YXRlLCBzb3VuZDogc3RhdGUuc291bmQgPT09ICdPTicgPyAnT0ZGJyA6ICdPTicgfTtcbiAgICBjYXNlICd0aGVtZV9UT0dHTEUnOlxuICAgICAgcmV0dXJuIHsgLi4uc3RhdGUsIHRoZW1lOiBzdGF0ZS50aGVtZSA9PT0gJ0xJR0hUJyA/ICdEQVJLJyA6ICdMSUdIVCcgfTtcbiAgICAvLyBjYXNlICdncmlkX1VQREFURSc6XG4gICAgLy8gICByZXR1cm4geyAuLi5zdGF0ZSwgZ3JpZDogWy4uLnNpZ25hbC5ncmlkXSB9O1xuICAgIGNhc2UgJ2dyaWRfVVBEQVRFJzpcbiAgICAgIHJldHVybiB7XG4gICAgICAgIC4uLnN0YXRlLFxuICAgICAgICBncmlkOiBbLi4uc2lnbmFsLmdyaWRdLFxuICAgICAgICBhZGROdW1zVXNlZDogc2lnbmFsLmFkZE51bXNVc2VkID8/IHN0YXRlLmFkZE51bXNVc2VkLFxuICAgICAgfTtcbiAgICBjYXNlICd1cGRhdGVfR0FNRVNUQVRFJzpcbiAgICAgIHJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUoc2lnbmFsLm5ld1N0YXRlKTtcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuIHN0YXRlO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCB7fTsiLCJpbXBvcnQgeyBjb25zdGFudHMgfSBmcm9tICdAL2NvbnN0YW50cy9nYW1lQ29uc3RhbnRzJztcbmltcG9ydCBnZXRSYW5kb21JbnQgZnJvbSAnQC91dGlscy9nZXRSYW5kb21JbnQnO1xuaW1wb3J0IHNodWZmbGVBcnJheSBmcm9tICdAL3V0aWxzL3NodWZmbGVBcnJheSc7XG5pbXBvcnQgYXBwU3RvcmUgZnJvbSAnQC9jb3JlL2FwcFN0b3JlJztcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gY3JlYXRlR3JpZCgpIHtcbiAgY29uc3QgeyBnYW1lTW9kZSB9ID0gYXBwU3RvcmUuZ2V0U3RhdGUoKTtcbiAgY29uc3QgYmFzZSA9IGNvbnN0YW50cy5jbGFzc2ljR3JpZDtcbiAgY29uc3QgYXJyID0ge1xuICAgIENMQVNTSUM6IGJhc2UsXG4gICAgUkFORE9NOiBzaHVmZmxlQXJyYXkoYmFzZSksXG4gICAgQ0hBT1RJQzogQXJyYXkuZnJvbSh7IGxlbmd0aDogMjcgfSwgKCkgPT4gZ2V0UmFuZG9tSW50KDEsIDkpKSxcbiAgfVtnYW1lTW9kZV07XG5cbiAgcmV0dXJuIGFyci5tYXAoKHZhbHVlLCBpZCkgPT4gKHsgaWQsIHZhbHVlLCBzZWxlY3RlZDogZmFsc2UsIGFjdGl2ZTogdHJ1ZSB9KSk7XG59XG4iLCJpbXBvcnQgc2VsZWN0U291bmQgZnJvbSAnLi4vYXNzZXRzL3NvdW5kcy9zZWxlY3QubXAzJztcbmltcG9ydCBkZXNlbGVjdFNvdW5kIGZyb20gJy4uL2Fzc2V0cy9zb3VuZHMvZGVzZWxlY3QubXAzJztcbmltcG9ydCBzdWNjZXNzU291bmQgZnJvbSAnLi4vYXNzZXRzL3NvdW5kcy9zdWNjZXNzLm1wMyc7XG5cbi8vIGNlbGxTdGF0ZSA9IHsgaWQsIHZhbHVlLCBzZWxlY3RlZDogZmFsc2UsIGFjdGl2ZTogdHJ1ZSB9XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGdhbWVMb2dpYyhldmVudCwgYXBwU3RvcmVDb3B5KSB7XG4gIGNvbnN0IHN0YXRlID0gYXBwU3RvcmVDb3B5O1xuICBjb25zdCBjZWxsID0gZXZlbnQudGFyZ2V0O1xuICBjb25zdCBjZWxsSWQgPSBjZWxsLmRhdGFzZXQuaWQ7XG4gIGNvbnN0IGNlbGxTdGF0ZSA9IHN0YXRlLmdyaWQuZmluZCgoZSkgPT4gY2VsbElkID09IGUuaWQpO1xuXG4gIGNoZWNrU2VsZWN0aW9uKHN0YXRlLCBjZWxsLCBjZWxsU3RhdGUpO1xuXG4gIHJldHVybiBzdGF0ZTtcbn1cblxuZnVuY3Rpb24gY2hlY2tTZWxlY3Rpb24oc3RhdGUsIGNlbGwsIGNlbGxTdGF0ZSkge1xuICBjb25zdCBpc0ZpcnN0U2VsZWN0aW9uID0gIXN0YXRlLmdyaWQuc29tZSgoZSkgPT4gZS5zZWxlY3RlZCk7XG4gIGlmIChpc0ZpcnN0U2VsZWN0aW9uIHx8IGNlbGxTdGF0ZS5zZWxlY3RlZCkge1xuICAgIGNlbGxTdGF0ZS5zZWxlY3RlZFxuICAgICAgPyBkZXNlbGVjdENlbGwoc3RhdGUsIGNlbGxTdGF0ZSlcbiAgICAgIDogc2VsZWN0Q2VsbChzdGF0ZSwgY2VsbFN0YXRlKTtcbiAgfSBlbHNlIHtcbiAgICBjaGVja01hdGNoZXMoc3RhdGUsIGNlbGwsIGNlbGxTdGF0ZSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gc2VsZWN0Q2VsbChzdGF0ZSwgY2VsbFN0YXRlKSB7XG4gIGNlbGxTdGF0ZS5zZWxlY3RlZCA9IHRydWU7XG4gIGlmIChzdGF0ZS5zb3VuZCA9PT0gJ09OJykge1xuICAgIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvKHNlbGVjdFNvdW5kKTtcbiAgICBhdWRpb1xuICAgICAgLnBsYXkoKVxuICAgICAgLmNhdGNoKChlcnIpID0+IGNvbnNvbGUuZXJyb3IoJ9Ce0YjQuNCx0LrQsCDQv9GA0Lgg0LLQvtGB0L/RgNC+0LjQt9Cy0LXQtNC10L3QuNC4INC30LLRg9C60LA6JywgZXJyKSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gZGVzZWxlY3RDZWxsKHN0YXRlLCBjZWxsU3RhdGUpIHtcbiAgY2VsbFN0YXRlLnNlbGVjdGVkID0gZmFsc2U7XG4gIGlmIChzdGF0ZS5zb3VuZCA9PT0gJ09OJykge1xuICAgIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvKGRlc2VsZWN0U291bmQpO1xuICAgIGF1ZGlvXG4gICAgICAucGxheSgpXG4gICAgICAuY2F0Y2goKGVycikgPT4gY29uc29sZS5lcnJvcign0J7RiNC40LHQutCwINC/0YDQuCDQstC+0YHQv9GA0L7QuNC30LLQtdC00LXQvdC40Lgg0LfQstGD0LrQsDonLCBlcnIpKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBjaGVja01hdGNoZXMoc3RhdGUsIGNlbGwsIGNlbGxTdGF0ZSkge1xuICAvLyDQndCw0YXQvtC00LjQvCDQv9C10YDQstGD0Y4g0LLRi9C00LXQu9C10L3QvdGD0Y4g0LrQu9C10YLQutGDXG4gIGNvbnN0IGZpcnN0Q2VsbFN0YXRlID0gc3RhdGUuZ3JpZC5maW5kKChjKSA9PiBjLnNlbGVjdGVkICYmIGMgIT09IGNlbGxTdGF0ZSk7XG4gIGlmICghZmlyc3RDZWxsU3RhdGUpIHJldHVybjsgLy8g0LXRgdC70Lgg0Y3RgtC+INC/0LXRgNCy0LDRjyDQutC70LXRgtC60LAg4oCUINCy0YvRhdC+0LTQuNC8XG4gIGNvbnN0IHNlY29uZENlbGxTdGF0ZSA9IGNlbGxTdGF0ZTsgLy8g0LLRgtC+0YDQsNGPINC60LvQtdGC0LrQsFxuXG4gIGNvbnN0IGZpcnN0SW5kZXggPSBzdGF0ZS5ncmlkLmluZGV4T2YoZmlyc3RDZWxsU3RhdGUpO1xuICBjb25zdCBzZWNvbmRJbmRleCA9IHN0YXRlLmdyaWQuaW5kZXhPZihzZWNvbmRDZWxsU3RhdGUpO1xuICBjb25zdCBmaXJzdFZhbHVlID0gZmlyc3RDZWxsU3RhdGUudmFsdWU7XG4gIGNvbnN0IHNlY29uZFZhbHVlID0gc2Vjb25kQ2VsbFN0YXRlLnZhbHVlO1xuXG4gIGNvbnN0IGNvbHMgPSA5OyAvLyDRiNC40YDQuNC90LAg0LPRgNC40LTQsFxuICAvLyBjb25zdCByb3dzID0gTWF0aC5jZWlsKHN0YXRlLmdyaWQubGVuZ3RoIC8gY29scyk7XG5cbiAgLy8g0J/RgNC+0LLQtdGA0LrQsCDQstCw0LvQuNC00L3QvtGB0YLQuCDRgdC+0LXQtNC40L3QtdC90LjRj1xuICBjb25zdCBpc0FkamFjZW50ID1cbiAgICBNYXRoLmFicyhmaXJzdEluZGV4IC0gc2Vjb25kSW5kZXgpID09PSAxIHx8IC8vINCz0L7RgNC40LfQvtC90YLQsNC70YxcbiAgICBNYXRoLmFicyhmaXJzdEluZGV4IC0gc2Vjb25kSW5kZXgpID09PSBjb2xzOyAvLyDQstC10YDRgtC40LrQsNC70YxcblxuICAvLyDQn9GA0L7QstC10YDQutCwINC/0YPRgdGC0YvRhSDQutC70LXRgtC+0Log0LzQtdC20LTRg1xuICBjb25zdCBpc1NhbWVSb3cgPVxuICAgIE1hdGguZmxvb3IoZmlyc3RJbmRleCAvIGNvbHMpID09PSBNYXRoLmZsb29yKHNlY29uZEluZGV4IC8gY29scyk7XG4gIGNvbnN0IGlzU2FtZUNvbCA9IGZpcnN0SW5kZXggJSBjb2xzID09PSBzZWNvbmRJbmRleCAlIGNvbHM7XG5cbiAgbGV0IHBhdGhDbGVhciA9IGZhbHNlO1xuXG4gIGlmIChpc0FkamFjZW50KSB7XG4gICAgcGF0aENsZWFyID0gdHJ1ZTtcbiAgfSBlbHNlIGlmIChpc1NhbWVSb3cpIHtcbiAgICAvLyDQs9C+0YDQuNC30L7QvdGC0LDQu9GM0L3QsNGPINC/0YDQvtCy0LXRgNC60LAg0L/Rg9GB0YLRi9GFINC60LvQtdGC0L7QuiDQvNC10LbQtNGDXG4gICAgY29uc3Qgc3RhcnQgPSBNYXRoLm1pbihmaXJzdEluZGV4LCBzZWNvbmRJbmRleCkgKyAxO1xuICAgIGNvbnN0IGVuZCA9IE1hdGgubWF4KGZpcnN0SW5kZXgsIHNlY29uZEluZGV4KTtcbiAgICBwYXRoQ2xlYXIgPSBzdGF0ZS5ncmlkLnNsaWNlKHN0YXJ0LCBlbmQpLmV2ZXJ5KChjKSA9PiBjLnZhbHVlID09PSBudWxsKTtcbiAgfSBlbHNlIGlmIChpc1NhbWVDb2wpIHtcbiAgICAvLyDQstC10YDRgtC40LrQsNC70YzQvdCw0Y8g0L/RgNC+0LLQtdGA0LrQsCDQv9GD0YHRgtGL0YUg0LrQu9C10YLQvtC6INC80LXQttC00YNcbiAgICBjb25zdCBzdGFydFJvdyA9XG4gICAgICBNYXRoLm1pbihNYXRoLmZsb29yKGZpcnN0SW5kZXggLyBjb2xzKSwgTWF0aC5mbG9vcihzZWNvbmRJbmRleCAvIGNvbHMpKSArXG4gICAgICAxO1xuICAgIGNvbnN0IGVuZFJvdyA9IE1hdGgubWF4KFxuICAgICAgTWF0aC5mbG9vcihmaXJzdEluZGV4IC8gY29scyksXG4gICAgICBNYXRoLmZsb29yKHNlY29uZEluZGV4IC8gY29scylcbiAgICApO1xuICAgIGNvbnN0IGNvbCA9IGZpcnN0SW5kZXggJSBjb2xzO1xuICAgIHBhdGhDbGVhciA9IHRydWU7XG4gICAgZm9yIChsZXQgciA9IHN0YXJ0Um93OyByIDwgZW5kUm93OyByKyspIHtcbiAgICAgIGNvbnN0IGlkeCA9IHIgKiBjb2xzICsgY29sO1xuICAgICAgaWYgKHN0YXRlLmdyaWRbaWR4XT8udmFsdWUgIT09IG51bGwpIHtcbiAgICAgICAgcGF0aENsZWFyID0gZmFsc2U7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgfSBlbHNlIHtcbiAgICAvLyDQv9GA0L7QstC10YDQutCwINC/0LXRgNC10YXQvtC00LAg0YfQtdGA0LXQtyDQs9GA0LDQvdC40YbRgyDRgdGC0YDQvtC6XG4gICAgY29uc3QgZmlyc3RSb3cgPSBNYXRoLmZsb29yKGZpcnN0SW5kZXggLyBjb2xzKTtcbiAgICBjb25zdCBzZWNvbmRSb3cgPSBNYXRoLmZsb29yKHNlY29uZEluZGV4IC8gY29scyk7XG4gICAgaWYgKFxuICAgICAgc2Vjb25kUm93IC0gZmlyc3RSb3cgPT09IDEgJiZcbiAgICAgIGZpcnN0SW5kZXggJSBjb2xzID09PSBjb2xzIC0gMSAmJlxuICAgICAgc2Vjb25kSW5kZXggJSBjb2xzID09PSAwXG4gICAgKSB7XG4gICAgICBwYXRoQ2xlYXIgPSB0cnVlO1xuICAgIH1cbiAgfVxuXG4gIC8vINCf0YDQvtCy0LXRgNC60LAg0YHQvtC+0YLQstC10YLRgdGC0LLQuNGPINC30L3QsNGH0LXQvdC40LlcbiAgY29uc3QgaXNWYWxpZFBhaXIgPVxuICAgIGZpcnN0VmFsdWUgPT09IHNlY29uZFZhbHVlIHx8IC8vINC+0LTQuNC90LDQutC+0LLRi9C1XG4gICAgZmlyc3RWYWx1ZSArIHNlY29uZFZhbHVlID09PSAxMCB8fCAvLyDRgdGD0LzQvNCwIDEwXG4gICAgKGZpcnN0VmFsdWUgPT09IDUgJiYgc2Vjb25kVmFsdWUgPT09IDUpOyAvLyDQtNCy0L7QudC90LDRjyDQv9GP0YLRkdGA0LrQsCDQsdC+0L3Rg9GBXG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuXG4gIGlmIChwYXRoQ2xlYXIgJiYgaXNWYWxpZFBhaXIpIHtcbiAgICAvLyDQo9Cx0LjRgNCw0LXQvCDRh9C40YHQu9CwINC40Lcg0LPRgNC40LTQsFxuICAgIGZpcnN0Q2VsbFN0YXRlLnZhbHVlID0gJyc7XG4gICAgc2Vjb25kQ2VsbFN0YXRlLnZhbHVlID0gJyc7XG4gICAgZmlyc3RDZWxsU3RhdGUuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgICBzZWNvbmRDZWxsU3RhdGUuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgICBmaXJzdENlbGxTdGF0ZS5hY3RpdmUgPSBmYWxzZTtcbiAgICBzZWNvbmRDZWxsU3RhdGUuYWN0aXZlID0gZmFsc2U7XG5cbiAgICAvLyDQndCw0YfQuNGB0LvQtdC90LjQtSDQvtGH0LrQvtCyXG4gICAgaWYgKGZpcnN0VmFsdWUgPT09IDUgJiYgc2Vjb25kVmFsdWUgPT09IDUpIHtcbiAgICAgIHN0YXRlLnNjb3JlICs9IDM7XG4gICAgfSBlbHNlIGlmIChmaXJzdFZhbHVlICsgc2Vjb25kVmFsdWUgPT09IDEwKSB7XG4gICAgICBzdGF0ZS5zY29yZSArPSAyO1xuICAgIH0gZWxzZSB7XG4gICAgICBzdGF0ZS5zY29yZSArPSAxO1xuICAgIH1cblxuICAgIGlmIChzdGF0ZS5zb3VuZCA9PT0gJ09OJykge1xuICAgICAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW8oc3VjY2Vzc1NvdW5kKTsgLy8g0LjQvNC/0L7RgNGCIHN1Y2Nlc3NTb3VuZFxuICAgICAgYXVkaW8ucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgLy8g0J3QtdCy0LDQu9C40LTQvdCw0Y8g0L/QsNGA0LAg4oCUINGB0L3QuNC80LDQtdC8INCy0YvQtNC10LvQtdC90LjQtSDRh9C10YDQtdC3INC90LXQsdC+0LvRjNGI0L7QuSB0aW1lb3V0XG4gICAgZmlyc3RDZWxsU3RhdGUuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgICBzZWNvbmRDZWxsU3RhdGUuc2VsZWN0ZWQgPSBmYWxzZTtcbiAgICBpZiAoc3RhdGUuc291bmQgPT09ICdPTicpIHtcbiAgICAgIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvKGRlc2VsZWN0U291bmQpOyAvLyDQuNC80L/QvtGA0YIgZXJyb3JTb3VuZFxuICAgICAgYXVkaW8ucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9XG4gIH1cbn1cbiIsIi8qKlxuICog0JLQvtC30LLRgNCw0YnQsNC10YIg0YHQu9GD0YfQsNC50L3QvtC1INGG0LXQu9C+0LUg0YfQuNGB0LvQviDQsiDQtNC40LDQv9Cw0LfQvtC90LUgW21pbiwgbWF4XSDQstC60LvRjtGH0LjRgtC10LvRjNC90L4uXG4gKiBAcGFyYW0ge251bWJlcn0gbWluIC0g0J3QuNC20L3Rj9GPINCz0YDQsNC90LjRhtCwICjQstC60LvRjtGH0LjRgtC10LvRjNC90L4pXG4gKiBAcGFyYW0ge251bWJlcn0gbWF4IC0g0JLQtdGA0YXQvdGP0Y8g0LPRgNCw0L3QuNGG0LAgKNCy0LrQu9GO0YfQuNGC0LXQu9GM0L3QvilcbiAqIEByZXR1cm5zIHtudW1iZXJ9INCh0LvRg9GH0LDQudC90L7QtSDRhtC10LvQvtC1INGH0LjRgdC70L5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gZ2V0UmFuZG9tSW50KG1pbiwgbWF4KSB7XG4gIGNvbnN0IGxvd2VyID0gTWF0aC5jZWlsKG1pbik7XG4gIGNvbnN0IHVwcGVyID0gTWF0aC5mbG9vcihtYXgpO1xuICByZXR1cm4gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogKHVwcGVyIC0gbG93ZXIgKyAxKSkgKyBsb3dlcjtcbn1cbiIsIi8qKlxuICog0J/QtdGA0LXQvNC10YjQuNCy0LDQtdGCINC80LDRgdGB0LjQsiDQv9C+INCw0LvQs9C+0YDQuNGC0LzRgyDQpNC40YjQtdGA0LDigJPQmdC10YLRgdCwLlxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBzaHVmZmxlQXJyYXkoYXJyYXkpIHtcbiAgY29uc3QgcmVzdWx0ID0gWy4uLmFycmF5XTtcbiAgZm9yIChsZXQgaSA9IHJlc3VsdC5sZW5ndGggLSAxOyBpID4gMDsgaS0tKSB7XG4gICAgY29uc3QgaiA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIChpICsgMSkpO1xuICAgIFtyZXN1bHRbaV0sIHJlc3VsdFtqXV0gPSBbcmVzdWx0W2pdLCByZXN1bHRbaV1dO1xuICB9XG4gIHJldHVybiByZXN1bHQ7XG59XG4iLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5nID0gKGZ1bmN0aW9uKCkge1xuXHRpZiAodHlwZW9mIGdsb2JhbFRoaXMgPT09ICdvYmplY3QnKSByZXR1cm4gZ2xvYmFsVGhpcztcblx0dHJ5IHtcblx0XHRyZXR1cm4gdGhpcyB8fCBuZXcgRnVuY3Rpb24oJ3JldHVybiB0aGlzJykoKTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdGlmICh0eXBlb2Ygd2luZG93ID09PSAnb2JqZWN0JykgcmV0dXJuIHdpbmRvdztcblx0fVxufSkoKTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwidmFyIHNjcmlwdFVybDtcbmlmIChfX3dlYnBhY2tfcmVxdWlyZV9fLmcuaW1wb3J0U2NyaXB0cykgc2NyaXB0VXJsID0gX193ZWJwYWNrX3JlcXVpcmVfXy5nLmxvY2F0aW9uICsgXCJcIjtcbnZhciBkb2N1bWVudCA9IF9fd2VicGFja19yZXF1aXJlX18uZy5kb2N1bWVudDtcbmlmICghc2NyaXB0VXJsICYmIGRvY3VtZW50KSB7XG5cdGlmIChkb2N1bWVudC5jdXJyZW50U2NyaXB0ICYmIGRvY3VtZW50LmN1cnJlbnRTY3JpcHQudGFnTmFtZS50b1VwcGVyQ2FzZSgpID09PSAnU0NSSVBUJylcblx0XHRzY3JpcHRVcmwgPSBkb2N1bWVudC5jdXJyZW50U2NyaXB0LnNyYztcblx0aWYgKCFzY3JpcHRVcmwpIHtcblx0XHR2YXIgc2NyaXB0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRzQnlUYWdOYW1lKFwic2NyaXB0XCIpO1xuXHRcdGlmKHNjcmlwdHMubGVuZ3RoKSB7XG5cdFx0XHR2YXIgaSA9IHNjcmlwdHMubGVuZ3RoIC0gMTtcblx0XHRcdHdoaWxlIChpID4gLTEgJiYgKCFzY3JpcHRVcmwgfHwgIS9eaHR0cChzPyk6Ly50ZXN0KHNjcmlwdFVybCkpKSBzY3JpcHRVcmwgPSBzY3JpcHRzW2ktLV0uc3JjO1xuXHRcdH1cblx0fVxufVxuLy8gV2hlbiBzdXBwb3J0aW5nIGJyb3dzZXJzIHdoZXJlIGFuIGF1dG9tYXRpYyBwdWJsaWNQYXRoIGlzIG5vdCBzdXBwb3J0ZWQgeW91IG11c3Qgc3BlY2lmeSBhbiBvdXRwdXQucHVibGljUGF0aCBtYW51YWxseSB2aWEgY29uZmlndXJhdGlvblxuLy8gb3IgcGFzcyBhbiBlbXB0eSBzdHJpbmcgKFwiXCIpIGFuZCBzZXQgdGhlIF9fd2VicGFja19wdWJsaWNfcGF0aF9fIHZhcmlhYmxlIGZyb20geW91ciBjb2RlIHRvIHVzZSB5b3VyIG93biBsb2dpYy5cbmlmICghc2NyaXB0VXJsKSB0aHJvdyBuZXcgRXJyb3IoXCJBdXRvbWF0aWMgcHVibGljUGF0aCBpcyBub3Qgc3VwcG9ydGVkIGluIHRoaXMgYnJvd3NlclwiKTtcbnNjcmlwdFVybCA9IHNjcmlwdFVybC5yZXBsYWNlKC9eYmxvYjovLCBcIlwiKS5yZXBsYWNlKC8jLiokLywgXCJcIikucmVwbGFjZSgvXFw/LiokLywgXCJcIikucmVwbGFjZSgvXFwvW15cXC9dKyQvLCBcIi9cIik7XG5fX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBzY3JpcHRVcmw7IiwiaW1wb3J0IEFwcCBmcm9tICdAL2NvbXBvbmVudHMvQXBwL0FwcCc7XG5cbmNvbnN0IGFwcCA9IG5ldyBBcHAoKTtcbmRvY3VtZW50LmJvZHkuYXBwZW5kKGFwcC5lbGVtZW50KTtcblxud2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2xvYWQnLCAoKSA9PiB7XG4gIGFwcC5zaG93KCk7XG59KTtcblxuXG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=