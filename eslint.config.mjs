import js from '@eslint/js';
import globals from 'globals';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs}'],
    ...js.configs.recommended, // ✅ вместо extends
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node, // ✅ чтобы ESLint понимал require, module, process и т.д.
      },
    },
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: true,
    },
  },
  globalIgnores(['build/', 'webpack.config.js', 'config/build']),
]);
