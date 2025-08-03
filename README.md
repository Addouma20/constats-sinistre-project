# Constats Sinistre Project

This project is a web application for managing sinistre (incident) records using Spring Boot for the backend and Angular for the frontend.

## Project Structure

The project is organized into two main parts: the backend and the frontend.

### Backend

The backend is built with Spring Boot and is responsible for handling business logic and data management. It includes the following components:

- **ConstatsApplication.java**: The main entry point of the Spring Boot application.
- **SinistreController.java**: Handles HTTP requests related to sinistre data.
- **Sinistre.java**: Represents the sinistre entity with relevant properties.
- **SinistreService.java**: Contains business logic for managing sinistre records.
- **application.properties**: Configuration properties for the Spring Boot application.
- **ConstatsApplicationTests.java**: Unit tests for the Spring Boot application.
- **pom.xml**: Maven configuration file for managing dependencies.

### Frontend

The frontend is built with Angular and provides the user interface for interacting with the sinistre records. It includes the following components:

- **app.component.html**: HTML template for the main application component.
- **app.component.ts**: The root component of the Angular application.
- **app.module.ts**: The root module of the Angular application.
- **models/sinistre.model.ts**: Defines the structure of a sinistre object.
- **services/sinistre.service.ts**: Provides methods for making HTTP requests to the backend API.
- **components/sinistre-list**: Displays a list of sinistre records.
- **components/sinistre-form**: Manages the form for creating or editing sinistre records.
- **assets**: Directory for static assets such as images and stylesheets.
- **environments**: Contains environment-specific settings for development and production.

## Getting Started

To run the project, follow these steps:

1. **Backend Setup**:
   - Navigate to the `backend` directory.
   - Build the project using Maven: `mvn clean install`.
   - Run the Spring Boot application: `mvn spring-boot:run`.

2. **Frontend Setup**:
   - Navigate to the `frontend` directory.
   - Install the dependencies: `npm install`.
   - Run the Angular application: `ng serve`.

3. **Access the Application**:
   - Open your web browser and go to `http://localhost:4200` to access the frontend.
   - The backend API will be available at `http://localhost:8080`.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License.