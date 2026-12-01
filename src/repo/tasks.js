export const tasks = [
  { id: 1, title: "workout", status: "todo", priority: "low" },
  { id: 2, title: "running", status: "in-progress", priority: "medium" },
];
export const STATUSES = ["todo", "in-progress", "done"];
export const PRIORITIES = ["low", "medium", "high"];

import { pool } from "../repo/db.js";

export async function getTasks() {
  const result = await pool.query("SELECT * FROM TASKS");
  return result.rows;
}

export async function getTaskById(id) {
  const result = await pool.query("SELECT * FROM TASKS WHERE id = $1", [id]);
  return result.rows;
}

export async function editTask(id, title, status, priority) {
  const task = await pool.query(
    "UPDATE tasks SET title = $1, status = $2, priority = $3 WHERE id = $4 RETURNING *",
    [title, status, priority, id],
  );
  return task.rows;
}

export async function addTask(title, status, priority) {
  const task = await pool.query(
    "INSERT INTO TASKS (title, status, priority) VALUES ($1,$2,$3) RETURNING *",
    [title, status, priority],
  );
  return task.rows;
}
