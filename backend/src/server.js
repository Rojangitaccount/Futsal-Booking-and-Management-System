
import "dotenv/config";
import express from "express";
import prisma from "./prisma.js";
import authRoutes from "./routes/auth.routes.js";
import authenticate from "./middleware/auth.middleware.js";

const app = express();
const PORT = 5000;

app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/api/auth/me", authenticate, (req, res) => {
  res.json({
    success: true,
    message: "You are authenticated!",
    user: req.user,
  });
});

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Futsal Booking System API is running!",
  });
});

app.get("/test-db", async (req, res) => {
  try {
    const userCount = await prisma.user.count();

    res.json({
      success: true,
      message: "Neon database connected successfully!",
      users: userCount,
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
