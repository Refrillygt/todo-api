const pool = require("../config/db");

const getAllTodos = async (userId) => {
    const result = await pool.query(
        "SELECT * FROM todos WHERE user_id = $1 ORDER BY id ASC",
        [userId],
    );
    return result.rows;
};

const getTodoById = async (id, userId) => {
    const result = await pool.query(
        "SELECT * FROM todos WHERE id = $1 AND user_id = $2",
        [id, userId],
    );
    return result.rows[0];
};

const createTodo = async (title, userId) => {
    const result = await pool.query(
        "INSERT INTO todos (title, user_id) VALUES ($1, $2) RETURNING *",
        [title, userId],
    );
    return result.rows[0];
};

const updateTodo = async (id, title, completed, userId) => {
    const result = await pool.query(
        "UPDATE todos SET title = $1, completed = $2 WHERE id = $3 AND user_id = $4 RETURNING *",
        [title, completed, id, userId],
    );
    return result.rows[0];
};

const deleteTodo = async (id, userId) => {
    const result = await pool.query(
        "DELETE FROM todos WHERE id = $1 AND user_id = $2 RETURNING *",
        [id, userId],
    );
    return result.rows[0];
};

module.exports = {
    getAllTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
};
