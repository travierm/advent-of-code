import assert from "node:assert";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (name: string) =>
  readFileSync(join(import.meta.dirname, name), "utf8").trim();

const examples: [string, number][] = [
  ["roygbv", 11],
  ["vbgyor", 30],
  ["vvvvvv", 35],
];

// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
function solve(input: string): number {
  const timeline = "roygbv";
  let currentPosition = 0;

  const findDistanceToChar = (char: string) => {
    let currentChar = timeline.charAt(currentPosition);
    let distance = 0;

    // troubleshoot next char being the same one we're on to avoid immedite return
    if (currentChar === char && currentPosition === timeline.length) {
      currentPosition = 0;
    } else if (currentChar === char) {
      currentPosition++;
      distance++;
    }

    while (true) {
      if (currentPosition === timeline.length) {
        currentPosition = 0;
      }

      const loopChar = timeline.charAt(currentPosition);
      if (loopChar === char) {
        return distance;
      }

      currentPosition++;
      distance++
    }
  };

  return input.split('').reduce((accumulator, char) => {
    return accumulator + findDistanceToChar(char)
  }, 0)
}

examples.forEach((example) => {
  assert.equal(solve(example[0]),example[1])
})

assert.equal(solve(read('input_1.txt')), 3743)
