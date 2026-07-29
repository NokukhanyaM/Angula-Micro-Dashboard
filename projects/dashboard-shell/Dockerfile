# Start with the official Node.js image
FROM node:20

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy application files
COPY . .

# Build Angular shell
RUN npx ng build dashboard-shell

# Expose port
EXPOSE 4200

# Start app
CMD ["npx", "http-server", "dist/dashboard-shell", "-p", "4200"]
