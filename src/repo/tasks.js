export const tasks = [
  { id: 1, title: "workout", status: "todo", priority: "low" },
  { id: 2, title: "running", status: "in-progress", priority: "medium" },
];
export const STATUSES = ["todo", "in-progress", "done"];
export const PRIORITIES = ["low", "medium", "high"];


import {pool} from "../repo/db.js";


export async function findAll() {
  const result = await pool.query("SELECT * FROM TASKS");
  console.log(result.rows);
  return result.rows;
}