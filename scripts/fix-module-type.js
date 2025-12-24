import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist-electron');

if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
}

fs.writeFileSync(
    path.join(distDir, 'package.json'),
    JSON.stringify({ type: 'commonjs' }, null, 2)
);

console.log('Fixed dist-electron module type to CommonJS');
