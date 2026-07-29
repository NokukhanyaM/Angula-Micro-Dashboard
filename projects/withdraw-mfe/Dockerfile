#Start with the official Node.js image
FROM node:22 AS build

#Set working directory to /app
WORKDIR /app

#Copy package.json and package-lock.json
COPY package*.json ./

#Install Dependencies
RUN npm install

#Copy the rest of the application files
COPY . .

#Expose port
EXPOSE 4201

#Start the application
CMD ["npm","run" , "start:withdraw"]


