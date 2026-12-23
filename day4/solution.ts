import assert from "node:assert";

const compare = (a: string, b: string): boolean => {
  if (a === "?") return true;
  if (b === "?") return true;
  return a === b;
};

const tryMatchWithLenght = (barcode: string[], l: number) => {
  for (let x = 0; x < l; x++) {
    let value = barcode[x];
    for (let j = x; j < barcode.length; j += l) {
      if (!compare(barcode[j], value)) {
        return false;
      } else if (value === "?") {
        value = barcode[j];
      }
    }
  }
  return true;
};

export const part1 = (input: string): number => {
  let total = 0;
  for (const barcodeStr of input.split("\n")) {
    const barcode = barcodeStr.split("");
    for (let i = 1; i <= barcode.length; i++) {
      if (tryMatchWithLenght(barcode, i)) {
        total += i;
        break;
      }
    }
  }
  return total;
};

export const part2 = (input: string): number => {
  const barcode = input.split("\n").join("").split("");
  for (let i = 1; i <= barcode.length; i++) {
    if (tryMatchWithLenght(barcode, i)) {
      return i;
    }
  }
  return barcode.length;
};
