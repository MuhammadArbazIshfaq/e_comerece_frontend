# Image Upload Setup Guide

This document explains how to set up image upload functionality for the admin panel.

## Overview

The image upload feature allows admins to upload product images through a drag-and-drop interface or by clicking to select files. The uploaded images are stored on a cloud service and their URLs are saved in the database.

## Configuration

### 1. Update Image Upload Configuration

Edit `src/config/imageUpload.ts` to configure your image hosting service:

```typescript
export const IMAGE_UPLOAD_CONFIG = {
  cloudinary: {
    cloudName: "your-actual-cloud-name",
    uploadPreset: "your-actual-preset",
    apiUrl:
      "https://api.cloudinary.com/v1_1/your-actual-cloud-name/image/upload",
  },
  // ... other settings
};
```

### 2. Cloudinary Setup (Recommended)

1. Create a free account at [Cloudinary](https://cloudinary.com/)
2. Go to your dashboard to get your cloud name
3. Create an upload preset:
   - Go to Settings > Upload
   - Click "Add upload preset"
   - Set signing mode to "Unsigned"
   - Configure folder and transformations as needed
   - Copy the preset name

### 3. Alternative Services

You can also use other services like:

#### AWS S3

- Set up an S3 bucket with public read access
- Configure CORS for file uploads
- Update the upload function in `src/utils/fileUpload.ts`

#### Firebase Storage

- Set up Firebase Storage in your project
- Configure security rules
- Update the upload function accordingly

#### Custom Backend Endpoint

- Create an upload endpoint in your Rails backend
- Handle file upload and return image URL
- Update the configuration to use your endpoint

## Development Setup

For development, the system falls back to using local blob URLs:

```typescript
// In development, images use local URLs like:
blob:http://localhost:3000/uuid-here
```

This allows you to test the UI without setting up cloud storage immediately.

## Production Deployment

**Important**: For production, you must configure a proper image hosting service. Local blob URLs won't work across different sessions or devices.

## File Validation

The system validates uploaded files:

- **Allowed formats**: JPEG, PNG, WebP
- **Maximum size**: 5MB (configurable)
- **Maximum dimensions**: 2000x2000px (configurable)

## Security Considerations

1. **Upload Presets**: Use unsigned upload presets with restrictions
2. **File Validation**: Client-side validation is implemented, but server-side validation is recommended
3. **Content Scanning**: Consider implementing malware scanning for uploaded files
4. **Rate Limiting**: Implement rate limiting on upload endpoints

## Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure your cloud service allows uploads from your domain
2. **File Size Errors**: Check both client and server file size limits
3. **Format Errors**: Verify file types are properly validated

### Testing

1. Test with different file types (JPEG, PNG, WebP)
2. Test with files of different sizes
3. Test drag and drop functionality
4. Test on mobile devices

## Backend Integration

Make sure your GraphQL backend can handle the `imageUrls` field:

```ruby
# In your Product model
field :image_urls, String, null: true

# In your mutations
argument :image_urls, String, required: false
```

## Performance Optimization

1. **Image Optimization**: Use Cloudinary's automatic optimization features
2. **Responsive Images**: Configure different sizes for different use cases
3. **Lazy Loading**: Implement lazy loading for product images in the frontend
4. **CDN**: Use a CDN for faster image delivery

## Monitoring

Consider implementing:

1. Upload success/failure tracking
2. File size and format analytics
3. Performance monitoring for upload times
4. Cost monitoring for cloud storage usage
