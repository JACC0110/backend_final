CREATE SEQUENCE users_id_seq START WITH 1 INCREMENT BY 1;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    names VARCHAR(50) NOT NULL,
    lastnames VARCHAR(50) NOT NULL,
    age INT CHECK (age >= 18) NOT NULL,
    gender VARCHAR(10) CHECK (gender IN ('Masculino', 'Femenino')) NOT NULL,
    password TEXT NOT NULL,
    email VARCHAR(50) UNIQUE NOT NULL,
    avatar BYTEA,
    first_login BOOLEAN DEFAULT TRUE
);

CREATE TABLE destinos_turisticos (
    id_destino SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    imagen BYTEA,
    latitud DECIMAL(10,6),  
    longitud DECIMAL(10,6),
    puntuacion DECIMAL(3,2) DEFAULT 0 CHECK (puntuacion >= 0 AND puntuacion <= 5)
);

CREATE TABLE resenas (
    id_resena SERIAL PRIMARY KEY,
    id_usuario INT REFERENCES users(id) ON DELETE CASCADE,
    id_destino INT REFERENCES destinos_turisticos(id_destino) ON DELETE CASCADE,
    comentario TEXT NOT NULL,
    calificacion INT CHECK (calificacion BETWEEN 1 AND 5)
);

ALTER TABLE destinos_turisticos
  ALTER COLUMN latitud TYPE double precision USING latitud::double precision,
  ALTER COLUMN longitud TYPE double precision USING longitud::double precision;