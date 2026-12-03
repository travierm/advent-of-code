/**
 * In this list, the three most common IDs are 76, 57, and 43. Surely, these are the IDs for the gizmos, contraptions, and apparatuses! (Multiplying these IDs together gives 186276.)
 * Analyze your list of IDs. What do you get if you multiply together the three IDs which appear most often?
 */

import assert from "node:assert";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (name: string) =>
  readFileSync(join(import.meta.dirname, "inputs", name), "utf8");

function solve(input: string, sortOrder: 'desc'|'asc' = 'desc') {
  const grouped = new Map<number, number>();

  input
    .trim()
    .split("\n")
    .map(Number)
    .forEach((num) => {
      const result = grouped.get(num);
      if (!result) {
        grouped.set(num, 1);
      } else {
        grouped.set(num, result + 1);
      }
    });

  return Array.from(grouped)
    .toSorted((a, b) => {
      if (sortOrder === 'desc') {
         return b[1] - a[1];
      } else {
         return a[1] - b[1];
      }
    })
    .slice(0, 3)
    .reduce((product, [id]) => product * id, 1);
}

assert.equal(solve(read("day1_example.txt"), 'desc'), 186276);
assert.equal(solve(read("day1_input.txt"), 'desc'), 114404778);
assert.equal(solve(read("day1_input.txt"), 'asc'), 301848182);
