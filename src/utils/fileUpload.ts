import IMAGE_UPLOAD_CONFIG, { isDevelopment } from "../config/imageUpload";

export const uploadImage = async (file: File): Promise<string> => {
  // For Rails Active Storage, we'll return the file object
  // The actual upload will be handled by the GraphQL mutation
  if (isDevelopment) {
    // In development, create a local preview URL
    const imageUrl = URL.createObjectURL(file);
    console.warn("Using local URL for development:", imageUrl);
    return imageUrl;
  }

  // For production with Rails Active Storage, we'll need to handle this differently
  // The file will be uploaded as part of the GraphQL mutation
  // For now, return a preview URL
  const imageUrl = URL.createObjectURL(file);
  return imageUrl;
};

// Store the actual file for the mutation
let currentImageFile: File | null = null;

export const setCurrentImageFile = (file: File | null) => {
  currentImageFile = file;
};

export const getCurrentImageFile = (): File | null => {
  return currentImageFile;
};

export const validateImageFile = (file: File): boolean => {
  const { allowedTypes, maxFileSize } = IMAGE_UPLOAD_CONFIG.validation;

  if (!allowedTypes.includes(file.type)) {
    alert(
      `Please select a valid image file (${allowedTypes
        .join(", ")
        .replace(/image\//g, "")
        .toUpperCase()})`
    );
    return false;
  }

  if (file.size > maxFileSize) {
    alert(
      `Image size should be less than ${Math.round(
        maxFileSize / (1024 * 1024)
      )}MB`
    );
    return false;
  }

  return true;
};
