import * as fs from 'fs';

const filePath = 'app/page.tsx';
let content = fs.readFileSync(filePath, 'utf-8');

const replacements = [
  // increase white border opacity for better visibility
  { from: /rgba\(255,255,255,0\.03\)/g, to: 'rgba(255,255,255,0.08)' },
  { from: /rgba\(255,255,255,0\.04\)/g, to: 'rgba(255,255,255,0.1)' },
  { from: /rgba\(255,255,255,0\.05\)/g, to: 'rgba(255,255,255,0.12)' },
  { from: /rgba\(255,255,255,0\.06\)/g, to: 'rgba(255,255,255,0.15)' },
  { from: /rgba\(255,255,255,0\.07\)/g, to: 'rgba(255,255,255,0.18)' },
  { from: /rgba\(255,255,255,0\.08\)/g, to: 'rgba(255,255,255,0.2)' },
  // brighten dark backgrounds
  { from: /rgba\(20,20,20,0\.4\)/g, to: 'rgba(40,40,40,0.6)' },
  { from: /rgba\(10,10,10,0\.85\)/g, to: 'rgba(20,20,20,0.85)' },
];

for (const r of replacements) {
  content = content.replace(r.from, r.to);
}

fs.writeFileSync(filePath, content, 'utf-8');
console.log('Replacements done part 2');
