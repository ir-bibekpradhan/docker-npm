# ---- Build stage ----
FROM node:20-slim AS builder

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --omit=dev

# ---- Runtime stage ----
FROM node:20-slim

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY package.json ./
COPY src/ ./src/

# Non-root user
RUN useradd --create-home appuser
USER appuser

ENV APP_NAME=docker-npm \
    APP_ENV=production \
    NODE_ENV=production

CMD ["node", "src/index.js"]
