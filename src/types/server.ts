export type Car = {
  name: string;
  color: string;
  id?: number;
};

export type Garage = Car[];

export type Winners = Car[];

export type EngineStatus = 'initial' | 'started' | 'driving' | 'stopped' | 'broken';

export type CarState = {
  id: number;
  engineStatus: EngineStatus;
  animationId?: number;
  startTime?: number;
};
