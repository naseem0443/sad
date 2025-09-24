# SHAAD-n-SHIFA E-Commerce Platform - Setup Instructions

## Package Contents

1. **shaad-n-shifa-ecommerce-complete.tar.gz** - Complete project source code
2. **database_dump.sql** - Database schema and initial data
3. **SETUP_INSTRUCTIONS.md** - This setup guide

## Prerequisites

- Node.js (v18 or later)
- PostgreSQL database
- Git (optional)

## Installation Steps

### 1. Extract the Project
```bash
tar -xzf shaad-n-shifa-ecommerce-complete.tar.gz
cd shaad-n-shifa-ecommerce
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Database Setup

**IMPORTANT:** Choose ONE of the following options. Do not mix both approaches.

#### Option A: Using the provided SQL dump (Recommended)
1. Create a new PostgreSQL database for the project
2. Import the complete database dump (includes schema + initial data):
```bash
psql -d your_database_name -f database_dump.sql
```
**Note:** This includes admin user and 3 product categories. No sample products are included - you'll add them via the admin panel.

#### Option B: Using Drizzle migrations (if modifying schema)
1. Set up your DATABASE_URL (see step 4)
2. Run the schema migration:
```bash
npm run db:push
```
3. Create admin user manually in database or use the admin setup endpoint

**For Replit Users:** If using Replit's PostgreSQL (Neon), provision the database first, then use Option A with the generated DATABASE_URL.

### 4. Environment Variables

Create a `.env` file in the project root with:
```env
DATABASE_URL=your_postgresql_connection_string
SESSION_SECRET=your_secure_random_string_here
NODE_ENV=development
```

**CRITICAL:** The SESSION_SECRET is required for security. The application will exit immediately if this is not set. Generate a secure random string (at least 32 characters).

### 5. Run the Application

#### Development Mode
```bash
npm run dev
```
The application will be available at `http://localhost:5000`

#### Production Mode
```bash
npm run build
npm start
```

## Admin Access

**Default Admin Credentials (DEVELOPMENT ONLY):**
- Username: `admin`
- Password: `admin123`

**Admin Login URL:** `http://localhost:5000/admin/login`

**🚨 SECURITY WARNING:** This is a default password for development setup only. CHANGE THIS PASSWORD IMMEDIATELY after first login before deploying to production or sharing the application.

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/           # Utility libraries
├── server/                 # Express.js backend
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   ├── storage.ts         # Database operations
│   └── vite.ts           # Vite integration
├── shared/                # Shared types and schemas
│   └── schema.ts          # Database schema definitions
└── uploads/              # Product image uploads
```

## Features

### Customer Features
- Browse products by category (Cotton, Silk, Linen)
- Filter products by fabric type
- View product details
- WhatsApp-based ordering system
- Responsive design with dark/light mode

### Admin Features
- Product management (CRUD operations)
- Category management
- Order management
- Image upload for products
- Session-based authentication

## API Endpoints

### Public Endpoints
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get specific product
- `GET /api/categories` - Get all categories

### Admin Endpoints (require authentication)
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout
- `GET /api/admin/check` - Check authentication status
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/orders` - Get all orders

## Technologies Used

### Frontend
- React 18 with TypeScript
- Vite (build tool)
- Wouter (routing)
- TanStack Query (data fetching)
- Tailwind CSS + shadcn/ui (styling)
- Radix UI (component primitives)

### Backend
- Node.js with Express.js
- TypeScript
- Drizzle ORM (database operations)
- PostgreSQL (database)
- bcrypt (password hashing)
- express-session (session management)
- multer (file uploads)

## Database Schema

The application uses PostgreSQL with the following tables:
- `users` - Admin user accounts
- `categories` - Product categories
- `products` - Product information
- `orders` - Customer orders

## Troubleshooting

### Common Issues

1. **Port already in use**: Change the port in server configuration or kill the process using that port
2. **Database connection errors**: Verify DATABASE_URL is correct and database is running
3. **Session issues**: Ensure SESSION_SECRET is set and cookies are enabled
4. **File upload errors**: Check uploads/ directory permissions

### Development Tips

1. Use `npm run check` to run TypeScript checks
2. Use `npm run db:push` to sync database schema changes
3. Check browser console for frontend errors
4. Check server logs for backend errors

## Support

For issues or questions, refer to the project documentation or check the error logs for specific error messages.

## Security Notes

1. Change default admin password immediately
2. Use strong SESSION_SECRET in production
3. Enable HTTPS in production
4. Regularly update dependencies
5. Backup database regularly

## License

MIT License - See project files for details.