import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['**/dist', '**/coverage', '**/node_modules']),

  // Every JS file in the repo
  {
    files: ['**/*.{js,jsx}'],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'smart'],
      'prefer-const': 'error',
    },
  },

  // Node: API, its Vercel Function, shared packages, tooling config
  {
    files: [
      'apps/api/**/*.js',
      'api/**/*.js',
      'packages/**/*.js',
      '*.config.js',
      'apps/*/*.config.js',
    ],
    languageOptions: { globals: globals.node },
  },

  // Browser: React app
  {
    files: ['apps/web/src/**/*.{js,jsx}'],
    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },

  // Tests
  {
    files: ['**/*.test.js'],
    languageOptions: { globals: globals.node },
  },

  // Must stay last: turns off rules that Prettier owns
  prettier,
]);
