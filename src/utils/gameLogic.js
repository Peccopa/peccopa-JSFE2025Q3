import selectSound from '../assets/sounds/select.mp3';
import deselectSound from '../assets/sounds/deselect.mp3';
import successSound from '../assets/sounds/success.mp3';

// cellState = { id, value, selected: false, active: true }

export default function gameLogic(event, appStoreCopy) {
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
    const audio = new Audio(selectSound);
    audio
      .play()
      .catch((err) => console.error('Ошибка при воспроизведении звука:', err));
  }
}

function deselectCell(state, cellState) {
  cellState.selected = false;
  if (state.sound === 'ON') {
    const audio = new Audio(deselectSound);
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
      const audio = new Audio(successSound);
      audio.play().catch(() => {});
    }
  } else {
    // Невалидная пара — снимаем выделение
    firstCellState.selected = false;
    secondCellState.selected = false;
    if (state.sound === 'ON') {
      const audio = new Audio(deselectSound);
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
