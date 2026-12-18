// @vitest-environment jsdom
import { renderHook, act } from "@testing-library/react";
import { it, expect } from "vitest";

import { useTopologySelection } from "../../frontend/src/components/topology/hooks/useTopologySelection.js";
it("clears selection without losing the active passport", () => {
  const { result, unmount } = renderHook(useTopologySelection);
  act(() => {
    result.current.setActivePassportId(4);
    result.current.handleSelectNode({ id: 4 });
  });
  expect(result.current.selectedNode.id).toBe(4);
  act(() => result.current.handleClearSelection());
  expect(result.current.selectedNode).toBeNull();
  expect(result.current.activePassportId).toBe(4);
  unmount();
});
