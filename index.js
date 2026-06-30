const express = require("express");
const app = express();
require("./src/config/db");

const authRoutes = require("./src/routes/authRoutes");
const todoRoutes = require("./src/routes/todoRoutes");
const errorHandler = require("./src/middlewares/errorHandler");

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Todo API Running" });
});

app.use("/auth", authRoutes);
app.use("/todos", todoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
