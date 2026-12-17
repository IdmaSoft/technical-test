import eslint from '@eslint/js';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// Business rules must not depend on frameworks, on the cloud or on outer layers.
const outsideBusinessRules = [
  {
    group: ['**/infrastructure/**', '@nestjs/*', 'express', 'class-*', '@aws-sdk/*'],
    message: 'Domain and application must stay independent. Define a port instead.',
  },
];

export default defineConfig(
  globalIgnores(['**/dist/', '**/coverage/', '**/cdk.out/', '.agents/', '.claude/']),
  eslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  {
    files: ['apps/web/src/**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat.recommended],
  },
  {
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: { globals: globals.node },
  },
  {
    rules: {
      eqeqeq: 'error',
      'no-console': 'error',
    },
  },
  {
    files: ['apps/api/src/**/application/**/*.ts'],
    rules: { 'no-restricted-imports': ['error', { patterns: outsideBusinessRules }] },
  },
  {
    files: ['apps/api/src/**/domain/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            ...outsideBusinessRules,
            { group: ['**/application/**'], message: 'Domain is the innermost layer.' },
          ],
        },
      ],
    },
  },
  prettier,
);
