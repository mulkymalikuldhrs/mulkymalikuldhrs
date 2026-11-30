import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);
const HOST = '0.0.0.0';

const docsDir = path.join(__dirname, 'docs');
const assetsDir = path.join(__dirname, 'assets');

app.use('/assets', express.static(assetsDir));
app.use(express.static(docsDir));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, HOST, () => {
  console.log(`Mulky AI server running at http://${HOST}:${PORT}`);
});
