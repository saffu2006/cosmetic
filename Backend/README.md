# Cosmetic Store Backend

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm run dev
```

The server will run on http://localhost:5000

## API Endpoints

- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT secret key
- `PORT` - Server port (default: 5000)