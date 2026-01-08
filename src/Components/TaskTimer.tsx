import { useState, useEffect, useRef } from "react";
import type { TaskType } from "../types/models/Routine";

export default function TaskTimer({ tasks }: { tasks: TaskType[] }) {
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Refs to avoid React warnings about missing deps
  const tasksRef = useRef(tasks);
  const indexRef = useRef(currentTaskIndex);

  // Keep refs in sync
  useEffect(() => {
    tasksRef.current = tasks;
  }, [tasks]);

  useEffect(() => {
    indexRef.current = currentTaskIndex;
  }, [currentTaskIndex]);

  // Play sound when a task finishes
  const playSound = () => {
    const audio = new Audio("/pling.mp3");
    audio.play();
  };

  // Start timer for first task
  const startTimer = () => {
    if (tasks.length === 0) return;
    setCurrentTaskIndex(0);
    setTimeLeft(tasks[0].time * 60); // convert minutes to seconds
    
    setIsRunning(true);
  };

  const pauseTimer = () => {
  setIsPaused(true);
  };

const resumeTimer = () => {
setIsPaused(false);
};

  // Main countdown effect
  useEffect(() => {
if (!isRunning || isPaused || timeLeft === null) return;

    // When task ends
    if (timeLeft <= 0) {
      playSound();

      queueMicrotask(() => {
        const nextIndex = indexRef.current + 1;

        if (nextIndex >= tasksRef.current.length) {
          // All tasks done
          setIsRunning(false);
          return;
        }

        // Move to next task
        setCurrentTaskIndex(nextIndex);
        setTimeLeft(tasksRef.current[nextIndex].time * 60);
      });

      return;
    }

    // Countdown interval
    const interval = setInterval(() => {
      setTimeLeft((time) => (time !== null ? time - 1 : time));
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, isRunning , isPaused]);

  // End timer
  const endTimer = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(null);
    setCurrentTaskIndex(0);
  }

  // Format time as mm:ss
  const formatTime = (seconds: number | null) => {
    if (seconds === null) return "00:00";
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="flex flex-col bg-red-900 w-80 h-80 md:h-96 text-gray-100 mt-6 md:w-96  rounded-full shadow-md text-center items-center justify-center quicksand-font">
      <h2 className="text-xl font-bold mb-3">Timer</h2>

      {isRunning ? (
        <>
          <p className="font-medium text-lg">
            Nuvarande uppgift:
            <span className="ml-2 font-normal italic text-yellow-50">
              {tasks[currentTaskIndex].taskName}
            </span>
          </p>
          {/* //Timern// */}
          <p className="text-4xl font-mono mt-3">{formatTime(timeLeft)}</p>

          <p className=" mt-2">
            Uppgift {currentTaskIndex + 1} av {tasks.length}
          </p>
        </>
      ) : (
        <p className="mb-2">Tryck på start för att börja ✨</p>
      )}
      {!isRunning &&(
        <button
    onClick={startTimer}
    disabled={tasks.length === 0 || isRunning}
    className={`mt-4 w-40 py-2 rounded-lg font-semibold cursor-pointer 
      ${isRunning || tasks.length === 0 ? "bg-slate-900" : "bg-slate-900 hover:bg-slate-600"}
    `}
  >
    Starta städtimer
  </button>
)}


  {/* PAUSE / RESUME */}
  <div className="flex gap-2 mt-3">
    {!isPaused && isRunning && (
      <button
        className="w-20 flex-1 py-2 bg-yellow-500 hover:bg-yellow-400 rounded-lg font-semibold"
        onClick={pauseTimer}
      >
        Paus
      </button>
    )}

    {isPaused && (
      <button
        className="flex-1 w-20 py-2 bg-slate-900 hover:bg-slate-600 rounded-lg font-semibold"
        onClick={resumeTimer}
      >
        Fortsätt
      </button>
    )}
    {isRunning && <button
      onClick={endTimer}
      className="bg-red-700 disabled:opacity-50 text-white px-3 py-1 rounded"
    >
      Avsluta
    </button>}
  </div>
</div>
  );
}