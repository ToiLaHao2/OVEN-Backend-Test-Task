import dotenv from 'dotenv';
dotenv.config();
// Configuration for the app
export const config = {
    port: process.env.PORT || 3000,
    nodeEnv: process.env.NODE_ENV || 'development',
    database: {
        url: process.env.DATABASE_URL || 'file:./dev.db',
    },
    webhook: {
        // Optional global secret for legacy support or single-source mode
        secret: process.env.WEBHOOK_SECRET,
    },
    admin: {
        user: process.env.ADMIN_USER || 'admin',
        pass: process.env.ADMIN_PASS || 'password',
    }
};
