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
