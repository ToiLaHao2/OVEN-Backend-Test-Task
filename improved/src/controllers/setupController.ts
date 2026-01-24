import { Request, Response } from 'express';
import { MigrationService } from '../services/migrationService';
import { setAppReady } from '../middlewares/appStateMiddleware';
import fs from 'fs';
import path from 'path';

const migrationService = new MigrationService();

export const setupController = {
    // API to show setup page and show to SSR UI
    getSetupPage: (req: Request, res: Response) => {
        res.render('setup', {
            error: null,
            currentUrl: process.env.DATABASE_URL || 'file:./dev.db'
        });
    },

    // API to initialize database and show to SSR UI
    initializeDb: async (req: Request, res: Response) => {
        const { dbUrl, dbType } = req.body;

        try {
            // 1. Update .env file (Naive implementation for this task)
            // In a real containerized app, we might check connection and rely on env vars being set differently.
            // But for this local "installer" feel:
            const envPath = path.resolve(__dirname, '../../.env');
            if (dbUrl && fs.existsSync(envPath)) {
                let envContent = fs.readFileSync(envPath, 'utf8');
                // Replace DATABASE_URL line
                if (envContent.includes('DATABASE_URL=')) {
                    envContent = envContent.replace(/DATABASE_URL=.*/, `DATABASE_URL="${dbUrl}"`);
                } else {
                    envContent += `\nDATABASE_URL="${dbUrl}"`;
                }
                fs.writeFileSync(envPath, envContent);

                // Update process.env for current session
                process.env.DATABASE_URL = dbUrl;
            }

            // 2. Run migrations
            await migrationService.deployMigrations();

            // 3. Mark app as ready
            setAppReady();

            res.redirect('/dashboard');
        } catch (error: any) {
            console.error(error);
            res.render('setup', {
                error: `Initialization failed: ${error.message}`,
                currentUrl: dbUrl
            });
        }
    }
};
