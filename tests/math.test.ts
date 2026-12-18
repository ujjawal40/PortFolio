import { describe, expect, it } from 'vitest';
import { escapeHtml, renderInlineMath } from '../src/lib/math';

describe('renderInlineMath', () => {
  it('renders $...$ segments with KaTeX', () => {
    const html = renderInlineMath('weights $w_{z,t}$ here');
    expect(html).toContain('class="katex"');
    expect(html.startsWith('weights ')).toBe(true);
  });

  it('escapes plain text', () => {
    expect(renderInlineMath('a < b & c')).toBe('a &lt; b &amp; c');
  });

  it('leaves a lone dollar sign alone', () => {
    expect(renderInlineMath('costs $5')).toBe('costs $5');
  });
});

describe('escapeHtml', () => {
  it('escapes quotes', () => {
    expect(escapeHtml(`"x" 'y'`)).toBe('&quot;x&quot; &#39;y&#39;');
  });
});
