import { Router, Request, Response } from 'express';
import { getCasesByCep } from '../services/casesService';

const router = Router();

router.get('/:cep', async (req: Request, res: Response) => {
  const { cep } = req.params;
  try {
    const result = await getCasesByCep(cep);
    res.json(result);
  } catch (err: any) {
    res.status(err.status || 500).json({ error: err.message || 'Internal error' });
  }
});

export default router;
