FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

ARG ENV
COPY .env.$ENV .env
RUN npm install --legacy-peer-deps && npm cache clean --force

COPY . .
RUN npm run build

FROM node:22-alpine

RUN npm install -g serve

WORKDIR /app

COPY --from=build /app/dist ./dist
COPY --from=build /app/public ./public
COPY --from=build /app/server.cjs ./server.cjs
COPY --from=build /app/package*.json ./
COPY --from=build /app/.env ./

RUN npm install --force

EXPOSE 80

CMD ["node","server.cjs"]