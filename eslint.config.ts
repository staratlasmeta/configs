import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { base } from './eslint';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default [
  ...base(__dirname, './tsconfig.json', ['.prettierrc.mjs', 'prettier/*']),
];
