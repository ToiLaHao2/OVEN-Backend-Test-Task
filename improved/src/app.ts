import express from 'express';
import path from 'path';
import setupRoutes from './routes/setupRoutes';
import dashboardRoutes from './routes/dashboardRoutes';
import webhookRoutes from './routes/webhookRoutes';
import { appStateMiddleware } from './middlewares/appStateMiddleware';

import expressLayouts from 'express-ejs-layouts';

const app = express();

// View Engine
app.use(expressLayouts);
app.set('layout', 'layouts/main');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
// JSON with verify callback to capture raw body for HMAC
app.use(express.json({
    verify: (req: any, res, buf) => {
        req.rawBody = buf;
    }
}));
app.use(express.urlencoded({ extended: true }));
// Serve static files from 'public' directory
// Use process.cwd() to be robust across ts-node and compiled build
app.use(express.static(path.join(process.cwd(), 'public')));

// Global state check (Redirects to /setup if needed)
app.use(appStateMiddleware);

// Routes
app.use('/', setupRoutes);
app.use('/', dashboardRoutes);
app.use('/', webhookRoutes);

export default app;
