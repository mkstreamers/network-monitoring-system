import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from 'dotenv';
import { join } from 'path';
import { errorHandler } from './middleware/error';
import { auth } from './middleware/auth';
import authRoutes from './routes/auth';
import diagramRoutes from './routes/diagrams';
import { AuthService } from './services/auth';

config();

const app = express();
const port = process.env.PORT || 3001;

// Initialize admin user
AuthService.initializeAdmin().catch(console.error);

// Middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      "script-src": ["'self'", "'unsafe-inline'"],
      "style-src": ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
    },
  },
}));
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Serve static files
app.use(express.static(join(__dirname, '../../public')));

// Public routes
app.use('/api/auth', authRoutes);

// Protected routes
app.use('/api/diagrams', auth, diagramRoutes);

// Serve index.html for the root route (login page)
app.get('/', (req, res) => {
  res.sendFile(join(__dirname, '../../public/index.html'));
});

// Protected dashboard route
app.get('/dashboard', auth, (req, res) => {
  res.sendFile(join(__dirname, '../../public/dashboard.html'));
});

// Error handling
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
}); 