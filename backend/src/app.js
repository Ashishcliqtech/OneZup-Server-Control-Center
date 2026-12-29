import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/authRoutes.js';
import serverRoutes from './routes/serverRoutes.js';
import activityRoutes from './routes/activityRoutes.js';
import userRoutes from './routes/userRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import {errorMiddleware} from './middleware/errorMiddleware.js';

export function createApp(){
  const app=express();
  app.use(helmet());
  app.use(cors({origin:process.env.FRONTEND_URL||'http://localhost:5173',credentials:true}));
  app.use(express.json({limit:'32kb'}));
  app.use(rateLimit({windowMs:60_000,max:200,standardHeaders:true,legacyHeaders:false}));
  app.use('/api/auth',authRoutes());
  app.use('/api/server',serverRoutes());
  app.use('/api/activity',activityRoutes());
  app.use('/api/users',userRoutes());
  app.use('/api/dashboard',dashboardRoutes());
  app.get('/health',(_req,res)=>res.json({success:true}));
  app.use(errorMiddleware);
  return app;
}
