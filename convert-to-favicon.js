// Script to convert PNG to ICO format
// This is a guide script - you'll need to install dependencies to run it

console.log(`
To convert your logo to favicon format, follow these steps:

1. Install the required package:
   npm install to-ico fs-extra

2. Then run this script with Node.js:
   node convert-to-favicon.js

This script will:
- Read your 'travelease logo.png' file
- Convert it to favicon.ico format
- Save it in the public folder
`);

// Uncomment the following code if you want to actually run the conversion
/*
const fs = require('fs-extra');
const toIco = require('to-ico');
const path = require('path');

async function convertToIco() {
  try {
    // Read the PNG file
    const pngBuffer = await fs.readFile(path.join(__dirname, 'public', 'travelease logo.png'));
    
    // Convert to ICO
    const icoBuffer = await toIco([pngBuffer], {
      sizes: [16, 24, 32, 48, 64]
    });
    
    // Write the ICO file
    await fs.writeFile(path.join(__dirname, 'public', 'favicon.ico'), icoBuffer);
    
    console.log('Favicon created successfully!');
  } catch (error) {
    console.error('Error converting to favicon:', error);
  }
}

// Run the conversion
convertToIco();
*/