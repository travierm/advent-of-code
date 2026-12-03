import assert from "node:assert";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (name: string) =>
  readFileSync(join(import.meta.dirname, "inputs", name), "utf8").trim();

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

assert.equal(solve(read('day2_input.txt')), 3743)

const weights: Record<string, number> = {
    r: 6,
    v: 5,
    b: 4,
    g: 3,
    y: 2,
    o: 1
}
const input = read('day2_input.txt').split('').sort((a, b) => {
  return weights[b] - weights[a]
}).join("")

assert.equal(solve(input), 6241)
