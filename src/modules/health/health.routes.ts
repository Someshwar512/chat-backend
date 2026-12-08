import { Router, Request, Response } from 'express';
import { AppDataSource } from '../../config/data-source';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Chat backend is healthy',
    data: {
      environment: process.env.NODE_ENV ?? 'development',
      database: AppDataSource.isInitialized ? 'connected' : 'disconnected',
      firebase: 'initialized'
    }
  });
});

export default router;
