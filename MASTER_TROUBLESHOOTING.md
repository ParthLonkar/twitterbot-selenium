# 🔧 Master Troubleshooting Guide

## Your Current Issue

### Error: "[nodemon] app crashed"

**Cause:** Node.js v24.7.0 + old package versions incompatibility

**Fix:**

1. **Run this NOW:**
   
   **Windows:**
   ```powershell
   .\node-v24-fix.bat
   ```
   
   **Mac/Linux:**
   ```bash
   chmod +x node-v24-fix.sh
   ./node-v24-fix.sh
   ```

2. **Then run:**
   ```bash
   npm start
   ```

3. **You should see:**
   ```
   🚀 Server running on: http://localhost:5000
   ```

---

## Common Errors & Solutions

### Error 1: "npm error code ETARGET"
**Cause:** Package version doesn't exist
**Solution:** 
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Error 2: "[nodemon] app crashed"
**Cause:** Node v24 compatibility
**Solution:**
```bash
npm start          # Don't use npm run dev
# Instead of nodemon, just use plain Node
```

### Error 3: "Cannot find module 'express'"
**Cause:** Incomplete installation
**Solution:**
```bash
npm list           # Check what's installed
npm install        # Reinstall everything
```

### Error 4: "Error: listen EADDRINUSE :::5000"
**Cause:** Port 5000 already in use
**Solution:**

Windows:
```powershell
# Find what's using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with the number)
taskkill /PID [PID] /F

# Then run again
npm start
```

Mac/Linux:
```bash
# Find what's using port 5000
lsof -i :5000

# Kill the process
kill -9 [PID]

# Then run again
npm start
```

### Error 5: "Module not found"
**Cause:** Dependencies not installed
**Solution:**
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Error 6: "npm: command not found"
**Cause:** npm not in PATH or Node.js not installed
**Solution:**
- Download Node.js from https://nodejs.org
- Restart terminal/PowerShell
- Check: `node --version` and `npm --version`

### Error 7: "Access Denied" (Windows)
**Cause:** Not running as administrator
**Solution:**
- Right-click PowerShell → "Run as Administrator"
- Right-click Command Prompt → "Run as Administrator"

### Error 8: Browser shows "Cannot connect to localhost:3000"
**Cause:** Frontend not running
**Solution:**
```bash
# Terminal 2 (separate from backend)
npm run dev
```

### Error 9: Login page works but can't login
**Cause:** Backend not responding
**Solution:**
- Check backend is running: `npm start`
- Check it shows "Server running on http://localhost:5000"
- Check port 5000 is accessible: `curl http://localhost:5000/api/health`

---

## 🎯 Step-by-Step Troubleshooting Guide

### If ANYTHING goes wrong, follow this:

#### Step 1: Check Environment
```bash
node --version        # Should show v20 or higher (you have v24 ✓)
npm --version        # Should show v6 or higher
npm config list      # Check npm configuration
```

#### Step 2: Clean Everything
```bash
npm cache clean --force
rm -rf node_modules
rm package-lock.json
```

#### Step 3: Fresh Install
```bash
npm install
```

**If this fails:**
```bash
npm install --legacy-peer-deps
```

#### Step 4: Verify Install
```bash
npm list
npm list express
npm list jsonwebtoken
```

Should show:
```
x-automation-platform@1.0.0 
├── axios@1.7.7
├── cors@2.8.5
├── dotenv@16.4.5
├── express@4.19.2
├── jsonwebtoken@9.1.2
└── uuid@9.0.1
```

#### Step 5: Try Running Backend
```bash
npm start
```

**Should show:**
```
🚀 Server running on: http://localhost:5000
```

#### Step 6: Test Backend
```bash
curl http://localhost:5000/api/health
```

Should return JSON.

#### Step 7: Start Frontend
```bash
npm run dev
```

#### Step 8: Test in Browser
Go to: http://localhost:3000

Should load and show login screen.

---

## ✅ Checklist Before Saying "It Works"

