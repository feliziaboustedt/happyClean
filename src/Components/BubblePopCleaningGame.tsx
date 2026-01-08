"use client";

import { useEffect, useRef, useState } from "react";
import { BubbleItem } from "./BubbleItem";
import { createTaskBubble } from "../utils/createTaskBubble";
import type { Bubble, GameState } from "../types/models/BubbleTypes";
import "./BubblePopCleaningGame.css";
import { type Task } from "../types/models/BubbleTypes";
import { cleaningTasks } from "../types/models/BubbleTypes";
import { getRandomItem } from "../utils/getRandomItem";
import { RadioPlayer } from "./Radio";

const MAX_BUBBLES = 2000;
const WIN_SCORE = 10;

export const BubblePopCleaningGame = () => {
  const [gameState, setGameState] = useState<GameState>("start");
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [score, setScore] = useState(0);
  const [totalCleanTime, setTotalCleanTime] = useState(0);

  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [taskTimeLeft, setTaskTimeLeft] = useState(0);

   //REFS (TIMERS)
  const bubbleIntervalRef = useRef<number | null>(null);
  const taskIntervalRef = useRef<number | null>(null);

  const popSoundRef = useRef<HTMLAudioElement | null>(null);

  //Bubble spawner
  useEffect(() => {
    if (gameState !== "playing") return;

    bubbleIntervalRef.current = window.setInterval(() => {
      setBubbles(prev => {
        if (prev.length >= MAX_BUBBLES) return prev;
        return [...prev, createTaskBubble()];
      });
    }, 1000);

    return () => {
      if (bubbleIntervalRef.current) {
        clearInterval(bubbleIntervalRef.current);
        bubbleIntervalRef.current = null;
      }
    };
  }, [gameState]);

  //Start game
  const startGame = () => {
    setScore(0);
    setTotalCleanTime(0);
    setBubbles([]);
    setCurrentTask(null);
    setGameState("playing");
  };

 //Start task
  const startTask = (task: Task) => {
  // pausa bubblor
  if (bubbleIntervalRef.current) {
    clearInterval(bubbleIntervalRef.current);
    bubbleIntervalRef.current = null;
  }

  setCurrentTask(task);
  setTaskTimeLeft(task.duration);
  setGameState("task");

  taskIntervalRef.current = window.setInterval(() => {
    setTaskTimeLeft(prev => {
      if (prev <= 1) {
        completeTask();
        return 0;
      }

      // Räknar städtid
      setTotalCleanTime(t => t + 1);

      return prev - 1;
    });
  }, 1000);
};

//Complete task
const completeTask = () => {
  if (!currentTask) return;

  if (taskIntervalRef.current) {
    clearInterval(taskIntervalRef.current);
    taskIntervalRef.current = null;
  }

  setScore(prev => {
    const next = prev + currentTask.points;
    setGameState(next >= WIN_SCORE ? "finished" : "playing");
    return next;
  });

  setCurrentTask(null);
};

 //Pause / resume
  const pauseGame = () => {
    setGameState("paused");

    if (bubbleIntervalRef.current) {
      clearInterval(bubbleIntervalRef.current);
      bubbleIntervalRef.current = null;
    }

    if (taskIntervalRef.current) {
      clearInterval(taskIntervalRef.current);
      taskIntervalRef.current = null;
    }
  };

  const resumeGame = () => {
    if (taskIntervalRef.current) return;

  if (currentTask) {
    setGameState("task");

    taskIntervalRef.current = window.setInterval(() => {
      setTaskTimeLeft(prev => {
        if (prev <= 1) {
          completeTask();
          return 0;
        }

        setTotalCleanTime(t => t + 1);
        return prev - 1;
      });
    }, 1000);
  } else {
    setGameState("playing");
  }
};

  //Handle pop
  const handlePop = (bubbleId: string) => {
    if (gameState !== "playing") return;

    setBubbles(prev => prev.filter(b => b.id !== bubbleId));

    popSoundRef.current?.play().catch(() => {});

    const task = getRandomItem(cleaningTasks);
    startTask(task);
  };

const endGame = () => {
  // Stoppa alla timers
  if (bubbleIntervalRef.current) {
    clearInterval(bubbleIntervalRef.current);
    bubbleIntervalRef.current = null;
  }
  if (taskIntervalRef.current) {
    clearInterval(taskIntervalRef.current);
    taskIntervalRef.current = null;
  }

  // Återställ state
  setGameState("start");
  setScore(0);
  setTotalCleanTime(0);
  setBubbles([]);
  setCurrentTask(null);
};

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};
  return (
  <div className="w-full mx-auto text-center px-2 bg-[#fff9f0] quicksand-font min-h-screen p-4 md:p-8">
        <RadioPlayer/>

    <p className="mb-1">⭐ Poäng: {score}</p>
    <p className="mb-3">🧼 Städad tid: <span className="font-mono">{formatTime(totalCleanTime)}</span></p>

    {/* 🎮 GAME AREA */}
  <div
  className="
    game-area
    relative
    mx-auto my-4
    w-full
    max-w-[350px] md:max-w-[420px]
    h-[420px] md:h-[560px]
    border-[3px] border-[#219ebc]
    rounded-lg
    overflow-hidden
    bg-white
  "
>
      {bubbles.map((bubble) => (
        <BubbleItem
          key={bubble.id}
          {...bubble}
          gameRunning={gameState === "playing"}
          onPop={() => handlePop(bubble.id)}
        />
      ))}
      {gameState === "task" && currentTask && (
        <div className="task-overlay">
          <h2 className="text-xl mb-2">🎯 Uppgift</h2>
          <p className="mb-2">{currentTask.taskName}</p>
          <p className="mb-4 font-mono">
            ⏳ {Math.floor(taskTimeLeft / 60)}:
            {(taskTimeLeft % 60).toString().padStart(2, "0")}
          </p>
          <div className="flex gap-3">
            <button
              onClick={completeTask}
              className="px-4 py-2 bg-green-500 hover:bg-green-400 rounded-lg font-semibold"
            >
              Klar
            </button>
            <button
              onClick={pauseGame}
              className="px-4 py-2 bg-yellow-500 hover:bg-yellow-400 rounded-lg font-semibold cursor-pointer"
            >
              Pausa
            </button>
          </div> 
        </div>
      )}
            {gameState === "paused" && (
          <button
            className=" mb-4 px-4 py-2 bg-slate-900 hover:bg-slate-600 text-gray-100 rounded-lg font-semibold cursor-pointer"
            onClick={resumeGame}
          >
            Fortsätt
          </button>
        )}
      
    
      {gameState === "finished" && (
        <div className="result-screen">
          <h2 className="text-xl mb-2">🎉 Bra jobbat!</h2>
          <p>Poäng: {score}</p>
          <p>Städtid: {totalCleanTime}s</p>

          <button
            onClick={endGame}
            className="mb-4 px-4 py-2 bg-red-500 hover:bg-red-400 text-white rounded-lg font-semibold cursor-pointer"
          >
            Avsluta spel
          </button>
        </div>
      )}
    </div>
    {gameState === "start" && (
      <button
        onClick={startGame}
        className=" px-4 py-2 bg-slate-900 hover:bg-slate-600 text-gray-100 rounded-lg font-semibold cursor-pointer"
      >
        Spela
      </button>
    )}
      {gameState === "playing" && <button
  onClick={endGame}
  className=" px-4 py-2 bg-red-900 hover:bg-red-950 text-white rounded-lg font-semibold cursor-pointer"
>
  Avsluta spel
</button>}
</div>
);
}