app.use((req, res, next) => {
    const start = Date.now(); // Waktu mulai
    res.on('finish', () => {
      const duration = Date.now() - start; // Hitung durasi
      console.log(`Request ${req.method} ${req.url} selesai dalam ${duration} ms`);
    });
    next();
  });