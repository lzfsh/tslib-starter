import { defineConfig } from 'eslint/config'
import js from '@eslint/js'
import ts from 'typescript-eslint'
import prettier from 'eslint-plugin-prettier/recommended'

const GLOB_TS = '**/*.?([cm])ts'
const GLOB_TSX = '**/*.?([cm])tsx'

export default defineConfig([
  {
    ignores: [
      '**/node_modules',
      '**/dist',
      '**/output',
      '**/temp',
      '**/.temp',
      '**/tmp',
      '**/.tmp',
      '**/.nuxt',
      '**/.next',
      '**/.svelte-kit',
      '**/.vercel',
      '**/.idea',
      '**/.cache',
      '**/.output',
      '**/.yarn',
    ],
  },
  {
    files: [GLOB_TS, GLOB_TSX],
    extends: [prettier, js.configs.recommended, ts.configs.recommended],
    languageOptions: {
      parser: ts.parser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
])
