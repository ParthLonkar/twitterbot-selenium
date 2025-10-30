# 💻 Windows Installation Guide - Step by Step

## ✅ Prerequisites Check

Before starting, verify you have:

1. **Node.js installed** (v14 or higher)
   ```bash
   node --version
   ```
   If not installed: Download from https://nodejs.org/

2. **npm installed** (comes with Node.js)
   ```bash
   npm --version
   ```

3. **All project files downloaded** to a folder like:
   - `D:\Cybrainyx Project\X`
   - `C:\Users\YourName\X-Platform`
   - `C:\X-Automation`

---

## 🚀 Installation Steps

### Step 1: Open PowerShell as Administrator

1. Press `Windows Key + X`
2. Select **"Windows PowerShell (Admin)"** or **"Terminal (Admin)"**
3. Click "Yes" when prompted for admin access

You should see: `PS C:\Users\...>`

### Step 2: Navigate to Project Folder

```powershell
cd "D:\Cybrainyx Project\X"
```

Replace `D:\Cybrainyx Project\X` with your actual folder path.

Verify you're in the right place:
```powershell
ls
```

You should see these files:
- `server.js`
- `frontend.jsx`
- `package.json`
- `README.md`
- etc.

### Step 3: Choose Your Fix Method

#### Method A: Automatic Fix Script (Easiest)

```powershell
.\npm-fix.bat
```

This will:
- Clear npm cache
- Delete old node_modules
- Reinstall everything
- Show success message

**Recommended!** ⭐

#### Method B: Manual Fix

```powershell
# Clear cache
npm cache clean --force

# Remove old files
Remove-Item -Recurse -Force "node_modules" -ErrorAction SilentlyContinue
Remove-Item -Force "package-lock.json" -ErrorAction SilentlyContinue

# Install fresh
npm install
```

#### Method C: Force Legacy Mode

If Methods A & B don't work:

```powershell
npm install --legacy-peer-deps
```

### Step 4: Wait for Installation

Installation takes 2-5 minutes. You'll see:
```
added XXX packages in 2m 30s
```

### Step 5: Verify Installation Worked

```powershell
npm list jsonwebtoken
```

You should see:
```
x-automation-platform@1.0.0
└── jsonwebtoken@9.0.2
```

If it shows an error, run Method C above.

---

## 🚨 If You Still Get Errors

### Error: "npm: The term 'npm' is not recognized"

**Solution:**
1. Download Node.js from https://nodejs.org/
2. Run the installer
3. Check "Add to PATH" during installation
4. Restart PowerShell

### Error: "Access Denied" or "Permission Error"

**Solution:**
- Make sure PowerShell is running as Administrator
- Right-click PowerShell → "Run as Administrator"

### Error: "ETARGET No matching version found"

**Solution:**
```powershell
# The fix we provided should work
# If not, try:
npm install --legacy-peer-deps
```

### Error: "Module not found"

**Solution:**
- Verify `npm install` completed without errors
- Try: `npm cache clean --force` then `npm install` again

---

## ✅ If Installation Succeeds

You'll see something like:
```
added 47 packages in 2m 18s
```

### Next: Start the Backend

Open a PowerShell terminal and run:

```powershell
npm start
```

You should see:
```
╔════════════════════════════════════════════════════════╗
║        X Automation Platform - Backend Server          ║
╚════════════════════════════════════════════════════════╝

🚀 Server running on: http://localhost:5000
```

**Success! ✅**

### Then: Start the Frontend

Open a **NEW PowerShell window** (don't close the first one!) and run:

```powershell
npm run dev
```

You should see:
```
> x-automation-platform@1.0.0 dev
> nodemon server.js
```

---

## 🌐 Access the Application

1. Open your browser
2. Go to: **http://localhost:3000**
3. You should see the X platform UI

### Login with test account:
- **Username:** alice
- **Password:** password123

---

## 📋 Troubleshooting Checklist

If something doesn't work:

- [ ] Node.js installed? Check: `node --version`
- [ ] npm installed? Check: `npm --version`
- [ ] In correct folder? Check: `ls` shows server.js
- [ ] Using Admin PowerShell? 
- [ ] package.json has correct versions? Check: `cat package.json | Select-String jsonwebtoken`
- [ ] npm install completed? Check: `npm list` shows packages
- [ ] Backend running on 5000? Try: `netstat -ano | findstr :5000`
- [ ] Frontend running on 3000? Try: `netstat -ano | findstr :3000`

---

## 🔍 Advanced Troubleshooting

### Check npm configuration
```powershell
npm config list
```

### Update npm itself
```powershell
npm install -g npm@latest
```

### Check Node modules
```powershell
npm list
```

### Verbose install (see what's happening)
```powershell
npm install --verbose
```

### Install specific version
```powershell
npm install jsonwebtoken@9.0.2 --save
```

---

## 💡 Pro Tips

1. **Use the fix script** - `npm-fix.bat` solves most issues
2. **Always use Admin PowerShell** - Avoids permission errors
3. **Keep Node.js updated** - Download latest from nodejs.org
4. **One terminal per service** - Don't close backend before starting frontend
5. **Check logs** - Read error messages carefully

---

## 📞 Quick Reference Commands

```powershell
# Navigation
cd "D:\Cybrainyx Project\X"    # Go to folder
ls                              # List files
pwd                             # Current folder

# npm
npm --version                   # Check npm version
node --version                  # Check Node version
npm list                        # List installed packages
npm cache clean --force         # Clear cache
npm install                     # Install dependencies
npm start                       # Start backend
npm run dev                     # Start frontend

# Cleanup
Remove-Item -Recurse node_modules    # Delete node_modules
Remove-Item package-lock.json        # Delete lock file

# Check ports
netstat -ano | findstr :5000   # Check port 5000
netstat -ano | findstr :3000   # Check port 3000
```

---

## 🎯 Complete Workflow

```
1. Open PowerShell as Admin
   └─ Windows Key + X → PowerShell (Admin)

2. Navigate to project
   └─ cd "D:\Cybrainyx Project\X"

3. Fix npm (if needed)
   └─ .\npm-fix.bat

4. Start backend
   └─ npm start
   └─ Wait for "Server running" message

5. Open new PowerShell (Admin)
   └─ cd "D:\Cybrainyx Project\X"
   └─ npm run dev

6. Open browser
   └─ http://localhost:3000

7. Login
   └─ Username: alice
   └─ Password: password123

8. Done! 🎉
```

---

## ✅ Verification Checklist

After everything is running:

- [ ] Backend shows "Server running on http://localhost:5000"
- [ ] Frontend shows "react" running
- [ ] Browser opens http://localhost:3000
- [ ] UI loads (dark theme, Twitter-like)
- [ ] Can login with alice / password123
- [ ] Dashboard shows statistics
- [ ] Can create a post
- [ ] Can see post in feed

If all checked ✅ → You're ready to go!

---

## 🚀 Next Steps

1. Read `QUICK_START.md` for quick reference
2. Read `README.md` for complete guide
3. Check `TESTING.md` for API examples
4. Explore the UI and test features

---

## 📞 Still Need Help?

1. Check `NPM_FIX_GUIDE.md` for detailed fixes
2. See `README.md` → Troubleshooting section
3. Check the error message carefully
4. Try running: `npm install --legacy-peer-deps`

---

**Version**: 1.0.0 | **Updated**: October 27, 2025 | **Status**: Ready to Use ✅
