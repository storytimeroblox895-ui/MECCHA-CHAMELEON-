const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Simple matchmaking example (in-memory)
let waiting = null;

app.post('/match', (req, res) => {
  const playerId = req.body.playerId;
  if (!playerId) return res.status(400).json({ error: 'playerId required' });
  if (waiting && waiting !== playerId) {
    const match = { players: [waiting, playerId], roomId: `${waiting}-${playerId}` };
    waiting = null;
    return res.json({ match });
  }
  waiting = playerId;
  res.json({ waiting: true });
});

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
  console.log('Client connected');
  ws.send(JSON.stringify({ type: 'welcome', ts: Date.now() }));

  ws.on('message', (msg) => {
    console.log('Received:', msg.toString());
    // Echo back
    ws.send(JSON.stringify({ type: 'echo', data: msg.toString() }));
  });

  ws.on('close', () => console.log('Client disconnected'));
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
