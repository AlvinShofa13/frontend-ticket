# ==========================================
# STAGE 1: Build Aplikasi React (Node.js)
# ==========================================
FROM node:18-alpine as build

WORKDIR /app

# Copy package.json dan install dependencies
COPY package*.json ./
RUN npm install

# Copy seluruh source code
COPY . .

# Build aplikasi React (menghasilkan folder 'dist')
RUN npm run build

# ==========================================
# STAGE 2: Serve dengan NGINX
# ==========================================
FROM nginx:alpine

# Copy konfigurasi custom NGINX (untuk SPA routing / cegah 404)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy hasil build dari Stage 1 ke folder NGINX
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Jalankan NGINX
CMD ["nginx", "-g", "daemon off;"]
