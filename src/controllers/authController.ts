import { Request, Response } from 'express';
import poolPromise from '../database/database';

class AuthController {
    // Login: verificar email y contraseña
    public async login(req: Request, res: Response): Promise<void> {
        try {
            const { email, contraseña } = req.body;

            if (!email || !contraseña) {
                res.status(400).json({ error: 'Email y contraseña requeridos' });
                return;
            }

            const pool = await poolPromise;
            const [rows] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]) as [any[], any];

            if (rows.length === 0) {
                res.status(401).json({ error: 'Usuario no encontrado' });
                return;
            }

            const usuario = rows[0];

            // En producción, deberías usar bcrypt para comparar contraseñas
            // Por ahora, comparamos directamente (inseguro, solo para desarrollo)
            if (usuario.contraseña !== contraseña) {
                res.status(401).json({ error: 'Contraseña incorrecta' });
                return;
            }

            // Login exitoso: devolver datos del usuario (sin contraseña)
            const { contraseña: _, ...usuarioSeguro } = usuario;
            res.json({
                message: 'Login exitoso',
                usuario: usuarioSeguro
            });
        } catch (error) {
            console.error('Error en login:', error);
            res.status(500).json({ error: 'Error al procesar login' });
        }
    }

    // Obtener información del usuario por ID
    public async getUsuario(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const pool = await poolPromise;
            const [rows] = await pool.query('SELECT id, nombre, email, rol FROM usuarios WHERE id = ?', [id]) as [any[], any];

            if (rows.length === 0) {
                res.status(404).json({ error: 'Usuario no encontrado' });
                return;
            }

            res.json(rows[0]);
        } catch (error) {
            console.error('Error al obtener usuario:', error);
            res.status(500).json({ error: 'Error al obtener usuario' });
        }
    }
}

export const authController = new AuthController();
