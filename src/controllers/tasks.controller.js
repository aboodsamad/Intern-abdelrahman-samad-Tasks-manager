import * as service from "../services/tasks.service.js";
import { checkId } from "../middleware/checkTaskAttributes.js";

export async function getTasks(req, res) {
  const rows = await service.getTasks();
  return res.status(200).json(rows);
}

export async function getTaskById(req, res) {
  const id = req.id;
  const task = await service.getTaskById(id);
  if (!task) return res.status(404).json({ error: "Task Not Found" });
  return res.status(200).json(task);
}

export async function editTask(req, res) {
  const id = req.id;
  const { title, status, priority } = req.body;
  const task = await service.editTask(id, title, status, priority);
  if (!task) return res.status(404).json({ error: "task has not been found" });
  return res.status(200).json(task);
}

export async function addTask(req, res) {
  const { title, status, priority } = req.body;
  const task = await service.addTask(title, status, priority);
  if(!task) return res.status(400).json({error: "could not add the new task"})
  return res.status(201).json(task);
}

export async function delteTask(req, res) {
  const id = req.id;
  const deleted = await service.deleteTask(id);
  if (!deleted) return res.status(404).json({ error: " task not found" });
  return res.status(200).json({ message: "task has been deleted successfully " });
}
