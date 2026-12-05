
FROM node:20-alpine

WORKDIR /app

COPY src/API/package.json src/API/package-lock.json ./

RUN npm ci

COPY src/API/ ./

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["npm", "start"]
