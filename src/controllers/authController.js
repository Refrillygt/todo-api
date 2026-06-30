const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");
const AppError = require("../utils/AppError");

const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await userModel.findUserByEmail(email);
        if (existingUser) {
            return next(new AppError("Email already registered", 400));
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await userModel.createUser(name, email, hashedPassword);

        res.status(201).json({
            message: "Register successful",
            user,
        });
    } catch (err) {
        next(err);
    }
};

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findUserByEmail(email);
        if (!user) {
            return next(new AppError("Invalid email or password", 401));
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return next(new AppError("Invalid email or password", 401));
        }

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN },
        );

        res.json({
            message: "Login successful",
            token,
        });
    } catch (err) {
        next(err);
    }
};

module.exports = { register, login };
