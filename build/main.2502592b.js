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
/* harmony import */ var _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/BaseComponent */ "./src/core/BaseComponent.js");
/* harmony import */ var _App_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.module */ "./src/components/App/App.module.scss");

// import StartScreen from '@/components/StartScreen/StartScreen';
// import GameScreen from '@/components/GameScreen/GameScreen';
// import '@/components/App/App.module.scss';


class App extends _core_BaseComponent__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor() {
    super({ element: 'div' });
    this.setId('app');
    this.setClasses(_App_module__WEBPACK_IMPORTED_MODULE_1__.app);

    //     // Создаем дочерние компоненты
    //     // this.startScreen = new StartScreen({ parent: this });
    //     // this.gameScreen = new GameScreen({ parent: this });

    //     // Монтируем их в DOM
    //     this.setChildren([this.startScreen, this.gameScreen]);

    //     // Тут можно сразу инициализировать глобальные слушатели
    //     this.setListeners({
    //       // Например, глобальные клавиши
    //       keydown: (e) => this.handleKeydown(e),
    //     });
  }

  //   onMount() {
  //     // Когда App вставляется в DOM
  //     console.log('App mounted');
  //   }

  //   onUnmount() {
  //     // Когда App удаляется
  //     console.log('App unmounted');
  //     this.removeListeners();
  //   }

  //   handleKeydown(e) {
  //     // Пример: переключение экранов
  //     if (e.key === 'Escape') {
  //       this.startScreen.setClasses('visible');
  //       this.gameScreen.removeClasses('visible');
  //     }
  //   }

  //   showGameScreen() {
  //     this.startScreen.removeClasses('visible');
  //     this.gameScreen.setClasses('visible');
  //   }

  //   showStartScreen() {
  //     this.gameScreen.removeClasses('visible');
  //     this.startScreen.setClasses('visible');
  //   }
}


/***/ }),

/***/ "./src/components/App/App.module.scss":
/*!********************************************!*\
  !*** ./src/components/App/App.module.scss ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   app: () => (/* binding */ _1)
/* harmony export */ });
// extracted by mini-css-extract-plugin
var _1 = "src-components-App-app";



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
    const fragment = document.createDocumentFragment(); // Сомнительно, но ОК...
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

  // === UTILS ===
  #normalizeArray(value) {
    return Array.isArray(value) ? value : [value];
  }
}


/***/ }),

/***/ "./src/styles/states.scss":
/*!********************************!*\
  !*** ./src/styles/states.scss ***!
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
/* harmony import */ var _styles_states_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles/states.scss */ "./src/styles/states.scss");



const app = new _components_App_App__WEBPACK_IMPORTED_MODULE_0__["default"]();
document.body.append(app.element);

