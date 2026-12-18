import { it, expect } from "vitest";

import { calculateHierarchicalLayout as layout } from "../../frontend/src/components/topology/layout/hierarchicalLayout.js";
it("places gateway, switch and endpoint in the correct hierarchy", () => {
  const { nodes, links } = layout({
    devices: [
      { id: 1, device_type: "Router" },
      { id: 2, device_type: "Switch" },
      { id: 3, device_type: "Laptop" },
    ],
  });
  expect(nodes.map((n) => n.level)).toEqual([0, 1, 2, 3]);
  expect(links.map((l) => [l.source, l.target])).toEqual([
    ["internet_wan", 1],
    [1, 2],
    [2, 3],
  ]);
});
it("handles missing topology", () =>
  expect(layout(null)).toEqual({ nodes: [], links: [] }));
