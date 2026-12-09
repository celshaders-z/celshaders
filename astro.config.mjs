// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
const collapseMarkdownLineBreaks = () => (tree) => {
  const visit = (node) => {
    if (!Array.isArray(node.children)) return;

    node.children = node.children.flatMap((child) => {
      if (child.type === 'break') {
        return [{ type: 'text', value: ' ' }];
      }

      visit(child);
      return [child];
    });
  };

  visit(tree);
};

export default defineConfig({
  markdown: {
    remarkPlugins: [collapseMarkdownLineBreaks],
    smartypants: false,
  },
});
