import * as todoServices from "../services/todo.services.js";

export const getAllTodos = async (req, res, next) => {
    try {
        const todos = await todoServices.getAllTodos();
        res.status(200).json(todos);
    } catch (error) {
        next(error);
    }
};

export const createTodo = async (req, res, next) => {
    try {
        const { title } = req.body;

        if (!title) {
            return res.status(400).json({ message: "title is required" });
        }

        const newTodo = await todoServices.createTodo(title);
        res.status(201).json(newTodo);
    } catch (error) {
        next(error);
    }
};

export const updateTodo = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, completed } = req.body;

        if (!id) {
            return res.status(400).json({ message: "id is required" });
        }

        const updatedTodo = await todoServices.updateTodo(id, title, completed);
        res.status(200).json(updatedTodo);
    } catch (error) {
        next(error);
    }
};

export const deleteTodo = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ message: "id is required" });
        }

        await todoServices.deleteTodo(id);
        res.status(200).json({ message: "Todo deleted successfully" });
    } catch (error) {
        next(error);
    }
};
