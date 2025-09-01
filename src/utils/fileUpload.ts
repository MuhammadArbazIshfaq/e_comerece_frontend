import IMAGE_UPLOAD_CONFIG from "../config/imageUpload";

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
