import { body } from "express-validator";

export const todoValidationRules = [
  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 100 })
    .withMessage("Title must be less than 100 characters"),
  body("description")
    .notEmpty()
    .withMessage("Description is required")
    .isLength({ max: 100 })
    .withMessage("Description must be less than 100 characters"),
];
