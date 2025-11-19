export function appReducer(state, signal) {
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
        results: [
          ...state.results,
          {
            gameMode: state.gameMode,
            score: state.score,
            gameStatus: 'WIN',
            time: state.time,
            steps: state.steps,
          },
        ],
        gameStatus: 'WIN',
      });

    case 'gameStatus_LOSE':
      return save({
        ...state,
        results: [
          ...state.results,
          {
            gameMode: state.gameMode,
            score: state.score,
            gameStatus: 'LOSE',
            time: state.time,
            steps: state.steps,
          },
        ],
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
        results: structuredClone(state.results),
      });

    case 'continue_GAME':
      return save({
        ...structuredClone(state.saveGame),
        saveGame: structuredClone(state.saveGame),
        sound: state.sound,
        theme: state.theme,
        results: state.results,
      });

    default:
      return state;
  }
}
