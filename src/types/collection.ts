export interface Level {
  rounds: Round[];
  roundsCount: number;
}

export interface Round {
  levelData: Data;
  words: Row[];
}

export interface Data {
  id: string;
  name: string;
  author: string;
  year: string;
  imageSrc: string;
  cutSrc: string;
}

export interface Row {
  id: number;
  word: string;
  wordTranslate: string;
  audioExample: string;
  textExample: string;
  textExampleTranslate: string;
}
