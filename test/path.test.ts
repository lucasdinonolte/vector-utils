import { describe, expect, it } from 'vitest';
import { close, lineTo, moveTo } from '../src/lib/path/commands';
import { createPath } from '../src/lib/path/path';

describe('getBoundingBox', () => {
  it.each([
    [-50, -50],
    [-50, 10],
    [10, -50],
    [-20, -20],
    [10, 10],
  ])('measures a square starting at (%i, %i)', (x, y) => {
    const path = createPath([
      moveTo(x, y),
      lineTo(x + 40, y),
      lineTo(x + 40, y + 40),
      lineTo(x, y + 40),
      close(),
    ]);

    expect(path.getBoundingBox()).toStrictEqual({
      x,
      y,
      width: 40,
      height: 40,
    });
  });
});
