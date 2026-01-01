# Product Data Management

This application now supports loading product data from external sources, allowing admins to manage products centrally and publish them for all users.

## How It Works

### For Users
- Users automatically load the latest product data from a server-hosted JSON file
- If the external file is unavailable, the app falls back to local default data
- Users cannot modify product data directly

### For Admins
- Admins can edit product information through the admin panel
- Admins can export the current product data as a JSON file
- The exported file can be published to a web server for all users to access

## Setup Instructions

### 1. Admin Export
1. Login to the admin panel (`/login`)
2. Make any necessary product edits
3. Click "导出产品数据" (Export Product Data) button
4. Save the `products.json` file

### 2. Publish to Server
1. Upload the exported `products.json` file to your web server
2. Make sure it's accessible via HTTP/HTTPS (e.g., `https://yourserver.com/products.json`)

### 3. Configure App
Set the environment variable to point to your hosted file:

```bash
# In your deployment environment
NEXT_PUBLIC_PRODUCTS_URL=https://yourserver.com/products.json
```

Or modify the URL directly in `app/page.tsx`:

```typescript
const productsUrl = process.env.NEXT_PUBLIC_PRODUCTS_URL || 'https://yourserver.com/products.json';
```

## File Format

The products.json file should contain an array of product objects:

```json
[
  {
    "id": 1,
    "name": "Product Name",
    "price": 999,
    "imageUrl": "https://example.com/image.jpg"
  }
]
```

## Features

- ✅ Automatic loading of external product data
- ✅ Fallback to local data if external source fails
- ✅ Admin export functionality
- ✅ Data validation for security
- ✅ Persistent admin login state
- ✅ Responsive design

## Testing

1. Visit `http://localhost:3000` - should load products from `/products.json`
2. Login as admin (`admin@company.com` / `admin123`)
3. Edit products and export the data
4. Host the exported file elsewhere and update the URL
5. Refresh the main page to see updated products