import { it, expect } from "vitest";

import { calculateHierarchicalLayout as layout } from "../../frontend/src/components/topology/layout/hierarchicalLayout.js";
it("respects zero coordinates and leaves other nodes in place", () => {
  const data = { devices: [{ id: 7 }, { id: 8 }] };
  const before = layout(data);
  const moved = layout(data, { 7: { x: 0, y: 20 } });
  expect(moved.nodes.find((n) => n.id === 7)).toMatchObject({ x: 0, y: 20 });
  expect(moved.nodes.find((n) => n.id === 8)).toEqual(
    before.nodes.find((n) => n.id === 8)
  );
  expect(layout(data)).toEqual(before);
});
