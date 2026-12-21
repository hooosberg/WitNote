const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const INPUT_IMAGE = process.argv[2];
const OUTPUT_DIR = process.argv[3] || path.resolve(__dirname, '../build/dmg-background');

if (!INPUT_IMAGE) {
    console.error('Usage: node scripts/process-bg.js <input-image-path> [output-dir]');
    process.exit(1);
}

async function processImage() {
    try {
        console.log(`Processing image: ${INPUT_IMAGE}`);
        
        // 1. Create Retina version (1080x760)
        // We crop the center to fit aspect ratio
        await sharp(INPUT_IMAGE)
            .resize(1080, 760, {
                fit: 'cover',
                position: 'center'
            })
            .toFile(path.join(OUTPUT_DIR, 'background@2x.png')); // Save as @2x for Retina
            
        console.log('✅ Created background@2x.png (1080x760)');

        // 2. Create Standard version (540x380)
        await sharp(INPUT_IMAGE)
            .resize(540, 380, {
                fit: 'cover',
                position: 'center'
            })
            .toFile(path.join(OUTPUT_DIR, 'background.png'));
            
        console.log('✅ Created background.png (540x380)');
        
    } catch (error) {
        console.error('Error processing image:', error);
        process.exit(1);
    }
}

processImage();
