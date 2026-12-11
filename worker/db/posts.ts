import { DEFAULT_POST_CATEGORY } from "../domain/categories";
import {
  applyPostTransition,
  type PostStatus,
} from "../domain/postStateMachine";

export type PostRow = {
  id: string;
  author_id: string;
  type: "regalo" | "pido";
  status: PostStatus;
  title: string;
  description: string;
  category: string | null;
  district_id: string;
  neighborhood_id: string | null;
  created_at: string;
  /** Always NULL since DEC-36 (posts never expire). Column kept for old rows. */
  expires_at: string | null;
  chosen_response_id: string | null;
  chosen_at: string | null;
  delivered_at: string | null;
  withdrawn_at: string | null;
  received_confirmed_at: string | null;
  disc_answer: string | null;
  author_display_name: string | null;
  author_first_name: string;
  district_name: string;
  neighborhood_name: string | null;
};

const POST_SELECT = `SELECT p.id, p.author_id, p.type, p.status, p.title, p.description, p.category,
              p.district_id, p.neighborhood_id, p.created_at, p.expires_at, p.chosen_response_id, p.chosen_at,
              p.delivered_at, p.withdrawn_at, p.received_confirmed_at, p.disc_answer,
              u.display_name AS author_display_name, u.first_name AS author_first_name,
              d.name AS district_name,
              n.name AS neighborhood_name
       FROM posts p
       JOIN users u ON u.id = p.author_id
       JOIN districts d ON d.id = p.district_id
       LEFT JOIN neighborhoods n ON n.id = p.neighborhood_id`;

export type PhotoRow = {
  id: string;
  post_id: string;
  r2_key: string;
  position: number;
};

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 500;

export function validatePostInput(input: {
  type: string;
  title: string;
  description: string;
  photoCount: number;
}): { ok: true } | { ok: false; message: string } {
  if (input.type !== "regalo" && input.type !== "pido") {
    return { ok: false, message: "Tipo de publicación inválido." };
  }
  const title = input.title.trim();
  const description = input.description.trim();
  if (!title || title.length > TITLE_MAX) {
    return {
      ok: false,
      message: `El título es obligatorio (máx. ${TITLE_MAX} caracteres).`,
    };
  }
  if (!description || description.length > DESCRIPTION_MAX) {
    return {
      ok: false,
      message: `La descripción es obligatoria (máx. ${DESCRIPTION_MAX} caracteres).`,
    };
  }
  if (input.type === "regalo" && (input.photoCount < 1 || input.photoCount > 3)) {
    return { ok: false, message: "Una donación necesita de 1 a 3 fotos." };
  }
  if (input.type === "pido" && input.photoCount > 1) {
    return { ok: false, message: "Un pedido admite como máximo 1 foto." };
  }
  return { ok: true };
}

export async function createPost(
  db: D1Database,
  input: {
    id: string;
    authorId: string;
    type: "regalo" | "pido";
    title: string;
    description: string;
    districtId: string;
    neighborhoodId: string | null;
    photos: { id: string; r2Key: string; position: number }[];
    nowIso: string;
  },
): Promise<PostRow> {
  // DEC-36: posts never expire. An open post leaves the feed only when the
  // owner chooses someone, withdraws it, or an admin removes it.
  const statements = [
    db
      .prepare(
        `INSERT INTO posts (
           id, author_id, type, status, title, description, category, district_id,
           neighborhood_id, created_at, expires_at, chosen_response_id, delivered_at,
           withdrawn_at, chosen_at
         ) VALUES (?, ?, ?, 'open', ?, ?, ?, ?, ?, ?, NULL, NULL, NULL, NULL, NULL)`,
      )
      .bind(
        input.id,
        input.authorId,
        input.type,
        input.title.trim(),
        input.description.trim(),
        DEFAULT_POST_CATEGORY,
        input.districtId,
        input.neighborhoodId,
        input.nowIso,
      ),
    ...input.photos.map((photo) =>
      db
        .prepare(
          `INSERT INTO post_photos (id, post_id, r2_key, position, created_at)
           VALUES (?, ?, ?, ?, ?)`,
        )
        .bind(photo.id, input.id, photo.r2Key, photo.position, input.nowIso),
    ),
  ];
  await db.batch(statements);
  const row = await findPostById(db, input.id);
  if (!row) {
    throw new Error("post_create_failed");
  }
  return row;
}

export async function findPostById(
  db: D1Database,
  id: string,
): Promise<PostRow | null> {
  return db
    .prepare(`${POST_SELECT} WHERE p.id = ?`)
    .bind(id)
    .first<PostRow>();
}

export async function listFeed(
  db: D1Database,
  input: {
    type: "regalo" | "pido";
    districtId: string;
    limit: number;
  },
): Promise<PostRow[]> {
  const limit = Math.min(Math.max(input.limit, 1), 100);
  const rows = await db
    .prepare(
      `${POST_SELECT}
       WHERE p.status = 'open' AND p.type = ? AND p.district_id = ?
       ORDER BY p.created_at DESC
       LIMIT ?`,
    )
    .bind(input.type, input.districtId, limit)
    .all<PostRow>();
  return rows.results ?? [];
}

/** SRCH-01: substring search over open posts in a district (title + description). */
export async function searchPosts(
  db: D1Database,
  input: {
    districtId: string;
    query: string;
    limit: number;
  },
): Promise<PostRow[]> {
  const q = input.query.trim();
  if (!q) {
    return [];
  }
  const limit = Math.min(Math.max(input.limit, 1), 50);
  const pattern = `%${q.replace(/[%_]/g, "")}%`;
  const rows = await db
    .prepare(
      `${POST_SELECT}
       WHERE p.status = 'open' AND p.district_id = ?
         AND (
           p.title LIKE ? COLLATE NOCASE
           OR p.description LIKE ? COLLATE NOCASE
         )
       ORDER BY p.created_at DESC
       LIMIT ?`,
    )
    .bind(input.districtId, pattern, pattern, limit)
    .all<PostRow>();
  return rows.results ?? [];
}

