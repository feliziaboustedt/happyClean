import type { Bubble } from "../types/models/BubbleTypes";

// Färger vi kan använda på bubblorna
const COLORS = ["#8ecae6", "#219ebc", "#ffb703", "#fb8500"];

/**
 * Skapar en ny bubbla.
 * Endast x-position, id och färg behövs.
 */
export const createTaskBubble = (): Bubble => {
  const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
  const randomX = Math.random() * 90; // 0-90% av bredden

  return {
    id: crypto.randomUUID(),
    x: randomX,
    color: randomColor,
  };
};
