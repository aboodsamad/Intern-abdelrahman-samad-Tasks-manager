import pg  from "pg";

export const pool = new pg.Pool({connectionString : process.env.DATABASE_URL});


export async function getTasks() {
  const {rows}= await pool.query("SELECT * FROM TASKS");
  return rows[0];
}

export async function getTaskById(id) {
  const {rows}= await pool.query("SELECT * FROM TASKS WHERE id = $1", [id]);
  return rows[0];
}

export async function editTask(id, title, status, priority) {
  const {rows}= await pool.query(
    "UPDATE tasks SET title = $1, status = $2, priority = $3 WHERE id = $4 RETURNING *",
    [title, status, priority, id],
  );
  return rows[0];
}

export async function addTask(title, status, priority) {
  const {rows}= await pool.query(
    "INSERT INTO TASKS (title, status, priority) VALUES ($1,$2,$3) RETURNING *",
    [title, status, priority],
  );
  return rows[0];
}

export async function deleteTask(id){
  const {rows}= await pool.query("DELETE FROM TASKS WHERE ID = ($1) RETURNING *", [id]);
  return rows[0];
}

// export const tasks = [
//   { id: 1, title: "workout", status: "todo", priority: "low" },
//   { id: 2, title: "running", status: "in-progress", priority: "medium" },
// ];
export const STATUSES = ["todo", "in-progress", "done"];
export const PRIORITIES = ["low", "medium", "high"];