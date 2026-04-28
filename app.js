const express = require('express');
const cookieParser = require('cookie-parser');
const compress = require('compression');
const cors = require('cors');
const helmet = require('helmet');

const userRoutes = require('./routes/users.routes');
const authRoutes = require('./routes/auth.routes');
const mediaRoutes = require('./routes/media.routes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());

// In production, we might want helmet and cors configured strictly
app.use(helmet());
app.use(cors());

// Mount routes
app.use('/', userRoutes);
app.use('/', authRoutes);
app.use('/', mediaRoutes);

// Catch unauthorized errors
app.use((err, req, res, next) => {
  if (err.name === 'UnauthorizedError') {
    res.status(401).json({ "error": err.name + ": " + err.message });
  } else if (err) {
    res.status(400).json({ "error": err.name + ": " + err.message });
    console.log(err);
  }
});

module.exports = app;
