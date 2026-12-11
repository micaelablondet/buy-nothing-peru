-- DEC-37 / POST-09: one-time reopen of posts that expired under the old 7-day
-- rule. Same result as the owner tapping `Volver a publicar` (expired → open is
-- a legal transition in postStateMachine). Active responses were never closed
-- by expiry, so interested people come back with the post.
--
-- Skip a post when the same owner later posted the same title again (any
-- status): the item was reposted, and reopening would show it twice.
UPDATE posts
SET status = 'open', expires_at = NULL
WHERE status = 'expired'
  AND NOT EXISTS (
    SELECT 1 FROM posts AS newer
    WHERE newer.author_id = posts.author_id
      AND newer.id <> posts.id
      AND newer.created_at > posts.created_at
      AND lower(trim(newer.title)) = lower(trim(posts.title))
  );
