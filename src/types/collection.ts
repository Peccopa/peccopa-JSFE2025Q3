export interface Collection {
  rounds: Round[];
  roundsCount: number;
}

export interface Round {
  levelData: LevelData;
  words: Step[];
}

export interface LevelData {
  id: string;
  name: string;
  author: string;
  year: string;
  imageSrc: string;
  cutSrc: string;
}

export interface Step {
  id: number;
  word: string;
  wordTranslate: string;
  audioExample: string;
  textExample: string;
  textExampleTranslate: string;
}
