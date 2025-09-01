import { useState, useCallback } from "react";
import { UPLOAD_PRODUCT_IMAGES_QUERY } from "../../apis/admin/products";
import { executeMultipartGraphQL } from "../../utils/graphqlMultipartUpload";
import {
  showSuccessToast,
  showErrorToast,
  showInfoToast,
} from "../../components/common/CustomToast";

export const useImageUpload = () => {
  const [isUploading, setIsUploading] = useState<string | null>(null);

  const uploadImages = useCallback(
    async (
      productId: string,
      images: File[]
    ): Promise<{
      success: boolean;
      product?: any;
      errors?: string[];
    }> => {
      if (!images || images.length === 0) {
        return { success: true }; // No images to upload
      }

      setIsUploading(productId);
      try {
        console.log("Uploading images for product:", productId);
        console.log(
          "Images to upload:",
          images.map((f) => ({ name: f.name, size: f.size }))
        );

        showInfoToast(`Uploading ${images.length} image(s)...`);

        // Use the utility function with query from API file
        const result = await executeMultipartGraphQL(
          "http://localhost:3000/graphql",
          {
            query: UPLOAD_PRODUCT_IMAGES_QUERY,
            variables: {
              productId: productId,
              images: images,
            },
          }
        );

        console.log("Upload result:", result);

        if (result.errors) {
          console.error("GraphQL errors:", result.errors);
          const errorMessage = result.errors
            .map((err: any) => err.message)
            .join(", ");
          showErrorToast(`Image upload failed: ${errorMessage}`);
          return {
            success: false,
            errors: result.errors.map((err: any) => err.message),
          };
        }

        const uploadResponse = result.data?.uploadProductImages;

        if (uploadResponse?.errors?.length) {
          const errorMessage = uploadResponse.errors.join(", ");
          showErrorToast(`Image upload failed: ${errorMessage}`);
          return {
            success: false,
            errors: uploadResponse.errors,
          };
        }

        if (uploadResponse?.product) {
          console.log(
            "Images uploaded successfully:",
            uploadResponse.product.imageUrls
          );
          showSuccessToast(`Successfully uploaded ${images.length} image(s)!`);
          return {
            success: true,
            product: uploadResponse.product,
          };
        }

        return {
          success: false,
          errors: ["No product data returned"],
        };
      } catch (error: any) {
        console.error("Image upload failed:", error);
        const errorMessage = error.message || "Image upload failed";
        showErrorToast(`Image upload failed: ${errorMessage}`);
        return {
          success: false,
          errors: [errorMessage],
        };
      } finally {
        setIsUploading(null);
      }
    },
    []
  );

  return {
    uploadImages,
    isUploading,
  };
};
