import db from "../config/db.js";
import { validationResult } from "express-validator";

// Add a Todo
export const addTodo = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ status: 0, message: errors.array()[0].msg });
  }

  const { title, description } = req.body;
  try {
    const [result] = await db.execute(
      "INSERT INTO todos (title, description) VALUES (?, ?)",
      [title, description]
    );
    res.json({
      status: 1,
      data: { id: result.insertId, title, description },
      message: "Todo added successfully",
    });
  } catch (error) {
    res.status(500).json({ status: 0, message: "Database error" });
  }
};

// Get all Todos
export const getTodos = async (req, res) => {
  try {
    const [todos] = await db.execute(
      "SELECT * FROM todos ORDER BY created_at DESC"
    );
    res.json({ status: 1, data: todos, message: "Todos fetched successfully" });
  } catch (error) {
    res.status(500).json({ status: 0, message: "Database error" });
  }
};

// Get a Todo by ID
export const getTodoById = async (req, res) => {
  const { id } = req.params;
  try {
    const [todos] = await db.execute("SELECT * FROM todos WHERE id = ?", [id]);
    if (todos.length === 0) {
      return res.status(404).json({ status: 0, message: "Todo not found" });
    }
    res.json({
      status: 1,
      data: todos[0],
      message: "Todo fetched successfully",
    });
  } catch (error) {
    res.status(500).json({ status: 0, message: "Database error" });
  }
};

// Delete a Todo
export const deleteTodo = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.execute("DELETE FROM todos WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ status: 0, message: "Todo not found" });
    }
    res.json({ status: 1, message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ status: 0, message: "Database error" });
  }
};
