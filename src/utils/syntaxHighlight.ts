// Lightweight IDE-grade Syntax Highlighter with Line Numbers
// Supports Kotlin, Swift, Java, Dart, Python, and Dockerfile snippets

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function highlightCodeWithLineNumbers(rawCode: string): string {
  const lines = rawCode.split('\n');

  const keywords = new Set([
    'fun', 'val', 'var', 'class', 'interface', 'object', 'override', 'suspend',
    'private', 'public', 'final', 'return', 'if', 'else', 'while', 'for', 'in',
    'try', 'catch', 'break', 'import', 'struct', 'protocol', 'let', 'func',
    'async', 'await', 'throws', 'some', 'init', 'switch', 'case', 'default',
    'extends', 'implements', 'new', 'void', 'sealed', 'from', 'def', 'self',
    'true', 'false', 'null', 'nil', 'FROM', 'ENV', 'RUN', 'WORKDIR', 'COPY'
  ]);

  const tokenRegex = /(\/\/.*$|#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z0-9_]+|\b[A-Z][A-Za-z0-9_]*\b|\b[a-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?[fFL]?\b)/gm;

  return lines
    .map((line, idx) => {
      let result = '';
      let lastIndex = 0;
      tokenRegex.lastIndex = 0;
      let match: RegExpExecArray | null;

      while ((match = tokenRegex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          result += escapeHtml(line.slice(lastIndex, match.index));
        }

        const token = match[0];
        const escaped = escapeHtml(token);

        if (token.startsWith('//') || token.startsWith('#')) {
          result += `<span class="tok-comment">${escaped}</span>`;
        } else if (token.startsWith('"') || token.startsWith("'")) {
          result += `<span class="tok-string">${escaped}</span>`;
        } else if (token.startsWith('@')) {
          result += `<span class="tok-annotation">${escaped}</span>`;
        } else if (/^\d/.test(token)) {
          result += `<span class="tok-number">${escaped}</span>`;
        } else if (keywords.has(token)) {
          result += `<span class="tok-keyword">${escaped}</span>`;
        } else if (/^[A-Z]/.test(token)) {
          result += `<span class="tok-type">${escaped}</span>`;
        } else {
          result += escaped;
        }

        lastIndex = tokenRegex.lastIndex;
      }

      if (lastIndex < line.length) {
        result += escapeHtml(line.slice(lastIndex));
      }

      const lineNum = String(idx + 1).padStart(2, ' ');
      return `<span class="code-line"><span class="code-line-num" aria-hidden="true">${lineNum}</span><span class="code-line-text">${result || ' '}</span></span>`;
    })
    .join('\n');
}
