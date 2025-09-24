import express from "express";
import {
  addTodo,
  getTodos,
  getTodoById,
  deleteTodo,
} from "../controllers/todosController.js";
import { todoValidationRules } from "../utils/validation.js";

const router = express.Router();

// Add a Todo
router.post("/todos", todoValidationRules, addTodo);

// Get all Todos
router.get("/todos", getTodos);

// Get a Todo by ID
router.get("/todos/:id", getTodoById);

// Delete a Todo
router.delete("/todos/:id", deleteTodo);

export default router;
