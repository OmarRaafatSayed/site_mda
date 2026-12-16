# Admin Dashboard Error Check

## Open Browser Console (F12) at http://localhost:3000/admin

Look for these error categories:

### 1. React Hydration Errors
```
Warning: Text content did not match
Warning: Prop `className` did not match
Hydration failed
```

### 2. API Errors
```
401 Unauthorized
404 Not Found
500 Internal Server Error
Failed to fetch
```

### 3. Import Errors
```
Module not found
Cannot find module
```

### 4. Hook Errors
```
Rendered more hooks than during previous render
Cannot call hooks conditionally
```

### 5. Toast/Sonner Errors
```
toast is not defined
Toaster is not defined
```

## Common Dashboard Issues

### Issue 1: Tabs not switching
- Check: `activeTab` state updating in console
- Check: Conditional rendering working

### Issue 2: APIs returning 401
- Expected on first load (not logged in)
- After login, should work

### Issue 3: Mobile nav not visible
- Check: Screen width < 768px
- Check: `md:hidden` class working

### Issue 4: Toast not showing
- Check: Toaster component in layout
- Check: `toast` function imported correctly

## Quick Fix Commands

```bash
# Clear cache and rebuild
rm -rf .next
npm run build

# Check TypeScript errors
npm run typecheck

# Check for missing dependencies
npm install
```

## Expected Console Output (Normal)

```
✓ Compiled successfully
○ Compiling /admin ...
✓ Compiled /admin in XXXms
```

## Copy this into browser console to test APIs:

```javascript
// Test if logged in
fetch('/api/admin/stats')
  .then(r => r.json())
  .then(d => console.log('Stats:', d))
  .catch(e => console.error('Stats Error:', e))

// Test programs API
fetch('/api/admin/programs')
  .then(r => r.json())
  .then(d => console.log('Programs:', d))
  .catch(e => console.error('Programs Error:', e))
```
