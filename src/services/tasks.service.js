import { tasks } from "../repo/tasks.js";
import * as repo from "../repo/tasks.js";


export const getTasks = () => repo.getTasks();

export async function getTaskById(id) {
  const task = await repo.getTaskById(id);
  if (!task) throw new AppError("Task not found", 404);
  return task;
}

export async function editTask(id, title, status, priority) {
  const task = await repo.editTask(id, title, status, priority);
  if(!task) return undefined; 
  return task;
}

export async function addTask(title, status, priority) {
  const newTask = await repo.addTask(title, status, priority);
  if (!newTask) return undefined;
  return newTask;
}

export function deleteTask(id){
  const index = tasks.findIndex(p => p.id === id);
  if(index === -1) return undefined;
  return tasks.splice(index, 1);
}