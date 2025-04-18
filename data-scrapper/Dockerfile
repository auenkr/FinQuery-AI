FROM node:22-alpine AS builder
# Create app directory
WORKDIR /app

# Install app dependencies
# A wildcard is used to ensure both package.json AND package-lock.json are copied
COPY package*.json ./

RUN npm install

# Bundle app source
COPY . .

RUN npm run build

#----------------------------

# Production stage
FROM node:22-alpine AS production
WORKDIR /app

COPY --from=builder /app/dist/index.js ./dist/index.js
COPY --from=builder /app/package.json ./

RUN npm install --production

# Command to run the app
CMD [ "npm", "run", "start" ]