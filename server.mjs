import express, { json } from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";
import mongoose from "mongoose";
import { ObjectId } from "mongodb";

dotenv.config();
const app = express();

app.use(cors({
  origin: ["https://unthinkablefrontend.onrender.com"], // allow your frontend
  methods: ["GET", "POST", "DELETE", "PUT"], // allowed HTTP methods
  credentials: true // if you plan to send cookies/auth headers
}));

app.use(express.json());

// Initialize Groq-compatible client
const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});


const history=
[
{
  _id:1,
"name": "babu",
"date_of_creation": "10-10-2025",
"goal": "Build a JavaScript Calculator",
"time_type": "D",
"total_time": 8,
"tasks": [
{ "id": 1, "name": "Setup Project Structure", "duration": 1, "depends_on": [], "start": 0, "end": 1 },
{ "id": 2, "name": "Implement Basic UI", "duration": 2, "depends_on": [1], "start": 1, "end": 3 },
{ "id": 3, "name": "Add Calculation Logic", "duration": 3, "depends_on": [2], "start": 3, "end": 6 },
{ "id": 4, "name": "Test and Debug", "duration": 2, "depends_on": [3], "start": 6, "end": 8 }
]
},
{
  _id:2,
"name": "babu",
"date_of_creation": "10-10-2025",
"goal": "Create a To-Do App in JavaScript",
"time_type": "D",
"total_time": 10,
"tasks": [
{ "id": 1, "name": "Design UI Mockup", "duration": 2, "depends_on": [], "start": 0, "end": 2 },
{ "id": 2, "name": "Implement Task CRUD", "duration": 4, "depends_on": [1], "start": 2, "end": 6 },
{ "id": 3, "name": "Add Local Storage", "duration": 2, "depends_on": [2], "start": 6, "end": 8 },
{ "id": 4, "name": "Deploy and Test", "duration": 2, "depends_on": [3], "start": 8, "end": 10 }
]
},
{
  _id:3,
"name": "babu",
"date_of_creation": "10-10-2025",
"goal": "Build a Weather App using JS API",
"time_type": "D",
"total_time": 7,
"tasks": [
{ "id": 1, "name": "Create HTML Layout", "duration": 1, "depends_on": [], "start": 0, "end": 1 },
{ "id": 2, "name": "Fetch Weather API", "duration": 2, "depends_on": [1], "start": 1, "end": 3 },
{ "id": 3, "name": "Display Weather Data", "duration": 2, "depends_on": [2], "start": 3, "end": 5 },
{ "id": 4, "name": "Add Styling and Responsiveness", "duration": 2, "depends_on": [3], "start": 5, "end": 7 }
]
},
{
  _id:4,
"name": "babu",
"date_of_creation": "10-10-2025",
"goal": "Create a Quiz Game using JavaScript",
"time_type": "D",
"total_time": 9,
"tasks": [
{ "id": 1, "name": "Design Question Layout", "duration": 2, "depends_on": [], "start": 0, "end": 2 },
{ "id": 2, "name": "Implement Quiz Logic", "duration": 3, "depends_on": [1], "start": 2, "end": 5 },
{ "id": 3, "name": "Add Timer and Scoring", "duration": 2, "depends_on": [2], "start": 5, "end": 7 },
{ "id": 4, "name": "Testing and Review", "duration": 2, "depends_on": [3], "start": 7, "end": 9 }
]
},
{
  _id:5,
"name": "babu",
"date_of_creation": "10-10-2025",
"goal": "Build a Portfolio Website using JS",
"time_type": "D",
"total_time": 12,
"tasks": [
{ "id": 1, "name": "Plan Site Sections", "duration": 2, "depends_on": [], "start": 0, "end": 2 },
{ "id": 2, "name": "Develop Home Page", "duration": 3, "depends_on": [1], "start": 2, "end": 5 },
{ "id": 3, "name": "Add About and Projects Pages", "duration": 4, "depends_on": [2], "start": 5, "end": 9 },
{ "id": 4, "name": "Test and Optimize", "duration": 3, "depends_on": [3], "start": 9, "end": 12 }
]
},
{
  _id:6,
"name": "babu",
"date_of_creation": "10-10-2025",
"goal": "Develop a Countdown Timer in JavaScript",
"time_type": "D",
"total_time": 6,
"tasks": [
{ "id": 1, "name": "Setup HTML and CSS", "duration": 1, "depends_on": [], "start": 0, "end": 1 },
{ "id": 2, "name": "Implement Timer Logic", "duration": 2, "depends_on": [1], "start": 1, "end": 3 },
{ "id": 3, "name": "Add Pause/Reset Features", "duration": 2, "depends_on": [2], "start": 3, "end": 5 },
{ "id": 4, "name": "Test and Finalize", "duration": 1, "depends_on": [3], "start": 5, "end": 6 }
]
},
{
  _id:7,
"name": "babu",
"date_of_creation": "10-10-2025",
"goal": "Create an Image Gallery using JS",
"time_type": "D",
"total_time": 8,
"tasks": [
{ "id": 1, "name": "Design Layout", "duration": 2, "depends_on": [], "start": 0, "end": 2 },
{ "id": 2, "name": "Implement Image Preview", "duration": 3, "depends_on": [1], "start": 2, "end": 5 },
{ "id": 3, "name": "Add Slideshow Feature", "duration": 2, "depends_on": [2], "start": 5, "end": 7 },
{ "id": 4, "name": "Testing and Cleanup", "duration": 1, "depends_on": [3], "start": 7, "end": 8 }
]
},
{
  _id:8,
"name": "babu",
"date_of_creation": "10-10-2025",
"goal": "Develop a Chat UI using Vanilla JS",
"time_type": "D",
"total_time": 9,
"tasks": [
{ "id": 1, "name": "Design Chat Interface", "duration": 2, "depends_on": [], "start": 0, "end": 2 },
{ "id": 2, "name": "Handle Message Input/Output", "duration": 3, "depends_on": [1], "start": 2, "end": 5 },
{ "id": 3, "name": "Add Scroll and Timestamp", "duration": 2, "depends_on": [2], "start": 5, "end": 7 },
{ "id": 4, "name": "Finalize Styling", "duration": 2, "depends_on": [3], "start": 7, "end": 9 }
]
},
{
  _id:9,
"name": "babu",
"date_of_creation": "10-10-2025",
"goal": "Build a Random Quote Generator in JS",
"time_type": "D",
"total_time": 5,
"tasks": [
{ "id": 1, "name": "Setup HTML and JS Files", "duration": 1, "depends_on": [], "start": 0, "end": 1 },
{ "id": 2, "name": "Add Quote Data", "duration": 1, "depends_on": [1], "start": 1, "end": 2 },
{ "id": 3, "name": "Display Random Quotes", "duration": 2, "depends_on": [2], "start": 2, "end": 4 },
{ "id": 4, "name": "Enhance UI", "duration": 1, "depends_on": [3], "start": 4, "end": 5 }
]
},
{
  _id:10,
"name": "babu",
"date_of_creation": "10-10-2025",
"goal": "Create a Stopwatch App using JS",
"time_type": "D",
"total_time": 6,
"tasks": [
{ "id": 1, "name": "Design Stopwatch UI", "duration": 1, "depends_on": [], "start": 0, "end": 1 },
{ "id": 2, "name": "Implement Start/Stop Logic", "duration": 2, "depends_on": [1], "start": 1, "end": 3 },
{ "id": 3, "name": "Add Lap Functionality", "duration": 2, "depends_on": [2], "start": 3, "end": 5 },
{ "id": 4, "name": "Finalize and Test", "duration": 1, "depends_on": [3], "start": 5, "end": 6 }
]
}
];

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)

