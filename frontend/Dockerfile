# Dockerfile para o frontend React.js
FROM node:18-alpine

# Define diretório de trabalho
WORKDIR /app

# Copia package.json e package-lock.json
COPY package*.json ./

# Instala dependências (incluindo dev dependencies para build)
RUN npm install

# Copia o código fonte
COPY . .

# Constrói a aplicação para produção
RUN npm run build

# Instala servidor web para servir a aplicação
RUN npm install -g serve

# Remove node_modules para reduzir tamanho da imagem
RUN rm -rf node_modules

# Expõe a porta
EXPOSE 3000

# Comando para executar a aplicação
CMD ["serve", "-s", "build", "-l", "3000"]
