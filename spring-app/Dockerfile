FROM maven:3.8.4-openjdk-17-slim AS build
# Set the working directory in the container
WORKDIR /app
# Copy the pom.xml and the project files to the container
COPY pom.xml .
COPY src ./src
# Build the application using Maven
RUN mvn clean package -DskipTests

FROM openjdk:17-jdk-slim

WORKDIR /app  

COPY --from=build /app/target/spring-app-0.0.1-SNAPSHOT.jar /app/myapp.jar

EXPOSE 8080  

CMD ["java", "-jar", "/app/myapp.jar"]