import { Router } from 'express';
import { authController } from '../controllers/authController';

class AuthRoutes {
    public router: Router = Router();

    constructor() {
        this.config();
    }

    config(): void {
        // POST /api/auth/login - Validar credenciales
        this.router.post('/login', authController.login);
        // GET /api/auth/usuario/:id - Obtener datos del usuario
        this.router.get('/usuario/:id', authController.getUsuario);
    }
}

const authRoutes = new AuthRoutes();
export = authRoutes.router;
