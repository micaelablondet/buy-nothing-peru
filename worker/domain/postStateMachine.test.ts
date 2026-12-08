import { describe, expect, it } from "vitest";
import {
  applyPostTransition,
  canTransition,
  type PostTransition,
} from "./postStateMachine";

describe("postStateMachine (docs/SRD.md §7.3)", () => {
  it("allows open → chosen / withdrawn / removed", () => {
    expect(applyPostTransition("open", "choose")).toEqual({
      ok: true,
      from: "open",
      to: "chosen",
      transition: "choose",
    });
    expect(applyPostTransition("open", "withdraw")).toMatchObject({ to: "withdrawn" });
    expect(canTransition("open", "remove")).toBe(true);
  });

  it("allows chosen → delivered / withdrawn / closed / removed", () => {
    expect(applyPostTransition("chosen", "deliver")).toMatchObject({ to: "delivered" });
    expect(applyPostTransition("chosen", "withdraw")).toMatchObject({ to: "withdrawn" });
    expect(applyPostTransition("chosen", "close_stale_chosen")).toMatchObject({
      to: "closed",
    });
  });

  it("rejects illegal transitions (POST-05)", () => {
    expect(applyPostTransition("delivered", "withdraw").ok).toBe(false);
    expect(applyPostTransition("expired", "choose").ok).toBe(false);
    expect(applyPostTransition("open", "deliver").ok).toBe(false);
  });

  it("has no expire transition: open posts never expire (DEC-36)", () => {
    expect(canTransition("open", "expire" as PostTransition)).toBe(false);
    expect(applyPostTransition("open", "expire" as PostTransition).ok).toBe(false);
  });

  it("legacy expired posts can only be removed by an admin", () => {
    expect(canTransition("expired", "remove")).toBe(true);
    expect(canTransition("expired", "withdraw")).toBe(false);
  });
});
