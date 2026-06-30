const todoModel = require("../models/todoModel");
const AppError = require("../utils/AppError");

const getAllTodos = async (req, res, next) => {
    try {
        const todos = await todoModel.getAllTodos(req.user.id);
        res.json(todos);
    } catch (err) {
        next(err);
    }
};

const getTodoById = async (req, res, next) => {
    try {
        const todo = await todoModel.getTodoById(req.params.id, req.user.id);
        if (!todo) return next(new AppError("Todo not found", 404));
        res.json(todo);
    } catch (err) {
        next(err);
    }
};

const createTodo = async (req, res, next) => {
    try {
        const { title } = req.body;
        const todo = await todoModel.createTodo(title, req.user.id);
        res.status(201).json(todo);
    } catch (err) {
        next(err);
    }
};

const updateTodo = async (req, res, next) => {
    try {
        const { title, completed } = req.body;
        const todo = await todoModel.updateTodo(
            req.params.id,
            title,
            completed,
            req.user.id,
        );
        if (!todo) return next(new AppError("Todo not found", 404));
        res.json(todo);
    } catch (err) {
        next(err);
    }
};

const deleteTodo = async (req, res, next) => {
    try {
        const todo = await todoModel.deleteTodo(req.params.id, req.user.id);
        if (!todo) return next(new AppError("Todo not found", 404));
        res.json({ message: "Todo deleted successfully", todo });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getAllTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
};
