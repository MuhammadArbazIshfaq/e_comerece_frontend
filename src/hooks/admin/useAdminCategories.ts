import { useState, useCallback } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import {
  GET_CATEGORIES,
  CREATE_CATEGORY,
  UPDATE_CATEGORY,
  DELETE_CATEGORY,
} from "../../apis/admin/products";

interface Category {
  id: string;
  name: string;
}

interface CategoryInput {
  name: string;
}

interface CategoriesQueryResult {
  categories: Category[];
}

interface CreateCategoryResponse {
  createCategory: {
    category: Category;
    errors?: string[];
  };
}

interface UpdateCategoryResponse {
  updateCategory: {
    category: Category;
    errors?: string[];
  };
}

interface DeleteCategoryResponse {
  deleteCategory: {
    success: boolean;
    errors?: string[];
  };
}

export const useAdminCategories = () => {
  const { data, loading, error, refetch } =
    useQuery<CategoriesQueryResult>(GET_CATEGORIES);
  const [createCategoryMutation] = useMutation(CREATE_CATEGORY);
  const [updateCategoryMutation] = useMutation(UPDATE_CATEGORY);
  const [deleteCategoryMutation] = useMutation(DELETE_CATEGORY);

  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const createCategory = useCallback(
    async (categoryData: CategoryInput) => {
      setIsCreating(true);
      try {
        const result = await createCategoryMutation({
          variables: {
            input: categoryData,
          },
        });

        const response = (result.data as CreateCategoryResponse)
          ?.createCategory;

        if (response?.errors?.length) {
          throw new Error(response.errors.join(", "));
        }

        await refetch();
        return response?.category;
      } catch (error: any) {
        console.error("Failed to create category:", error);
        throw error;
      } finally {
        setIsCreating(false);
      }
    },
    [createCategoryMutation, refetch]
  );

  const updateCategory = useCallback(
    async (id: string, categoryData: CategoryInput) => {
      setIsUpdating(id);
      try {
        const result = await updateCategoryMutation({
          variables: {
            input: { id, ...categoryData },
          },
        });

        const response = (result.data as UpdateCategoryResponse)
          ?.updateCategory;

        if (response?.errors?.length) {
          throw new Error(response.errors.join(", "));
        }

        await refetch();
        return response?.category;
      } catch (error: any) {
        console.error("Failed to update category:", error);
        throw error;
      } finally {
        setIsUpdating(null);
      }
    },
    [updateCategoryMutation, refetch]
  );

  const deleteCategory = useCallback(
    async (id: string) => {
      setIsDeleting(id);
      try {
        const result = await deleteCategoryMutation({
          variables: {
            input: { id },
          },
        });

        const response = (result.data as DeleteCategoryResponse)
          ?.deleteCategory;

        if (response?.errors?.length) {
          throw new Error(response.errors.join(", "));
        }

        await refetch();
        return response?.success;
      } catch (error: any) {
        console.error("Failed to delete category:", error);
        throw error;
      } finally {
        setIsDeleting(null);
      }
    },
    [deleteCategoryMutation, refetch]
  );

  return {
    categories: data?.categories || [],
    loading,
    error: error?.message,
    refetch,
    createCategory,
    updateCategory,
    deleteCategory,
    isCreating,
    isUpdating,
    isDeleting,
  };
};
