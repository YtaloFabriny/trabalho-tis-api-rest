import { Router } from 'express';
import notificacoesRouter from './notificacoes';
import casesRouter from './cases';

const router = Router();
router.use('/notificacoes', notificacoesRouter);
router.use('/cases', casesRouter);

export default router;
