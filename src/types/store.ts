export type State = {
  page: string;
  userName: string;
  userSurname: string;
  level: number;
  round: number;
  sound: boolean;
};

export type Signal = {
  action: string;
  payload?: string;
};

export type StoreListener = (state: State, signal: Signal) => void;
