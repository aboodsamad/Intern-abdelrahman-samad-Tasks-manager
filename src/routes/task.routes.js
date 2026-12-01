import express, { Router } from "express";
import { getTasks, getTaskById,editTask, addTask,delteTask } from "../controllers/tasks.controller.js";
import { checkAtt, checkId } from "../middleware/checkTaskAttributes.js";

const router = express.Router();

router.get("/", getTasks);
router.get("/:id",checkId, getTaskById);
router.put("/:id",checkId, checkAtt,editTask);
router.post("/", checkAtt, addTask);
router.delete("/:id", checkId, delteTask)


export default router;
