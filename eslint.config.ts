import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { base } from './eslint';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default [...base(__dirname, './tsconfig.json', ['prettier.config.mjs'])];
