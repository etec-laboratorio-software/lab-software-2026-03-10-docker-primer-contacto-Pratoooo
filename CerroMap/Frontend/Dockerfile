FROM node:20-slim

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Exponemos el puerto de Vite
EXPOSE 5173

# IMPORTANTE: Vite necesita el flag --host para que Docker lo deje ver desde afuera
CMD ["npm", "run", "dev", "--", "--host"]