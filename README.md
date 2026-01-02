# Luxury Fashion E-Commerce Showcase

A static e-commerce showcase website for luxury fashion products, featuring category filtering, product image galleries, and WhatsApp ordering integration.

## Features

- ✅ **5 Product Categories**: Men's Clothing, Women's Clothing, Watches, Perfumes, Jewelry
- ✅ **Category Filtering**: Sticky filter bar with smooth transitions
- ✅ **Product Image Gallery**: 5 images per product with clickable thumbnails
- ✅ **Product Modal**: Full-screen modal with enhanced image gallery
- ✅ **WhatsApp Ordering**: Direct WhatsApp integration with pre-filled messages
- ✅ **Featured Products**: Highlighted products section
- ✅ **Responsive Design**: Mobile-first, works on all devices
- ✅ **Modern UI**: Elegant luxury fashion aesthetic

## File Structure

```
/
├── index.html          # Main HTML file
├── css/
│   └── style.css      # All styles
├── js/
│   └── script.js      # All functionality
├── assets/
│   └── images/        # Product images (50 images total)
└── README.md          # This file
```

## Setup Instructions

### 1. Configure WhatsApp Phone Number

Edit `js/script.js` and update the phone number:

```javascript
const WHATSAPP_PHONE = '212612345678'; // Change to your phone number
```

Format: Country code + number (no + or spaces)
- Example for Morocco: `212612345678`
- Example for USA: `15551234567`

### 2. Add Product Images

Replace placeholder images with your actual product images:

- Place images in `assets/images/` directory
- Follow naming convention: `product1-1.jpg`, `product1-2.jpg`, etc.
- Each product needs 5 images
- Recommended size: 800x800px (square format)
- Update image paths in `js/script.js` if using different names

### 3. Customize Products

Edit the `products` array in `js/script.js` to:
- Update product names, prices, descriptions
- Add/remove products
- Change featured products
- Modify categories

## Deployment to GitHub Pages

### Method 1: Using GitHub Web Interface

1. Create a new repository on GitHub
2. Upload all files to the repository
3. Go to **Settings** → **Pages**
4. Select **Source**: `main` branch (or your default branch)
5. Click **Save**
6. Your site will be live at: `https://yourusername.github.io/repository-name/`

### Method 2: Using Git Command Line

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: Luxury Fashion E-Commerce"

# Add remote repository (replace with your repo URL)
git remote add origin https://github.com/yourusername/your-repo.git

# Push to GitHub
git branch -M main
git push -u origin main
```

Then enable GitHub Pages in repository settings.

## Customization

### Colors

Edit CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #1a1a1a;    /* Main dark color */
    --secondary-color: #d4af37;   /* Gold accent */
    --accent-color: #f5f5f5;      /* Light gray */
    --beige: #f8f6f0;             /* Beige background */
}
```

### Fonts

The site uses system fonts. To use custom fonts:

1. Add font import in `index.html` `<head>`
2. Update `font-family` in `css/style.css`

### Layout

- Grid columns: Edit `.products-grid` in `css/style.css`
- Spacing: Adjust padding/margin values
- Breakpoints: Modify `@media` queries for different screen sizes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lazy loading images
- Optimized CSS
- Vanilla JavaScript (no dependencies)
- Lightweight and fast

## License

Free to use and modify for your projects.

## Support

For issues or questions, please check the code comments in `js/script.js` and `css/style.css` for detailed explanations.

---

**Note**: Currently using placeholder images. Replace with actual product images before going live.

