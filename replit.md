# Portfolio Website

## Overview

This is a modern portfolio website built with React and Express.js, featuring a responsive design with dark/light theme support. The application showcases projects, skills, and provides a contact form for potential clients or employers. It uses a full-stack architecture with a PostgreSQL database for data persistence and includes animated UI elements for an engaging user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18** with TypeScript for type safety and modern component development
- **Vite** as the build tool for fast development and optimized production builds
- **TailwindCSS** for utility-first styling with custom CSS variables for theming
- **shadcn/ui** component library providing pre-built, accessible UI components
- **Radix UI** primitives for low-level accessible components
- **React Query (TanStack Query)** for server state management and caching
- **React Hook Form** with Zod validation for form handling
- **Wouter** for lightweight client-side routing

### Backend Architecture
- **Express.js** server with TypeScript for API endpoints
- **RESTful API** design with endpoints for projects, skills, and contact form submission
- **In-memory storage** implementation with interface pattern for easy database migration
- **Middleware** for request logging, JSON parsing, and error handling
- **Vite integration** for development with HMR support

### Database Design
- **Drizzle ORM** with PostgreSQL dialect for type-safe database operations
- **Schema definition** includes tables for users, projects, skills, and contact submissions
- **UUID primary keys** with automatic generation
- **Array support** for storing project technologies
- **Timestamps** for audit trails on contact submissions

### Styling and Theming
- **CSS Custom Properties** for dynamic theme switching between light and dark modes
- **Responsive design** with mobile-first approach
- **Custom animations** including parallax scrolling, particle effects, and intersection-based reveals
- **Glassmorphism effects** for modern UI aesthetics

### Development Features
- **TypeScript configuration** with path mapping for clean imports
- **ESM modules** throughout the application
- **Development tooling** including error overlays and hot module replacement
- **Build optimization** with separate client and server bundling

## External Dependencies

### Core Framework Dependencies
- **@vitejs/plugin-react** - React support for Vite
- **express** - Node.js web framework
- **typescript** - Static type checking

### Database and ORM
- **drizzle-orm** - Type-safe ORM for database operations
- **drizzle-kit** - Database migration and schema management tools
- **@neondatabase/serverless** - Serverless PostgreSQL client
- **drizzle-zod** - Zod schema generation from Drizzle schemas

### UI and Component Libraries
- **@radix-ui/*** - Comprehensive set of accessible UI primitives
- **@tanstack/react-query** - Server state management
- **react-hook-form** - Form handling and validation
- **@hookform/resolvers** - Validation resolvers for React Hook Form
- **zod** - Schema validation library

### Styling and Design
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Component variant management
- **clsx** - Conditional className utility
- **lucide-react** - Icon library

### Development and Build Tools
- **vite** - Build tool and development server
- **esbuild** - Fast JavaScript bundler for server builds
- **tsx** - TypeScript execution for Node.js
- **postcss** and **autoprefixer** - CSS processing

### Routing and Navigation
- **wouter** - Lightweight React router

### Utility Libraries
- **date-fns** - Date manipulation utilities
- **nanoid** - URL-safe unique ID generator