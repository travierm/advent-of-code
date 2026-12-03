import assert from "node:assert";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (name: string) =>
  readFileSync(join(import.meta.dirname, name), "utf8");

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
    console.log('finding', char)
    let currentChar = timeline.charAt(currentPosition);

    // troubleshoot next char being the same one we're on to avoid immedite return
    if (currentChar === char && currentPosition === timeline.length) {
      currentPosition = 0;
    } else if (currentChar === char) {
      currentPosition++;
    }

    let distance = 0;
    while (true) {

      if (currentPosition === timeline.length) {
        currentPosition = 0;
      }

      const loopChar = timeline.charAt(currentPosition);
      console.log(loopChar, distance)
      if (loopChar === char) {
        console.log('returning distance', distance, 'current char', loopChar)
        return distance;
      }

      currentPosition++;
      distance++
      // console.log('distance', distance)
      // console.log('loop char', loopChar)
    }
  };

  return input.split('').reduce((accumulator, char) => {
    return accumulator + findDistanceToChar(char)
  }, 0)
}

console.log(examples[0])
console.log(solve(examples[0][0]));
console.log('done')

// examples.forEach((example) => {
//   assert.equal(solve(example[0]),example[1])
// })
