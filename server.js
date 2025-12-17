const express = require('express');
const app = express();


app.use(express.json());


app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`Request ${req.method} ${req.url} selesai dalam ${duration} ms`);
  });
  next();
});


app.use((req, res, next) => {
  const now = new Date();
  const hour = now.getHours();
  if (hour < 8 || hour >= 18) {
    return res.status(403).json({ error: 'API hanya dapat diakses antara jam 08.00 - 18.00' });
  }
  next();
});


app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.listen(3000, () => {
  console.log('Server berjalan di port 8000');
});