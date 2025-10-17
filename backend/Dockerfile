# Dockerfile para o backend Spring Boot
FROM openjdk:17-jdk-slim

# Define diretório de trabalho
WORKDIR /app

# Copia o arquivo pom.xml
COPY pom.xml .

# Instala Maven
RUN apt-get update && apt-get install -y maven && rm -rf /var/lib/apt/lists/*

# Download das dependências (cache layer)
COPY . .
RUN mvn dependency:go-offline -B

# Compila a aplicação
RUN mvn clean package -DskipTests

# Expõe a porta
EXPOSE 8080

# Cria diretório para logs
RUN mkdir -p /app/logs

# Comando para executar a aplicação
CMD ["java", "-jar", "target/gestao-financeira-backend-1.0.0.jar"]
