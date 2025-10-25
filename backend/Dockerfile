FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 3000

# seguridad básica: no correr como root
RUN adduser -D appuser
USER appuser

CMD ["node", "server.js"]
