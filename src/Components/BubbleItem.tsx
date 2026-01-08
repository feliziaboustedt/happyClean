import type { BubbleProps } from "../types/models/BubbleTypes";

export const BubbleItem = ({
  id,
  color,
  x,
  onPop,  
  gameRunning,
}: BubbleProps) => {
  return (
    <div
      className="bubble"
      onClick={() => gameRunning && onPop(id)}
      onAnimationEnd={() => (id)}   // tar bort bubblan tyst
      style={{
        backgroundColor: color,
        left: `${x}%`,
      }}
    />
  );
};
