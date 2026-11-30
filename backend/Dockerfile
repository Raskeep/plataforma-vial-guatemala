FROM node:22-alpine

# OpenSSL es requerido por Prisma Client en Alpine Linux
RUN apk add --no-cache openssl

WORKDIR /app

# Copiar manifiestos y esquema Prisma primero para aprovechar la caché de capas
COPY package*.json ./
COPY prisma ./prisma/

RUN npm install
RUN npx prisma generate

COPY . .

EXPOSE 3001

CMD ["npm", "run", "dev"]

