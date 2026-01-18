export type State = {
  page: string;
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
      action: 'CLICK_GARAGE_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_RESULTS_BUTTON';
      payload?: string;
    };

export type StoreListener = (state: State, signal: Signal) => void;
