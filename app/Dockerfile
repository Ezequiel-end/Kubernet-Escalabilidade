FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY server.js ./

ENV PORT=3000
ENV MAX_CONCURRENT_REQUESTS=100

EXPOSE 3000

CMD ["npm", "start"]
