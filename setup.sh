#!/bin/bash

# X Automation Platform - Automated Setup Script
# This script automates the installation and startup process

set -e

echo "╔════════════════════════════════════════════════════════╗"
echo "║     X (Twitter) Automation Platform - Setup Script    ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if Node.js is installed
echo -e "${BLUE}Checking prerequisites...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js is not installed. Please install it first.${NC}"
    echo "Download from: https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node --version)
echo -e "${GREEN}✓ Node.js found: $NODE_VERSION${NC}"

if ! command -v npm &> /dev/null; then
    echo -e "${RED}✗ npm is not installed.${NC}"
    exit 1
fi

NPM_VERSION=$(npm --version)
echo -e "${GREEN}✓ npm found: $NPM_VERSION${NC}"
echo ""

# Check if Docker is needed
echo -e "${BLUE}Installation Options:${NC}"
echo "1. Local setup (Node.js)"
echo "2. Docker setup (Docker & Docker Compose)"
read -p "Choose option (1 or 2): " SETUP_OPTION

if [ "$SETUP_OPTION" = "1" ]; then
    echo ""
    echo -e "${BLUE}Setting up for local development...${NC}"
    
    # Check for existing node_modules
    if [ -d "node_modules" ]; then
        echo -e "${YELLOW}node_modules already exists. Skipping installation...${NC}"
    else
        echo -e "${BLUE}Installing npm dependencies...${NC}"
        npm install
        echo -e "${GREEN}✓ Dependencies installed${NC}"
    fi
    
    echo ""
    echo -e "${GREEN}✓ Setup complete!${NC}"
    echo ""
    echo -e "${BLUE}To start the application:${NC}"
    echo ""
    echo "Terminal 1 (Backend):"
    echo -e "${YELLOW}  npm start${NC}"
    echo ""
    echo "Terminal 2 (Frontend):"
    echo -e "${YELLOW}  npm install react lucide-react${NC}"
    echo -e "${YELLOW}  npm run dev${NC}"
    echo ""
    echo "Then open: http://localhost:3000"
    echo ""
    
elif [ "$SETUP_OPTION" = "2" ]; then
    # Check if Docker is installed
    if ! command -v docker &> /dev/null; then
        echo -e "${RED}✗ Docker is not installed.${NC}"
        echo "Download from: https://www.docker.com/products/docker-desktop"
        exit 1
    fi
    
    DOCKER_VERSION=$(docker --version)
    echo -e "${GREEN}✓ Docker found: $DOCKER_VERSION${NC}"
    
    if ! command -v docker-compose &> /dev/null; then
        echo -e "${RED}✗ Docker Compose is not installed.${NC}"
        exit 1
    fi
    
    DOCKER_COMPOSE_VERSION=$(docker-compose --version)
    echo -e "${GREEN}✓ Docker Compose found: $DOCKER_COMPOSE_VERSION${NC}"
    echo ""
    
    echo -e "${BLUE}Starting Docker containers...${NC}"
    docker-compose up -d
    
    echo ""
    echo -e "${GREEN}✓ All services started!${NC}"
    echo ""
    echo -e "${BLUE}Container Status:${NC}"
    docker-compose ps
    echo ""
    echo -e "${YELLOW}Waiting for services to be ready...${NC}"
    sleep 5
    
    echo ""
    echo -e "${GREEN}✓ Setup complete!${NC}"
    echo ""
    echo -e "${BLUE}Access the application:${NC}"
    echo "Frontend: http://localhost:3000"
    echo "Backend:  http://localhost:5000"
    echo ""
    echo -e "${BLUE}Useful commands:${NC}"
    echo "  docker-compose logs -f      # View logs"
    echo "  docker-compose ps           # Check status"
    echo "  docker-compose down         # Stop services"
    echo ""
else
    echo -e "${RED}Invalid option. Please choose 1 or 2.${NC}"
    exit 1
fi

echo -e "${BLUE}Test Accounts:${NC}"
echo "  alice / password123"
echo "  bob / password456"
echo "  charlie / password789"
echo ""

echo -e "${BLUE}Documentation:${NC}"
echo "  - README.md - Full setup guide"
echo "  - TESTING.md - API testing guide"
echo "  - PROJECT_GUIDE.md - Complete overview"
echo "  - QUICK_START.md - Quick reference"
echo ""

echo -e "${GREEN}╔════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║              Ready to use! 🚀                          ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════════════════╝${NC}"
