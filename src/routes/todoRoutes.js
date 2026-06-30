const express = require("express");
const router = express.Router();
const todoController = require("../controllers/todoController");
const validate = require("../middlewares/validate");
const authenticate = require("../middlewares/auth");
const {
    createTodoSchema,
    updateTodoSchema,
} = require("../validations/todoValidation");

router.use(authenticate);

router.get("/", todoController.getAllTodos);
router.get("/:id", todoController.getTodoById);
router.post("/", validate(createTodoSchema), todoController.createTodo);
router.put("/:id", validate(updateTodoSchema), todoController.updateTodo);
router.delete("/:id", todoController.deleteTodo);

module.exports = router;
