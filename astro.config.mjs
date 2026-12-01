import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeHeadingLabels from './src/rehype-heading-labels.mjs';
import rehypeScrollable from './src/rehype-scrollable.mjs';

const [owner, repository] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const pages = process.env.GITHUB_ACTIONS === 'true' && owner && repository;
const pagesHost = pages ? `${owner.toLowerCase()}.github.io` : undefined;

export default defineConfig({
  site: pagesHost ? `https://${pagesHost}` : undefined,
  base: pagesHost && repository.toLowerCase() !== pagesHost ? `/${repository}` : '/',
  trailingSlash: 'always',
  markdown: {
    processor: unified({
      smartypants: false,
      remarkPlugins: [remarkMath],
      rehypePlugins: [
        [rehypeKatex, { strict: 'ignore' }],
        rehypeHeadingLabels,
        rehypeScrollable,
      ],
    }),
  },
});
