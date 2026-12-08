const fs = require('fs');
const pdfParse = require('pdf-parse');

async function testPdf() {
  try {
    const dataBuffer = fs.readFileSync('C:\\Users\\ASUS\\OneDrive\\Desktop\\new p\\backend\\package.json'); // Just reading any file to see if pdf-parse crashes when initialized or used on non-pdf. But wait, I need a real PDF.
    // I will generate a simple pdf or use pdfParse to see if the module loads.
    console.log('pdfParse loaded:', typeof pdfParse);
  } catch (err) {
    console.error(err);
  }
}

testPdf();
