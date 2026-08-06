const fs = require('fs');
const path = require('path');

const dir = "c:\\Smart Fusion\\Slot 5\\First 80 websites\\Mattress & Bedding Store";

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
let updatedCount = 0;

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace old navy/slate color palette with luxury ivory/gold palette
    const oldColors = [
        ["'#FBFBF9'", "'#F8F5F0'"],
        ["'#F4EFEA'", "'#F2ECE3'"],
        ["'#E6DED4'", "'#E8DFD2'"],
        ["'#C7BDB1'", "'#DDD6CC'"],
        ["'#8A9BA8'", "'#C8A97E'"],
        ["'#5C748D'", "'#C8A97E'"],
        ["'#2C3E50'", "'#C8A97E'"],
        ["'#1F2D3D'", "'#2F3640'"],
        ["'#131C27'", "'#1E252D'"],
        ["'#0B1017'", "'#171717'"],
    ];

    let changed = false;
    oldColors.forEach(([from, to]) => {
        if (content.includes(from)) {
            content = content.split(from).join(to);
            changed = true;
        }
    });

    if (changed) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log('Updated: ' + file);
        updatedCount++;
    } else {
        console.log('No change: ' + file);
    }
});

console.log('Done. ' + updatedCount + ' files updated.');
