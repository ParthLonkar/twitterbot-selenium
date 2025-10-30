#!/bin/bash

# X Automation Platform - Node v24 Quick Fix

echo ""
echo "╔════════════════════════════════════════════════════════╗"
echo "║     X Automation - Node v24 Compatibility Fix          ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

# Check Node version
echo "Checking Node.js version..."
NODE_VERSION=$(node --version)
echo "[OK] Node version: $NODE_VERSION"
echo ""

echo "Installing dependencies for Node v24..."
echo ""

echo "[1/4] Clearing npm cache..."
npm cache clean --force
echo "[OK] Cache cleared"
echo ""

echo "[2/4] Removing old node_modules..."
rm -rf node_modules 2>/dev/null
rm package-lock.json 2>/dev/null
echo "[OK] Old files removed"
echo ""

echo "[3/4] Installing v24-compatible packages..."
npm install
if [ $? -ne 0 ]; then
    echo ""
    echo "[WARN] Installation had issues, trying with legacy mode..."
    npm install --legacy-peer-deps
    if [ $? -ne 0 ]; then
        echo "[ERROR] Installation failed"
        exit 1
    fi
fi
echo "[OK] Packages installed"
echo ""

echo "[4/4] Verifying installation..."
npm list express jsonwebtoken
echo ""

echo "═════════════════════════════════════════════════════════"
echo ""
echo "[OK] Installation successful for Node v24!"
echo ""
echo "Next steps:"
echo ""
echo "Terminal 1 (Backend):"
echo "  npm start"
echo ""
echo "Wait for: \"Server running on: http://localhost:5000\""
echo ""
echo "Terminal 2 (Frontend):"
echo "  npm run dev"
echo ""
echo "Then open: http://localhost:3000"
echo ""
