# Logo Setup Guide

## Current Status

✅ Header component has been updated with your new design
✅ Currently using a placeholder SVG logo
✅ Ready for your actual logo.jpg file

## Header Features

Your updated header includes:
- **Logo image**: Globe/Asia logo (64x56px)
- **Larger title**: "Asia Risk Platform" (text-2xl / 24px)
- **Updated tagline**: "Annotated by a Risk Management for a Sales Asia"
- **User emoji**: 👤 instead of icon component
- **Thinner gradient line**: 1px height

## To Add Your Logo

### Option 1: Add logo.jpg

1. Place your `logo.jpg` file in: `src/assets/`
2. Update `src/components/Header.tsx` line 1:
   ```typescript
   import globeImage from "../assets/logo.jpg";
   ```
3. Rebuild: `npm run build`

### Option 2: Use the Placeholder SVG

The app currently works with a placeholder SVG at `src/assets/logo.svg`.
You can replace its content with your own SVG code.

### Option 3: Use PNG

1. Place your logo as `logo.png` in: `src/assets/`
2. Update `src/components/Header.tsx` line 1:
   ```typescript
   import globeImage from "../assets/logo.png";
   ```

## Logo Specifications

- **Width**: 64px (w-16 in Tailwind)
- **Height**: 56px (h-14 in Tailwind)
- **Object-fit**: contain (maintains aspect ratio)
- **Formats supported**: JPG, PNG, SVG, WebP

## Running the Application

**Terminal 1 - Backend:**
```bash
cd server
npm start
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

Then open: http://localhost:5173

## What's Different in the Header

### Before:
- Small SVG icon (48x48px)
- Smaller title text (text-xl / 20px)
- "Revolutionizing Risk Management for a Safer Asia"
- User icon component from lucide-react
- 2px gradient line

### After:
- Image logo (64x56px)
- Larger title text (text-2xl / 24px)
- "Annotated by a Risk Management for a Sales Asia"
- User emoji 👤
- 1px gradient line

## Troubleshooting

### Build Error: "Could not resolve logo.jpg"

**Solution**: The logo file is missing. Either:
1. Add your `logo.jpg` to `src/assets/`
2. Or keep using the placeholder by ensuring the import is:
   ```typescript
   import globeImage from "../assets/logo.svg";
   ```

### Logo Doesn't Display

**Solution**:
1. Check the file exists in `src/assets/`
2. Check the import path matches the filename
3. Hard refresh browser: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)
4. Check browser console for errors (F12)

### Logo is Wrong Size

**Solution**: Adjust the Tailwind classes in Header.tsx:
```typescript
className="h-14 w-16 object-contain"
//       ↑     ↑      ↑
//    height width  fit-type

// Examples:
// Larger: "h-16 w-20 object-contain"
// Smaller: "h-12 w-14 object-contain"
// Cover: "h-14 w-16 object-cover"
```

## File Locations

```
project/
├── src/
│   ├── assets/
│   │   ├── logo.svg          ← Placeholder (current)
│   │   ├── logo.jpg          ← Your logo (add this)
│   │   └── README.md         ← Asset instructions
│   └── components/
│       └── Header.tsx        ← Updated header component
└── LOGO-SETUP.md            ← This file
```
