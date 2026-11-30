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

app.use(express.json({ limit: '16kb' }));

// Stateless GitHub OAuth Device Flow pass-through.
// Tokens and device codes are never stored, logged, or cached on the server.
app.post('/api/github/device/code', async (req, res) => {
  try {
    const clientId = typeof req.body?.client_id === 'string' ? req.body.client_id.trim() : '';
    const scope = typeof req.body?.scope === 'string' ? req.body.scope.trim() : 'repo,user,read:org';

    if (!clientId || clientId.length > 64 || !/^[a-zA-Z0-9_-]+$/.test(clientId)) {
      return res.status(400).json({ error: 'invalid_client_id' });
    }
    if (scope.length > 200) {
      return res.status(400).json({ error: 'invalid_scope' });
    }

    const upstream = await fetch('https://github.com/login/device/code', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ client_id: clientId, scope })
    });

    const data = await upstream.json();
    res.set('Cache-Control', 'no-store');
    return res.status(upstream.status).json(data);
  } catch {
    return res.status(502).json({ error: 'oauth_upstream_error' });
  }
});

app.post('/api/github/oauth/token', async (req, res) => {
  try {
    const clientId = typeof req.body?.client_id === 'string' ? req.body.client_id.trim() : '';
    const deviceCode = typeof req.body?.device_code === 'string' ? req.body.device_code.trim() : '';
    const grantType = req.body?.grant_type;

    if (!clientId || clientId.length > 64 || !/^[a-zA-Z0-9_-]+$/.test(clientId)) {
      return res.status(400).json({ error: 'invalid_client_id' });
    }
    if (!deviceCode || deviceCode.length > 128 || !/^[a-zA-Z0-9_-]+$/.test(deviceCode)) {
      return res.status(400).json({ error: 'invalid_device_code' });
    }
    if (grantType !== 'urn:ietf:params:oauth:grant-type:device_code') {
      return res.status(400).json({ error: 'unsupported_grant_type' });
    }

    const upstream = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        client_id: clientId,
        device_code: deviceCode,
        grant_type: grantType
      })
    });

    const data = await upstream.json();
    res.set('Cache-Control', 'no-store');
    return res.status(upstream.status).json(data);
  } catch {
    return res.status(502).json({ error: 'oauth_upstream_error' });
  }
});

app.use('/assets', express.static(assetsDir));
app.use(express.static(docsDir));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, HOST, () => {
  console.log(`Mulky AI server running at http://${HOST}:${PORT}`);
});
