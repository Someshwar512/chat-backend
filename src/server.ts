import 'reflect-metadata';
import { createApp } from './app';
import { AppDataSource } from './config/data-source';
import { env } from './config/env';
import './config/firebase';

async function bootstrap(): Promise<void> {
  try {
    await AppDataSource.initialize();
    console.info('MySQL connection established.');

    const app = createApp();
    const server = app.listen(env.PORT, () => {
      console.info(`Chat backend listening on port ${env.PORT} (${env.NODE_ENV}).`);
    });

    const shutdown = async (signal: string): Promise<void> => {
      console.info(`${signal} received. Shutting down gracefully...`);
      server.close(async () => {
        try {
          if (AppDataSource.isInitialized) await AppDataSource.destroy();
          process.exit(0);
        } catch (error) {
          console.error('Error during shutdown:', error);
          process.exit(1);
        }
      });
    };

    process.on('SIGTERM', () => void shutdown('SIGTERM'));
    process.on('SIGINT', () => void shutdown('SIGINT'));
  } catch (error) {
    console.error('Application startup failed:', error);
    process.exit(1);
  }
}

void bootstrap();
