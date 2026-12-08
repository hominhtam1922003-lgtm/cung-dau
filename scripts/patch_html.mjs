import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const p = path.resolve(__dirname, '..', 'public', 'index.html');
let h = fs.readFileSync(p, 'utf8');

h = h.replace(/<meta name="theme-color" content="[^"]*">/, '<meta name="theme-color" content="#1b365d">');
h = h.replace(/<meta name="apple-mobile-web-app-title" content="[^"]*">/, '<meta name="apple-mobile-web-app-title" content="Cẩm Tú">');
h = h.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="Cẩm Tú Luân Hồi — game cung đình, thời trang và lựa chọn vận mệnh phiên bản Thanh Hoa Sứ.">');
h = h.replace(/<title>[^<]*<\/title>/, '<title>Cẩm Tú Luân Hồi · Ngọc Điện Hoa Chương</title>');
h = h.replace(/aria-label="Game Phượng Hoàng Trùng Sinh"/, 'aria-label="Game Cẩm Tú Luân Hồi"');

if (!h.includes('overhaul.css')) {
  h = h.replace('</head>', '  <link rel="stylesheet" href="overhaul.css?v=2">\n</head>');
}
h = h.replace('client-2ce80f3f7715fbc7.mjs', 'client-camtu.mjs');
if (!h.includes('overhaul-ui.mjs')) {
  h = h.replace('</body>', '  <script type="module" src="overhaul-ui.mjs?v=2"></script>\n</body>');
}

fs.writeFileSync(p, h, 'utf8');
console.log('Patched index.html OK:', {
  hasOverhaulCss: h.includes('overhaul.css'),
  hasOverhaulJs: h.includes('overhaul-ui.mjs'),
  hasCamtuClient: h.includes('client-camtu.mjs'),
  hasOldTitle: h.includes('Phượng Hoàng Trùng Sinh')
});
