import { Request, Response } from 'express';
import poolPromise from '../database/database';

class IndexController {
    public async status(req: Request, res: Response) {
        try {
            const pool = await poolPromise;
            const [usuarios] = await pool.query('SELECT COUNT(*) AS count FROM usuarios') as [any[], any];
            const [espacios] = await pool.query('SELECT COUNT(*) AS count FROM espacios') as [any[], any];
            const [reservas] = await pool.query('SELECT COUNT(*) AS count FROM reservas') as [any[], any];

            res.json({
                message: 'API funcionando',
                counts: {
                    usuarios: usuarios[0].count,
                    espacios: espacios[0].count,
                    reservas: reservas[0].count
                }
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error al obtener estado' });
        }
    }
}

export const indexController = new IndexController();