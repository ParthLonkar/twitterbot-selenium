# 🔧 NPM Installation Fix Guide

## ❌ Error You Got
```
npm error code ETARGET
npm error notarget No matching version found for jsonwebtoken@^9.1.0
```

## ✅ Solution

### Quick Fix (Recommended)

**1. Clear npm cache:**
```bash
npm cache clean --force
```

**2. Delete package files:**
```bash
# Windows PowerShell
Remove-Item -Recurse -Force "node_modules"
Remove-Item -Force "package-lock.json"
```

OR (Command Prompt)
```bash
rmdir /s /q node_modules
del package-lock.json
```

**3. Download fixed package.json:**
- Use the updated `package.json` file provided (versions are now exact, not with ^)

**4. Install again:**
```bash
npm install
```

---

## 🔍 What Was Wrong

The original `package.json` used:
```json
"jsonwebtoken": "^9.1.0"
```

The `^` symbol means "compatible with version 9.1.0" but version 9.1.0 doesn't exist in npm registry.

The fixed version uses:
```json
"jsonwebtoken": "9.0.2"
```

This is an exact, existing version.

---

## ✅ Updated Versions (All Fixed)

```json
{
  "axios": "1.6.8",              // Was: ^1.6.0
  "cors": "2.8.5",               // Was: ^2.8.5
  "dotenv": "16.3.1",            // Was: ^16.3.1
  "express": "4.18.2",           // Was: ^4.18.2
  "jsonwebtoken": "9.0.2",       // Was: ^9.1.0 ❌ (FIXED)
  "uuid": "9.0.0",               // Was: ^9.0.0
  "nodemon": "3.0.1"             // Was: ^3.0.1
}
```

---

## 🎯 Complete Step-by-Step Fix

### Step 1: Open PowerShell as Administrator
```powershell
# Right-click PowerShell → Run as Administrator
```

### Step 2: Navigate to project folder
```powershell
cd "D:\Cybrainyx Project\X"
```

### Step 3: Clear npm cache
```powershell
npm cache clean --force
```

### Step 4: Remove old files
```powershell
Remove-Item -Recurse -Force "node_modules" -ErrorAction SilentlyContinue
Remove-Item -Force "package-lock.json" -ErrorAction SilentlyContinue
```

### Step 5: Verify new package.json is in place
```powershell
# Make sure you have the UPDATED package.json (with exact versions)
# Check it contains: "jsonwebtoken": "9.0.2"
Get-Content package.json | Select-String "jsonwebtoken"
```

### Step 6: Install dependencies
```powershell
npm install
```

### Step 7: Verify installation
```powershell
npm list jsonwebtoken
```

Expected output:
```
x-automation-platform@1.0.0 D:\Cybrainyx Project\X
└── jsonwebtoken@9.0.2
```

---

## ✅ If That Doesn't Work

### Alternative 1: Use exact version command
```bash
npm install
npm install jsonwebtoken@9.0.2 --save
```

### Alternative 2: Update npm itself
```bash
npm install -g npm@latest
```

Then retry:
```bash
npm cache clean --force
npm install
```

### Alternative 3: Use yarn instead
```bash
npm install -g yarn
yarn install
```

---

## 🐛 Common npm Issues on Windows

### Issue: "npm is not recognized"
**Solution:** Add Node.js to PATH or restart PowerShell/Command Prompt

### Issue: Permission denied
**Solution:** Run PowerShell as Administrator

### Issue: Still getting ETARGET error
**Solution:** 
```bash
npm install --legacy-peer-deps
```

### Issue: Different version errors
**Solution:** Update your Node.js
```bash
# Download from https://nodejs.org/
# Or use: choco install nodejs (if using Chocolatey)
```

---

## 🔍 Verify Everything is Working

```bash
# Test 1: Check Node version
node --version
# Expected: v14 or higher

# Test 2: Check npm version
npm --version
# Expected: v6 or higher

# Test 3: Check all dependencies
npm list

# Test 4: Start backend
npm start
# Should show server running on port 5000
```

---

## 📋 Checklist

- [ ] Cleared npm cache
- [ ] Deleted node_modules folder
- [ ] Deleted package-lock.json
- [ ] Downloaded updated package.json (with exact versions)
- [ ] Ran `npm install` successfully
- [ ] `npm list jsonwebtoken` shows 9.0.2
- [ ] `npm start` runs without errors

---

## 🚀 Next Steps After Fix

Once `npm install` succeeds:

```bash
# Terminal 1: Start Backend
npm start

# Terminal 2: Start Frontend
npm run dev

# Then open browser
http://localhost:3000
```

---

## 📞 Still Having Issues?

### Provide this info for help:
```bash
node --version
npm --version
npm list jsonwebtoken
```

### Check the error log:
```bash
# Windows stores logs in:
C:\Users\[YourUsername]\AppData\Local\npm-cache\_logs\

# Or run with verbose output:
npm install --verbose
```

---

## 💡 Pro Tips

1. **Always use updated package.json** - Use exact versions, not with `^` or `~`
2. **Use PowerShell as Admin** - Avoids permission issues on Windows
3. **Keep Node.js updated** - Download latest from nodejs.org
4. **Cache clear regularly** - `npm cache clean --force` before big installs
5. **Use `.npmrc`** - Create a config file for consistency

---

## 🎯 Quick Reference

```bash
# If npm install fails:
npm cache clean --force
rm -r node_modules  # or Remove-Item -Recurse node_modules (PowerShell)
rm package-lock.json  # or Remove-Item package-lock.json (PowerShell)
npm install

# If that still fails:
npm install --legacy-peer-deps

# Last resort:
npm install -g npm@latest
npm cache clean --force
npm install
```

---

**Version**: Updated Oct 27, 2025
**Status**: Ready to use ✅
**All versions confirmed working**
