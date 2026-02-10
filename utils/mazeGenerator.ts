// Implements a Recursive Backtracker maze generation algorithm
export function generateMaze(width: number, height: number) {
  // Ensure dimensions are odd for the wall-and-path tile system
  const w = width % 2 === 0 ? width + 1 : width;
  const h = height % 2 === 0 ? height + 1 : height;

  // Initialize grid with 1s (walls)
  const maze = Array.from({ length: h }, () => Array(w).fill(1));

  const stack: [number, number][] = [];
  
  // Start digging at (1, 1)
  maze[1][1] = 0;
  stack.push([1, 1]);

  // Movement directions (distance 2)
  const dirs = [
    [0, -2], // UP
    [0, 2],  // DOWN
    [-2, 0], // LEFT
    [2, 0]   // RIGHT
  ];

  while (stack.length > 0) {
    const current = stack[stack.length - 1];
    const [cx, cy] = current;

    const unvisitedNeighbors = [];

    // Check valid neighbors
    for (const [dx, dy] of dirs) {
      const nx = cx + dx;
      const ny = cy + dy;

      if (nx > 0 && nx < w - 1 && ny > 0 && ny < h - 1 && maze[ny][nx] === 1) {
        unvisitedNeighbors.push({ nx, ny, dx, dy });
      }
    }

    if (unvisitedNeighbors.length > 0) {
      // Pick a random unvisited neighbor
      const { nx, ny, dx, dy } = unvisitedNeighbors[Math.floor(Math.random() * unvisitedNeighbors.length)];
      
      // Carve path (set middle cell and destination cell to 0)
      maze[cy + dy / 2][cx + dx / 2] = 0;
      maze[ny][nx] = 0;
      
      stack.push([nx, ny]);
    } else {
      // No unvisited neighbors, backtrack
      stack.pop();
    }
  }

  return {
    maze,
    start: { x: 1, y: 1 },
    goal: { x: w - 2, y: h - 2 },
    width: w,
    height: h
  };
}
