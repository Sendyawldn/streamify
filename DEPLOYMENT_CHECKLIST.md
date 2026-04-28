# Streamify - Pre-Deployment Checklist

## ✅ Backend Verification

### Database

- [ ] MongoDB is running (local: `mongod` or Docker)
- [ ] Connection string correct in config
- [ ] Database `streamify` is created

### Backend Dependencies

- [ ] All npm packages installed: `npm install`
- [ ] Node.js version v14+ installed

### Frontend Configuration

- [ ] `.env` file created from `.env.example`
- [ ] `JWT_SECRET` is set (change from default in production!)
- [ ] `MONGODB_URI` points to correct MongoDB instance
- [ ] `PORT=5000` is configured

### Directories

- [ ] `media-uploads/` directory exists (created automatically by app)
- [ ] Directory is writable for file uploads

### Server Start

```bash
npm run dev        # For development (auto-restart on changes)
# OR
npm start          # For production
```

- [ ] Server starts without errors
- [ ] Console shows "Server started on port 5000"
- [ ] Console shows "MongoDB successfully connected"

### API Testing

```bash
# Test backend is responding
curl http://localhost:5000/api/users

# Should return: [] (empty array)
```

- [ ] Backend API responds on port 5000

---

## ✅ Frontend Verification

### Dependencies

- [ ] All npm packages installed in client: `npm install`
- [ ] React Router DOM v7 installed
- [ ] Node.js version v14+ installed

### Configuration

- [ ] Proxy configured in `client/package.json`
  - Docker: `"proxy": "http://backend:5000"`
  - Local Dev: `"proxy": "http://localhost:5000"` (modify if needed)

### Development Server

```bash
cd client
npm start
```

- [ ] Frontend starts on port 3000
- [ ] Browser opens automatically
- [ ] No console errors or warnings
- [ ] Can see home page with navbar

### Connectivity Test

- [ ] Frontend can reach backend API
- [ ] Navigation between pages works
- [ ] No CORS errors in browser console

---

## ✅ Docker Verification (if using Docker)

### Images

```bash
docker-compose build
```

- [ ] No build errors
- [ ] Images created: streamify_backend, streamify_frontend, mongo

### Services

```bash
docker-compose up
```

- [ ] All 3 services start: backend, frontend, mongodb
- [ ] No critical errors in logs
- [ ] Wait 30-60 seconds for all services to be ready

### Connectivity

- [ ] Frontend accessible: [http://localhost:3000](http://localhost:3000)
- [ ] Backend accessible: [http://localhost:5000](http://localhost:5000)
- [ ] MongoDB accessible: mongodb://localhost:27017

### Volumes

- [ ] `mongodb-data` volume created
- [ ] `backend-uploads` volume created
- [ ] Uploads persist after container restart

---

## ✅ Feature Testing

### Authentication Security

- [ ] Signup works (create new account)
- [ ] Signin works (login with credentials)
- [ ] Signout works (logout)
- [ ] Protected pages redirect unauthenticated users to signin
- [ ] JWT token stored in localStorage

### User Management

- [ ] Can view all users list
- [ ] Can view user profile
- [ ] Can edit own profile
- [ ] Cannot edit others' profiles
- [ ] User creation page works
- [ ] Password must be 6+ characters

### Video Upload

- [ ] Can upload MP4 video (after login)
- [ ] Video saved to database
- [ ] Video file saved to /media-uploads/
- [ ] Upload form validation works
- [ ] Error message if no file selected
- [ ] Success redirect to video page

### Video Playback

- [ ] Can play uploaded video
- [ ] Video streams (not buffering entire file)
- [ ] Seeking works smoothly
- [ ] View count increments when video plays
- [ ] Pause/resume works
- [ ] Volume control works

### Video Management

- [ ] Can edit video metadata (title, description, genre)
- [ ] Can delete own videos
- [ ] Cannot delete others' videos
- [ ] Deleted videos removed from database and filesystem

### Discovery

- [ ] Home page shows popular videos (sorted by views)
- [ ] Related videos show (same genre as current video)
- [ ] Videos filtered correctly by user
- [ ] Grid layout responsive

### Navigation

- [ ] Menu bar always visible
- [ ] Navigation links work
- [ ] Active page highlighted
- [ ] Mobile layout responsive (if testing)

---

## ✅ Error Handling

### Test Cases

- [ ] Signup with existing email shows error
- [ ] Signin with wrong password shows error
- [ ] Access protected route without login redirects to signin
- [ ] MongoDB connection error handled
- [ ] Invalid video format rejected
- [ ] File upload directory permissions checked
- [ ] Database errors shown as user-friendly messages

---

## ✅ Performance Checks

### Page Load

- [ ] Home page loads in < 2 seconds
- [ ] Video watch page loads in < 3 seconds
- [ ] API responses within reasonable time

### Video Streaming

- [ ] Video starts playing within 2-3 seconds
- [ ] Seeking doesn't buffer entire file
- [ ] No memory issues with multiple videos

---

## ✅ Security Checks

### Password

- [ ] Passwords are hashed with salt
- [ ] No plaintext passwords in database
- [ ] Password min length enforced (6 chars)

### Authentication

- [ ] JWT tokens stored securely
- [ ] Protected endpoints require valid token
- [ ] Expired/invalid tokens rejected
- [ ] Only user can edit own profile/media

### Data

- [ ] Email uniqueness enforced
- [ ] User can't access others' private data
- [ ] File uploads stored outside web root

---

## ✅ Cleanup Before Production

- [ ] Change `JWT_SECRET` to strong random string
- [ ] Set `NODE_ENV=production`
- [ ] Update MongoDB URI to production database
- [ ] Configure HTTPS/SSL
- [ ] Set up environment variables securely
- [ ] Enable rate limiting
- [ ] Set up logging and monitoring
- [ ] Configure backup strategy for MongoDB
- [ ] Update CORS origins for production

---

## 🚀 Deployment

### Local Development

```bash
# Terminal 1: Backend
cd /home/zen/streamify
npm install
npm run dev

# Terminal 2: Frontend
cd /home/zen/streamify/client
npm install
npm start
```

### Production with Docker

```bash
docker-compose up -d
# Runs in background

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Server Hosting

- Deploy backend on Node.js host (Heroku, AWS, DigitalOcean, etc.)
- Deploy frontend on static host (Vercel, Netlify, S3, etc.)
- Use managed MongoDB service (MongoDB Atlas, etc.)
- Set environment variables on hosting platform

---

## 📞 Troubleshooting Reference

| Problem            | Solution                                              |
| ------------------ | ----------------------------------------------------- |
| Port 5000 in use   | `lsof -ti:5000 \| xargs kill -9`                      |
| Port 3000 in use   | `lsof -ti:3000 \| xargs kill -9`                      |
| MongoDB not found  | Start MongoDB or use Docker                           |
| CORS errors        | Check proxy config in package.json                    |
| Video won't upload | Check /media-uploads directory                        |
| Video won't play   | Ensure video file is MP4                              |
| 404 on API calls   | Check backend is running on 5000                      |
| Token issues       | Clear localStorage and re-login                       |
| Docker issues      | `docker-compose down -v && docker-compose up --build` |

---

## ✅ Final Status

- [ ] All items above checked
- [ ] Application ready for use
- [ ] No console errors
- [ ] All features working
- [ ] Documentation reviewed

**Status**: ✅ **READY FOR DEPLOYMENT**

---

Date: 2024
Application: Streamify v1.0.0
