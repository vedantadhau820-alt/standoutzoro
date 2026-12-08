import fs from 'node:fs';
import path from 'node:path';
const root = process.cwd();
const file = path.join(root, 'JS/features/cards/catalogue-data.js');
if (!fs.existsSync(file)) throw new Error('Run from StandOut project root.');
let text = fs.readFileSync(file, 'utf8');
const corrections = [
 ['assets/cards/season-03-dhurandhar.jpeg', 'assets/cards/season-04-dhurandar.jpeg'],
 ['assets/cards/season-03-2026.jpeg', 'assets/cards/season-04-2026.jpeg']
];
for (const [wrong, right] of corrections) {
 if (!text.includes(wrong)) continue;
 if (!fs.existsSync(path.join(root, right))) throw new Error(`Missing artwork: ${right}. Verify your actual asset names before editing.`);
 text = text.split(wrong).join(right);
}
const previous = fs.readFileSync(file, 'utf8');
if (text !== previous) {
 if (!fs.existsSync(file + '.before-season-fix.bak')) fs.writeFileSync(file + '.before-season-fix.bak', previous);
 fs.writeFileSync(file, text);
 console.log('Corrected December artwork paths.');
} else console.log('No known incorrect paths found; existing catalogue unchanged.');
console.log('Remember to bump your current service worker CACHE_NAME and redeploy.');
