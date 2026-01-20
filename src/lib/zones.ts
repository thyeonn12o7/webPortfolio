import { ZoneBounds } from "@/types";

export const ZONES: Record<string, ZoneBounds> = {
  desk: {
    x: 100,
    y: 100,
    width: 300,
    height: 200,
  },
  showroom: {
    x: 500,
    y: 150,
    width: 400,
    height: 300,
  },
  relax: {
    x: 1000,
    y: 400,
    width: 300,
    height: 250,
  },
};

// Map dimensions
export const MAP_WIDTH = 1400;
export const MAP_HEIGHT = 800;

// Character dimensions
export const CHARACTER_SIZE = 48;

// Movement speed
export const MOVE_SPEED = 5;

// Check if character is in a zone
export function checkZone(position: { x: number; y: number }): string {
  for (const [zoneName, bounds] of Object.entries(ZONES)) {
    if (
      position.x >= bounds.x &&
      position.x <= bounds.x + bounds.width &&
      position.y >= bounds.y &&
      position.y <= bounds.y + bounds.height
    ) {
      return zoneName;
    }
  }
  return "none";
}
