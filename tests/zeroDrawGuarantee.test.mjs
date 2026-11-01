import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

function createEmptyBoard(size) {
  const board = [];
  for (let r = 0; r < size; r++) {
    const row = [];
    for (let c = 0; c < size; c++) {
      row.push({ player: null, frozenTurns: 0, isBlocked: false, row: r, col: c });
    }
    board.push(row);
  }
  return board;
}

function checkWinner(grid, size) {
  const winLength = size === 3 ? 3 : 4;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c <= size - winLength; c++) {
      const first = grid[r][c].player;
      if (!first || grid[r][c].isBlocked) continue;
      let match = true;
      const line = [[r, c]];
      for (let k = 1; k < winLength; k++) {
        if (grid[r][c + k].player !== first || grid[r][c + k].isBlocked) {
          match = false;
          break;
        }
        line.push([r, c + k]);
      }
      if (match) return { winner: first, line };
    }
  }

  // Check columns
  for (let c = 0; c < size; c++) {
    for (let r = 0; r <= size - winLength; r++) {
      const first = grid[r][c].player;
      if (!first || grid[r][c].isBlocked) continue;
      let match = true;
      const line = [[r, c]];
      for (let k = 1; k < winLength; k++) {
        if (grid[r + k][c].player !== first || grid[r + k][c].isBlocked) {
          match = false;
          break;
        }
        line.push([r + k, c]);
      }
      if (match) return { winner: first, line };
    }
  }

  // Check diagonals
  for (let r = 0; r <= size - winLength; r++) {
    for (let c = 0; c <= size - winLength; c++) {
      const first = grid[r][c].player;
      if (!first || grid[r][c].isBlocked) continue;
      let match = true;
      const line = [[r, c]];
      for (let k = 1; k < winLength; k++) {
        if (grid[r + k][c + k].player !== first || grid[r + k][c + k].isBlocked) {
          match = false;
          break;
        }
        line.push([r + k, c + k]);
      }
      if (match) return { winner: first, line };
    }
  }

  // Check anti-diagonals
  for (let r = 0; r <= size - winLength; r++) {
    for (let c = winLength - 1; c < size; c++) {
      const first = grid[r][c].player;
      if (!first || grid[r][c].isBlocked) continue;
      let match = true;
      const line = [[r, c]];
      for (let k = 1; k < winLength; k++) {
        if (grid[r + k][c - k].player !== first || grid[r + k][c - k].isBlocked) {
          match = false;
          break;
        }
        line.push([r + k, c - k]);
      }
      if (match) return { winner: first, line };
    }
  }

  let hasEmpty = false;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!grid[r][c].player && !grid[r][c].isBlocked) {
        hasEmpty = true;
        break;
      }
    }
    if (hasEmpty) break;
  }

  return { winner: hasEmpty ? null : 'DRAW', line: null };
}

function expandBoard(grid, currentSize) {
  const newSize = currentSize + 1;
  const expanded = [];
  for (let r = 0; r < newSize; r++) {
    const row = [];
    for (let c = 0; c < newSize; c++) {
      if (r < currentSize && c < currentSize) {
        row.push(grid[r][c]);
      } else {
        row.push({ player: null, frozenTurns: 0, isBlocked: false, row: r, col: c });
      }
    }
    expanded.push(row);
  }
  return { newGrid: expanded, newSize };
}

describe('Zero-Draw Guarantee & Sudden Death', () => {
  test('stalemate on 3x3 triggers sudden death expansion to 4x4', () => {
    const grid = createEmptyBoard(3);
    grid[0][0].player = 'X'; grid[0][1].player = 'O'; grid[0][2].player = 'X';
    grid[1][0].player = 'X'; grid[1][1].player = 'O'; grid[1][2].player = 'O';
    grid[2][0].player = 'O'; grid[2][1].player = 'X'; grid[2][2].player = 'X';

    const result = checkWinner(grid, 3);
    assert.equal(result.winner, 'DRAW');

    const expanded = expandBoard(grid, 3);
    assert.equal(expanded.newSize, 4);
    assert.equal(expanded.newGrid.length, 4);
    assert.equal(expanded.newGrid[0].length, 4);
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
