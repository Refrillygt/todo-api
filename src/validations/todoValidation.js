const Joi = require("joi");

const createTodoSchema = Joi.object({
    title: Joi.string().min(3).max(255).required().messages({
        "string.empty": "Title cannot be empty",
        "string.min": "Title must be at least 3 characters",
        "string.max": "Title cannot exceed 255 characters",
        "any.required": "Title is required",
    }),
});

const updateTodoSchema = Joi.object({
    title: Joi.string().min(3).max(255).required().messages({
        "string.empty": "Title cannot be empty",
        "string.min": "Title must be at least 3 characters",
        "string.max": "Title cannot exceed 255 characters",
        "any.required": "Title is required",
    }),
    completed: Joi.boolean().required().messages({
        "any.required": "Completed is required",
        "boolean.base": "Completed must be true or false",
    }),
});

module.exports = { createTodoSchema, updateTodoSchema };
