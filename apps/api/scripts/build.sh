#!/bin/bash

# Production build script

echo "🏗️  Building Professional Backend API for Production"

# Install dependencies
echo "📦 Installing dependencies..."
npm ci --only=production

# Build TypeScript with Turbo
echo "🔨 Building TypeScript..."
npm run build

# Create necessary directories
echo "📁 Creating production directories..."
mkdir -p uploads/images
mkdir -p logs

echo "✅ Build completed successfully"
echo "🚀 Run 'npm start' to start the production server"
