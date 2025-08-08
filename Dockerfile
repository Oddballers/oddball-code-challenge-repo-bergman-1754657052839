FROM node:18-alpine

WORKDIR /app

# BUG: Missing package.json copy before npm install
COPY . .
RUN npm install

# BUG: Running as root user (security issue)
EXPOSE 3000

# BUG: Using npm start instead of production command
CMD ["npm", "start"]