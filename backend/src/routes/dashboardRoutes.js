import {Router} from 'express';
import {overview} from '../controllers/dashboardController.js';
import {authMiddleware} from '../middleware/authMiddleware.js';
export default function(){const router=Router();router.use(authMiddleware);router.get('/overview',overview);return router}
