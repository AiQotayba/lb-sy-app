# Base image
FROM node:18-alpine AS base
WORKDIR /app
ENV NODE_ENV=production

# Dependencies
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci --only=production

# Builder
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Runner
FROM base AS runner
COPY --from=builder /app/dist ./dist
COPY --from=deps /app/node_modules ./node_modules
COPY package.json ./

# Create upload and logs directories
RUN mkdir -p uploads/images logs
RUN touch uploads/.gitkeep

# Set user for security
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 expressjs
RUN chown -R expressjs:nodejs /app
USER expressjs

# Expose port and start application
EXPOSE 3000
CMD ["node", "dist/server.js"]
