import { Router } from 'express';
import { indexController } from '../controllers/indexController';

class IndexRoutes {
    public router: Router = Router();

    constructor() {
        this.config();
    }

    config(): void {
        // Ruta raíz que devuelve estado y conteos de la BD
        this.router.get('/', indexController.status);
        // Ruta alternativa /status
        this.router.get('/status', indexController.status);
    }
}

const indexRoutes = new IndexRoutes();
export = indexRoutes.router;