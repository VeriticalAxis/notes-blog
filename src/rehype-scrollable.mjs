import { SKIP, visit } from 'unist-util-visit';

export default function rehypeScrollable() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (!parent || index === undefined) return;

      const isTable = node.tagName === 'table';
      const isDisplayMath = node.properties.className?.includes('katex-display');
      if (!isTable && !isDisplayMath) return;

      parent.children[index] = {
        type: 'element',
        tagName: 'div',
        properties: {
          className: [isTable ? 'table-scroll' : 'math-scroll'],
          tabIndex: 0,
          role: 'region',
          ariaLabel: isTable ? '可横向滚动的表格' : '可横向滚动的公式',
        },
        children: [node],
      };

      return SKIP;
    });
  };
}
