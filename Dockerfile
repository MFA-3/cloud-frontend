# Build stage
FROM node:20-alpine AS build
WORKDIR /app
ENV CI=true
COPY package*.json ./
RUN npm ci
COPY . .
# Use the project's build script. Try production flag if available.
RUN npm run build -- --configuration production || npm run build

# Runtime stage
FROM nginx:stable-alpine AS runtime
COPY --from=build /app/dist/frontend/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
 