import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sagarsinghranawat.github.io',
  build: {
    // Inline CSS so the resume page renders from file:// when generating the PDF.
    inlineStylesheets: 'always',
  },
});
