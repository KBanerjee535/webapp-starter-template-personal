import globals from 'globals';
import pluginJs from '@eslint/js';
import tseslint from 'typescript-eslint';
import pluginReact from 'eslint-plugin-react';


/** @type {import('eslint').Linter.Config[]} */
export default [
  
  { files: ['**/*.{ts,tsx}'] },
  { languageOptions: { globals: globals.browser } },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  

  {
    ignores: [
      'src/gql/**/*.ts',
      // includeIgnoreFile(gitignorePath),
    ],
    rules: {
      'max-lines': ['warn', { max: 300, skipComments: true, skipBlankLines: true }],
      'linebreak-style': 'off',
      'import/extensions': 0,
      'import/no-extraneous-dependencies': 0,
      'import/first': 0,
      'react-hooks/exhaustive-deps': 0,
      'react/react-in-jsx-scope': 0,
      '@typescript-eslint/no-explicit-any': 0,
      '@typescript-eslint/no-empty-object-type': 0,
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/no-wrapper-object-types': 0,
      "@typescript-eslint/no-unused-expressions": 0,
      "no-prototype-builtins": 0,
    },
    settings: {
      react: {
        "defaultVersion": "",
        "version": "19.0.0",
      },
    },
  },
];
