const cors = require('cors');

app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-app-name.vercel.app' // Add your live frontend URL here
  ],
  credentials: true
}));
