-- 001: tablas iniciales de TodoBebidas
-- BORRADOR: se puede modificar mientras no se haya ejecutado.
-- Después, cada cambio irá en un archivo nuevo (002, 003...).

-- Personas que entran en la app
CREATE TABLE usuarios (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre          TEXT NOT NULL,
  email           TEXT NOT NULL UNIQUE,
  contrasena_hash TEXT NOT NULL, -- nunca se guarda la contraseña real
  rol             TEXT NOT NULL CHECK (rol IN ('admin', 'comercial', 'almacen')),
  activo          BOOLEAN NOT NULL DEFAULT TRUE,
  creado_en       TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Bebidas que se venden, siempre por cajas completas
CREATE TABLE productos (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre            TEXT NOT NULL,
  marca             TEXT NOT NULL,
  categoria         TEXT NOT NULL CHECK (categoria IN ('cerveza', 'vino', 'refresco')),
  codigo_barras     TEXT UNIQUE, -- el de la caja. Es texto porque puede empezar por cero
  unidades_por_caja INTEGER NOT NULL CHECK (unidades_por_caja > 0), -- informativo: 24 botellas
  precio_caja       NUMERIC(10, 2) NOT NULL CHECK (precio_caja >= 0), -- sin IVA
  stock             INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0), -- en cajas
  stock_minimo      INTEGER NOT NULL DEFAULT 0 CHECK (stock_minimo >= 0), -- en cajas
  activo            BOOLEAN NOT NULL DEFAULT TRUE,
  creado_en         TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Bares y restaurantes
CREATE TABLE clientes (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre           TEXT NOT NULL,
  direccion        TEXT NOT NULL,
  persona_contacto TEXT,
  telefono         TEXT,
  email            TEXT,
  activo           BOOLEAN NOT NULL DEFAULT TRUE,
  creado_en        TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Cabecera del pedido: quién compra, quién lo toma y en qué estado está
CREATE TABLE pedidos (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  numero        INTEGER GENERATED ALWAYS AS IDENTITY UNIQUE, -- número fácil de leer
  cliente_id    UUID NOT NULL REFERENCES clientes (id),
  usuario_id    UUID NOT NULL REFERENCES usuarios (id), -- quién tomó el pedido
  estado        TEXT NOT NULL DEFAULT 'borrador'
                CHECK (estado IN ('borrador', 'confirmado', 'entregado', 'cancelado')),
  notas         TEXT,
  creado_en     TIMESTAMPTZ NOT NULL DEFAULT now(),
  confirmado_en TIMESTAMPTZ -- momento en que se descuenta el stock
);

-- Productos de cada pedido
CREATE TABLE lineas_pedido (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pedido_id   UUID NOT NULL REFERENCES pedidos (id) ON DELETE CASCADE,
  producto_id UUID NOT NULL REFERENCES productos (id),
  cantidad    INTEGER NOT NULL CHECK (cantidad > 0), -- en cajas
  precio_caja NUMERIC(10, 2) NOT NULL CHECK (precio_caja >= 0), -- precio en ese momento, sin IVA
  UNIQUE (pedido_id, producto_id) -- un producto aparece una sola vez por pedido
);

-- Índices: aceleran las búsquedas más habituales
CREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id);
CREATE INDEX idx_pedidos_usuario ON pedidos (usuario_id);
CREATE INDEX idx_lineas_producto ON lineas_pedido (producto_id);
