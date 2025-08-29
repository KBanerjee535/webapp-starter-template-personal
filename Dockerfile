# Use the official Node.js 20 image to build the application
FROM node:20 AS build

# Set the working directory
WORKDIR /app

# Install the specified version of Yarn globally
RUN corepack enable

COPY . .

# Install dependencies using Yarn
RUN yarn install

# Copy the rest of the application files

# Build the application
RUN yarn build:production

# Use the official nginx image for the production environment
FROM nginx:latest

# Copy the build output to the nginx html directory
COPY --from=build /app/dist /usr/share/nginx/html

# Remove the /app directory after the build
RUN rm -rf /app

# Start nginx when the container starts
CMD ["nginx", "-g", "daemon off;"]
