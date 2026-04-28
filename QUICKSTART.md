# Streamify - Quick Start Guide

Get the Streamify video streaming app running in minutes!

## Option 1: Quick Start with Docker (Recommended for Testing)

### Local Prerequisites

- Docker and Docker Compose installed

### Steps

```bash
# 1. Navigate to project root
cd /home/zen/streamify

# 2. Start all services (Backend, Frontend, MongoDB)
docker-compose up --build

# 3. Wait for services to start (about 30-60 seconds)

# 4. Access the application
# - Frontend: http://localhost:3000
# - Backend API: http://localhost:5000
# - MongoDB: localhost:27017
```

**That's it!** The application will be fully running.

### To stop containers

```bash
docker-compose down
```

---

## Option 2: Local Development Setup

### Prerequisites

- Node.js v14+ installed
- MongoDB running locally on port 27017

### Start MongoDB (if not running)

```bash
# On macOS (if installed via Homebrew)
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

# On Windows
net start MongoDB

# Or use Docker for MongoDB only
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### Backend Setup

```bash
# 1. Navigate to root directory
cd /home/zen/streamify

# 2. Install dependencies
npm install

# 3. Start backend (will auto-restart on code changes)
npm run dev

# Backend running on: http://localhost:5000
```

### Frontend Setup (New Terminal)

```bash
# 1. Navigate to client directory
cd /home/zen/streamify/client

# 2. Install dependencies
npm install

# 3. Start frontend
npm start

# Frontend running on: http://localhost:3000
# (Will auto-open in browser)
```

---

## Testing the Application

### 1. Create a User Account

- Go to [http://localhost:3000](http://localhost:3000)
- Click "Sign Up"
- Enter name, email, and password
- Click "Submit"

### 2. Sign In

- Click "Sign In"
- Enter the email and password from signup
- You're now authenticated!

### 3. Upload a Video

- Click "Add Video" in the navigation
- Fill in Title, Description, and Genre
- Select a video file (MP4 recommended)
- Click "Upload"
- You'll be redirected to the video player

### 4. Play a Video

- Click on any video thumbnail
- Video should start playing (streaming, not buffering entire file)
- View count should increment
- Check "Up Next" for related videos

### 5. Edit Your Profile

- Click "My Profile"
- Click "Edit Profile"
- Update your information
- Click "Submit"

### 6. Browse Videos

- **Home**: Shows popular videos sorted by views
- **Users**: Shows all registered users and their profiles
- **My Profile**: Your personal profile and uploaded videos

---

## Troubleshooting

### "Cannot GET /" error

- Make sure both frontend and backend are running
- Check that frontend is on port 3000
- Check that backend is on port 5000

### MongoDB Connection Error

```bash
# Check if MongoDB is running
mongo

# If not running, start it (Docker)
docker run -d -p 27017:27017 mongo:latest
```

### Port Already in Use

```bash
# Find and kill process on port 5000 (backend)
lsof -ti:5000 | xargs kill -9

# Find and kill process on port 3000 (frontend)
lsof -ti:3000 | xargs kill -9

# On Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Docker Issues

```bash
# Clear old containers and volumes
docker-compose down -v

# Rebuild everything
docker-compose up --build --force-recreate
```

### Video Upload Fails

- Ensure file is MP4 format
- Check file size (should be reasonable)
- Ensure `/media-uploads` directory has write permissions
- Check backend logs for detailed error

---

## Key Features to Try

1. **User Authentication** - Sign up and sign in with JWT
2. **Video Upload** - Upload and stream videos efficiently
3. **HTTP Range Requests** - Seek/skip in videos without buffering entire file
4. **Related Videos** - Videos grouped by genre
5. **User Profiles** - View other users and their videos
6. **View Counter** - See how many times each video has been watched

---

## Environment Variables

For Docker: Already configured in `docker-compose.yml`

For Local Development: Create `.env` file

```ini
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/streamify
JWT_SECRET=your_secret_key_here
```

---

## Need Help?

See the full README.md for:

- Complete API documentation
- Architecture details
- Production deployment guide
- Development guidelines

---

## Quick Links

- 📺 Frontend: [http://localhost:3000](http://localhost:3000)
- 🔌 Backend API: [http://localhost:5000](http://localhost:5000)
- 📊 MongoDB: localhost:27017
- 📖 Full Docs: See README.md
