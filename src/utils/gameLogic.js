import selectSound from '../assets/sounds/select.mp3';
import deselectSound from '../assets/sounds/deselect.mp3';
import successSound from '../assets/sounds/success.mp3';

// cellState = { id, value, selected: false, active: true }

export default function gameLogic(event, appStoreCopy) {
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
      const audio = new Audio(successSound); // импорт successSound
      audio.play().catch(() => {});
    }
  } else {
    // Невалидная пара — снимаем выделение через небольшой timeout
    firstCellState.selected = false;
    secondCellState.selected = false;
    if (state.sound === 'ON') {
      const audio = new Audio(deselectSound); // импорт errorSound
      audio.play().catch(() => {});
    }
  }
}
