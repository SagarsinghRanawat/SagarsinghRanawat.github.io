import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Wraps every fenced code block in <figure class="code"> with a label on top:
// the `title="..."` from the fence (```java title="OrderConsumer.java") or the language.
const codeLabel = {
  name: 'code-label',
  root(root) {
    const raw = this.options.meta?.__raw ?? '';
    const title = raw.match(/title="([^"]+)"/)?.[1];
    const lang = this.options.lang;
    const text = title ?? (['text', 'plaintext', 'txt', 'plain'].includes(lang) ? '' : lang);
    const pre = root.children.find((n) => n.type === 'element' && n.tagName === 'pre');
    if (!pre) return;
    root.children = [{
      type: 'element',
      tagName: 'figure',
      properties: { className: ['code'] },
      children: [
        ...(text ? [{ type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: text }] }] : []),
        pre,
      ],
    }];
  },
};

export default defineConfig({
  site: 'https://sagarsinghranawat.github.io',
  integrations: [mdx()],
  markdown: {
    shikiConfig: {
      // Warm light theme + dark theme; switched by CSS with the site's theme (see global.css).
      themes: { light: 'rose-pine-dawn', dark: 'rose-pine-moon' },
      defaultColor: 'light',
      transformers: [codeLabel],
    },
  },
  build: {
    // Inline CSS so the resume page renders from file:// when generating the PDF.
    inlineStylesheets: 'always',
  },
});
