
export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface GameEntity extends Position, Size {}

export interface Projectile extends GameEntity {
  id: number;
}

export interface Target extends GameEntity {
  id: number;
  type: number;
  points: number;
}

export interface Explosion extends Position {
    id: number;
    tick: number;
}

export enum GameState {
  Ready,
  Playing,
  GameOver,
}
