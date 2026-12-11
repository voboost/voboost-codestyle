import assert from 'node:assert/strict';
import js from '@eslint/js';
import prettier from 'prettier';
import eslint from '../config-eslint.mjs';
import formatting from '../config-prettier.mjs';

assert.deepEqual(eslint[0], js.configs.recommended, 'Keep the recommended ESLint baseline');
assert.equal(eslint[2].rules['no-console'], 'error', 'Reject console calls in ordinary code');
assert.ok(eslint[3].files.includes('**/*.test.mjs'), 'Include ESM test files in the exception');
assert.equal(eslint[3].rules['no-console'], 'off', 'Allow console calls in test/build files');

const source = 'function example(){return "ready"}';
assert.equal(
    await prettier.format(source, { ...formatting, parser: 'babel' }),
    "function example() {\n    return 'ready';\n}\n",
    'Format a consumer JavaScript sample with the shipped Prettier config'
);
