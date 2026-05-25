
FROM node:18-alpine

LABEL maintainer="Equipo Tienda Virtual"
LABEL description="Backend Node.js - Tienda Virtual"

WORKDIR /app

COPY package*.json ./

RUN npm install --only=production

COPY . .

EXPOSE 3000

CMD ["node", "src/app.js"]
