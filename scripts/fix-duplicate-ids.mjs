import { readFileSync, writeFileSync } from 'fs';

const jobs = [
  {
    file: 'src/data/fpsc/meteorology/questions-meteorology.ts',
    ids: ['METEO-07', 'METEO-08', 'METEO-09', 'METEO-10'],
    next: { 'METEO-07': 101, 'METEO-08': 101, 'METEO-09': 101, 'METEO-10': 101 },
  },
  {
    file: 'src/data/fpsc/english/questions-english.ts',
    ids: ['ENG-01'],
    next: { 'ENG-01': 201 },
  },
];

for (const job of jobs) {
  let content = readFileSync(job.file, 'utf8');
  const seen = new Map();
  let changed = 0;
  for (const section of job.ids) {
    const re = new RegExp(`id: "${section}-Q(\\d+)"`, 'g');
    content = content.replace(re, (match, num) => {
      const fullId = `${section}-Q${num}`;
      if (!seen.has(fullId)) {
        seen.set(fullId, true);
        return match;
      }
      const newId = `${section}-Q${job.next[section]++}`;
      changed++;
      return `id: "${newId}"`;
    });
  }
  writeFileSync(job.file, content);
  console.log(`${job.file}: renumbered ${changed} duplicates`);
}
