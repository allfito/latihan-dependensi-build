# Stage 1: build — hanya berisi tooling & source
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .

# Stage 2: produksi — hanya runtime + dependensi produksi
FROM node:20-alpine AS produksi
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/index.js ./index.js
EXPOSE 3000
USER node
CMD ["node", "index.js"]
