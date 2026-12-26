# Student Management System

React (Vite) front end + Spring Boot (Java 21) back end + MySQL.

## Run
1. Start MySQL. Put your password in `student back-end/src/main/resources/application.properties`
   (replace `your_password`) or set the `DB_PASSWORD` environment variable.
2. Back end (port 8080), inside `student back-end`: `./mvnw spring-boot:run` (Windows: `mvnw.cmd spring-boot:run`)
3. Front end, inside `student front-end/student-frontend`: `npm install` then `npm run dev`
4. Open http://localhost:5174
