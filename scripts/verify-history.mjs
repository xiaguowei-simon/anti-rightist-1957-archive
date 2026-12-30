import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const mediaDir = path.join(root, 'public', 'media');
const dataDir = path.join(root, 'src', 'data');

const requiredDataFiles = [
  'allModules.ts',
  'modulesPart1.ts',
  'modulesPart2.ts',
  'people.ts',
  'relations.ts',
  'timelineAndMap.ts',
  'statistics.ts',
  'documents.ts',
  'perspectivesAndBooks.ts'
];

let errors = 0;

for (const f of requiredDataFiles) {
  const full = path.join(dataDir, f);
  if (!fs.existsSync(full)) {
    console.error(`MISSING data file: ${f}`);
    errors++;
  } else {
    const content = fs.readFileSync(full, 'utf8');
    if (content.length < 1500) {
      console.error(`DATA FILE TOO SHORT (possible empty shell): ${f} (${content.length} chars)`);
      errors++;
    }
  }
}

// Verify every ./media/* reference in src/ and public/sw.js exists on disk
const filesToScan = [
  ...requiredDataFiles.map((f) => path.join(dataDir, f)),
  path.join(root, 'src', 'components', 'HomeView.tsx'),
  path.join(root, 'public', 'sw.js')
];

const mediaRefs = new Set();
const mediaRegex = /\.\/media\/([a-zA-Z0-9._-]+)/g;

for (const filePath of filesToScan) {
  const content = fs.readFileSync(filePath, 'utf8');
  let m;
  while ((m = mediaRegex.exec(content)) !== null) {
    mediaRefs.add(m[1]);
  }
}

for (const filename of mediaRefs) {
  const abs = path.join(mediaDir, filename);
  if (!fs.existsSync(abs) || fs.statSync(abs).size < 1024) {
    console.error(`BROKEN OR EMPTY MEDIA ASSET: public/media/${filename}`);
    errors++;
  }
}

// Verify all 10 required people dossiers exist in people.ts
const peopleSrc = fs.readFileSync(path.join(dataDir, 'people.ts'), 'utf8');
const requiredPeople = [
  '章伯钧',
  '罗隆基',
  '储安平',
  '林希翎',
  '费孝通',
  '钱伟长',
  '王蒙',
  '丁玲',
  '艾青',
  '普通右派知识分子群体'
];
for (const name of requiredPeople) {
  if (!peopleSrc.includes(`name: '${name}'`)) {
    console.error(`MISSING REQUIRED PERSON DOSSIER: ${name}`);
    errors++;
  }
}

// Verify Chu Anping unverifiedWarning exists
if (!peopleSrc.includes('unverifiedWarning')) {
  console.error('MISSING Chu Anping fact-vs-speculation boundary warning');
  errors++;
}

// Verify statistics official & rehabilitation figures with source/scope/definition
const statsSrc = fs.readFileSync(path.join(dataDir, 'statistics.ts'), 'utf8');
for (const token of ['552,973', '552,877', 'statTime:', 'scope:', 'definition:', 'source:']) {
  if (!statsSrc.includes(token)) {
    console.error(`STATISTICS INTEGRITY FAILURE: missing ${token}`);
    errors++;
  }
}

if (errors > 0) {
  console.error(`Historical data verification FAILED with ${errors} error(s).`);
  process.exit(1);
}

console.log(
  `Historical data verification PASSED: ${requiredDataFiles.length} data files, ${mediaRefs.size} verified local PD media assets, 10 people dossiers, and statistics rigor checks OK.`
);
