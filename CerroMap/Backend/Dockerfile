# Usamos Node 20 (la que pide tu proyecto)
FROM node:20-slim

# Directorio de trabajo
WORKDIR /app

# Copiamos archivos de dependencias
COPY package*.json ./

# Instalamos dependencias
RUN npm install

# Copiamos el resto del código
COPY . .

# Exponemos el puerto del back
EXPOSE 3001

# Comando para arrancar
CMD ["node", "server.js"]