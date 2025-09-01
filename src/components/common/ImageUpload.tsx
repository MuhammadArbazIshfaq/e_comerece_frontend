import React, { useState, useRef } from "react";
import {
  uploadImage,
  validateImageFile,
  setCurrentImageFile,
} from "../../utils/fileUpload";
import styles from "./ImageUpload.module.scss";

interface ImageUploadProps {
  onImageUpload: (imageUrl: string) => void;
  onFileSelect?: (file: File | null) => void; // New prop to pass the file
  currentImageUrl?: string;
  disabled?: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  onImageUpload,
  onFileSelect,
  currentImageUrl,
  disabled = false,
}) => {
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    currentImageUrl || null
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    // Validate all files
    const validFiles = files.filter((file) => validateImageFile(file));
    if (validFiles.length === 0) {
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      return;
    }

    setUploading(true);
    try {
      // Create preview for the first file
      const firstFile = validFiles[0];
      const localPreviewUrl = URL.createObjectURL(firstFile);
      setPreviewUrl(localPreviewUrl);

      // Pass all valid files to parent
      if (validFiles.length === 1) {
        onFileSelect?.(validFiles[0]);
      } else {
        // For multiple files, we'll pass them one by one or handle differently
        validFiles.forEach((file) => onFileSelect?.(file));
      }

      // Upload the first image for preview
      const imageUrl = await uploadImage(firstFile);
      onImageUpload(imageUrl);

      // Update preview with the uploaded URL if different
      if (imageUrl !== localPreviewUrl) {
        setPreviewUrl(imageUrl);
      }
    } catch (error) {
      console.error("Failed to upload image:", error);
      alert("Failed to upload image. Please try again.");
      setPreviewUrl(null);
      onFileSelect?.(null);
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = () => {
    setPreviewUrl(null);
    onImageUpload("");
    onFileSelect?.(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (disabled) return;

    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find((file) => file.type.startsWith("image/"));

    if (!imageFile) {
      alert("Please drop an image file");
      return;
    }

    if (!validateImageFile(imageFile)) return;

    setUploading(true);
    try {
      const localPreviewUrl = URL.createObjectURL(imageFile);
      setPreviewUrl(localPreviewUrl);

      // Store the file for the mutation
      onFileSelect?.(imageFile);

      const imageUrl = await uploadImage(imageFile);
      onImageUpload(imageUrl);

      if (imageUrl !== localPreviewUrl) {
        setPreviewUrl(imageUrl);
      }
    } catch (error) {
      console.error("Failed to upload image:", error);
      alert("Failed to upload image. Please try again.");
      setPreviewUrl(null);
      onFileSelect?.(null);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={styles.imageUpload}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple // Allow multiple file selection
        onChange={handleFileSelect}
        disabled={disabled || uploading}
        className={styles.hiddenInput}
        id="image-upload"
      />

      {previewUrl ? (
        <div className={styles.imagePreview}>
          <img
            src={previewUrl}
            alt="Product preview"
            className={styles.previewImage}
          />
          <div className={styles.imageActions}>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled || uploading}
              className={styles.changeBtn}
            >
              {uploading ? "Uploading..." : "Change Image"}
            </button>
            <button
              type="button"
              onClick={handleRemoveImage}
              disabled={disabled || uploading}
              className={styles.removeBtn}
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`${styles.uploadArea} ${
            uploading ? styles.uploading : ""
          }`}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() =>
            !disabled && !uploading && fileInputRef.current?.click()
          }
        >
          <div className={styles.uploadContent}>
            {uploading ? (
              <div className={styles.uploadingState}>
                <div className={styles.spinner}></div>
                <p>Uploading image...</p>
              </div>
            ) : (
              <div className={styles.defaultState}>
                <svg
                  className={styles.uploadIcon}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                <p className={styles.uploadText}>
                  <strong>Click to upload</strong> or drag and drop
                </p>
                <p className={styles.uploadSubtext}>PNG, JPG, WebP up to 5MB</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
