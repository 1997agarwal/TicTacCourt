import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { checkWinner, createEmptyBoard, isFinalDraw, MAX_BOARD_SIZE } from '../src/engine/gameRules.ts';

// Fill every cell with a pattern that has no 4-in-a-row horizontally, vertically or diagonally.
// Pairs of columns share a symbol and the symbol alternates by row, so runs never exceed 2.
function fullBoardWithoutLine(size) {
  const grid = createEmptyBoard(size);
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      grid[r][c].player = (r + Math.floor(c / 2)) % 2 === 0 ? 'X' : 'O';
    }
  }
  return grid;
}

describe('Draw at the board-size cap', () => {
  test('cap constant is 8 and isFinalDraw only triggers at or above it', () => {
    assert.equal(MAX_BOARD_SIZE, 8);
    assert.equal(isFinalDraw(3), false);
    assert.equal(isFinalDraw(7), false);
    assert.equal(isFinalDraw(8), true);
  });

  test('a full 8x8 board with no winning line is a DRAW', () => {
    const grid = fullBoardWithoutLine(8);
    const result = checkWinner(grid, 8);
    assert.equal(result.winner, 'DRAW');
    assert.equal(result.line, null);
    assert.equal(isFinalDraw(8), true, 'App must end the match here instead of expanding');
  });

  test('a full 7x7 board with no winning line is a DRAW that still expands (not final)', () => {
    const grid = fullBoardWithoutLine(7);
    const result = checkWinner(grid, 7);
    assert.equal(result.winner, 'DRAW');
    assert.equal(isFinalDraw(7), false);
  });

  test('a winning line on a full 8x8 board is a win, not a draw', () => {
    const grid = fullBoardWithoutLine(8);
    grid[0][0].player = 'X';
    grid[0][1].player = 'X';
    grid[0][2].player = 'X';
    grid[0][3].player = 'X';
    const result = checkWinner(grid, 8);
    assert.equal(result.winner, 'X');
  });
});
