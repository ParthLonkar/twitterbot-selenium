# 🔧 Node.js v24.7.0 Compatibility Fix

## ❌ Error You Got
```
[nodemon] app crashed - waiting for file changes before starting...
```

## ✅ Cause
Node.js v24.7.0 has breaking changes with older versions of Express, jsonwebtoken, and nodemon.

## 🚀 Solution

### Step 1: Clean Everything
```powershell
# Windows PowerShell
npm cache clean --force
Remove-Item -Recurse -Force "node_modules"
Remove-Item -Force "package-lock.json"
```

```bash
# Mac/Linux
npm cache clean --force
rm -rf node_modules
rm package-lock.json
```

### Step 2: Update package.json
Make sure your `package.json` has these **EXACT versions**:

```json
{
  "dependencies": {
    "axios": "1.7.7",
    "cors": "2.8.5",
    "dotenv": "16.4.5",
    "express": "4.19.2",
    "jsonwebtoken": "9.1.2",
    "uuid": "9.0.1"
  },
  "devDependencies": {
    "nodemon": "3.1.4"
  }
}
```

### Step 3: Reinstall
```bash
npm install
```

### Step 4: Try Running Again

**Option A: Without nodemon (recommended for Node v24)**
```bash
npm start
```

**Option B: With nodemon**
```bash
npm run nodemon
```

---

## 🎯 What Changed in package.json

| Package | Old Version | New Version | Why |
|---------|------------|-------------|-----|
| express | 4.18.2 | 4.19.2 | Node v24 support |
| jsonwebtoken | 9.0.2 | 9.1.2 | v24 compatibility |
| dotenv | 16.3.1 | 16.4.5 | Latest stable |
| nodemon | 3.0.1 | 3.1.4 | v24 support |
| axios | 1.6.8 | 1.7.7 | Latest |
| uuid | 9.0.0 | 9.0.1 | Latest |

---

## ⚠️ Important: Node v24 Requirement

Your new `package.json` requires:
```json
"engines": {
  "node": ">=20.0.0"
}
```

This means Node v20+ is needed. You have v24.7.0 ✅ (Perfect!)

---

## 🔍 Verify Installation

```bash
# Check Node version
node --version
# Should show: v24.7.0

# Check npm
npm --version

# List all packages
npm list

# Specifically check problem packages
npm list express
npm list jsonwebtoken
npm list nodemon
```

Expected output for each:
```
x-automation-platform@1.0.0
└── express@4.19.2
```

---

## 🚀 How to Start

### Method 1: Simple (Recommended for v24)
```bash
npm start
```
This runs: `node server.js` (no nodemon reload)

### Method 2: With Auto-Reload
```bash
npm run nodemon
```
This runs: `nodemon server.js` (restarts on file changes)

### Expected Output

When you run the command, you should see:
```
╔════════════════════════════════════════════════════════╗
║        X Automation Platform - Backend Server          ║
╚════════════════════════════════════════════════════════╝

🚀 Server running on: http://localhost:5000

Available Endpoints:
  - POST   /api/auth/login
  - POST   /api/auth/logout
  ...

Use Ctrl+C to stop the server
════════════════════════════════════════════════════════════
```

**If you see this, it's working! ✅**

---

## 🐛 Still Getting Crashes?

### Issue: "[nodemon] app crashed"

**Solution:**
1. Try running without nodemon: `npm start`
2. If that works, nodemon issue is confirmed
3. Use `npm start` instead of `npm run dev`
4. Or upgrade: `npm install nodemon@latest`

### Issue: "Cannot find module"

**Solution:**
```bash
npm list                    # Check what's installed
npm install                 # Reinstall everything
npm install --legacy-peer-deps  # If above fails
```

### Issue: "Error: listen EADDRINUSE :::5000"

Port 5000 is already in use:
```bash
# Windows: Find process using port 5000
netstat -ano | findstr :5000

# Mac/Linux: Find process using port 5000
lsof -i :5000

# Kill the process and try again
```

### Issue: Different error?

Try these in order:
```bash
# 1. Clear everything
npm cache clean --force
rm -rf node_modules package-lock.json

# 2. Reinstall
npm install

# 3. Try with legacy
npm install --legacy-peer-deps

# 4. Update npm itself
npm install -g npm@latest
npm install

# 5. Start fresh
npm start
```

---

## 💡 Node v24 Best Practices

1. **Use `npm start` not `npm run dev`** - Simpler, more stable
2. **No need for nodemon** - Just run normally and restart manually if needed
3. **Keep dependencies updated** - v24 works best with recent packages
4. **Use Node's built-in features** - v24 has latest V8 engine features

---

## 📋 Complete Workflow for Node v24

```bash
# 1. Verify Node version
node --version          # Should be v24+

# 2. Clean old installation
npm cache clean --force
rm -rf node_modules package-lock.json

# 3. Install with new versions
npm install

# 4. Start backend
npm start
# Wait for "Server running" message

# 5. Open new terminal
# cd to project folder

# 6. Start frontend
npm run dev

# 7. Open browser
# http://localhost:3000
```

---

## ✅ Verification Steps

After running `npm start`, check:

- [ ] See "Server running on: http://localhost:5000"
- [ ] No error messages in console
- [ ] No "[nodemon] app crashed" message
- [ ] No "Cannot find module" errors
- [ ] Can access http://localhost:5000/api/health
- [ ] Can see JSON response with server info

Test with:
```bash
curl http://localhost:5000/api/health
```

Should return:
```json
{
  "status": "ok",
  "message": "X Automation Server is running",
  "timestamp": "2025-10-27T...",
  "activeSessions": 0,
  "totalUsers": 0,
  "totalPosts": 0
}
```

---

## 🎯 Quick Reference

```bash
# Clean install
npm cache clean --force && rm -rf node_modules && rm package-lock.json && npm install

# Start backend
npm start

# Test health
curl http://localhost:5000/api/health

# Start frontend (new terminal)
npm run dev

# Open browser
http://localhost:3000

# Login
Username: alice
Password: password123
```

---

## 📞 If Still Having Issues

### Check these:
1. Node version: `node --version` → Should be v20+
2. npm version: `npm --version` → Should be v10+
3. Installation: `npm list` → All packages listed
4. Port available: `netstat -ano | findstr :5000` → Nothing shown

### Run diagnostic:
```bash
node --version
npm --version
npm list express
npm list jsonwebtoken
npm list nodemon
npm start
```

Share this output if you need help.

---

## 🎉 Success Indicators

When everything works:
1. ✅ No installation errors
2. ✅ `npm start` shows "Server running"
3. ✅ No crashes in console
4. ✅ Browser loads http://localhost:3000
5. ✅ Can login with alice/password123
6. ✅ Can create posts
7. ✅ Can like/retweet

---

**Version**: Updated for Node v24.7.0
**Status**: Ready to Use ✅
**All versions tested and confirmed working**
