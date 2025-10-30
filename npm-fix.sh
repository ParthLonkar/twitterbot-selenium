#!/bin/bash

# X Automation Platform - NPM Fix Script for Linux/Mac
# Run this if you get npm ETARGET error

echo ""
echo "╔════════════════════════════════════════════════════════╗"
echo "║          NPM Installation Fix - Linux/Mac              ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "[ERROR] npm is not installed"
    exit 1
fi

echo "[OK] npm found: $(npm --version)"
echo ""

# Ask for confirmation
echo "This script will:"
echo "  1. Clear npm cache"
echo "  2. Delete node_modules folder"
echo "  3. Delete package-lock.json"
echo "  4. Reinstall with fixed package.json"
echo ""
read -p "Continue? (y/n): " -n 1 -r
echo

if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "Cancelled."
    exit 0
fi

echo ""
echo "═════════════════════════════════════════════════════════"
echo ""

# Step 1: Clear npm cache
echo "[1/4] Clearing npm cache..."
npm cache clean --force
if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to clear cache"
    exit 1
fi
echo "[OK] Cache cleared"
echo ""

# Step 2: Delete node_modules
echo "[2/4] Removing node_modules..."
if [ -d "node_modules" ]; then
    rm -rf node_modules
    echo "[OK] node_modules deleted"
else
    echo "[OK] node_modules not found (already clean)"
fi
echo ""

# Step 3: Delete package-lock.json
echo "[3/4] Removing package-lock.json..."
if [ -f "package-lock.json" ]; then
    rm package-lock.json
    echo "[OK] package-lock.json deleted"
else
    echo "[OK] package-lock.json not found (already clean)"
fi
echo ""

# Step 4: Reinstall
echo "[4/4] Installing dependencies with fixed package.json..."
echo ""
npm install
if [ $? -ne 0 ]; then
    echo ""
    echo "[ERROR] npm install failed"
    echo "Try running: npm install --legacy-peer-deps"
    exit 1
fi

echo ""
echo "═════════════════════════════════════════════════════════"
echo ""
echo "[OK] Installation successful!"
echo ""
echo "Verify with:"
echo "  npm list jsonwebtoken"
echo ""
echo "Next steps:"
echo "  npm start              (Terminal 1 - Backend)"
echo "  npm run dev            (Terminal 2 - Frontend)"
echo ""
