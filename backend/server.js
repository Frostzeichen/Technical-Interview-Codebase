import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

// BUG: CORS origin is wrong — frontend runs on http://localhost:5173,
// but this only allows http://localhost:3000.
app.use(
  cors({
    origin: 'http://localhost:3000',
  })
);

app.use(express.json());

app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  if (username === 'demo' && password === 'demo') {
    return res.json({ token: 'fake-jwt-token', user: { name: 'Demo User' } });
  }
  return res.status(401).json({ error: 'Invalid credentials' });
});

app.get('/api/welcome-image', (req, res) => {
  res.json({
    url: 'https://picsum.photos/seed/interview/600/300',
    alt: 'Welcome',
  });
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
