import pg  from "pg";

export const pool = new pg.Pool({ConnectionString : process.env.DATABASE_URL});
