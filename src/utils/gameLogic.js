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
  playSound(state, selectSound);
}

function deselectCell(state, cellState) {
  cellState.selected = false;
  playSound(state, deselectSound);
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

    playSound(state, successSound);
  } else {
    // Невалидная пара — снимаем выделение
    [firstCell, secondCell].forEach((c) => (c.selected = false));
    playSound(state, deselectSound);
  }
}
