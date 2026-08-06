import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { db } from "./db.js"; // Note: ESM requires .js extensions on local imports
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
// Log incoming requests
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});
// Endpoints
app.get("/", (req, res) => {
    res.json({ message: "🚀 Bondly Connect Backend is running!" });
});
app.get("/api", (req, res) => {
    res.json({ message: "Welcome to Bondly Connect API", version: "1.0.0" });
});
app.get("/api/currentUser", (req, res) => {
    res.json(db.getData().currentUser);
});
app.get("/api/posts", (req, res) => {
    res.json(db.getPosts());
});
app.post("/api/posts", (req, res) => {
    const { content, author, avatarUrl } = req.body;
    if (!content) {
        res.status(400).json({ error: "Content is required" });
        return;
    }
    const newPost = db.addPost(content, author || "Your Profile", avatarUrl || "https://i.pravatar.cc/150?img=12");
    res.status(201).json(newPost);
});
app.post("/api/posts/:id/like", (req, res) => {
    const { id } = req.params;
    const { username, reaction } = req.body;
    if (!username) {
        res.status(400).json({ error: "Username is required to like/unlike a post" });
        return;
    }
    const updatedPost = db.toggleLikePost(id, username, reaction);
    if (!updatedPost) {
        res.status(404).json({ error: "Post not found" });
        return;
    }
    res.json(updatedPost);
});
app.get("/api/stories", (req, res) => {
    res.json(db.getData().stories);
});
app.get("/api/suggestions", (req, res) => {
    res.json(db.getData().suggestions);
});
app.get("/api/trending", (req, res) => {
    res.json(db.getData().trending);
});
app.get("/api/explore", (req, res) => {
    res.json(db.getData().explorePosts);
});
app.get("/api/reels", (req, res) => {
    res.json(db.getData().reels);
});
app.get("/api/conversations", (req, res) => {
    res.json(db.getData().conversations);
});
app.get("/api/notifications", (req, res) => {
    res.json(db.getData().notifications);
});
app.get("/api/friends", (req, res) => {
    res.json(db.getData().friends);
});
app.get("/api/friendRequests", (req, res) => {
    res.json(db.getData().friendRequests);
});
app.get("/api/groups", (req, res) => {
    res.json(db.getData().groups);
});
app.get("/api/events", (req, res) => {
    res.json(db.getData().events);
});
app.get("/api/savedItems", (req, res) => {
    res.json(db.getData().savedItems);
});
app.get("/api/marketplace", (req, res) => {
    res.json(db.getData().marketplaceItems);
});
app.get("/api/profile/:username", (req, res) => {
    const { username } = req.params;
    const profile = db.getProfile(username);
    if (!profile) {
        res.status(404).json({ error: "Profile not found" });
        return;
    }
    res.json(profile);
});
// Start server
if (process.env.NODE_ENV !== "production" || !process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`🚀 Bondly Connect Backend running at http://localhost:${PORT}`);
    });
}
export default app;
