export type State = {
  page: string;
  userName: string;
  userSurname: string;
  level: number;
  round: number;
  sound: boolean;
};

export type Signal =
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
    };

export type StoreListener = (state: State, signal: Signal) => void;
