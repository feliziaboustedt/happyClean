export type GameState = "start" | "playing" | "task" | "paused" | "finished";


export type Task = {
  taskName: string;
  points: number;
  duration: number; // sekunder
};

export const cleaningTasks: Task[] = [
    { taskName: "Damma ditt rum", points: 3, duration: 180 },
    { taskName: "Dammsuga", points: 3, duration: 240 },
    { taskName: "Plocka upp från golvet", points: 2, duration: 120 },
    { taskName: "Lämna smutstvätt i tvätten", points: 2, duration: 90 },
  ];

  export type BubbleProps = {
  id: string;
  color: string;
  x: number;
  onPop: (id: string) => void;
  gameRunning: boolean;
};

export type Bubble = {
  id: string;
  color: string;
  x: number;
};