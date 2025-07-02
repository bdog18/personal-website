# Use an official Node.js runtime with ARM64 support for the build stage
FROM node:16-slim as build-stage

# Set working directory
WORKDIR /app

# Copy only package.json and package-lock.json for dependency installation (leverage caching)
COPY package.json package-lock.json ./

# Install all dependencies
RUN npm install

# Copy the rest of the application code
COPY . ./

# Build the Vue.js app (outputs to `dist`)
RUN npm run build

# Use an official NGINX image to serve the app in the production stage
FROM nginx:alpine as production-stage

# Copy built files from the build stage to NGINX's default HTML folder
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Expose the default NGINX port (80)
EXPOSE 80

# Command to run NGINX (this ensures NGINX stays in the foreground)
CMD ["nginx", "-g", "daemon off;"]
