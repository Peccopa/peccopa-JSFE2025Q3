import type { Garage } from './server';

export type State = {
  page: string;
  garage: Garage;
  counter: {
    garageCarsCount: number;
    garagePagesCount: number;
    garageCurrentPage: number;
    winnersCarsCount: number;
    winnersPagesCount: number;
    winnersCurrentPage: number;
  };
};

export type States = {
  currentState: State;
  initialState: State;
};

export type CarPayload = {
  name: string;
  color: string;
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
    }
  | {
      action: 'CLICK_NEXT_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_PREVIOUS_BUTTON';
      payload?: string;
    }
  | {
      action: 'FETCH_GARAGE_CARS';
      payload?: number;
    }
  | {
      action: 'FETCH_GARAGE_CARS_COUNT';
      payload?: number;
    }
  | {
      action: 'SET_GARAGE_CARS';
      payload: Garage;
    }
  | {
      action: 'SET_GARAGE_CARS_COUNT';
      payload: number;
    }
  | {
      action: 'FETCH_WINNERS_CARS_COUNT';
      payload?: number;
    }
  | {
      action: 'SET_WINNERS_CARS_COUNT';
      payload: number;
    }
  | {
      action: 'CLICK_ON_CREATE_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_ON_UPDATE_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_ON_RACE_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_ON_RESET_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_ON_GENERATE_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_ON_SELECT_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_ON_REMOVE_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_ON_START_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_ON_BRAKE_BUTTON';
      payload?: string;
    }
  | {
      action: 'ADD_CAR_TO_GARAGE';
      payload: CarPayload;
    };

export type StoreListener = (state: State, signal: Signal) => void;
