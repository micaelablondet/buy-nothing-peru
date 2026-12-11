/** Post status transitions — docs/SRD.md §7.3. Only this module decides legality. */

export type PostStatus =
  | "open"
  | "chosen"
  | "delivered"
  | "withdrawn"
  /** Legacy (DEC-36): no longer produced; posts made before DEC-36 may still have it. The owner can reopen it (POST-09). */
  | "expired"
  | "removed"
  | "closed";

export type PostTransition =
  | "choose"
  | "deliver"
  | "withdraw"
  | "reopen"
  | "remove"
  | "close_stale_chosen";

const ALLOWED: Record<PostTransition, ReadonlyArray<PostStatus>> = {
  choose: ["open"],
  deliver: ["chosen"],
  withdraw: ["open", "chosen"],
  reopen: ["expired"],
  remove: ["open", "chosen", "delivered", "withdrawn", "expired", "closed"],
  close_stale_chosen: ["chosen"],
};

const RESULT: Record<PostTransition, PostStatus> = {
  choose: "chosen",
  deliver: "delivered",
  withdraw: "withdrawn",
  reopen: "open",
  remove: "removed",
  close_stale_chosen: "closed",
};

export type TransitionResult =
  | { ok: true; from: PostStatus; to: PostStatus; transition: PostTransition }
  | { ok: false; error: "illegal_transition"; from: PostStatus; transition: PostTransition };

export function canTransition(
  from: PostStatus,
  transition: PostTransition,
): boolean {
  // Unknown transition names (e.g. the retired "expire", DEC-36) are illegal.
  return ALLOWED[transition]?.includes(from) ?? false;
}

export function applyPostTransition(
  from: PostStatus,
  transition: PostTransition,
): TransitionResult {
  if (!canTransition(from, transition)) {
    return { ok: false, error: "illegal_transition", from, transition };
  }
  return {
    ok: true,
    from,
    to: RESULT[transition],
    transition,
  };
}
