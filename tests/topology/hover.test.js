// @vitest-environment jsdom
import { renderHook, act } from "@testing-library/react";
import { it, expect } from "vitest";

import { useTopologyInteraction } from "../../frontend/src/components/topology/hooks/useTopologyInteraction.js";
it("positions the tooltip relative to the canvas and clears it on leave", () => {
  const svgRef = { current: { getBoundingClientRect: () => ({ left: 10, top: 25 }) } };
  const { result, unmount } = renderHook(() =>
    useTopologyInteraction({ svgRef, viewportState: {} })
  );
  act(() =>
    result.current.actions.handleNodeMouseEnter({ clientX: 50, clientY: 60 }, { id: 7 })
  );
  expect(result.current.state.tooltipPos).toEqual({ x: 55, y: 50 });
  expect(result.current.state.hoveredNode.id).toBe(7);
  act(() => result.current.actions.handleNodeMouseLeave());
  expect(result.current.state.hoveredNode).toBeNull();
  unmount();
});
