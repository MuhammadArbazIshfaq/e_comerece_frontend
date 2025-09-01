// Image upload configuration
export const IMAGE_UPLOAD_CONFIG = {
  // Cloudinary configuration (replace with your actual values)
  cloudinary: {
    cloudName: "your_cloud_name", // Replace with your Cloudinary cloud name
    uploadPreset: "your_upload_preset", // Replace with your upload preset
    apiUrl: "https://api.cloudinary.com/v1_1/your_cloud_name/image/upload",
  },

  // Alternative: You can also use other services like AWS S3, Firebase Storage, etc.
  // aws: {
  //   bucket: 'your-bucket-name',
  //   region: 'your-region',
  //   accessKeyId: 'your-access-key',
  //   secretAccessKey: 'your-secret-key',
  // },

  // File validation settings
  validation: {
    allowedTypes: ["image/jpeg", "image/jpg", "image/png", "image/webp"],
    maxFileSize: 5 * 1024 * 1024, // 5MB in bytes
    maxWidth: 2000, // Maximum width in pixels
    maxHeight: 2000, // Maximum height in pixels
  },

  // Fallback settings for development
  development: {
    useLocalUrls: true, // Set to true for development with local URLs
  },
};

// Helper function to check if we're in development mode
export const isDevelopment = import.meta.env.MODE === "development";

// Helper function to get the appropriate API URL based on environment
export const getImageUploadUrl = () => {
  if (isDevelopment && IMAGE_UPLOAD_CONFIG.development.useLocalUrls) {
    // In development, you might want to use a local upload endpoint
    return "/api/upload"; // Replace with your local API endpoint
  }
  return IMAGE_UPLOAD_CONFIG.cloudinary.apiUrl;
};

export default IMAGE_UPLOAD_CONFIG;
