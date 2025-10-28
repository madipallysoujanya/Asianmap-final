# Assets Directory

## Current Logo

Currently using a placeholder SVG logo (`logo.svg`).

## To Use Your Own Logo

1. Place your logo file in this directory: `src/assets/logo.jpg`
2. Update the import in `src/components/Header.tsx`:

```typescript
// Change from:
import globeImage from "../assets/logo.svg";

// To:
import globeImage from "../assets/logo.jpg";
```

## Logo Specifications

- **Recommended filename**: `logo.jpg` (or `logo.png`, `logo.svg`)
- **Recommended size**: 64x56 pixels (width x height)
- **Aspect ratio**: Approximately 1.14:1 (slightly wider than tall)
- **Format**: JPG, PNG, or SVG
- **Display size**: 64px width × 56px height (h-14 w-16 in Tailwind)

## Alternative: Keep SVG and Replace Content

If you prefer to keep using SVG format, you can replace the content of `logo.svg` with your own SVG code while keeping the same filename.
