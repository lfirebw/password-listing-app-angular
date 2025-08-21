### Development Stage
FROM node:18-alpine AS Development
WORKDIR /cached
COPY package*.json ./
RUN npm i --silent
WORKDIR /app
COPY . .
EXPOSE 4200
ENV PATH /app/node_modules/.bin:$PATH