window.addEventListener('load', () => {
  app.setClasses('visible');
});

})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFpbi4yNTAyNTkyYi5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7O0FBQWlEO0FBQ2pEO0FBQ0E7QUFDQTtBQUNtQzs7QUFFcEIsa0JBQWtCLDJEQUFhO0FBQzlDO0FBQ0EsWUFBWSxnQkFBZ0I7QUFDNUI7QUFDQSxvQkFBb0IsNENBQUc7O0FBRXZCO0FBQ0EsbURBQW1ELGNBQWM7QUFDakUsaURBQWlELGNBQWM7O0FBRS9EO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSxZQUFZO0FBQ1o7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7QUN0REE7QUFDQTtBQUNzQjs7Ozs7Ozs7Ozs7Ozs7O0FDRlA7QUFDZjtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxnQkFBZ0IscUNBQXFDO0FBQ3JEO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSwyQkFBMkIscUJBQXFCLEVBQUUsYUFBYTtBQUMvRDtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDZCQUE2QixnQkFBZ0I7QUFDN0MsS0FBSztBQUNMO0FBQ0E7O0FBRUE7QUFDQSwrQkFBK0IsZ0JBQWdCO0FBQy9DO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxRQUFRO0FBQ1I7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBOztBQUVBO0FBQ0E7QUFDQSx3REFBd0Q7QUFDeEQ7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7Ozs7Ozs7Ozs7OztBQy9NQTs7Ozs7OztVQ0FBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7O1dDdEJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0EsRTs7Ozs7V0NQQSx3Rjs7Ozs7V0NBQTtXQUNBO1dBQ0E7V0FDQSx1REFBdUQsaUJBQWlCO1dBQ3hFO1dBQ0EsZ0RBQWdELGFBQWE7V0FDN0QsRTs7Ozs7Ozs7Ozs7OztBQ051QztBQUNUOztBQUU5QixnQkFBZ0IsMkRBQUc7QUFDbkI7O0FBRUE7QUFDQTtBQUNBLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29tcG9uZW50cy9BcHAvQXBwLmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9jb21wb25lbnRzL0FwcC9BcHAubW9kdWxlLnNjc3M/NmYyYSIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvY29yZS9CYXNlQ29tcG9uZW50LmpzIiwid2VicGFjazovL3BlY2NvcGEtanNmZTIwMjVxMy8uL3NyYy9zdHlsZXMvc3RhdGVzLnNjc3M/ZmQzOCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vcGVjY29wYS1qc2ZlMjAyNXEzL3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9wZWNjb3BhLWpzZmUyMDI1cTMvLi9zcmMvaW5kZXguanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IEJhc2VDb21wb25lbnQgZnJvbSAnQC9jb3JlL0Jhc2VDb21wb25lbnQnO1xuLy8gaW1wb3J0IFN0YXJ0U2NyZWVuIGZyb20gJ0AvY29tcG9uZW50cy9TdGFydFNjcmVlbi9TdGFydFNjcmVlbic7XG4vLyBpbXBvcnQgR2FtZVNjcmVlbiBmcm9tICdAL2NvbXBvbmVudHMvR2FtZVNjcmVlbi9HYW1lU2NyZWVuJztcbi8vIGltcG9ydCAnQC9jb21wb25lbnRzL0FwcC9BcHAubW9kdWxlLnNjc3MnO1xuaW1wb3J0IHsgYXBwIH0gZnJvbSAnLi9BcHAubW9kdWxlJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQXBwIGV4dGVuZHMgQmFzZUNvbXBvbmVudCB7XG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsgZWxlbWVudDogJ2RpdicgfSk7XG4gICAgdGhpcy5zZXRJZCgnYXBwJyk7XG4gICAgdGhpcy5zZXRDbGFzc2VzKGFwcCk7XG5cbiAgICAvLyAgICAgLy8g0KHQvtC30LTQsNC10Lwg0LTQvtGH0LXRgNC90LjQtSDQutC+0LzQv9C+0L3QtdC90YLRi1xuICAgIC8vICAgICAvLyB0aGlzLnN0YXJ0U2NyZWVuID0gbmV3IFN0YXJ0U2NyZWVuKHsgcGFyZW50OiB0aGlzIH0pO1xuICAgIC8vICAgICAvLyB0aGlzLmdhbWVTY3JlZW4gPSBuZXcgR2FtZVNjcmVlbih7IHBhcmVudDogdGhpcyB9KTtcblxuICAgIC8vICAgICAvLyDQnNC+0L3RgtC40YDRg9C10Lwg0LjRhSDQsiBET01cbiAgICAvLyAgICAgdGhpcy5zZXRDaGlsZHJlbihbdGhpcy5zdGFydFNjcmVlbiwgdGhpcy5nYW1lU2NyZWVuXSk7XG5cbiAgICAvLyAgICAgLy8g0KLRg9GCINC80L7QttC90L4g0YHRgNCw0LfRgyDQuNC90LjRhtC40LDQu9C40LfQuNGA0L7QstCw0YLRjCDQs9C70L7QsdCw0LvRjNC90YvQtSDRgdC70YPRiNCw0YLQtdC70LhcbiAgICAvLyAgICAgdGhpcy5zZXRMaXN0ZW5lcnMoe1xuICAgIC8vICAgICAgIC8vINCd0LDQv9GA0LjQvNC10YAsINCz0LvQvtCx0LDQu9GM0L3Ri9C1INC60LvQsNCy0LjRiNC4XG4gICAgLy8gICAgICAga2V5ZG93bjogKGUpID0+IHRoaXMuaGFuZGxlS2V5ZG93bihlKSxcbiAgICAvLyAgICAgfSk7XG4gIH1cblxuICAvLyAgIG9uTW91bnQoKSB7XG4gIC8vICAgICAvLyDQmtC+0LPQtNCwIEFwcCDQstGB0YLQsNCy0LvRj9C10YLRgdGPINCyIERPTVxuICAvLyAgICAgY29uc29sZS5sb2coJ0FwcCBtb3VudGVkJyk7XG4gIC8vICAgfVxuXG4gIC8vICAgb25Vbm1vdW50KCkge1xuICAvLyAgICAgLy8g0JrQvtCz0LTQsCBBcHAg0YPQtNCw0LvRj9C10YLRgdGPXG4gIC8vICAgICBjb25zb2xlLmxvZygnQXBwIHVubW91bnRlZCcpO1xuICAvLyAgICAgdGhpcy5yZW1vdmVMaXN0ZW5lcnMoKTtcbiAgLy8gICB9XG5cbiAgLy8gICBoYW5kbGVLZXlkb3duKGUpIHtcbiAgLy8gICAgIC8vINCf0YDQuNC80LXRgDog0L/QtdGA0LXQutC70Y7Rh9C10L3QuNC1INGN0LrRgNCw0L3QvtCyXG4gIC8vICAgICBpZiAoZS5rZXkgPT09ICdFc2NhcGUnKSB7XG4gIC8vICAgICAgIHRoaXMuc3RhcnRTY3JlZW4uc2V0Q2xhc3NlcygndmlzaWJsZScpO1xuICAvLyAgICAgICB0aGlzLmdhbWVTY3JlZW4ucmVtb3ZlQ2xhc3NlcygndmlzaWJsZScpO1xuICAvLyAgICAgfVxuICAvLyAgIH1cblxuICAvLyAgIHNob3dHYW1lU2NyZWVuKCkge1xuICAvLyAgICAgdGhpcy5zdGFydFNjcmVlbi5yZW1vdmVDbGFzc2VzKCd2aXNpYmxlJyk7XG4gIC8vICAgICB0aGlzLmdhbWVTY3JlZW4uc2V0Q2xhc3NlcygndmlzaWJsZScpO1xuICAvLyAgIH1cblxuICAvLyAgIHNob3dTdGFydFNjcmVlbigpIHtcbiAgLy8gICAgIHRoaXMuZ2FtZVNjcmVlbi5yZW1vdmVDbGFzc2VzKCd2aXNpYmxlJyk7XG4gIC8vICAgICB0aGlzLnN0YXJ0U2NyZWVuLnNldENsYXNzZXMoJ3Zpc2libGUnKTtcbiAgLy8gICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbnZhciBfMSA9IFwic3JjLWNvbXBvbmVudHMtQXBwLWFwcFwiO1xuZXhwb3J0IHsgXzEgYXMgXCJhcHBcIiB9XG4iLCJleHBvcnQgZGVmYXVsdCBjbGFzcyBCYXNlQ29tcG9uZW50IHtcbiAgI2VsZW1lbnQgPSBudWxsO1xuICAjY2hpbGRyZW4gPSBbXTtcbiAgI3BhcmVudCA9IG51bGw7XG4gICNsaXN0ZW5lcnMgPSBbXTtcblxuICBjb25zdHJ1Y3Rvcih7IGVsZW1lbnQsIG5hbWVzcGFjZSwgcGFyZW50LCAuLi5yZXN0IH0pIHtcbiAgICBpZiAoIWVsZW1lbnQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignUHJvdmlkZSBhIHZhbGlkIGBlbGVtZW50YC4nKTtcbiAgICB9XG5cbiAgICB0aGlzLmNyZWF0ZUVsZW1lbnQoZWxlbWVudCwgbmFtZXNwYWNlKTtcbiAgICBpZiAocGFyZW50KSB0aGlzLiNwYXJlbnQgPSBwYXJlbnQ7XG5cbiAgICAvLyDQkNCy0YLQvtC80LDRgtC40YfQtdGB0LrQuNC5INCy0YvQt9C+0LIgc2V0WCDQtNC70Y8gcHJvcHNcbiAgICBPYmplY3QuZW50cmllcyhyZXN0KS5mb3JFYWNoKChba2V5LCB2YWx1ZV0pID0+IHtcbiAgICAgIGNvbnN0IG1ldGhvZCA9IGBzZXQke2tleVswXS50b1VwcGVyQ2FzZSgpfSR7a2V5LnNsaWNlKDEpfWA7XG4gICAgICBpZiAodHlwZW9mIHRoaXNbbWV0aG9kXSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICB0aGlzW21ldGhvZF0odmFsdWUpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgLy8gPT09IEdFVFRFUlMgPT09XG4gIGdldCBlbGVtZW50KCkge1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG4gIGdldCBjaGlsZHJlbigpIHtcbiAgICByZXR1cm4gdGhpcy4jY2hpbGRyZW47XG4gIH1cbiAgZ2V0IHBhcmVudCgpIHtcbiAgICByZXR1cm4gdGhpcy4jcGFyZW50O1xuICB9XG4gIGdldCByb290KCkge1xuICAgIHJldHVybiB0aGlzLiNwYXJlbnQgPyB0aGlzLiNwYXJlbnQucm9vdCA6IHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ1JFQVRJT04gPT09XG4gIGNyZWF0ZUVsZW1lbnQoZWxlbWVudCwgbmFtZXNwYWNlKSB7XG4gICAgdGhpcy4jZWxlbWVudCA9IG5hbWVzcGFjZVxuICAgICAgPyBkb2N1bWVudC5jcmVhdGVFbGVtZW50TlMobmFtZXNwYWNlLCBlbGVtZW50KVxuICAgICAgOiBkb2N1bWVudC5jcmVhdGVFbGVtZW50KGVsZW1lbnQpO1xuICAgIHJldHVybiB0aGlzLiNlbGVtZW50O1xuICB9XG5cbiAgLy8gPT09IExJU1RFTkVSUyA9PT1cbiAgc2V0TGlzdGVuZXJzKGxpc3RlbmVycykge1xuICAgIGNvbnN0IGVudHJpZXMgPSBPYmplY3QuZW50cmllcyhsaXN0ZW5lcnMpO1xuICAgIGVudHJpZXMuZm9yRWFjaCgoW2V2ZW50LCBoYW5kbGVyXSkgPT4ge1xuICAgICAgdGhpcy4jZWxlbWVudD8uYWRkRXZlbnRMaXN0ZW5lcihldmVudCwgaGFuZGxlcik7XG4gICAgICB0aGlzLiNsaXN0ZW5lcnMucHVzaCh7IGV2ZW50LCBoYW5kbGVyIH0pO1xuICAgIH0pO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgcmVtb3ZlTGlzdGVuZXJzKCkge1xuICAgIHRoaXMuI2xpc3RlbmVycy5mb3JFYWNoKCh7IGV2ZW50LCBoYW5kbGVyIH0pID0+XG4gICAgICB0aGlzLiNlbGVtZW50Py5yZW1vdmVFdmVudExpc3RlbmVyKGV2ZW50LCBoYW5kbGVyKVxuICAgICk7XG4gICAgdGhpcy4jbGlzdGVuZXJzID0gW107XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gQ0xBU1NFUyA9PT1cbiAgc2V0Q2xhc3NlcyhjbGFzc2VzKSB7XG4gICAgdGhpcy4jZWxlbWVudD8uY2xhc3NMaXN0LmFkZCguLi50aGlzLiNub3JtYWxpemVBcnJheShjbGFzc2VzKSk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZW1vdmVDbGFzc2VzKGNsYXNzZXMpIHtcbiAgICB0aGlzLiNlbGVtZW50Py5jbGFzc0xpc3QucmVtb3ZlKC4uLnRoaXMuI25vcm1hbGl6ZUFycmF5KGNsYXNzZXMpKTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBBVFRSSUJVVEVTID09PVxuICBzZXRBdHRyaWJ1dGVzKGF0dHJpYnV0ZXMpIHtcbiAgICBpZiAoIWF0dHJpYnV0ZXMpIHJldHVybiB0aGlzO1xuICAgIE9iamVjdC5lbnRyaWVzKGF0dHJpYnV0ZXMpLmZvckVhY2goKFtrZXksIHZhbHVlXSkgPT4ge1xuICAgICAgaWYgKHZhbHVlID09PSBmYWxzZSB8fCB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIHRoaXMuI2VsZW1lbnQucmVtb3ZlQXR0cmlidXRlKGtleSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLiNlbGVtZW50LnNldEF0dHJpYnV0ZShrZXksIHZhbHVlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBDSElMRFJFTiA9PT1cbiAgc2V0Q2hpbGRyZW4oY2hpbGRyZW4pIHtcbiAgICBjb25zdCBmcmFnbWVudCA9IGRvY3VtZW50LmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKTsgLy8g0KHQvtC80L3QuNGC0LXQu9GM0L3Qviwg0L3QviDQntCaLi4uXG4gICAgY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IHtcbiAgICAgIGZyYWdtZW50LmFwcGVuZENoaWxkKGNoaWxkLmVsZW1lbnQpO1xuICAgICAgdGhpcy4jY2hpbGRyZW4ucHVzaChjaGlsZCk7XG4gICAgICBjaGlsZC4jcGFyZW50ID0gdGhpcztcbiAgICB9KTtcbiAgICB0aGlzLiNlbGVtZW50LmFwcGVuZENoaWxkKGZyYWdtZW50KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHNldENoaWxkKGNoaWxkKSB7XG4gICAgdGhpcy4jZWxlbWVudC5hcHBlbmQoY2hpbGQuZWxlbWVudCk7XG4gICAgdGhpcy4jY2hpbGRyZW4ucHVzaChjaGlsZCk7XG4gICAgY2hpbGQuI3BhcmVudCA9IHRoaXM7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICByZW1vdmVDaGlsZChjaGlsZCkge1xuICAgIGNvbnN0IGluZGV4ID0gdGhpcy4jY2hpbGRyZW4uaW5kZXhPZihjaGlsZCk7XG4gICAgaWYgKGluZGV4ICE9PSAtMSkge1xuICAgICAgY2hpbGQucmVtb3ZlKCk7XG4gICAgICB0aGlzLiNjaGlsZHJlbi5zcGxpY2UoaW5kZXgsIDEpO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIC8vID09PSBDT05URU5UID09PVxuICBzZXRDb250ZW50KGNvbnRlbnQpIHtcbiAgICBpZiAodHlwZW9mIGNvbnRlbnQgPT09ICdzdHJpbmcnIHx8IHR5cGVvZiBjb250ZW50ID09PSAnbnVtYmVyJykge1xuICAgICAgdGhpcy4jZWxlbWVudC50ZXh0Q29udGVudCA9IGNvbnRlbnQ7XG4gICAgfSBlbHNlIGlmIChjb250ZW50IGluc3RhbmNlb2YgTm9kZSkge1xuICAgICAgdGhpcy4jZWxlbWVudC50ZXh0Q29udGVudCA9ICcnO1xuICAgICAgdGhpcy4jZWxlbWVudC5hcHBlbmRDaGlsZChjb250ZW50KTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gU0hPUlRDVVQgU0VUVEVSUyA9PT1cbiAgc2V0SWQoaWQpIHtcbiAgICB0aGlzLiNlbGVtZW50LmlkID0gaWQ7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0VGl0bGUodGl0bGUpIHtcbiAgICB0aGlzLiNlbGVtZW50LnRpdGxlID0gdGl0bGU7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0U3JjKHNyYykge1xuICAgIHRoaXMuI2VsZW1lbnQuc3JjID0gc3JjO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG4gIHNldEhyZWYoaHJlZikge1xuICAgIHRoaXMuI2VsZW1lbnQuaHJlZiA9IGhyZWY7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0VHlwZSh0eXBlKSB7XG4gICAgdGhpcy4jZWxlbWVudC50eXBlID0gdHlwZTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRBbHQoYWx0KSB7XG4gICAgdGhpcy4jZWxlbWVudC5hbHQgPSBhbHQ7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cbiAgc2V0TmFtZShuYW1lKSB7XG4gICAgdGhpcy4jZWxlbWVudC5uYW1lID0gbmFtZTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuICBzZXRQbGFjZWhvbGRlcihwKSB7XG4gICAgdGhpcy4jZWxlbWVudC5wbGFjZWhvbGRlciA9IHA7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICAvLyA9PT0gU0VBUkNIID09PVxuICBmaW5kUGFyZW50KGNsYXNzTmFtZSkge1xuICAgIGxldCBjdXJyZW50ID0gdGhpcy5wYXJlbnQ7XG4gICAgd2hpbGUgKGN1cnJlbnQpIHtcbiAgICAgIGlmIChjdXJyZW50LmNvbnN0cnVjdG9yLm5hbWUgPT09IGNsYXNzTmFtZSkgcmV0dXJuIGN1cnJlbnQ7XG4gICAgICBjdXJyZW50ID0gY3VycmVudC5wYXJlbnQ7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgZmluZENoaWxkKGNsYXNzTmFtZSkge1xuICAgIGZvciAoY29uc3QgY2hpbGQgb2YgdGhpcy4jY2hpbGRyZW4pIHtcbiAgICAgIGlmIChjaGlsZC5jb25zdHJ1Y3Rvci5uYW1lID09PSBjbGFzc05hbWUpIHJldHVybiBjaGlsZDtcbiAgICAgIGNvbnN0IGZvdW5kID0gY2hpbGQuZmluZENoaWxkKGNsYXNzTmFtZSk7XG4gICAgICBpZiAoZm91bmQpIHJldHVybiBmb3VuZDtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICAvLyA9PT0gTElGRUNZQ0xFID09PVxuICBvbk1vdW50KCkge31cbiAgb25Vbm1vdW50KCkge31cblxuICByZW1vdmUoKSB7XG4gICAgdGhpcy5vblVubW91bnQoKTtcbiAgICB0aGlzLnJlbW92ZUxpc3RlbmVycygpO1xuXG4gICAgaWYgKHRoaXMuI2VsZW1lbnQ/LnBhcmVudE5vZGUpIHtcbiAgICAgIHRoaXMuI2VsZW1lbnQucGFyZW50Tm9kZS5yZW1vdmVDaGlsZCh0aGlzLiNlbGVtZW50KTtcbiAgICB9XG5cbiAgICB0aGlzLiNjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4gY2hpbGQucmVtb3ZlKCkpO1xuICAgIHRoaXMuI2NoaWxkcmVuID0gW107XG5cbiAgICBpZiAodGhpcy4jcGFyZW50KSB7XG4gICAgICBjb25zdCBpbmRleCA9IHRoaXMuI3BhcmVudC5jaGlsZHJlbi5pbmRleE9mKHRoaXMpO1xuICAgICAgaWYgKGluZGV4ICE9PSAtMSkgdGhpcy4jcGFyZW50LmNoaWxkcmVuLnNwbGljZShpbmRleCwgMSk7XG4gICAgfVxuXG4gICAgdGhpcy4jcGFyZW50ID0gbnVsbDtcbiAgICB0aGlzLiNlbGVtZW50ID0gbnVsbDtcbiAgfVxuXG4gIC8vID09PSBVVElMUyA9PT1cbiAgI25vcm1hbGl6ZUFycmF5KHZhbHVlKSB7XG4gICAgcmV0dXJuIEFycmF5LmlzQXJyYXkodmFsdWUpID8gdmFsdWUgOiBbdmFsdWVdO1xuICB9XG59XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCB7fTsiLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsImltcG9ydCBBcHAgZnJvbSAnQC9jb21wb25lbnRzL0FwcC9BcHAnO1xuaW1wb3J0ICdAL3N0eWxlcy9zdGF0ZXMuc2Nzcyc7XG5cbmNvbnN0IGFwcCA9IG5ldyBBcHAoKTtcbmRvY3VtZW50LmJvZHkuYXBwZW5kKGFwcC5lbGVtZW50KTtcblxud2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2xvYWQnLCAoKSA9PiB7XG4gIGFwcC5zZXRDbGFzc2VzKCd2aXNpYmxlJyk7XG59KTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==