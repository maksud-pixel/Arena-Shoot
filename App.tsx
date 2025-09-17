
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Player } from './components/Player';
import { Target } from './components/Target';
import { Projectile } from './components/Projectile';
import { Explosion } from './components/Explosion';
import { StartScreen } from './components/StartScreen';
import { GameOverScreen } from './components/GameOverScreen';
import { Hud } from './components/Hud';
import type { GameEntity, Explosion as ExplosionType, Target as TargetType, Projectile as ProjectileType } from './types';
import { GameState } from './types';
import {
  GAME_WIDTH,
  GAME_HEIGHT,
  PLAYER_WIDTH,
  PLAYER_HEIGHT,
  PLAYER_INITIAL_Y,
  PLAYER_SPEED,
  PROJECTILE_SPEED,
  PROJECTILE_WIDTH,
  PROJECTILE_HEIGHT,
  TARGET_WIDTH,
  TARGET_HEIGHT,
  SHOOT_COOLDOWN,
  TARGET_SPAWN_INTERVAL,
  TARGET_SPEED,
  EXPLOSION_DURATION
} from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Ready);
  const [score, setScore] = useState(0);
  const [playerPos, setPlayerPos] = useState({ x: GAME_WIDTH / 2 - PLAYER_WIDTH / 2, y: PLAYER_INITIAL_Y });
  const [projectiles, setProjectiles] = useState<ProjectileType[]>([]);
  const [targets, setTargets] = useState<TargetType[]>([]);
  const [explosions, setExplosions] = useState<ExplosionType[]>([]);
  const keysPressed = useRef<{ [key: string]: boolean }>({});
  const lastShotTime = useRef(0);
  const lastSpawnTime = useRef(0);
  const gameLoopRef = useRef<number>();

  const resetGame = useCallback(() => {
    // FIX: The error "Expected 1 arguments, but got 0" suggests a state setter was called without an argument. Ensuring `setScore` is called with the initial score value.
    setScore(0);
    setPlayerPos({ x: GAME_WIDTH / 2 - PLAYER_WIDTH / 2, y: PLAYER_INITIAL_Y });
    setProjectiles([]);
    setTargets([]);
    setExplosions([]);
    keysPressed.current = {};
    lastShotTime.current = 0;
    lastSpawnTime.current = 0;
  }, []);
  
  const startGame = useCallback(() => {
    resetGame();
    setGameState(GameState.Playing);
  }, [resetGame]);

  const checkCollision = (obj1: GameEntity, obj2: GameEntity) => {
    return (
      obj1.x < obj2.x + obj2.width &&
      obj1.x + obj1.width > obj2.x &&
      obj1.y < obj2.y + obj2.height &&
      obj1.y + obj1.height > obj2.y
    );
  };

  const gameLoop = useCallback(() => {
    // Player Movement
    setPlayerPos(prev => {
      let newX = prev.x;
      if (keysPressed.current['ArrowLeft'] || keysPressed.current['a']) {
        newX -= PLAYER_SPEED;
      }
      if (keysPressed.current['ArrowRight'] || keysPressed.current['d']) {
        newX += PLAYER_SPEED;
      }
      return { ...prev, x: Math.max(0, Math.min(GAME_WIDTH - PLAYER_WIDTH, newX)) };
    });

    // Player Shooting
    if (keysPressed.current[' '] || keysPressed.current['ArrowUp']) {
      const now = Date.now();
      if (now - lastShotTime.current > SHOOT_COOLDOWN) {
        setProjectiles(prev => [...prev, {
          id: now,
          x: playerPos.x + PLAYER_WIDTH / 2 - PROJECTILE_WIDTH / 2,
          y: playerPos.y,
          width: PROJECTILE_WIDTH,
          height: PROJECTILE_HEIGHT
        }]);
        lastShotTime.current = now;
      }
    }

    // Move Projectiles
    setProjectiles(prev => prev.map(p => ({ ...p, y: p.y - PROJECTILE_SPEED })).filter(p => p.y > -PROJECTILE_HEIGHT));

    // Move Targets
    setTargets(prev => {
        const updatedTargets = prev.map(t => ({ ...t, y: t.y + TARGET_SPEED }));
        if(updatedTargets.some(t => t.y + TARGET_HEIGHT >= GAME_HEIGHT)) {
            setGameState(GameState.GameOver);
        }
        return updatedTargets;
    });

    // Spawn Targets
    const now = Date.now();
    if (now - lastSpawnTime.current > TARGET_SPAWN_INTERVAL) {
      setTargets(prev => [...prev, {
        id: now,
        x: Math.random() * (GAME_WIDTH - TARGET_WIDTH),
        y: -TARGET_HEIGHT,
        width: TARGET_WIDTH,
        height: TARGET_HEIGHT,
        points: 10,
        type: Math.floor(Math.random() * 2) + 1,
      }]);
      lastSpawnTime.current = now;
    }

    // Collision Detection
    const newExplosions: ExplosionType[] = [];
    let scoreToAdd = 0;
    const projectilesToRemove = new Set<number>();
    const targetsToRemove = new Set<number>();

    projectiles.forEach(p => {
      targets.forEach(t => {
        if (!targetsToRemove.has(t.id) && checkCollision(p, t)) {
          projectilesToRemove.add(p.id);
          targetsToRemove.add(t.id);
          scoreToAdd += t.points;
          newExplosions.push({ id: Date.now() + Math.random(), x: t.x, y: t.y, tick: 0 });
        }
      });
    });

    if (newExplosions.length > 0) {
      setExplosions(prev => [...prev, ...newExplosions]);
      setScore(prev => prev + scoreToAdd);
      setProjectiles(prev => prev.filter(p => !projectilesToRemove.has(p.id)));
      setTargets(prev => prev.filter(t => !targetsToRemove.has(t.id)));
    }

    // Update explosions
    setExplosions(prev =>
        prev.map(e => ({ ...e, tick: e.tick + 1 })).filter(e => e.tick < EXPLOSION_DURATION)
    );

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [playerPos.x, playerPos.y, projectiles, targets]);


  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { keysPressed.current[e.key] = true; };
    const handleKeyUp = (e: KeyboardEvent) => { keysPressed.current[e.key] = false; };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    if (gameState === GameState.Playing) {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    } else {
      if(gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    }
    return () => {
        if(gameLoopRef.current) {
            cancelAnimationFrame(gameLoopRef.current);
        }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState, gameLoop]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white p-4">
      <div
        className="relative bg-gray-900 overflow-hidden border-4 border-cyan-400 shadow-[0_0_20px_theme(colors.cyan.400)]"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT, backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'40\' height=\'40\' viewBox=\'0 0 40 40\'%3E%3Cg fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M0 38.59l2.83-2.83 1.41 1.41L1.41 40H0v-1.41zM0 1.4l2.83 2.83 1.41-1.41L1.41 0H0v1.41zM38.59 40l-2.83-2.83 1.41-1.41L40 38.59V40h-1.41zM40 1.41l-2.83 2.83-1.41-1.41L38.59 0H40v1.41zM20 18.6l2.83-2.83 1.41 1.41L21.41 20l2.83 2.83-1.41 1.41L20 21.41l-2.83 2.83-1.41-1.41L18.59 20l-2.83-2.83 1.41-1.41L20 18.59z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}
      >
        {gameState === GameState.Playing && (
          <>
            <Hud score={score} />
            <Player pos={playerPos} />
            {projectiles.map(p => <Projectile key={p.id} pos={p} />)}
            {targets.map(t => <Target key={t.id} target={t} />)}
            {explosions.map(e => <Explosion key={e.id} pos={e} />)}
          </>
        )}
        {gameState === GameState.Ready && <StartScreen onStart={startGame} />}
        {gameState === GameState.GameOver && <GameOverScreen score={score} onRestart={startGame} />}
      </div>
    </div>
  );
};

export default App;
