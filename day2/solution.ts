import assert from "node:assert";

const indexOf = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
} as const;

const isValid = (ch: string): ch is "r" | "o" | "y" | "g" | "b" | "v" => {
  return indexOf.hasOwnProperty(ch);
};

export const part1 = (input: string): number => {
  let distance = 0;
  let current: "r" | "o" | "y" | "g" | "b" | "v" = "r";
  for (const ch of input.split("")) {
    assert(isValid(ch), `Invalid character: ${ch}`);
    distance += ((indexOf[ch] - indexOf[current] + 5) % 6) + 1;
    current = ch;
  }
  return distance;
};

export const part2 = (input: string): number => {
  let distance = 0;
  let current: "r" | "o" | "y" | "g" | "b" | "v" = "r";
  const count: Record<"r" | "o" | "y" | "g" | "b" | "v", number> = {
    r: 0,
    o: 0,
    y: 0,
    g: 0,
    b: 0,
    v: 0,
  };

  for (const ch of input.split("")) {
    assert(isValid(ch), `Invalid character: ${ch}`);
    count[ch]++;
  }

  for (const ch of ["r", "v", "b", "g", "y", "o"] as const) {
    if (count[ch] === 0) continue;
    const hop = ((indexOf[ch] - indexOf[current] + 5) % 6) + 1;
    distance += hop + (count[ch] - 1) * 6;
    current = ch;
  }
  return distance;
};
