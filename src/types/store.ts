export type State = {
  page: string;
  userName: string;
  userSurname: string;
  logIn: boolean;
  level: number;
  round: number;
  row: number;
  sound: boolean;
  hint: boolean;
};

export type States = {
  currentState: State;
  initialState: State;
};

export type Signal =
  | {
      action: 'STORE_INIT';
      payload?: string;
    }
  | {
      action: 'STORE_RESET';
      payload?: string;
    }
  | {
      action: 'LOG_IN';
      payload?: string;
    }
  | {
      action: 'LOG_OUT';
      payload?: string;
    }
  | {
      action: 'FIRST_NAME_INPUT_CHANGE';
      payload: string;
    }
  | {
      action: 'SURNAME_INPUT_CHANGE';
      payload: string;
    }
  | {
      action: 'SWITCH_TO_START_PAGE';
      payload?: string;
    }
  | {
      action: 'SWITCH_TO_GAME_PAGE';
      payload?: string;
    }
  | {
      action: 'SWITCH_TO_LOGIN_PAGE';
      payload?: string;
    }
  | {
      action: 'CLICK_ON_SOURCE_WORD';
      payload?: { content: string; width: number };
    }
  | {
      action: 'CLICK_ON_PUZZLE_WORD';
      payload?: { content: string; width: number };
    }
  | {
      action: 'CLICK_ON_CONTINUE_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_ON_CHECK_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_ON_AUTO_COMPLETE';
      payload?: string;
    }
  | {
      action: 'ROW_EQUAL_SOURCE';
      payload?: { row: number };
    }
  | {
      action: 'NEXT_ROW';
      payload?: { round: number };
    }
  | {
      action: 'NEXT_ROUND';
      payload?: { round: number };
    }
  | {
      action: 'GET_ROW';
      payload: string;
    }
  | {
      action: 'SWITCH_TRANSLATE_HINT';
      payload?: string;
    };

export type StoreListener = (state: State, signal: Signal) => void;
