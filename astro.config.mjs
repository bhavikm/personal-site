import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Keep this cross-published article's punctuation identical on every channel.
function preserveGarminApostrophes() {
  return (tree, file) => {
    if (!file.path?.endsWith('/garmin-tracker.md')) return;
    function visit(node) {
      if (node.type === 'text') node.value = node.value.replaceAll('’', "'");
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  markdown: { remarkPlugins: [preserveGarminApostrophes] },
  site: 'https://bhavikmaneck.com', // Update with your actual domain
});
