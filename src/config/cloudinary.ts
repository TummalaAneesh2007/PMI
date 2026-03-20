// Cloudinary Image URLs Configuration
export const CLOUDINARY_URLS = {
  // Logo
  logo: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002640/pmi-toolings/logo/Logo.jpg",
  
  // Template Images
  homePage: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002642/pmi-toolings/templates/Home_page.jpg",
  products: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002644/pmi-toolings/templates/Products.jpg",
  aboutUs: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002648/pmi-toolings/templates/About_us.jpg",
  qualityAndCertification: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002650/pmi-toolings/templates/Quality%20and%20certification.jpg",
  industriesWePower: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002652/pmi-toolings/templates/Industries%20we%20power.jpg",
  contactUs: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002654/pmi-toolings/templates/Contact_us.jpg",
  
  // Home Page Images
  homePage1: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002655/pmi-toolings/home/Home%20page%201.jpg",
  dieCastingDies: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002656/pmi-toolings/home/die-casting-dies.jpg",
  postMainImage: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002657/pmi-toolings/home/Post-%E4%B8%BB%E5%9B%BE.jpg",
  
  // Product Images
  foundryPatterns: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002658/pmi-toolings/products/foundry-patterns.jpg",
  plasticMoulding: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002660/pmi-toolings/products/Plastic%20moulding.jpg",
  hydraulicEndFittings: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002661/pmi-toolings/products/Hydrallic%20end%20fittings.jpg",
  
  // Industry Photos
  automotive: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002663/pmi-toolings/industries/Automotive.jpg",
  heavyEarth: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002665/pmi-toolings/industries/Heavy_earth.jpg",
  oilAndGas: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002666/pmi-toolings/industries/Oil_and_gas.jpg",
  petroleum: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002667/pmi-toolings/industries/Petrolium.jpg",
  industrialMachine: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002668/pmi-toolings/industries/Industriel_machine.jpg",
  
  // Team Photos
  bhanuPrasad: "https://res.cloudinary.com/dss88jc7v/image/upload/v1774002669/pmi-toolings/team/Bhanu%20prasad.jpg"
};

// Helper function to get optimized image URL
export const getOptimizedImageUrl = (url: string, width?: number, height?: number, quality?: number) => {
  if (!url) return url;
  
  const urlObj = new URL(url);
  const params = new URLSearchParams(urlObj.search);
  
  if (width) params.set('w', width.toString());
  if (height) params.set('h', height.toString());
  if (quality) params.set('q', quality.toString());
  
  // Add auto optimization
  params.set('f_auto', 'auto');
  params.set('q_auto', 'auto');
  
  urlObj.search = params.toString();
  return urlObj.toString();
};
