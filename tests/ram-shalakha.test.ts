import test from "node:test";
import assert from "node:assert/strict";
import { RAM_GRID, moveRamFocus, ramReadingOrder } from "../lib/ram-shalakha";

test("the traditional chart has 225 cells and 25 choices for each reading", () => {
  assert.equal(RAM_GRID.length, 15);
  assert(RAM_GRID.every((row) => row.length === 15));
  const counts = Array(9).fill(0);
  RAM_GRID.flat().forEach((_, cell) => counts[ramReadingOrder(cell)]++);
  assert.deepEqual(counts, Array(9).fill(25));
  assert.deepEqual(
    Array.from({ length: 9 }, (_, i) => ramReadingOrder(i)),
    [1, 2, 3, 4, 0, 5, 6, 7, 8],
  );
  assert.equal(ramReadingOrder(224), 8);
  assert.throws(() => ramReadingOrder(225), RangeError);
  assert.throws(() => ramReadingOrder(-1), RangeError);
});

test("keyboard navigation keeps rows and chart boundaries intact", () => {
  assert.equal(moveRamFocus(14, "ArrowRight"), 14);
  assert.equal(moveRamFocus(15, "ArrowLeft"), 15);
  assert.equal(moveRamFocus(7, "ArrowDown"), 22);
  assert.equal(moveRamFocus(7, "ArrowUp"), 7);
  assert.equal(moveRamFocus(224, "ArrowDown"), 224);
  assert.equal(moveRamFocus(23, "Home"), 15);
  assert.equal(moveRamFocus(23, "End"), 29);
  assert.equal(moveRamFocus(23, "Home", true), 0);
  assert.equal(moveRamFocus(23, "End", true), 224);
});
