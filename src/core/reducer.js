export function appReducer(state, signal) {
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
