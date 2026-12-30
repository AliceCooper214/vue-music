import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import prettier from 'eslint-config-prettier'
import globals from 'globals'
import { defineConfig } from 'eslint/config'

export default defineConfig(
  { ignores: ['dist/**', 'dist-ssr/**', 'coverage/**'] },
  js.configs.recommended,
  vue.configs['flat/essential'],
  prettier,
  {
    files: ['src/**/*.{js,jsx,vue}'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['plugins/**/*.js', 'backend/**/*.js', '*.config.*'],
    languageOptions: { globals: globals.node },
  },
  {
    rules: {
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'vue/multi-word-component-names': 'off',
    },
  }
)
