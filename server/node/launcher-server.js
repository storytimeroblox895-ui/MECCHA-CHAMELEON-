const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

const launcherDir = path.resolve(__dirname, '..', '..', 'client', 'mobile-launcher');

app.use(express.static(launcherDir));
app.get('/', (req, res) => {
  res.sendFile(path.join(launcherDir, 'index.html'));
});
app.get('/health', (req, res) => res.json({ ok: true, mode: 'instant-launch' }));

app.listen(PORT, () => console.log(`Launcher available on http://localhost:${PORT}`));
