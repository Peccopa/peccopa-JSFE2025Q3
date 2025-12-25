export type State = {
  page: string;
  userName: string;
  userSurname: string;
  logIn: boolean;
  level: number;
  round: number;
  sound: boolean;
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
    };

export type StoreListener = (state: State, signal: Signal) => void;
