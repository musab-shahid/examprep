import { readFileSync, writeFileSync } from 'fs';

// 1. English: \x27 inside double-quoted strings → plain apostrophe
{
  const file = 'src/data/fpsc/english/topics-english.ts';
  const lines = readFileSync(file, 'utf8').split('\n');
  for (const n of [1956, 2147, 3103]) {
    // only replace backslash-apostrophe (not at line end continuation), strings are double-quoted
    lines[n - 1] = lines[n - 1].replace(/\\'/g, "'");
  }
  writeFileSync(file, lines.join('\n'));
  console.log('english: fixed escapes on 1956/2147/3103');
}

// 2. Analytical: \ldots inside single-quoted strings → \\ldots (LaTeX ellipsis was silently broken)
{
  const file = 'src/data/hat/analytical/topics-analytical.ts';
  const lines = readFileSync(file, 'utf8').split('\n');
  for (const n of [1796, 1900, 1950, 2081]) {
    lines[n - 1] = lines[n - 1].replace(/\\ldots/g, '\\\\ldots');
  }
  writeFileSync(file, lines.join('\n'));
  console.log('analytical: fixed \\ldots on 1796/1900/1950/2081');
}

// 3. Maths: \{ \} inside double-quoted strings → { } (LaTeX braces need \\{ in output)
{
  const file = 'src/data/fpsc/maths/topics-maths.ts';
  const lines = readFileSync(file, 'utf8').split('\n');
  for (const n of [21, 22, 23, 188]) {
    // \{ or \} not already double-escaped
    lines[n - 1] = lines[n - 1].replace(/\\\{/g, '\\\\{').replace(/\\\}/g, '\\\\}');
  }
  writeFileSync(file, lines.join('\n'));
  console.log('maths: fixed braces on 21/22/23/188');
}
