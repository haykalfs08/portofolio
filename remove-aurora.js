const fs = require('fs');
let content = fs.readFileSync('app/page.tsx', 'utf8');

// replace Aurora component
content = content.replace(/<Aurora[\s\S]*?\/>/g, '');
// remove Aurora import
content = content.replace(/import Aurora from '\.\/Aurora';\n/g, '');

fs.writeFileSync('app/page.tsx', content);
console.log('Removed Aurora');
