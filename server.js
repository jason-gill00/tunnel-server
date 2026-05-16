const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>jasongill00.com</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
          }
          .container {
            text-align: center;
            padding: 40px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            backdrop-filter: blur(10px);
          }
          h1 {
            font-size: 3em;
            margin: 0;
          }
          p {
            font-size: 1.2em;
            margin-top: 20px;
          }
          .status {
            margin-top: 30px;
            padding: 20px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 10px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🚀 Cloudflare Tunnel Works!</h1>
          <p>Welcome to jasongill00.com</p>
          <div class="status">
            <p><strong>Server:</strong> Express.js</p>
            <p><strong>Port:</strong> ${PORT}</p>
            <p><strong>Tunnel:</strong> Active via Cloudflare</p>
            <p><strong>Host:</strong> ${req.hostname}</p>
          </div>
        </div>
      </body>
    </html>
  `);
});

app.get('/api/test', (req, res) => {
  res.json({
    message: 'Holla papi',
    timestamp: new Date().toISOString(),
    tunnel: 'cloudflare',
    hostname: req.hostname
  });
});

app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
  console.log(`✓ Ready for Cloudflare Tunnel connection`);
  console.log(`\nTo start the tunnel, run:`);
  console.log(`  cloudflared tunnel run jasongill-tunnel`);
});
