const fs = require('fs');
let content = fs.readFileSync('app/page.tsx', 'utf8');

const startStr = '        {/* SECTION 6: STUDI KASUS */}';
const endStr = '        {/* SECTION 7: PERJALANAN */}';

const startIndex = content.indexOf(startStr);
const endIndex = content.indexOf(endStr);

if (startIndex !== -1 && endIndex !== -1) {
  content = content.slice(0, startIndex) + content.slice(endIndex);
  fs.writeFileSync('app/page.tsx', content);
  console.log('Removed section');
} else {
  console.log('Not found');
}
