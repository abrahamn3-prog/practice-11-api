const express = require('express');
const app = express();

// This tells the app to look for an environment variable called GREETING.
// If it doesn't find one, it defaults to the fallback string.
const greeting = process.env.GREETING || 'Hello from your deployed app!';

app.get('/api/message', (req, res) => {
  res.json({ message: greeting });
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});