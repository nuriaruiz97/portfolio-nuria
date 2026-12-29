// Arranca el servidor MCP de Playwright igual en Windows, Mac y la nube.
// En Windows, npx necesita pasar por la consola; en la nube se usa el
// Chromium que ya viene instalado, sin ventana.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';

const windows = process.platform === 'win32';
const cloudBrowser = '/opt/pw-browsers/chromium';
const args = ['-y', '@playwright/mcp@0.0.88', '--isolated'];
if (!windows && existsSync(cloudBrowser)) {
  args.push('--headless', '--no-sandbox', '--executable-path', cloudBrowser);
}

const server = spawn('npx', args, { stdio: 'inherit', shell: windows });
server.on('error', (error) => {
  console.error(error.message);
  process.exit(1);
});
server.on('exit', (code) => process.exit(code ?? 1));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.kill(signal));
