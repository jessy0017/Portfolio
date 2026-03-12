import { jsPDF } from 'jspdf';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the resume image
const resumeImagePath = path.join(__dirname, 'public', 'resume.png');
const outputPath = path.join(__dirname, 'public', 'resume.pdf');

// Read image as base64
const imageData = fs.readFileSync(resumeImagePath);
const base64Image = `data:image/png;base64,${imageData.toString('base64')}`;

// Create a new PDF document
// Standard US Letter size: 8.5 x 11 inches = 216 x 279 mm
const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'letter'
});

// Get image dimensions to calculate aspect ratio
const img = new Image();
img.src = base64Image;

// Add image to PDF
// Letter size: 216mm x 279mm
// Leave some margin: 10mm on each side
const pageWidth = 216;
const pageHeight = 279;
const margin = 10;
const maxWidth = pageWidth - (2 * margin);
const maxHeight = pageHeight - (2 * margin);

// Add the image to fit the page
pdf.addImage(base64Image, 'PNG', margin, margin, maxWidth, maxHeight);

// Save the PDF
pdf.save(outputPath);

console.log('✅ Resume PDF created successfully at:', outputPath);
