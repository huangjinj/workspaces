# Product Data Management

This application loads product information from external JSON files. Products are managed directly in JSON format and published to servers for users to access.

## How It Works

### For Content Managers
- Edit the `products.json` file directly
- Include product images as URLs or base64 data URLs
- Publish the JSON file to any web server
- Users automatically load the latest data

### For Users
- Visit the site to automatically load products from server
- If server is unavailable, falls back to local default data
- No manual refresh needed - gets latest data on each visit

## Setup Instructions

### 1. Edit Products Locally
Edit the `public/products.json` file directly and place images in `public/images/`:

```json
[
  {
    "id": 1,
    "name": "Product Name",
    "price": 999,
    "imageUrl": "/images/product-image.jpg"
  }
]
```

**Image Setup:**
- Place product images in `public/images/` folder
- Reference them in JSON as `/images/filename.jpg`
- Supports JPG, PNG, WebP formats

### 2. Publish to Server
- Upload `products.json` to your web server
- Make sure it's accessible via HTTP/HTTPS
- Example: `https://yourserver.com/products.json`

### 3. Configure App
Set the environment variable to point to your hosted file:

```bash
# In your deployment environment
NEXT_PUBLIC_PRODUCTS_URL=https://yourserver.com/products.json
```

Or modify the URL directly in `app/page.tsx`:

```typescript
const productsUrl = process.env.NEXT_PUBLIC_PRODUCTS_URL || '/products.json';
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
- ✅ Direct JSON file management
- ✅ Image support (URLs or base64)
- ✅ Responsive design

## Testing

1. Edit `public/products.json` with your products
2. Visit `http://localhost:3000` - should load from local `/products.json`
3. Publish to server and update `NEXT_PUBLIC_PRODUCTS_URL`
4. Users will automatically get updated products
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