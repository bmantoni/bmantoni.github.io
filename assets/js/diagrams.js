const blocks = Array.from(document.querySelectorAll(
  '.prose pre > code.language-mermaid, .prose div.language-mermaid pre > code'
));

if (blocks.length) {
  try {
    const { default: mermaid } = await import('https://cdn.jsdelivr.net/npm/mermaid@11.12.2/dist/mermaid.esm.min.mjs');
    mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'neutral' });

    for (const [index, block] of blocks.entries()) {
      const source = block.closest('div.highlighter-rouge') ?? block.parentElement;
      try {
        const { svg } = await mermaid.render(`article-diagram-${index}`, block.textContent);
        const diagram = document.createElement('div');
        diagram.className = 'diagram';
        diagram.innerHTML = svg;
        source.replaceWith(diagram);
      } catch (error) {
        console.warn('Could not render diagram. Showing its source.', error);
      }
    }
  } catch (error) {
    console.warn('Could not load Mermaid. Showing diagram source.', error);
  }
}
