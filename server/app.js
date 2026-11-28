import dns from "dns";
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

dns.setServers(["8.8.8.8"]);
const app = express();
let comments = [];
app.use(express.json());
app.use(cors());

try {
	await mongoose.connect(process.env.MONGO_DB_URI);
	console.log("MongoDB connected successfully!");
	comments = mongoose.connection.db.collection("comments");
} catch (err) {
	console.error("MongoDB connection failed:", err);
	process.exit(1);
}

// Home route
app.get("/", async (req, res) => {
	const data = await comments.find().limit(100).toArray();
	res.status(200).json(data);
});

// Start server
const PORT = process.env.PORT || 7911;

app.listen(PORT, () => {
	console.log(`Server started on port ${PORT}`);
});
