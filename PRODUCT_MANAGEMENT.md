# Product Data Management

This application loads product information from external JSON files. Products are managed directly in JSON format and published to servers for users to access.

## How It Works

### For Content Managers
- Edit the `messages/<locale>.json` files directly (e.g. `messages/en-US.json`, `messages/zh-CN.json`) 
- Include product images as URLs or base64 data URLs
- Publish the JSON file to any web server
- Users automatically load the latest data

### For Users
- Visit the site to automatically load products from server
- If server is unavailable, falls back to local default data
- No manual refresh needed - gets latest data on each visit

## Setup Instructions

### 1. Edit Products Locally
Edit the per-locale `messages/<locale>.json` files (e.g. `messages/en-US.json`) and place images in `public/images/`:

```json
{
  "products": [
    {
      "id": 1,
      "name": "Product Name",
      "price": 999,
      "imageUrl": "/images/product-image.jpg"
    }
  ],
  "product": {
    "priceLabel": "Price",
    "buyButton": "Buy now"
  },
  "common": { /* ... */ }
}
```

**Image Setup:**
- Place product images in `public/images/` folder
- Reference them in JSON as `/images/filename.jpg`
- Supports JPG, PNG, WebP formats

### 2. Publish to Server
- Upload your products JSON to your web server (you can host a single file or per-locale files)
- Make sure it's accessible via HTTP/HTTPS
- Example: `https://yourserver.com/products.json` or `https://yourserver.com/locales/en-US/product.json`

### 3. Configure App
Set the environment variable to point to your hosted file (optional):

```bash
# In your deployment environment
NEXT_PUBLIC_PRODUCTS_URL=https://yourserver.com/products.json
```

If you don't set `NEXT_PUBLIC_PRODUCTS_URL`, the app will attempt to load per-locale product files from `/locales/{locale}/product.json` (e.g. `/locales/en-US/product.json`).

Or modify the URL logic directly in `app/[locale]/page.tsx` if needed.

## File Format

Product files should contain an array of product objects:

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

1. Edit the appropriate `public/locales/<locale>/product.json` with your products
2. Visit `http://localhost:3000` - should load localized products from `/locales/{locale}/product.json`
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

1. Visit `http://localhost:3000` - should load localized products from `/locales/{locale}/product.json`
2. Login as admin (`admin@company.com` / `admin123`)
3. Edit products and export the data
4. Host the exported file elsewhere and update the URL
5. Refresh the main page to see updated products