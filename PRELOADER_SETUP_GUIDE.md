# Heireachmedia Preloader Implementation Guide

## ✅ Preloader Features

Your preloader is now fully configured with the following animations:

### Animation Sequence (Total Duration: ~4.5 seconds)

1. **Logo Fade-In** (0s - 1s)
   - Black background
   - Brand icon (logo.svg) fades in at center
   - Smooth scale animation: 0.85 → 1

2. **Logo Positioning** (1s - 1.8s)
   - Container shifts to true center
   - Logo stays visible on the left side of the brand name

3. **Text Reveal** (1.5s - 2.5s)
   - "Heireachmedia" text appears character by character
   - Each character animates from bottom to top (down-to-up effect)
   - Staggered animation: 0.06s between each character
   - Text fades in simultaneously

4. **Hold** (2.5s - 3.3s)
   - Both logo and text remain visible and centered

5. **Exit Animation** (3.3s - 4.1s)
   - Entire preloader slides up and fades out
   - Home page content becomes visible

## 📁 Files Created/Modified

### Created:
- `lib/hooks/usePreloader.ts` - Hook for managing preloader state
- `app/RootLayoutClient.tsx` - Client wrapper for the layout

### Modified:
- `lib/ui/preloader/Preloader.tsx` - Updated text to "Heireachmedia"
- `app/layout.tsx` - Integrated preloader into root layout
- `lib/ui/index.ts` - Added Preloader export

## 🎨 Customization

### Change Animation Timing
Edit `lib/ui/preloader/Preloader.tsx`:
- Logo duration: `duration: 1` (line 55)
- Container shift duration: `duration: 0.8` (line 65)
- Text stagger: `stagger: 0.06` (line 77)
- Hold duration: `duration: 0.8` (line 82)
- Exit duration: `duration: 0.8` (line 87)

### Change Logo
Replace `/images/logo.svg` with your desired logo file (line 117)

### Change Text
Edit `const SITE_NAME` in `lib/ui/preloader/Preloader.tsx` (line 10)

### Change Colors
- Background: `bg-black` (line 101)
- Text color: `text-primary_text` (line 128)
- Modify Tailwind classes as needed

## 🔄 Session Behavior

The preloader shows **only once per session** using `sessionStorage`:
- First visit: Shows preloader
- Subsequent reloads (same tab): Skipped
- New tab: Shows preloader again

To reset and see preloader again:
```javascript
// In browser console
sessionStorage.removeItem('preloader_shown');
location.reload();
```

## 📱 Responsive Design

The preloader is responsive:
- **Mobile**: Smaller logo (40px) and text (text-2xl)
- **Tablet**: Medium logo (56px) and text (text-4xl)
- **Desktop**: Large logo (56px) and text (text-5xl)

## 🎯 Testing

1. **Full Preloader**: Clear session storage
   ```javascript
   sessionStorage.clear();
   location.reload();
   ```

2. **Verify Animations**: Open DevTools (F12) and slow down animations
   - Go to Animations tab
   - Set animation speed to 0.1x or 0.25x

3. **Check Z-index**: Navbar should appear above preloader (navbar has lower z-index)

## ⚙️ Dependencies

- **GSAP 3.x**: Already installed (used for animations)
- **Tailwind CSS**: Already configured
- **Next.js**: App Router with Client Components

All animations use GSAP's powerful timeline API for precise control and smooth performance.
