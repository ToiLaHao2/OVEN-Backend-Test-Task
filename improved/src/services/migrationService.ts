import { exec } from 'child_process';
import util from 'util';
import path from 'path';
import { PrismaClient } from '@prisma/client';

const execAsync = util.promisify(exec);

export class MigrationService {
    /**
     * Runs 'prisma migrate deploy' to apply pending migrations.
     * This is safe to run in production for SQLite/Postgres.
     */
    async deployMigrations(): Promise<void> {
        try {
            // Assuming 'prisma' is in node_modules/.bin
            // We run this command from the project root (where package.json is)
            const command = 'npx prisma migrate deploy';

            console.log(`Running migration: ${command}`);

            // Point to project root
            const projectRoot = path.resolve(__dirname, '../../');
            console.log(`Running migration in: ${projectRoot}`);

            const { stdout: standardOutput, stderr: standardError } = await execAsync(command, {
                cwd: projectRoot,
                env: { ...process.env } // Pass current env vars (including NEW DATABASE_URL)
            });

            if (standardOutput) console.log('Migration stdout:', standardOutput);
            if (standardError) console.error('Migration stderr:', standardError);

        } catch (error) {
            console.error('Migration failed:', error);
            throw new Error('Failed to run database migrations');
        }
    }

    /**
     * Checks if we can connect to the database.
     * (e.g. valid connection string, DB server is up)
     */
    async checkConnection(): Promise<boolean> {
        // Create a temporary client with the CURRENT env var
        const tempClient = new PrismaClient({
            datasources: {
                db: {
                    url: process.env.DATABASE_URL
                }
            }
        });

        try {
            await tempClient.$connect();
            await tempClient.$disconnect();
            return true;
        } catch (err) {
            console.error('Database connection check failed:', err);
            // Ensure we try to disconnect even if connect failed (though often it won't connect)
            // Using finally block or just ignoring error on disconnect is safer usually,
            // but here we just return false.
            // Attempt clean disconnect just in case:
            try { await tempClient.$disconnect(); } catch (e) { }
            return false;
        }
    }
}
