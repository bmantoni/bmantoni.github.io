const blocks = Array.from(document.querySelectorAll(
  '.prose pre > code.language-mermaid, .prose div.language-mermaid pre > code'
));

if (blocks.length) {
  try {
    const { default: mermaid } = await import('https://cdn.jsdelivr.net/npm/mermaid@11.12.2/dist/mermaid.esm.min.mjs');
    for (const [index, block] of blocks.entries()) {
      const source = block.closest('div.highlighter-rouge') ?? block.parentElement;
      try {
        const diagram = document.createElement('div');
        diagram.className = 'diagram';

        for (const mode of ['dark', 'light']) {
          mermaid.initialize({
            startOnLoad: false,
            securityLevel: 'strict',
            theme: mode === 'dark' ? 'dark' : 'neutral',
            darkMode: mode === 'dark'
          });
          const { svg } = await mermaid.render(`article-diagram-${index}-${mode}`, block.textContent);
          const variant = document.createElement('div');
          variant.dataset.diagramTheme = mode;
          variant.innerHTML = svg;
          diagram.append(variant);
        }

        source.replaceWith(diagram);
      } catch (error) {
        console.warn('Could not render diagram. Showing its source.', error);
      }
    }
  } catch (error) {
    console.warn('Could not load Mermaid. Showing diagram source.', error);
  }
}
