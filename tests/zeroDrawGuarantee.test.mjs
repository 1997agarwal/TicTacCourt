import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { checkWinner, createEmptyBoard, MAX_BOARD_SIZE } from '../src/engine/gameRules.ts';
import { applyMutation } from '../src/engine/mutations.ts';

// These tests exercise the shipped engine (src/engine), not local copies.
function fullStalemate3x3() {
  const grid = createEmptyBoard(3);
  grid[0][0].player = 'X'; grid[0][1].player = 'O'; grid[0][2].player = 'X';
  grid[1][0].player = 'X'; grid[1][1].player = 'O'; grid[1][2].player = 'O';
  grid[2][0].player = 'O'; grid[2][1].player = 'X'; grid[2][2].player = 'X';
  return grid;
}

describe('Zero-Draw Guarantee & Sudden Death (shipped engine)', () => {
  test('a full 3x3 board with no line is a DRAW, the trigger for sudden death', () => {
    assert.equal(checkWinner(fullStalemate3x3(), 3).winner, 'DRAW');
  });

  test('the EXPAND mutation grows a stalemated board to 4x4 and keeps existing pieces', () => {
    const result = applyMutation(fullStalemate3x3(), { type: 'EXPAND' }, 3);
    assert.equal(result.newSize, 4);
    assert.equal(result.newGrid.length, 4);
    assert.equal(result.newGrid[0].length, 4);
    assert.equal(result.newGrid[0][0].player, 'X');
    assert.equal(result.newGrid[2][2].player, 'X');
  });

  test('expansion stops at the maximum board size', () => {
    const grid = createEmptyBoard(MAX_BOARD_SIZE);
    const result = applyMutation(grid, { type: 'EXPAND' }, MAX_BOARD_SIZE);
    assert.equal(result.newSize, MAX_BOARD_SIZE);
  });

  test('winning line on 4x4 is decisively detected', () => {
    const grid = createEmptyBoard(4);
    grid[0][0].player = 'X';
    grid[0][1].player = 'X';
    grid[0][2].player = 'X';
    grid[0][3].player = 'X';
    const result = checkWinner(grid, 4);
    assert.equal(result.winner, 'X');
    assert.deepEqual(result.line, [[0, 0], [0, 1], [0, 2], [0, 3]]);
  });
});
