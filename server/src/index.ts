import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;
const SECRET_KEY = 'flowsphere-secret';

app.use(cors());
app.use(express.json());

const DB_PATH = path.join(__dirname, 'data', 'db.json');

const getDB = () => JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));

// Auth Mock
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  // Simple mock: any password works for alex@flowsphere.com
  if (email === 'alex@flowsphere.com') {
    const user = getDB().users[0];
    const token = jwt.sign({ userId: user.id }, SECRET_KEY);
    return res.json({ token, user });
  }
  res.status(401).json({ message: 'Invalid credentials' });
});

// Projects
app.get('/api/projects', (req, res) => {
  res.json(getDB().projects);
});

// Tasks
app.get('/api/tasks', (req, res) => {
  res.json(getDB().tasks);
});

// Sprints
app.get('/api/sprints', (req, res) => {
  res.json(getDB().sprints);
});

// AI Insights
app.get('/api/ai-insights', (req, res) => {
  res.json(getDB().aiInsights);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
