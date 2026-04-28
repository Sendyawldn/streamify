# Streamify - Video Streaming Web Application

A full-stack MERN (MongoDB, Express, React, Node.js) video streaming web application with user authentication, video upload, streaming with HTTP Range Requests, and user profile management.

## Tech Stack

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Document database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Token for authentication
- **formidable** - File upload handling

### Frontend

- **React** - JavaScript UI library
- **React Router DOM** - Client-side routing
- **HTML5 Video** - Native video playback with streaming support

## Project Structure

```text
streamify/
├── app.js                       # Express app setup
├── bin/www                      # Server entry point
├── package.json                 # Backend dependencies
├── config/
│   └── config.js               # Configuration variables
├── models/
│   ├── user.model.js           # User schema
│   └── media.model.js          # Media/Video schema
├── controllers/
│   ├── auth.controller.js      # Authentication logic
│   ├── user.controller.js      # User CRUD operations
│   └── media.controller.js     # Media CRUD & streaming
├── routes/
│   ├── auth.routes.js          # Auth endpoints
│   ├── users.routes.js         # User endpoints
│   └── media.routes.js         # Media endpoints
├── helpers/
│   └── dbErrorHandler.js       # MongoDB error handling
├── client/                     # React frontend
│   ├── public/
│   ├── src/
│   │   ├── App.js
│   │   ├── MainRouter.js       # Routes configuration
│   │   ├── auth/               # Authentication components
│   │   ├── core/               # Core pages (Home, Menu)
│   │   ├── user/               # User components
│   │   └── media/              # Media components
│   └── package.json            # Frontend dependencies
├── docker-compose.yml          # Docker Compose configuration
├── Dockerfile                  # Backend container
└── client/Dockerfile           # Frontend container
```

## Features

### JWT Authentication

- User registration and login
- JWT-based authentication
- Password encryption with salt
- Protected routes

### User Management

- User profile viewing and editing
- User list
- User-specific media uploads

### Video Management

- Video upload with formidable
- Video metadata (title, description, genre)
- HTTP Range Request streaming (206 Partial Content)
- View counter
- Video deletion by uploader

### Media Discovery

- Popular videos (sorted by views)
- Related videos (same genre)
- User's uploaded videos
- Responsive media grid

## Setup Instructions

### Prerequisites

- Node.js (v14+)
- MongoDB (local or remote)
- npm or yarn

### Local Development Setup

#### 1. Backend Setup

```bash
# Navigate to root directory
cd streamify

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Edit .env with your configuration
# Ensure MongoDB is running (default: mongodb://localhost:27017/streamify)

# Start backend server
npm start
# Server runs on http://localhost:5000
```

#### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd client

# Install dependencies
npm install

# Start development server
npm start
# Frontend runs on http://localhost:3000
```

The frontend is configured with `"proxy": "http://backend:5000"` which works for Docker. For local development, update it if needed.

### Docker Setup

#### Build and Run with Docker Compose

```bash
# From root directory
docker-compose up --build

# Access the application:
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
# MongoDB: mongodb://localhost:27017
```

Docker Compose sets up:

- Backend service on port 5000
- Frontend service on port 3000
- MongoDB service on port 27017
- Persistent volumes for uploads and database

#### Stop Containers

```bash
docker-compose down

# Remove volumes as well (careful!)
docker-compose down -v
```

## API Endpoints

### Authentication

- `POST /auth/signin` - User login
- `GET /auth/signout` - User logout

### Users

- `GET /api/users` - List all users
- `POST /api/users` - Create new user (signup)
- `GET /api/users/:userId` - Get user profile
- `PUT /api/users/:userId` - Update user profile
- `DELETE /api/users/:userId` - Delete user

### Media

- `GET /api/media/popular` - Get popular videos
- `GET /api/media/by/:userId` - Get videos by user
- `GET /api/media/:mediaId` - Get media details
- `GET /api/media/video/:mediaId` - Stream video (supports Range headers)
- `GET /api/media/related/:mediaId` - Get related videos
- `POST /api/media/new/:userId` - Upload new video
- `PUT /api/media/:mediaId` - Update media metadata
- `DELETE /api/media/:mediaId` - Delete media

## Usage

### User Registration

1. Click "Sign Up" in the navigation
2. Enter name, email, and password
3. Click submit to create account

### User Login

1. Click "Sign In" in the navigation
2. Enter email and password
3. Click submit to authenticate

### Upload Video

1. After login, click "Add Video" in the navigation
2. Fill in title, description, and genre
3. Select a video file (MP4 recommended)
4. Click "Upload"

### Watch Video

1. Click on any video from the home page or user profile
2. Video will play using HTML5 player with streaming support
3. View related videos on the right sidebar

### Edit Profile

1. Go to "My Profile" in the navigation
2. Click "Edit Profile"
3. Update name, email, or password
4. Click submit

### Edit Video

1. Go to your profile and find your uploaded video
2. Click the video to open it
3. Edit button available for video owner
4. Update title, description, or genre

## Key Implementation Details

### Video Streaming

The backend implements HTTP Range Request support for efficient video streaming:

- Client requests specific byte ranges via `Range` header
- Server responds with `206 Partial Content` status
- Video is streamed in chunks, not loaded entirely in memory
- Supports fast-forward, rewind, and seek operations

### Password Security

User passwords are:

- Hashed with HMAC-SHA1
- Salted with random string
- Never stored in plain text
- Encrypted using salt before storage

### JWT Token Handling

- Token issued on successful signin
- Token stored in browser localStorage
- Token sent with Authorization header in protected requests
- Verified on server with `express-jwt` middleware

### Error Handling

MongoDB errors are caught and transformed into user-friendly messages:

- Unique constraint violations
- Validation errors
- Database connection errors

## Environment Variables

### Backend (.env)

```ini
NODE_ENV=development          # development or production
PORT=5000                     # Server port
MONGODB_URI=mongodb://...     # MongoDB connection string
JWT_SECRET=your_secret_key    # Secret for JWT signing
```

### Docker Environment

Set in `docker-compose.yml`:

- `MONGODB_URI=mongodb://mongodb:27017/streamify`
- `JWT_SECRET=super_secret_docker_key`

## Troubleshooting

### MongoDB Connection Error

- Ensure MongoDB is running: `mongod` (local) or check Docker container
- Verify connection string in .env matches your MongoDB setup
- Check firewall and port accessibility

### Video Upload Fails

- Ensure `/media-uploads` directory exists or is writable
- Check file size limits in Express configuration
- Verify video format is MP4

### Authentication Issues

- Check JWT_SECRET is consistent between signin and API calls
- Clear browser localStorage and login again
- Verify token expiration not reached

### CORS Errors

- Frontend and backend must be on allowed origins
- Check docker-compose.yml proxy setting
- Verify CORS middleware in app.js

## Development Notes

### Adding New Features

1. Update database schema in `models/`
2. Create controller methods in `controllers/`
3. Define routes in `routes/`
4. Mount routes in `app.js`
5. Create React components in `client/src/`

### Testing Video Streaming

Upload a test video and verify:

- Playback starts quickly (not waiting for full file)
- Seeking works smoothly
- Pause/resume functions correctly
- View counter increments when video plays

### Production Deployment

1. Set `NODE_ENV=production`
2. Use strong `JWT_SECRET` (generate with crypto library)
3. Enable HTTPS
4. Set up proper MongoDB backups
5. Configure environment variables securely
6. Use a reverse proxy (Nginx, Apache)
7. Implement rate limiting
8. Set up monitoring and logging

## License

ISC

## Support

For issues or questions, please check the code comments and function documentation.
