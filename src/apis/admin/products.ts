import { gql } from "@apollo/client";

// Get all categories for dropdown
export const GET_CATEGORIES = gql`
  query GetCategories {
    categories {
      id
      name
    }
  }
`;

// Get all products (using regular products query)
export const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      id
      name
      description
      price
      stock
      imageUrls
      categories {
        id
        name
      }
    }
  }
`;

// Create new product
export const CREATE_PRODUCT = gql`
  mutation CreateProduct($input: CreateProductInput!) {
    createProduct(input: $input) {
      product {
        id
        name
        description
        price
        stock
        imageUrls
        categories {
          id
          name
        }
      }
      errors
    }
  }
`;

// Update existing product
export const UPDATE_PRODUCT = gql`
  mutation UpdateProduct($input: UpdateProductInput!) {
    updateProduct(input: $input) {
      product {
        id
        name
        description
        price
        stock
        imageUrls
        categories {
          id
          name
        }
      }
      errors
    }
  }
`;

// Delete product
export const DELETE_PRODUCT = gql`
  mutation DeleteProduct($id: ID!) {
    deleteProduct(input: { id: $id }) {
      success
      errors
    }
  }
`;

// Create new category
export const CREATE_CATEGORY = gql`
  mutation CreateCategory($input: CreateCategoryInput!) {
    createCategory(input: $input) {
      category {
        id
        name
      }
      errors
    }
  }
`;

// Update category
export const UPDATE_CATEGORY = gql`
  mutation UpdateCategory($input: UpdateCategoryInput!) {
    updateCategory(input: $input) {
      category {
        id
        name
      }
      errors
    }
  }
`;

// Delete category
export const DELETE_CATEGORY = gql`
  mutation DeleteCategory($input: DeleteCategoryInput!) {
    deleteCategory(input: $input) {
      success
      errors
    }
  }
`;

// Upload product images
export const UPLOAD_PRODUCT_IMAGES = gql`
  mutation UploadProductImages($input: UploadProductImagesInput!) {
    uploadProductImages(input: $input) {
      product {
        id
        name
        description
        price
        stock
        imageUrls
        categories {
          id
          name
        }
      }
      errors
    }
  }
`;

// Upload product images query string (for multipart upload)
export const UPLOAD_PRODUCT_IMAGES_QUERY = `
  mutation UploadProductImages($productId: ID!, $images: [Upload!]!) { 
    uploadProductImages(input: { productId: $productId, images: $images }) { 
      product { 
        id 
        name 
        description
        price
        stock
        imageUrls 
        categories {
          id
          name
        }
      } 
      errors 
    }
  }
`;
