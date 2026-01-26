import type BaseComponent from '@/core/baseComponent';
import type { Garage } from './server';

export type View = 'GARAGE' | 'WINNERS';

export type State = {
  view: View;
  garage: Garage;
  currentGaragePage: number;
  currentWinnersPage: number;
  isCarSelected: boolean;
  selectedCarId: number | null;
  counter: {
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

export type CarPayloadUpdate = CarPayload & {
  id: number;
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
      action: 'CLICK_GARAGE_NEXT_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_WINNERS_NEXT_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_GARAGE_PREVIOUS_BUTTON';
      payload?: string;
    }
  | {
      action: 'CLICK_WINNERS_PREVIOUS_BUTTON';
      payload?: string;
    }
  | {
      action: 'FETCH_GARAGE_CARS';
      payload?: number;
    }
  | {
      action: 'SET_GARAGE_CARS';
      payload: Garage;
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
      payload: BaseComponent;
    }
  | {
      action: 'CLICK_ON_REMOVE_BUTTON';
      payload?: number;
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
      action: 'CREATE_CAR_IN_GARAGE';
      payload: CarPayload;
    }
  | {
      action: 'UPDATE_CAR_IN_GARAGE';
      payload: CarPayload;
    };

export type StoreListener = (state: State, signal: Signal) => void;
