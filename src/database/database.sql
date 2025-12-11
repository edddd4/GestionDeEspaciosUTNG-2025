-- Base de datos para proyecto3
CREATE DATABASE IF NOT EXISTS proyecto3_db;
USE proyecto3_db;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  contraseña VARCHAR(255) NOT NULL,
  rol VARCHAR(50) DEFAULT 'usuario',
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de espacios
CREATE TABLE IF NOT EXISTS espacios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tipoAula VARCHAR(255) NOT NULL,
  nombreAula VARCHAR(255) NOT NULL,
  capacidad INT NOT NULL,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de reservas
CREATE TABLE IF NOT EXISTS reservas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  espacio_id INT NOT NULL,
  fecha_inicio DATETIME NOT NULL,
  fecha_fin DATETIME NOT NULL,
  estado VARCHAR(50) DEFAULT 'confirmada',
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  FOREIGN KEY (espacio_id) REFERENCES espacios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Índices para optimizar búsquedas
CREATE INDEX idx_usuario_email ON usuarios(email);
CREATE INDEX idx_reserva_usuario ON reservas(usuario_id);
CREATE INDEX idx_reserva_espacio ON reservas(espacio_id);

-- Datos de ejemplo
INSERT INTO usuarios (nombre, email, contraseña, rol) VALUES
('Admin', 'admin@ejemplo.com', 'admin123', 'admin'),
('Juan Pérez', 'juan@ejemplo.com', 'pass123', 'usuario'),
('María García', 'maria@ejemplo.com', 'pass123', 'usuario');

INSERT INTO espacios (tipoAula, nombreAula, capacidad) VALUES
('laboratorio', 'TI 2', 20),
('laboratorio', 'TI 3', 20),
('Aula', '5', 30),
('Aula', '10', 30),
('Sala', 'Audiovisual', 80);

select * from espacios;
select * from usuarios;
select * from reservas;
