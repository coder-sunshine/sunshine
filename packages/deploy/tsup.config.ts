import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  dts: true,
  splitting: false,
  sourcemap: false,
  minify: true,
  clean: true,
  format: ['esm', 'cjs'],
  shims: true,
  outExtension({ format }) {
    if (format === 'cjs') return { js: '.cjs' }
    return { js: `.${format}.js` }
  },
})
