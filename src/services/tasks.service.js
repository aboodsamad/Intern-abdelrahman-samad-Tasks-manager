import * as repo from "../repo/tasks.repo.js";

export async function getTasks() {
  const tasks = await repo.getTasks();
  if (!tasks) return undefined;
  return tasks;
}

export async function getTaskById(id) {
  const task = await repo.getTaskById(id);
  if (!task) return undefined;
  return task;
}

export async function editTask(id, title, status, priority) {
  const task = await repo.editTask(id, title, status, priority);
  if (!task) return undefined;
  return task;
}

export async function addTask(title, status, priority) {
  const newTask = await repo.addTask(title, status, priority);
  if (!newTask) return undefined;
  return newTask;
}

export async function deleteTask(id) {
  const task = await repo.deleteTask(id);
  if (!task) return undefined;
  return task;
}
