import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { expect, it } from 'vitest';

import { INDEXNOW_KEY } from './indexnow.mjs';

it('publishes a key file whose only content is the key', () => {
  const file = readFileSync(join(process.cwd(), 'public', `${INDEXNOW_KEY}.txt`), 'utf8');
  expect(file).toBe(INDEXNOW_KEY);
});
