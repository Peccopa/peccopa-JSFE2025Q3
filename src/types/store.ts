export type State = {
  page: string;
  counter: {
    garageCount: number;
    winnersCount: number;
  };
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
      action: 'CLICK_TO_GARAGE_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_TO_WINNERS_BUTTON';
      payload?: string;
    };

export type StoreListener = (state: State, signal: Signal) => void;
