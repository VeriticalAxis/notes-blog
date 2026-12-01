import { rehypeHeadingIds } from '@astrojs/markdown-remark';
import { SKIP, visit } from 'unist-util-visit';

export default function rehypeHeadingLabels() {
  const collectHeadings = rehypeHeadingIds();

  return (tree, file) => {
    const mathMarkup = [];
    visit(tree, 'element', (heading) => {
      if (!/^h[1-6]$/.test(heading.tagName)) return;

      visit(heading, 'element', (node) => {
        if (!node.properties.className?.includes('katex-mathml')) return;

        mathMarkup.push([node, node.children]);
        node.children = [];
        return SKIP;
      });
      return SKIP;
    });

    if (mathMarkup.length === 0) return;

    try {
      // Use the visible KaTeX text when collecting labels and generating anchors.
      collectHeadings(tree, file);
      const { headings, frontmatter } = file.data.astro;
      frontmatter.headingLabels = Object.fromEntries(
        headings.map(({ slug, text }) => [slug, text]),
      );
    } finally {
      for (const [node, children] of mathMarkup) {
        node.children = children;
      }
    }
  };
}
