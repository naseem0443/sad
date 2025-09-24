# SHAAD-n-SHIFA E-Commerce Platform

## Overview

SHAAD-n-SHIFA is a full-stack e-commerce platform specializing in traditional Indian and Nigerian clothing, particularly kurta pajamas. The platform features a React frontend with a Node.js/Express backend, designed to showcase handcrafted traditional wear with modern web technologies. The application emphasizes cultural authenticity while providing a contemporary shopping experience through WhatsApp-based ordering and admin management capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom design system based on traditional color palettes
- **State Management**: TanStack Query for server state management
- **Theme System**: Custom dark/light mode implementation with CSS variables

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Session Management**: Express-session with server-side session storage
- **File Uploads**: Multer middleware for image handling
- **Authentication**: BCrypt for password hashing with session-based auth

### Database Design
- **Products Table**: Core product information including name, description, pricing, fabric type, and inventory
- **Categories Table**: Product categorization with slug-based routing
- **Orders Table**: Customer orders with WhatsApp integration fields
- **Users Table**: Admin user management with hashed passwords
- **Relations**: Category-to-products one-to-many relationship

### API Structure
- **RESTful Endpoints**: Standard CRUD operations for products, categories, orders, and users
- **Admin Routes**: Protected endpoints for content management
- **File Upload**: Image upload handling for product photos
- **Error Handling**: Centralized error management with proper HTTP status codes

### Authentication & Authorization
- **Admin System**: Session-based authentication for administrative functions
- **Public Access**: Open product browsing without authentication requirements
- **Session Security**: HTTP-only cookies with configurable expiration

### Business Logic
- **Product Management**: CRUD operations with fabric-based filtering (Cotton, Silk, Linen)
- **Order Processing**: WhatsApp-integrated ordering system with customer details
- **Inventory Tracking**: Stock management with active/inactive product states
- **Admin Dashboard**: Complete content management interface

## External Dependencies

### Database Services
- **Neon Database**: PostgreSQL database hosting with connection pooling
- **WebSocket Support**: Real-time database connections via Neon's serverless driver

### Development Tools
- **Vite**: Frontend build tool with React plugin
- **ESBuild**: Backend bundling for production deployments
- **Drizzle Kit**: Database migration and schema management

### UI & Styling
- **Radix UI**: Comprehensive primitive component library
- **Tailwind CSS**: Utility-first CSS framework
- **Google Fonts**: Inter and Playfair Display fonts for typography
- **Lucide React**: Icon library for consistent iconography

### Communication & Integration
- **WhatsApp Business**: Customer communication and order processing
- **Social Media**: Instagram and Facebook integration for marketing

### File & Asset Management
- **Multer**: Server-side file upload handling
- **Static Assets**: Image storage and serving capabilities

### Development & Deployment
- **Replit**: Development environment with integrated deployment
- **TypeScript**: Type safety across the entire application stack
- **PostCSS**: CSS processing with Autoprefixer

### Form & Data Handling
- **React Hook Form**: Client-side form management
- **Zod**: Schema validation for type-safe data handling
- **TanStack Query**: Server state synchronization and caching