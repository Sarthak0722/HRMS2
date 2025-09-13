FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY ../../shared ./shared

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Expose port
EXPOSE 3002

# Start the application
CMD ["npm", "start"]
