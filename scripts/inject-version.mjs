import { readFileSync, writeFileSync } from 'fs';
const gradle = readFileSync('android/app/build.gradle', 'utf8');
const ver = gradle.match(/versionName\s+"([^"]+)"/)[1];
let html = readFileSync('www/index.html', 'utf8');
html = html.replace(/data-i18n-param-version="[^"]*"/, `data-i18n-param-version="${ver}"`)
           .replace(/>Version [^<]*</, `>Version ${ver}<`);
writeFileSync('www/index.html', html);
console.log('version injected:', ver);
let sw = readFileSync('www/sw.js', 'utf8');
sw = sw.replace(/const CACHE_NAME = '[^']*'/,
  `const CACHE_NAME = 'sudoku-${ver}-${Date.now()}'`);
writeFileSync('www/sw.js', sw);
console.log('sw cache busted');
