// @vitest-environment jsdom
import { renderHook, act } from "@testing-library/react";
import { it, expect } from "vitest";

import { useViewport } from "../../frontend/src/components/topology/hooks/useViewport.js";
it("clamps zoom and resets the pan offset", () => {
  const { result, unmount } = renderHook(useViewport);
  for (const [action, expected] of [
    ["handleZoomIn", 2],
    ["handleZoomOut", 0.5],
  ]) {
    act(() => {
      for (let k = 0; k < 20; k++) result.current.actions[action]();
    });
    expect(result.current.state.zoom).toBe(expected);
  }
  act(() => result.current.actions.setPan({ x: 5, y: 10 }));
  act(() => result.current.actions.handleResetZoom());
  expect(result.current.state).toMatchObject({ zoom: 1, pan: { x: 0, y: 0 } });
  unmount();
});
