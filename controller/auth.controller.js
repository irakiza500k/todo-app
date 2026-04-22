import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import * as authServices from "../services/auth.service.js";

export const register = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await authServices.findUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const newUser = await authServices.createUser(username, email, password);
        const token = authServices.generateToken(newUser.id);

        res.status(201).json({
            message: "User registered successfully",
            user: { id: newUser.id, username: newUser.username, email: newUser.email },
            token
        });
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await authServices.findUserByEmail(email);
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const isPasswordValid = await authServices.verifyPassword(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = authServices.generateToken(user.id);

        res.json({
            message: "Login successful",
            user: { id: user.id, username: user.username, email: user.email },
            token
        });
    } catch (error) {
        next(error);
    }
};
