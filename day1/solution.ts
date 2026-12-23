const parseInput = (input: string): number[] => {
  return input.split("\n").map((line) => parseInt(line.trim(), 10));
};

const countOccurrences = (lines: number[]): Map<number, number> => {
  const count = new Map<number, number>();
  for (const line of lines) {
    count.set(line, (count.get(line) ?? 0) + 1);
  }
  return count;
};

export const part1 = (input: string): number => {
  const lines = parseInput(input);
  const count = countOccurrences(lines);
  const sorted = Array.from(count.entries()).sort((a, b) => b[1] - a[1]);
  if (sorted.length < 3) {
    throw new Error("Not enough unique numbers in input");
  }
  return sorted.at(0)![0] * sorted.at(1)![0] * sorted.at(2)![0];
};

export const part2 = (input: string): number => {
  const lines = parseInput(input);
  const count = countOccurrences(lines);
  const sorted = Array.from(count.entries()).sort((a, b) => a[1] - b[1]);
  if (sorted.length < 3) {
    throw new Error("Not enough unique numbers in input");
  }
  return sorted.at(0)![0] * sorted.at(1)![0] * sorted.at(2)![0];
};
