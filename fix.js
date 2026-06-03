const fs = require('fs');
let file = fs.readFileSync('app/page.tsx', 'utf8');
file = file.replace(/<textarea/g, '<textarea suppressHydrationWarning');
file = file.replace(/<select /g, '<select suppressHydrationWarning ');
fs.writeFileSync('app/page.tsx', file);
