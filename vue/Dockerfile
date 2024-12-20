# Vue.js Dockerfile

FROM node:16-slim

# Set working directory
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json /app/
RUN npm install

# Copy app code
COPY . /app/

# Build the app
RUN npm run build

# Expose port for the frontend
EXPOSE 8080

# Serve the frontend with Nginx
RUN npm install -g serve
CMD ["serve", "-s", "dist", "-l", "8080"]
