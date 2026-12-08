-- DEC-36: posts never expire. Clear expires_at on every open post so nothing
-- reads it as a deadline. Posts already marked `expired` stay as they are.
UPDATE posts SET expires_at = NULL WHERE status = 'open';
