# Start with the official Node.js image
FROM node:22 AS build

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application files
COPY . .

# Build Angular shell
RUN ng build dashboard-shell

# Expose port
EXPOSE 4200

# Start app
CMD ["npm","run" , "start:dashboard-shel"]