.then(() => console.log("✅ MongoDB connected successfully!"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

// Example route for testing
app.get("/", (req, res) => {
  res.send("MongoDB Connection Successful!");
});

// API generate plan
app.post("/api/generate-plan", async (req, res) => {
  try {
    if(req.body==undefined) return res.status(400).json({ error: "Body is required" });
    const { goal } = req.body;
    if (!goal) return res.status(400).json({ error: "Goal is required" });

    const prompt = `
    You are an expert project planner. Your job is to break down a given goal into clear, actionable tasks with durations, dependencies, and a total timeline.

    Return **only valid JSON** (no text or explanation) following this exact format:

    {
      "goal": "string",
      "time_type": "D", // can be one of ["D", "H", "M", "S"]
      "total_time": number,
      "tasks": [
        {
          "id": number,
          "name": "string",
          "duration": number,
          "depends_on": [number],
          "start": number,
          "end": number
        }
      ]
    }

    Rules:
    - "time_type" must be one of D (days), H (hours), M (minutes), or S (seconds).
    - "depends_on" must refer to other task IDs or be empty [].
    - "start" and "end" values must be in increasing order and logically consistent with durations and dependencies.
    - "total_time" should equal the maximum 'end' time among all tasks.
    - Output only the JSON object — no explanation, markdown, or extra text.

    Goal: "${goal}"
    `;

    const response = await client.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    const plan = JSON.parse(response.choices[0].message.content);
    res.json(plan);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Failed to generate plan" });
  }
});

// insert a task or save a task
app.post("/api/insert-task",async(req,res)=>{
  try {
    const db = mongoose.connection.db;
    const data=req.body;
    data.date_of_creation=new Date().toISOString();
    const collection = db.collection("history");
    const result = await collection.insertOne(data);
    res.json({ message: "Goal saved!", id: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//delete a task
app.delete("/api/delete-task/:id", async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const collection = db.collection("history");

    const taskId = req.params.id; 
    const result = await collection.deleteOne({ _id: new ObjectId(taskId) });

    if (result.deletedCount === 1) {
      res.json({ message: "Goal deleted successfully!" });
    } else {
      res.status(404).json({ error: "Goal not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// get history
app.get("/api/history", async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const collection = db.collection("history");

    const data = await collection.find({}).toArray(); // Fetch all documents
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

