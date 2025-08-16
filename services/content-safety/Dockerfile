# ---- Build ----
FROM maven:3-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY . .
RUN mvn -q -DskipTests -pl services/content-safety -am package

# ---- Run ----
FROM eclipse-temurin:21-jre
ENV APP=content-safety
WORKDIR /app
COPY --from=build /workspace/services/content-safety/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java","-XX:+UseG1GC","-jar","app.jar"]
