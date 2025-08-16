# ---- Build ----
FROM maven:3-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY . .
RUN mvn -q -DskipTests -pl services/search -am package

# ---- Run ----
FROM eclipse-temurin:21-jre
ENV APP=search
WORKDIR /app
COPY --from=build /workspace/services/search/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java","-XX:+UseG1GC","-jar","app.jar"]
