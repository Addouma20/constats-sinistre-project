# Constats Sinistre Project

This project is a web application for managing sinistre (incident) records using Spring Boot for the backend and Angular for the frontend.

## Frontend

The frontend is built with Angular and provides a user interface for interacting with the sinistre records. It includes components for listing and managing sinistre entries.

### Project Structure

- `src/app`: Contains the main application code.
  - `app.component.html`: The main HTML template.
  - `app.component.ts`: The root component logic.
  - `app.module.ts`: The root module configuration.
  - `models`: Contains TypeScript interfaces for data models.
  - `services`: Contains services for making HTTP requests.
  - `components`: Contains reusable components for the application.
    - `sinistre-list`: Component for displaying a list of sinistre records.
    - `sinistre-form`: Component for creating or editing sinistre records.

### Development

To run the frontend application, navigate to the `frontend` directory and use the following commands:

1. Install dependencies:
   npm install

2. Start the development server:
   ng serve

The application will be available at `http://localhost:4200`.

### Build

To build the application for production, use the following command:

ng build --prod

The output will be in the `dist/` directory.

### Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.