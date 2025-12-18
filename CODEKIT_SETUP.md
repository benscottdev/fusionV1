# CodeKit Setup Guide for Fusion Telemetry

This guide will help you configure CodeKit to compile the SCSS files for this project using Dart Sass.

## Quick Setup

1. **Open the project in CodeKit**
   - Launch CodeKit
   - Drag the `Fusion` folder into CodeKit, or use File → Add Project

2. **Locate the main SCSS file**
   - In CodeKit's file list, find: `src/styles/main.scss`

3. **Configure SCSS compilation**
   - Click on `main.scss` in the file list
   - In the right panel, configure:

### Compiler Settings

```
Compiler: Dart Sass
Output Style: Expanded (for development)
Source Maps: Yes
```

### Output Settings

```
Output Path: src/main.css
Process with Autoprefixer: Yes
Minify Automatically: No (for development)
```

### Autoprefixer Settings

```
Browser Support: 
  > 0.5%
  last 2 versions
  Firefox ESR
  not dead
```

## File Structure

CodeKit will watch these SCSS files:

```
src/styles/
├── main.scss              ← Main file to compile
├── _variables.scss        ← Imported by main.scss
├── _mixins.scss          ← Imported by main.scss
├── _base.scss            ← Imported by main.scss
├── components/
│   ├── _navbar.scss      ← Imported by main.scss
│   ├── _footer.scss      ← Imported by main.scss
│   └── _cards.scss       ← Imported by main.scss
└── pages/
    ├── _home.scss        ← Imported by main.scss
    ├── _features.scss    ← Imported by main.scss
    ├── _specs.scss       ← Imported by main.scss
    ├── _how-it-works.scss ← Imported by main.scss
    └── _contact.scss     ← Imported by main.scss
```

**Output:** `src/main.css` (this is what the React app imports)

## Important Notes

### Partial Files (prefixed with `_`)
- Files starting with `_` are SCSS partials
- They are imported into `main.scss` and should NOT be compiled individually
- CodeKit will automatically ignore these for direct compilation

### Main Entry Point
- **Only compile:** `src/styles/main.scss`
- **Output to:** `src/main.css`
- All other SCSS files are imported through `main.scss`

### Auto-Reload
- CodeKit can auto-refresh your browser on CSS changes
- Enable "Auto Refresh" in CodeKit for instant preview
- Works great with Vite's dev server running concurrently

## Development Workflow

1. **Start Vite dev server** (in Terminal):
   ```bash
   cd /Users/benscott/Desktop/Fusion
   npm run dev
   ```

2. **CodeKit watches for changes**:
   - Edit any `.scss` file in `src/styles/`
   - CodeKit automatically compiles to `src/main.css`
   - Vite detects the CSS change and hot-reloads the browser

3. **Make style changes**:
   - Edit SCSS files in `src/styles/`
   - Save the file
   - See changes instantly in browser

## Production Build

When ready for production:

1. **In CodeKit**:
   - Select `main.scss`
   - Change Output Style to: **Compressed**
   - Disable Source Maps
   - Enable Minify

2. **Build React app**:
   ```bash
   npm run build
   ```

## Troubleshooting

### CSS not updating?
- Check that CodeKit is actively watching the project
- Verify output path is set to `src/main.css`
- Check for SCSS syntax errors in CodeKit's error log

### Styles not applying?
- Ensure `src/main.jsx` imports `./main.css`
- Check browser console for CSS loading errors
- Clear browser cache and hard reload

### Compilation errors?
- CodeKit will show errors in the bottom panel
- Common issues:
  - Missing semicolons
  - Undefined variables
  - Incorrect nesting
  - Missing closing braces

## Advanced Configuration

### Browser Sync Integration
You can use CodeKit's built-in browser refresh:
1. Enable "Can use an External Server" in CodeKit
2. Set External Server URL to your Vite dev server (e.g., `http://localhost:5173`)
3. CodeKit will proxy and auto-refresh

### Multiple Environments
Create different CodeKit projects or settings for:
- **Development**: Expanded, with source maps
- **Production**: Compressed, minified, no source maps

## Recommended CodeKit Settings

```
Language Settings → Sass:
✓ Use Dart Sass
✓ Create Source Maps: Yes (dev) / No (prod)
✓ Output Style: Expanded (dev) / Compressed (prod)
✓ Process with Autoprefixer

Project Settings:
✓ Notifications for Successful Builds
✓ Notifications for Build Errors
✗ Minimize Output Files (dev) / ✓ (prod)
```

## Summary

- **Source**: `src/styles/main.scss`
- **Output**: `src/main.css`
- **Compiler**: Dart Sass
- **Watch**: All `.scss` files in `src/styles/`
- **Auto-compile**: On save

Your React app imports the compiled CSS in `src/main.jsx`:
```javascript
import './main.css'
```

CodeKit handles the SCSS → CSS compilation automatically! 🚀

