# ============================================================
# Stage 1: Build the React 19 + Vite SPA (dist/)
# ============================================================
FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
ARG VITE_MAPBOX_TOKEN=""
ARG VITE_FIREBASE_PROJECT_ID="gyanpeeth-9108f"
ENV VITE_MAPBOX_TOKEN=$VITE_MAPBOX_TOKEN
ENV VITE_FIREBASE_PROJECT_ID=$VITE_FIREBASE_PROJECT_ID

RUN npm run build

# ============================================================
# Stage 2: Lean production runtime (Express + dist/ + APIs)
# ============================================================
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm install --no-save tsx

COPY --from=builder /app/dist ./dist
COPY server.ts tsconfig.json drizzle.config.ts firebase-applet-config.json ./
COPY api ./api
COPY src/db ./src/db
COPY src/data ./src/data
COPY scripts ./scripts

USER node
EXPOSE 3000

HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/health || exit 1

CMD ["npx", "tsx", "server.ts"]
