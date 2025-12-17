app.use((req, res, next) => {
    const now = new Date();
    const hour = now.getHours();
    if (hour < 8 || hour >= 18) {
      return res.status(403).json({ error: 'API hanya dapat diakses antara jam 08.00 - 18.00' });
    }
    next();
  }); 