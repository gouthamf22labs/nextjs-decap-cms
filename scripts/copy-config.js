const fs = require('fs');
const path = require('path');

const sourcePath = path.join(__dirname, '../public/admin/config.yml');
const targetPath = path.join(__dirname, '../out/config.yml');

if (fs.existsSync(sourcePath)) {
    fs.copyFileSync(sourcePath, targetPath);
    console.log('✅ Copied config.yml to out/');
} else {
    console.error('❌ Source config.yml not found at:', sourcePath);
} 