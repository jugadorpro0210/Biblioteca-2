export type Position = {
  x: number;
  y: number;
};

export type GameStatus = 'menu' | 'playing' | 'level_complete' | 'game_won';

export interface LevelData {
  maze: number[][]; // 1 = wall, 0 = path
  start: Position;
  goal: Position;
  width: number;
  height: number;
}