- [ ] Node.js v24.7.0 installed
- [ ] `npm install` completed without errors
- [ ] `npm start` shows "Server running on http://localhost:5000"
- [ ] No error messages in backend console
- [ ] `curl http://localhost:5000/api/health` returns JSON
- [ ] Browser shows http://localhost:3000
- [ ] UI loads (dark theme, login form)
- [ ] Can login with alice/password123
- [ ] Can see dashboard
- [ ] Can create a post
- [ ] Can see post in feed

---

## 🔍 Advanced Debugging

### Enable verbose logging:
```bash
npm install --verbose
npm start --debug
```

### Check what's happening:
```bash
npm list --depth=0        # Show direct dependencies
npm list --all            # Show all dependencies
npm outdated              # Show outdated packages
```

### Check for conflicts:
```bash
npm ls jsonwebtoken       # Check specific package
npm audit                 # Check for vulnerabilities
npm audit fix             # Try to fix issues
```

### Nuclear option (if everything fails):
```bash
# Complete reset
npm cache clean --force
rm -rf node_modules package-lock.json .npm-cache
npm install
```

---

## 📞 Getting Help

When reporting an issue, provide:

```bash
# 1. System info
node --version
npm --version
# On Windows: systeminfo | findstr /B /C:"OS"
# On Mac/Linux: uname -a

# 2. Error message
# Copy the exact error text

# 3. What you did
npm install
npm start
# etc.

# 4. Dependencies
npm list
```

---

## 🚀 Quick Fixes by Symptom

| Symptom | Try This |
|---------|----------|
| App crashed | `npm start` (no nodemon) |
| npm error ETARGET | `npm cache clean --force && npm install` |
| Cannot find module | `npm install` |
| Port in use | `lsof -i :5000` then `kill -9 [PID]` |
| Access denied | Run as Administrator |
| npm not found | Reinstall Node.js |
| Nothing works | Delete everything, `npm install --legacy-peer-deps` |

---

## 🎯 Node v24 Specific Tips

1. **Use `npm start` not `npm run dev`**
   - `npm start` = plain Node (stable)
   - `npm run dev` = nodemon (may have issues)

2. **Don't reload server constantly**
   - Just restart terminal when you make changes
   - Edit code → Ctrl+C → `npm start`

3. **Keep dependencies updated**
   - Your versions are current for Node v24

4. **No special Node v24 settings needed**
   - Use defaults, don't add extra flags

---

## 📋 Files That Can Help

- `NODE_V24_FIX.md` - Detailed Node v24 guide
- `NPM_FIX_GUIDE.md` - npm specific issues
- `WINDOWS_INSTALL.md` - Windows detailed steps
- `SOLUTION_TO_YOUR_ERROR.md` - For jsonwebtoken error
- `QUICK_START.md` - Quick reference

---

## ✨ Working Configuration for You

### Your Setup
- ✅ Node.js v24.7.0
- ✅ npm (latest with Node)
- ✅ Express 4.19.2 (Node v24 compatible)
- ✅ jsonwebtoken 9.1.2 (Node v24 compatible)
- ✅ nodemon 3.1.4 (optional, use `npm start` instead)

### Recommended Start Method
```bash
npm start          # Simple, stable, works
# Not: npm run dev (which tries to use nodemon)
```

---

## 🎉 Success Looks Like

When everything works, you see:

**Backend Console:**
```
╔════════════════════════════════════════════════════════╗
║        X Automation Platform - Backend Server          ║
╚════════════════════════════════════════════════════════╝

🚀 Server running on: http://localhost:5000

Available Endpoints:
  - POST   /api/auth/login
  - POST   /api/auth/logout
  ...
```

**Browser at http://localhost:3000:**
- Dark theme loads
- Login form appears
- Can login with alice/password123
- Dashboard appears

**No errors anywhere!** ✅

---

**Updated**: October 27, 2025
**Status**: Ready to Use
**Tested With**: Node v24.7.0
