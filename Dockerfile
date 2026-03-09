# Use official Node image
FROM node:20-alpine

# Create app directory inside container
WORKDIR /app

# Copy package files first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy entire project
COPY . .

# Expose app port
EXPOSE 8000


# Start the application
CMD ["node", "src/index.js"]