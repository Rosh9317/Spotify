const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.route');
const musicRoutes = require('./routes/music.route');

const app = express();

app.use(express.json({
  limit: '10mb',
  strict: true,
  type: ['application/json', 'application/*+json'],
}));
app.use(express.urlencoded({
  extended: true,
  limit: '10mb',
}));
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/music', musicRoutes);

app.use((err, req, res, next) => {
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ message: 'Payload too large' });
  }

  if (err?.type === 'entity.parse.failed' || (err instanceof SyntaxError && err.status === 400 && 'body' in err)) {
    return res.status(400).json({ message: 'Invalid JSON payload' });
  }

  if (err?.code === 'LIMIT_UNEXPECTED_FILE') {
    return res.status(400).json({ message: err.message });
  }

  if (err) {
    console.error('Unhandled error:', err);
    return res.status(err.status || 500).json({ message: err.message || 'Server error' });
  }

  next();
});

module.exports = app;