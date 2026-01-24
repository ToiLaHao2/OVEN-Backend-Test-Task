// Middleware to check if app is ready
import { Request, Response, NextFunction } from 'express';
import { prisma } from '../prisma/client';

let isReady = false;

export const appStateMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    // If already ready, proceed
    if (isReady) {
        return next();
    }

    // Ignore assets and setup routes to prevent infinite loops
    if (req.path.startsWith('/setup') || req.path.startsWith('/public') || req.path.startsWith('/api/setup')) {
        return next();
    }

    try {
        // Simple check: count users (or sources) to see if DB is responsive and migrated
        // If table doesn't exist, this throws
        await prisma.webhookSource.count();
        isReady = true;
        next();
    } catch (error) {
        // Database not ready or not migrated
        console.warn('Database not ready, redirecting to /setup');
        res.redirect('/setup');
    }
};

// Function to mark app as ready
export const setAppReady = () => {
    isReady = true;
};
