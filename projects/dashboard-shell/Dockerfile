#Start with the official Node.js image
FROM node:20

#Set working directory to /app
WORKDIR /app

#Copy package.json and package-lock.json
COPY package*.json ./

#Install Dependencies
RUN npm install

#Copy the rest of the application files
COPY . .

RUN npm run build:shell

#Expose port
EXPOSE 4200

#Start the application
CMD ["npx", "http-server", "dist/dashboard-shell/browser", "-p", "4200"]


