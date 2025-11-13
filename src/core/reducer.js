export function appReducer(state, signal) {
  const { type } = signal;
  if (type.startsWith('screen_')) {
    return {
      ...state,
      prevScreen: state.screen,
      screen: type.split('_').at(-1),
    };
  }

  switch (type) {
    case 'gameMode_CLASSIC':
      return { ...state, gameMode: 'CLASSIC' };
    case 'gameMode_RANDOM':
      return { ...state, gameMode: 'RANDOM' };
    case 'gameMode_CHAOTIC':
      return { ...state, gameMode: 'CHAOTIC' };
    case 'timer_TICK':
      return { ...state, time: state.time + 1 };
    case 'timer_RESET':
      return { ...state, time: 0 };

    default:
      return state;
  }
}
