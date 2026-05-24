# Industrial Platform Backend

A robust Node.js/Express backend API for the Industrial Platform application.

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB (optional for development)
- **Cache**: Redis (optional)
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Cloudinary
- **Validation**: Zod
- **Logging**: Pino

## Features

- ✅ RESTful API architecture
- ✅ JWT-based authentication
- ✅ Role-based access control
- ✅ Rate limiting
- ✅ Request validation with Zod
- ✅ File upload to Cloudinary
- ✅ Redis caching (optional)
- ✅ Comprehensive error handling
- ✅ Security headers with Helmet
- ✅ CORS configuration
- ✅ Request logging

## Prerequisites

- Node.js 18+ and npm
- MongoDB (optional - backend will run without it)
- Redis (optional - for caching features)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and update the values:
- `MONGODB_URI`: Uncomment and set if you have MongoDB installed
- `REDIS_URL`: Uncomment and set if you have Redis installed
- `JWT_ACCESS_SECRET`: Change to a secure random string
- `JWT_REFRESH_SECRET`: Change to a secure random string
- `CLOUDINARY_*`: Add your Cloudinary credentials for file uploads

## Running the Application

### Development Mode
```bash
npm run dev
```
The API will be available at `http://localhost:5000/api/v1`

### Production Build
```bash
npm run build
npm start
```

## API Endpoints

### Health Check
- `GET /health` - Check API status

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/refresh` - Refresh access token
- `POST /api/v1/auth/logout` - Logout user

### Other Modules
- `/api/v1/users` - User management
- `/api/v1/services` - Services CRUD
- `/api/v1/projects` - Projects CRUD
- `/api/v1/blogs` - Blog posts CRUD
- `/api/v1/testimonials` - Testimonials CRUD
- `/api/v1/faqs` - FAQs CRUD
- `/api/v1/seo` - SEO settings
- `/api/v1/uploads` - File uploads
- `/api/v1/leads` - Lead management
- `/api/v1/analytics` - Analytics data
- `/api/v1/dashboard` - Dashboard stats
- `/api/v1/settings` - Application settings

## Project Structure

```
backend/
├── src/
│   ├── config/          # Configuration files
│   │   ├── db.ts        # Database connection
│   │   ├── env.ts       # Environment variables
│   │   ├── redis.ts     # Redis configuration
│   │   └── cloudinary.ts # Cloudinary setup
│   ├── middleware/      # Express middleware
│   │   ├── auth.ts      # Authentication middleware
│   │   ├── cache.ts     # Caching middleware
│   │   ├── error.ts     # Error handling
│   │   ├── rateLimit.ts # Rate limiting
│   │   └── validate.ts  # Request validation
│   ├── modules/         # Feature modules
│   │   ├── auth/        # Authentication module
│   │   ├── users/       # Users module
│   │   ├── services/    # Services module
│   │   └── ...          # Other modules
│   ├── routes/          # Route definitions
│   ├── types/           # TypeScript types
│   ├── utils/           # Utility functions
│   ├── app.ts           # Express app setup
│   └── server.ts        # Server entry point
├── .env                 # Environment variables
├── .env.example         # Environment template
├── package.json         # Dependencies
└── tsconfig.json        # TypeScript config
```

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| NODE_ENV | Environment mode | No | development |
| PORT | Server port | No | 5000 |
| API_PREFIX | API route prefix | No | /api/v1 |
| CORS_ORIGIN | Allowed CORS origins | No | http://localhost:3000 |
| MONGODB_URI | MongoDB connection string | No | - |
| JWT_ACCESS_SECRET | JWT access token secret | Yes | - |
| JWT_REFRESH_SECRET | JWT refresh token secret | Yes | - |
| JWT_ACCESS_EXPIRES_IN | Access token expiry | No | 15m |
| JWT_REFRESH_EXPIRES_IN | Refresh token expiry | No | 7d |
| REDIS_URL | Redis connection URL | No | - |
| CLOUDINARY_CLOUD_NAME | Cloudinary cloud name | No | - |
| CLOUDINARY_API_KEY | Cloudinary API key | No | - |
| CLOUDINARY_API_SECRET | Cloudinary API secret | No | - |
| LOG_LEVEL | Logging level | No | info |

## Development Notes

- The backend can run without MongoDB and Redis for development
- MongoDB is required for full functionality (user auth, data persistence)
- Redis is optional and used for caching
- Change JWT secrets before deploying to production
- Use environment-specific .env files for different environments

## Security

- Helmet.js for security headers
- CORS configured for specific origins
- Rate limiting on API endpoints
- JWT token-based authentication
- Password hashing with bcrypt
- Input validation with Zod

## License

Private - All rights reserved
