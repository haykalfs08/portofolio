const fs = require('fs');
let content = fs.readFileSync('app/page.tsx', 'utf8');

content = content.replace(/backdrop-blur-\[20px\] saturate-\[180%\]/g, 'backdrop-blur-md');
// reduce dpr of GradientBlinds
content = content.replace(/<GradientBlinds/g, '<GradientBlinds dpr={typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 1) : 1} ');

fs.writeFileSync('app/page.tsx', content);
console.log('Optimized performance in page.tsx');
