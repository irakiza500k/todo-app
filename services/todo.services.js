import db from "../config/db.config.js";

export const getAllTodos = async () => {
    const [rows] = await db.query("SELECT * FROM todos ORDER BY created_at DESC");
    return rows;
};

export const createTodo = async (title) => {
    const [result] = await db.query(
        "INSERT INTO todos (title) VALUES (?)",
        [title]
    );

    return {
        id: result.insertId,
        title,
        completed: false
    };
};

export const updateTodo = async (id, title, completed) => {
    if (title !== undefined && completed !== undefined) {
        await db.query(
            "UPDATE todos SET title = ?, completed = ? WHERE id = ?",
            [title, completed, id]
        );
    } else if (title !== undefined) {
        await db.query(
            "UPDATE todos SET title = ? WHERE id = ?",
            [title, id]
        );
    } else if (completed !== undefined) {
        await db.query(
            "UPDATE todos SET completed = ? WHERE id = ?",
            [completed, id]
        );
    }

    const [rows] = await db.query("SELECT * FROM todos WHERE id = ?", [id]);
    return rows[0];
};

export const deleteTodo = async (id) => {
    await db.query("DELETE FROM todos WHERE id = ?", [id]);
};
