import React, { useState, useRef } from "react";
import { validateImageFile } from "../../utils/fileUpload";
import styles from "./ImageUpload.module.scss";

interface ImageUploadProps {
  onFileSelect?: (files: File[]) => void; // Updated to handle multiple files
  currentImageUrl?: string;
  disabled?: boolean;
  multiple?: boolean; // Allow multiple file selection
  maxFiles?: number; // Maximum number of files
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  onFileSelect,
  currentImageUrl,
  disabled = false,
  multiple = true,
  maxFiles = 5,
}) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize preview if currentImageUrl is provided
  React.useEffect(() => {
    if (currentImageUrl && previewUrls.length === 0) {
      setPreviewUrls([currentImageUrl]);
    }
  }, [currentImageUrl]);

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

    // Limit files if maxFiles is set
    const filesToAdd = multiple
      ? validFiles.slice(0, Math.max(0, maxFiles - selectedFiles.length))
      : [validFiles[0]];

    if (filesToAdd.length === 0) {
      alert(`Maximum ${maxFiles} files allowed`);
      return;
    }

    // Create preview URLs
    const newPreviewUrls = filesToAdd.map((file) => URL.createObjectURL(file));

    const newSelectedFiles = multiple
      ? [...selectedFiles, ...filesToAdd]
      : filesToAdd;
    const newAllPreviewUrls = multiple
      ? [...previewUrls, ...newPreviewUrls]
      : newPreviewUrls;

    setSelectedFiles(newSelectedFiles);
    setPreviewUrls(newAllPreviewUrls);

    // Pass files to parent
    onFileSelect?.(newSelectedFiles);
  };

  const handleRemoveFile = (index: number) => {
    const newSelectedFiles = selectedFiles.filter((_, i) => i !== index);
    const newPreviewUrls = previewUrls.filter((_, i) => i !== index);

    // Cleanup blob URL
    if (previewUrls[index] && previewUrls[index].startsWith("blob:")) {
      URL.revokeObjectURL(previewUrls[index]);
    }

    setSelectedFiles(newSelectedFiles);
    setPreviewUrls(newPreviewUrls);
    onFileSelect?.(newSelectedFiles);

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

    const files = Array.from(e.dataTransfer.files).filter((file) =>
      file.type.startsWith("image/")
    );

    if (files.length === 0) {
      alert("Please drop image files");
      return;
    }

    const validFiles = files.filter((file) => validateImageFile(file));
    if (validFiles.length === 0) return;

    // Limit files if maxFiles is set
    const filesToAdd = multiple
      ? validFiles.slice(0, Math.max(0, maxFiles - selectedFiles.length))
      : [validFiles[0]];

    if (filesToAdd.length === 0) {
      alert(`Maximum ${maxFiles} files allowed`);
      return;
    }

    // Create preview URLs
    const newPreviewUrls = filesToAdd.map((file) => URL.createObjectURL(file));

    const newSelectedFiles = multiple
      ? [...selectedFiles, ...filesToAdd]
      : filesToAdd;
    const newAllPreviewUrls = multiple
      ? [...previewUrls, ...newPreviewUrls]
      : newPreviewUrls;

    setSelectedFiles(newSelectedFiles);
    setPreviewUrls(newAllPreviewUrls);
    onFileSelect?.(newSelectedFiles);
  };

  return (
    <div className={styles.imageUpload}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        onChange={handleFileSelect}
        disabled={disabled}
        className={styles.hiddenInput}
        id="image-upload"
      />

      {previewUrls.length > 0 ? (
        <div className={styles.imagePreview}>
          {previewUrls.map((url, index) => (
            <div key={index} className={styles.imageItem}>
              <img
                src={url}
                alt={`Preview ${index + 1}`}
                className={styles.previewImage}
              />
              <div className={styles.imageActions}>
                <button
                  type="button"
                  onClick={() => handleRemoveFile(index)}
                  disabled={disabled}
                  className={styles.removeBtn}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {multiple && selectedFiles.length < maxFiles && (
            <div className={styles.addMore}>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={disabled}
                className={styles.addMoreBtn}
              >
                Add More Images ({selectedFiles.length}/{maxFiles})
              </button>
            </div>
          )}
        </div>
      ) : (
        <div
          className={styles.uploadArea}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => !disabled && fileInputRef.current?.click()}
        >
          <div className={styles.uploadContent}>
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
              <p className={styles.uploadSubtext}>
                PNG, JPG, WebP up to 5MB{" "}
                {multiple ? `(max ${maxFiles} files)` : "(single file)"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
