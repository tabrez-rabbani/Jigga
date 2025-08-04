/**
 * Utility functions for image optimization and handling
 */

/**
 * Get the most optimized image path based on the original path
 * This function checks if WebP or AVIF versions exist and returns the appropriate path
 * 
 * @param {string} imagePath - Original image path (e.g., /img/hero.png)
 * @returns {string} - Optimized image path
 */
export function getOptimizedImagePath(imagePath) {
  if (!imagePath) return '';
  
  // Extract path components
  const pathParts = imagePath.split('.');
  if (pathParts.length < 2) return imagePath;
  
  const extension = pathParts.pop().toLowerCase();
  const basePath = pathParts.join('.');
  
  // Check if the image is one of the large images that have been optimized
  const largeImages = [
    '/img/hero_section',
    '/img/jigga',
    '/img/jigga1',
    '/img/brand',
    '/img/about_img2',
    '/img/what_do_you_get',
    '/img/required_to_start',
    '/img/support',
    '/img/timeline'
  ];
  
  // For large images, use the optimized version
  if (largeImages.some(img => basePath.includes(img))) {
    return `${basePath}_optimized.${extension}`;
  }
  
  return imagePath;
}

/**
 * Generate a simple blur data URL for image placeholders
 * 
 * @returns {string} - Base64 encoded tiny transparent placeholder
 */
export function getBlurDataURL() {
  return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+P+/HgAFdQIwcIB0NAAAAABJRU5ErkJggg==';
}

/**
 * Get appropriate image sizes attribute based on the image type
 * 
 * @param {string} type - Type of image (hero, thumbnail, etc.)
 * @returns {string} - Sizes attribute for responsive images
 */
export function getImageSizes(type) {
  switch (type) {
    case 'hero':
      return '(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw';
    case 'gallery':
      return '(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw';
    case 'menu':
      return '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw';
    case 'thumbnail':
      return '(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw';
    default:
      return '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw';
  }
}