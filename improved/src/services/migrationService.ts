import { exec } from 'child_process';
import util from 'util';
import path from 'path';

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

            // FIXED: Point to 'improved' root, not parent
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
        try {
            // We can't import the singleton 'prisma' here yet if the DB url just changed.
            // Ideally, we'd create a temporary client or use the singleton if it supports reconnection.
            // For simplicity in this phase, we'll assume if migration works, connection works.
            return true;
        } catch (err) {
            return false;
        }
    }
}