export async function listMyPosts(
  db: D1Database,
  authorId: string,
): Promise<PostRow[]> {
  const rows = await db
    .prepare(
      `${POST_SELECT}
       WHERE p.author_id = ?
       ORDER BY p.created_at DESC`,
    )
    .bind(authorId)
    .all<PostRow>();
  return rows.results ?? [];
}

export async function listPhotosForPost(
  db: D1Database,
  postId: string,
): Promise<PhotoRow[]> {
  const rows = await db
    .prepare(
      `SELECT id, post_id, r2_key, position FROM post_photos
       WHERE post_id = ? ORDER BY position ASC`,
    )
    .bind(postId)
    .all<PhotoRow>();
  return rows.results ?? [];
}

export async function listCoverPhotos(
  db: D1Database,
  postIds: string[],
): Promise<Map<string, PhotoRow>> {
  const map = new Map<string, PhotoRow>();
  if (postIds.length === 0) {
    return map;
  }
  const placeholders = postIds.map(() => "?").join(",");
  const rows = await db
    .prepare(
      `SELECT id, post_id, r2_key, position FROM post_photos
       WHERE post_id IN (${placeholders}) AND position = 1`,
    )
    .bind(...postIds)
    .all<PhotoRow>();
  for (const row of rows.results ?? []) {
    map.set(row.post_id, row);
  }
  return map;
}

export async function withdrawPost(
  db: D1Database,
  postId: string,
  actorId: string,
  nowIso: string,
): Promise<
  | { ok: true; post: PostRow }
  | { ok: false; error: "not_found" | "forbidden" | "illegal_transition" }
> {
  const post = await findPostById(db, postId);
  if (!post) {
    return { ok: false, error: "not_found" };
  }
  if (post.author_id !== actorId) {
    return { ok: false, error: "forbidden" };
  }
  const next = applyPostTransition(post.status, "withdraw");
  if (!next.ok) {
    return { ok: false, error: "illegal_transition" };
  }
  await db.batch([
    db
      .prepare(
        `UPDATE posts SET status = ?, withdrawn_at = ? WHERE id = ?`,
      )
      .bind(next.to, nowIso, postId),
    db
      .prepare(
        `UPDATE responses SET status = 'not_chosen'
         WHERE post_id = ? AND status = 'active'`,
      )
      .bind(postId),
  ]);
  const updated = await findPostById(db, postId);
  if (!updated) {
    return { ok: false, error: "not_found" };
  }
  return { ok: true, post: updated };
}

/**
 * POST-09: the owner reopens an expired post (DEC-37). It goes back to `open`
 * with no expiry date. Active responses on it were never closed, so the people
 * who were interested are still there for the owner to choose from.
 */
export async function reopenPost(
  db: D1Database,
  postId: string,
  actorId: string,
): Promise<
  | { ok: true; post: PostRow }
  | { ok: false; error: "not_found" | "forbidden" | "illegal_transition" }
> {
  const post = await findPostById(db, postId);
  if (!post) {
    return { ok: false, error: "not_found" };
  }
  if (post.author_id !== actorId) {
    return { ok: false, error: "forbidden" };
  }
  const next = applyPostTransition(post.status, "reopen");
  if (!next.ok) {
    return { ok: false, error: "illegal_transition" };
  }
  await db
    .prepare(
      `UPDATE posts SET status = ?, expires_at = NULL
       WHERE id = ? AND status = ?`,
    )
    .bind(next.to, postId, post.status)
    .run();
  const updated = await findPostById(db, postId);
  if (!updated) {
    return { ok: false, error: "not_found" };
  }
  return { ok: true, post: updated };
}

/** SAFE-03: admin remove via postStateMachine only. */
export async function removePost(
  db: D1Database,
  postId: string,
): Promise<
  | { ok: true; post: PostRow }
  | { ok: false; error: "not_found" | "illegal_transition" }
> {
  const post = await findPostById(db, postId);
  if (!post) {
    return { ok: false, error: "not_found" };
  }
  const next = applyPostTransition(post.status, "remove");
  if (!next.ok) {
    return { ok: false, error: "illegal_transition" };
  }
  await db
    .prepare(`UPDATE posts SET status = ? WHERE id = ?`)
    .bind(next.to, postId)
    .run();
  const updated = await findPostById(db, postId);
  if (!updated) {
    return { ok: false, error: "not_found" };
  }
  return { ok: true, post: updated };
}

export async function setDiscAnswer(
  db: D1Database,
  postId: string,
  answer: string,
): Promise<
  | { ok: true; post: PostRow }
  | { ok: false; error: "not_found" | "not_delivered" }
> {
  const post = await findPostById(db, postId);
  if (!post) {
    return { ok: false, error: "not_found" };
  }
  if (post.status !== "delivered") {
    return { ok: false, error: "not_delivered" };
  }
  await db
    .prepare(`UPDATE posts SET disc_answer = ? WHERE id = ?`)
    .bind(answer, postId)
    .run();
  const updated = await findPostById(db, postId);
  if (!updated) {
    return { ok: false, error: "not_found" };
  }
  return { ok: true, post: updated };
}

export function publicAuthorName(row: PostRow): string {
  return (row.author_display_name?.trim() || row.author_first_name).trim();
}
