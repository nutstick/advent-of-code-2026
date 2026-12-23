const parseInput = (input: string): string[][] => {
  return input.split("\n").map((line) => line.trim().split(""));
};

export const part1 = (input: string): number => {
  const map = parseInput(input);
  let count = 0;
  for (let i = 0; i < map.length; i++) {
    for (let j = 0; j < map[i].length; j++) {
      if (map[i][j] === "#") {
        for (let k = 1; i + k < map.length && j + k < map[i].length; k++) {
          if (
            map[i + k][j] === "#" &&
            map[i][j + k] === "#" &&
            map[i + k][j + k] === "#"
          ) {
            count++;
          }
        }
      }
    }
  }
  return count;
};

export const part2 = (input: string): number => {
  const map = parseInput(input);
  let count = 0;
  for (let i = 0; i < map.length; i++) {
    for (let j = 0; j < map[i].length; j++) {
      if (map[i][j] === "#") {
        for (let x = 1; i + x < map.length; x++) {
          for (let y = 1; j + y < map[i].length; y++) {
            if (
              i + x - y >= 0 &&
              j + x + y < map[i].length &&
              i - y >= 0 &&
              map[i + x][j + y] === "#" &&
              map[i + x - y][j + x + y] === "#" &&
              map[i - y][j + x] === "#"
            ) {
              count++;
            }
          }
        }
      }
    }
  }
  return part1(input) + count;
};
