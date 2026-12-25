type Button =
  | {
      type: "append";
      value: number;
    }
  | {
      type: "oct";
    }
  | {
      type: "bksp";
    }
  | {
      type: "mult";
      value: number;
    }
  | {
      type: "div";
      value: number;
    }
  | {
      type: "replace";
      from: number;
      to: number;
    };

const parseInput = (input: string): Button[] => {
  return input
    .trim()
    .split(" ")
    .map((button) => {
      const cmd = button.replace(/\[(.*)\]/, "$1");
      if (cmd === "oct") {
        return {
          type: "oct",
        };
      } else if (cmd === "bksp") {
        return {
          type: "bksp",
        };
      } else if (cmd.startsWith("*")) {
        return {
          type: "mult",
          value: parseInt(cmd.slice(1), 10),
        };
      } else if (cmd.startsWith("/")) {
        return {
          type: "div",
          value: parseInt(cmd.slice(1), 10),
        };
      } else if (cmd.includes("->")) {
        const [from, to] = cmd.split("->").map((x) => parseInt(x, 10));
        return {
          type: "replace",
          from,
          to,
        };
      } else {
        return {
          type: "append",
          value: parseInt(cmd, 10),
        };
      }
    });
};

export const part1 = (input: string): number => {
  const buttons = parseInput(input);
  const reachable = new Set<number>();
  reachable.add(0);

  for (let i = 0; i < 3; i++) {
    const currentReachable = Array.from(reachable);
    for (const value of currentReachable) {
      for (const button of buttons) {
        switch (button.type) {
          case "append":
            reachable.add(
              parseInt(value.toString() + button.value.toString(), 10),
            );
            break;
          case "oct":
            reachable.add(parseInt(value.toString(8), 10));
            break;
          case "bksp":
            reachable.add(Math.floor(value / 10));
            break;
          case "mult":
            reachable.add(value * button.value);
            break;
          case "div":
            reachable.add(Math.floor(value / button.value));
            break;
          case "replace":
            const newValue = parseInt(
              value
                .toString()
                .replace(
                  new RegExp(button.from.toString(), "g"),
                  button.to.toString(),
                ),
              10,
            );
            reachable.add(newValue);
            break;
        }
      }
    }
  }
  return Array.from(reachable).reduce((a, b) => a + b, 0);
};

export const part2 = (input: string): number => {
  const buttons = parseInput(input);
  let reachable = new Set<number>();
  let next = new Set<number>();
  reachable.add(0);
  do {
    next = new Set<number>(reachable);
    for (const value of reachable) {
      for (const button of buttons) {
        let newValue: number;
        switch (button.type) {
          case "append": {
            newValue = parseInt(value.toString() + button.value.toString(), 10);
            break;
          }
          case "oct": {
            newValue = parseInt(value.toString(8), 10);
            break;
          }
          case "bksp": {
            newValue = Math.floor(value / 10);
            break;
          }
          case "mult": {
            newValue = value * button.value;
            break;
          }
          case "div": {
            newValue = Math.floor(value / button.value);
            break;
          }
          case "replace": {
            newValue = parseInt(
              value
                .toString()
                .replace(
                  new RegExp(button.from.toString(), "g"),
                  button.to.toString(),
                ),
              10,
            );
            break;
          }
        }
        if (newValue < 10000) {
          next.add(newValue);
        }
      }
    }
    if (next.size === reachable.size) {
      break;
    }
    reachable = next;
  } while (true);
  return Array.from(reachable).reduce((a, b) => a + b, 0);
};
