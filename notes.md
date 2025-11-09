# Project Notes: task-by-sewaverse

## Project Overview

This project is a responsive web application built to showcase a list of services, referred to as "Sewas". The application allows users to browse these services and filter them by category. The front-end is built using modern web technologies, including React, Vite, and TypeScript, with a focus on a clean and maintainable codebase. The user interface is styled with Tailwind CSS and utilizes shadcn-ui components for a polished and consistent look.

## Project Details

The application is structured as a single-page application (SPA) using React and `react-router-dom` for routing. The main view, located at `src/pages/Index.tsx`, is responsible for displaying the list of services.

The service data is stored in a static JSON file (`public/data/services.json`) and is now directly imported into the `src/data/services.ts` module. This module exports functions to synchronously retrieve the list of services and their categories.

The `Index` page uses React hooks (`useState`, `useMemo`) to manage the state of the active category and to efficiently filter the services based on the user's selection. The filtered services are then rendered as a grid of `ServiceCard` components.

## Key Features

*   **Service Listing:** Displays a grid of available services with details such as title, description, price, and provider information.
*   **Category Filtering:** Allows users to filter the services by selecting a category from a list.
*   **Responsive Design:** The application is designed to be usable on various screen sizes, from mobile devices to desktops.
*   **Component-Based Architecture:** The UI is built with reusable React components, such as `ServiceCard` and `CategoryFilter`, promoting modularity and maintainability.