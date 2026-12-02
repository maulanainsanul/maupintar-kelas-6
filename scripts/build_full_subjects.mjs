import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { group1Subjects } from './data/group1.mjs';
import { group2Subjects } from './data/group2.mjs';
import { group3Subjects } from './data/group3.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const allSubjects = [
  ...group1Subjects,
  ...group2Subjects,
  ...group3Subjects
];

console.log('Total subjects count:', allSubjects.length);

// Generate src/data/subjects.ts content
const fileHeader = `import type { SubjectInfo } from '../types';

export const SUBJECTS: SubjectInfo[] = `;

const jsonString = JSON.stringify(allSubjects, null, 2);
const fullContent = `${fileHeader}${jsonString};\n`;

const targetPath = path.resolve(__dirname, '../src/data/subjects.ts');
fs.writeFileSync(targetPath, fullContent, 'utf-8');
console.log('Successfully wrote src/data/subjects.ts with', allSubjects.length, 'subjects!');
