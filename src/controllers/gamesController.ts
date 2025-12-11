import { Request, Response } from 'express';
import poolPromise from '../database/database';

class GamesController {
    // Consultar TODOS los espacios
    public async getAll(req: Request, res: Response) {
        try {
            const pool = await poolPromise;
            const [rows] = await pool.query('SELECT * FROM espacios');
            res.json(rows);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Database error' });
        }
    }

    // Consultar un espacio por su ID
    public async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const pool = await poolPromise;
            const [rows] = await pool.query('SELECT * FROM espacios WHERE id = ?', [id]) as [any[], any];

            if (rows.length > 0) {
                res.json(rows[0]);
            } else {
                res.status(404).json({ message: 'Espacio no encontrado' });
            }
        } catch (error) {
            console.error('Error al obtener registro', error);
            res.status(500).json({ error: 'Error al obtener registro' });
        }
    }

    // Crear un nuevo espacio
    public async create(req: Request, res: Response) {
        try {
            const pool = await poolPromise;
            const newGame = req.body;
            await pool.query('INSERT INTO espacios SET ?', [newGame]);
            res.json({ message: 'Espacio creado correctamente' });
        } catch (error) {
            console.error('Error al crear espacio', error);
            res.status(500).json({ error: 'Error al crear espacio' });
        }
    }

    // Eliminar un espacio por su ID
    public async delete(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const pool = await poolPromise;
            await pool.query('DELETE FROM espacios WHERE id = ?', [id]);
            res.json({ message: 'Espacio eliminado correctamente' });
        } catch (error) {
            console.error('Error al eliminar espacio', error);
            res.status(500).json({ error: 'Error al eliminar espacio' });
        }
    }

    // Actualizar un espacio
    public async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const pool = await poolPromise;
            await pool.query('UPDATE espacios SET ? WHERE id = ?', [req.body, id]);
            res.json({ message: 'Espacio actualizado correctamente' });
        } catch (error) {
            console.error('Error al actualizar espacio', error);
            res.status(500).json({ error: 'Error al actualizar espacio' });
        }
    }
}

export const gamesController = new GamesController();