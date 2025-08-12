#!/bin/bash

# Set error handling
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging function
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1"
}

error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Check if we're in the right directory
if [ ! -d "lb-sy-app" ]; then
    error "Directory 'lb-sy-app' not found. Please run this script from the correct location."
    exit 1
fi

log "Starting deployment process..."

# الانتقال للمجلد
log "Changing to lb-sy-app directory..."
cd lb-sy-app/ || {
    error "Failed to change to lb-sy-app directory"
    exit 1
}

# تحديث الكود
log "Pulling latest code from git..."
if git pull; then
    success "Code updated successfully"
else
    error "Failed to pull latest code"
    exit 1
fi

# تثبيت الاعتمادات
log "Installing dependencies..."
if npm install; then
    success "Dependencies installed successfully"
else
    error "Failed to install dependencies"
    exit 1
fi

# البناء
log "Building the application..."
if npx turbo build; then
    success "Build completed successfully"
else
    error "Build failed"
    exit 1
fi

# Check if PM2 is installed
if ! command -v pm2 &> /dev/null; then
    warning "PM2 is not installed. Installing PM2 globally..."
    if npm install -g pm2; then
        success "PM2 installed successfully"
    else
        error "Failed to install PM2. Please install it manually: npm install -g pm2"
        exit 1
    fi
fi

# إعادة تشغيل التطبيقات
log "Restarting applications with PM2..."
if pm2 restart all; then
    success "Applications restarted successfully"
else
    warning "PM2 restart failed. Trying to start applications..."
    # If restart fails, try to start them
    if pm2 start ecosystem.config.js; then
        success "Applications started successfully"
    else
        error "Failed to start applications with PM2"
        log "Please check your PM2 configuration and try again"
        exit 1
    fi
fi

# Show PM2 status
log "Current PM2 status:"
pm2 status

success "Deployment completed successfully!"
