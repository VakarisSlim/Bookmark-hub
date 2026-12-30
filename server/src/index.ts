import dotenv from "dotenv";
dotenv.config({ path: "../.env" });
import express from "express";
import cors from "cors";
import { db } from "./prisma/db.js";

const app = express();
const PORT = process.env.PORT ?? 5000;

// Middleware (runs on every incoming request before your routes)
app.use(cors());
app.use(express.json());

// 1. Health check — quick test that Express is alive
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

// 2. Get all categories (including their statuses, tags, and customFields)
app.get("/api/categories", async (_req, res) => {
  try {
    const categories = await db.orm.public.Category.include("statuses")
      .include("tags")
      .include("customFields")
      .all();

    res.json(categories);
  } catch (err) {
    console.error("Error fetching categories:", err);
    res.status(500).json({ error: "Failed to load categories" });
  }
});

// 3. Create a new category
app.post("/api/categories", async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || typeof name !== "string") {
      res.status(400).json({ error: "Category name is required" });
      return;
    }

    const category = await db.orm.public.Category.create({ name: name.trim() });
    res.status(201).json(category);
  } catch (err) {
    console.error("Error creating category:", err);
    res.status(500).json({ error: "Failed to create category" });
  }
});

// 4. Get all bookmarks (newest first)
app.get("/api/bookmarks", async (_req, res) => {
  try {
    const bookmarks = await db.orm.public.BookmarkItem.orderBy((b) =>
      b.createdAt.desc(),
    ).all();

    res.json(bookmarks);
  } catch (err) {
    console.error("Error fetching bookmarks:", err);
    res.status(500).json({ error: "Failed to load bookmarks" });
  }
});

// 5. Create a new bookmark
app.post("/api/bookmarks", async (req, res) => {
  try {
    const {
      title,
      url,
      description,
      imageUrl,
      categoryId,
      statusId,
      customFields,
    } = req.body;
    if (!title || !categoryId) {
      res.status(400).json({ error: "title and categoryId are required" });
      return;
    }

    const bookmark = await db.orm.public.BookmarkItem.create({
      title,
      url: url ?? null,
      description: description ?? null,
      imageUrl: imageUrl ?? null,
      categoryId: Number(categoryId),
      statusId: statusId ? Number(statusId) : null,
      customFields: customFields ?? null,
    });

    res.status(201).json(bookmark);
  } catch (err) {
    console.error("Error creating bookmark:", err);
    res.status(500).json({ error: "Failed to create bookmark" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
