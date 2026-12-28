import assert from "node:assert/strict";
import { test } from "node:test";
import { getBoxLayout } from "./boxLayout.js";

test("상자 12개를 2줄로 바닥 중앙에 배치한다", () => {
  const { positions, floorWidth, floorLength } = getBoxLayout({ boxCount: 12, rowCount: 2, boxSize: 6 });
  assert.deepEqual([floorWidth, floorLength], [50, 24]);
  assert.deepEqual(positions[0], [-20, 7]);
  assert.deepEqual(positions[11], [20, -7]);
});

test("줄 수로 나누어떨어지지 않아도 모든 상자를 바닥 안에 배치한다", () => {
  const { positions, floorWidth, floorLength } = getBoxLayout({ boxCount: 7, rowCount: 2, boxSize: 6 });
  assert.equal(positions.length, 7);
  for (const [x, z] of positions) {
    assert.ok(Math.abs(x) + 3 <= floorWidth / 2);
    assert.ok(Math.abs(z) + 3 <= floorLength / 2);
  }
});

test("상자가 지정한 줄 수를 채우지 못하면 채운 줄만 바닥 중앙에 배치한다", () => {
  const { positions, floorLength } = getBoxLayout({ boxCount: 4, rowCount: 3, boxSize: 6 });
  assert.equal(floorLength, 24);
  assert.deepEqual(positions, [[-4, 7], [4, 7], [-4, -7], [4, -7]]);
});
