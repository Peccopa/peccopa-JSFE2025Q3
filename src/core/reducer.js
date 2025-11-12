export function appReducer(state, action) {
  // console.log(state, action);

  // получает текущее глобальное состояние и действие из диспктчера
  switch (
    action.type // выбор действия из списка
  ) {
    // case 'visible_true':
    //   return { ...state, visible: true }; // возвращает новый объект состояния в диспетчер
    // case 'visible_false':
    //   return { ...state, visible: false };
    case 'screen_MENU':
      return { ...state, screen: 'MENU' };
    case 'screen_GAME':
      return { ...state, screen: 'GAME' };
    case 'screen_SETTINGS':
      return { ...state, screen: 'SETTINGS' };
    case 'screen_RESULTS':
      return { ...state, screen: 'RESULTS' };
    case 'gameMode_CLASSIC':
      return { ...state, gameMode: 'CLASSIC' };
    case 'gameMode_RANDOM':
      return { ...state, gameMode: 'RANDOM' };
    case 'gameMode_CHAOTIC':
      return { ...state, gameMode: 'CHAOTIC' };
    default:
      return state;
  }
}
