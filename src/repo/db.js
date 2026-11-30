import pg  from "pg";

export const pool = new pg.Pool({connectionString : process.env.DATABASE_URL});

export async function insert(title, status, priority) {
  const result = await pool.query(
    "INSERT INTO tasks (title, status, priority) VALUES ($1, $2, $3) RETURNING *",
    [title, status, priority]
  );
  return result.rows[0];
}