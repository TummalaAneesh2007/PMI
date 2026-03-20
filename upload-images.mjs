import cloudinary from 'cloudinary';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configure Cloudinary
cloudinary.v2.config({
  cloud_name: 'dss88jc7v',
  api_key: '768877457265527',
  api_secret: 'lAbT7fDM1uA-mcO89WCpwru94qk'
});

// Image folders and files to upload
const imagesToUpload = [
  // Logo
  { path: 'Logo.jpeg', folder: 'logo' },
  
  // Template images
  { path: 'templates1/Home_page.png', folder: 'templates' },
  { path: 'templates1/Products.png', folder: 'templates' },
  { path: 'templates1/About_us.png', folder: 'templates' },
  { path: 'templates1/Quality and certification.png', folder: 'templates' },
  { path: 'templates1/Industries we power.png', folder: 'templates' },
  { path: 'templates1/Contact_us.png', folder: 'templates' },
  
  // Home page images
  { path: 'Home page/Home page 1.jpg', folder: 'home' },
  { path: 'Home page/die-casting-dies.jpg', folder: 'home' },
  { path: 'Home page/Post-主图.jpg', folder: 'home' },
  
  // Product images
  { path: 'product images/foundry-patterns.jpg', folder: 'products' },
  { path: 'product images/Plastic moulding.jpg', folder: 'products' },
  { path: 'product images/Hydrallic end fittings.jpg', folder: 'products' },
  
  // Industry photos
  { path: 'INDUSTRIE_PHOTOS/Automotive.png', folder: 'industries' },
  { path: 'INDUSTRIE_PHOTOS/Heavy_earth.png', folder: 'industries' },
  { path: 'INDUSTRIE_PHOTOS/Oil_and_gas.png', folder: 'industries' },
  { path: 'INDUSTRIE_PHOTOS/Petrolium.png', folder: 'industries' },
  { path: 'INDUSTRIE_PHOTOS/Industriel_machine.png', folder: 'industries' },
  
  // Team photos
  { path: 'Team_pictures/Bhanu prasad.jpeg', folder: 'team' }
];

async function uploadImages() {
  console.log('🚀 Starting Cloudinary upload...');
  
  const uploadedImages = {};
  
  for (const image of imagesToUpload) {
    try {
      const fullPath = path.join(__dirname, image.path);
      
      if (!fs.existsSync(fullPath)) {
        console.log(`⚠️  File not found: ${image.path}`);
        continue;
      }
      
      console.log(`📤 Uploading: ${image.path}`);
      
      const result = await cloudinary.v2.uploader.upload(fullPath, {
        folder: `pmi-toolings/${image.folder}`,
        public_id: path.basename(image.path, path.extname(image.path)),
        resource_type: 'auto',
        quality: 'auto',
        fetch_format: 'auto'
      });
      
      // Store the URL with a clean key name
      const keyName = path.basename(image.path, path.extname(image.path))
        .replace(/[^a-zA-Z0-9]/g, '_')
        .toLowerCase();
      
      uploadedImages[keyName] = result.secure_url;
      
      console.log(`✅ Uploaded: ${image.path} -> ${result.secure_url}`);
      
    } catch (error) {
      console.error(`❌ Error uploading ${image.path}:`, error.message);
    }
  }
  
  // Save the URLs to a file
  fs.writeFileSync(
    path.join(__dirname, 'cloudinary-urls.json'),
    JSON.stringify(uploadedImages, null, 2)
  );
  
  console.log('\n🎉 Upload complete!');
  console.log('📄 URLs saved to: cloudinary-urls.json');
  console.log('\n📋 Uploaded URLs:');
  Object.entries(uploadedImages).forEach(([key, url]) => {
    console.log(`${key}: ${url}`);
  });
}

uploadImages().catch(console.error);
