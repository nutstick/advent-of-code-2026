import fs from "fs/promises";

async function run() {
  const args = process.argv.slice(2);
  const day = args[0];
  const part = args[1];

  if (!day || !part) {
    console.error("Usage: bun index.ts <day> <part>");
    process.exit(1);
  }

  const modulePath = `./day${day}/solution.ts`;
  const inputPath = `./day${day}/input.txt`;

  try {
    const { part1, part2 } = await import(modulePath);
    const input = await fs.readFile(inputPath, "utf-8");
    if (part === "1") {
      console.log(await part1(input));
    } else if (part === "2") {
      console.log(await part2(input));
    } else {
      console.error("Invalid part. Please specify either '1' or '2'.");
      process.exit(1);
    }
  } catch (error) {
    console.error("Error occurred while running the solution:", error);
    process.exit(1);
  }
}

await run();
