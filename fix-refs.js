const fs = require('fs');
let content = fs.readFileSync('app/page.tsx', 'utf8');

// 1. Remove from navLinks
content = content.replace(
  "const navLinks = ['Beranda', 'Tentang', 'Keahlian', 'Proyek', 'Studi Kasus', 'Perjalanan', 'Kontak'];",
  "const navLinks = ['Beranda', 'Tentang', 'Keahlian', 'Proyek', 'Perjalanan', 'Kontak'];"
);

// 2. The 'Lihat Studi Kasus' button. Let's look for how it's structured.
// '<a href="#studi-kasus" className="w-full sm:w-auto text-center font-dm px-8 py-4 rounded-sm border border-white/15 text-[#a0a0a0] font-medium text-sm hover:border-[#7c3aed]/40 hover:text-[#a78bfa] transition-all">\n                Lihat Studi Kasus\n              </a>'

const btnToRemove = '<a href="#studi-kasus" className="w-full sm:w-auto text-center font-dm px-8 py-4 rounded-sm border border-white/15 text-[#a0a0a0] font-medium text-sm hover:border-[#7c3aed]/40 hover:text-[#a78bfa] transition-all">\\n                Lihat Studi Kasus\\n              </a>';

const match1 = content.match(/<a href="#studi-kasus" [^>]+>[\s\S]*?<\/a>/);
if (match1) {
    content = content.replace(match1[0], '');
}

// 3. The 'Studi Kasus <ArrowRight' button
const match2 = content.match(/<a href="#studi-kasus" [^>]+>[\s\S]*?Studi Kasus <ArrowRight[\s\S]*?<\/a>/);
if (match2) {
    content = content.replace(match2[0], '');
}

fs.writeFileSync('app/page.tsx', content);
console.log('Fixed references');
