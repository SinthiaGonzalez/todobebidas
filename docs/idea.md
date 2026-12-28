# TodoBebidas: la idea

## Qué es

Un ERP pequeño para una distribuidora de bebidas que vende a bares y restaurantes. Un ERP es un programa que reúne en un solo sitio la gestión de una empresa: en este caso productos, stock, clientes y pedidos.

## Qué problema resuelve

- El comercial toma el pedido en el bar sin saber si hay stock.
- El almacén ajusta el stock a mano y es fácil equivocarse.
- La oficina no tiene una vista única de las ventas ni de lo que se está agotando.

Con TodoBebidas todos trabajan con los mismos datos, actualizados.

## Quién lo usa

Todos los roles pueden entrar desde el móvil y desde el ordenador, con las mismas funciones en los dos. Lo que cambia es el rol, no el dispositivo.

| Rol | Qué hace | Ejemplo de uso |
|---|---|---|
| Admin | Gestiona productos, clientes, pedidos y usuarios. Consulta el dashboard | Revisa las ventas en el ordenador de la oficina o en el móvil, fuera de ella |
| Comercial | Visita los bares, consulta el stock y toma pedidos | Toma un pedido en el bar con el móvil y lo repasa después en el ordenador |
| Almacén | Consulta y ajusta el stock escaneando códigos de barras o escribiéndolos | Escanea con el móvil en el almacén o escribe el código en el ordenador |

## Funcionalidades de la primera versión

- **Usuarios y roles:** inicio de sesión y permisos según el rol.
- **Productos e inventario:** alta, edición y stock, con aviso al bajar del mínimo.
- **Clientes:** datos del bar o restaurante e historial de pedidos.
- **Pedidos:** pedidos con varias líneas que descuentan el stock al confirmarse.
- **Escáner:** búsqueda de un producto por su código de barras para consultar o ajustar su stock. En el móvil se lee con la cámara y en el ordenador se escribe.
- **Dashboard:** ventas, productos más vendidos y avisos de stock bajo.

## Reglas del negocio

- Se vende por **cajas completas**, nunca por unidades. El precio y el stock son siempre por caja.
- Hay tres categorías: cervezas, vinos y refrescos.
- El stock se descuenta al **confirmar** el pedido.
- Si se cancela un pedido confirmado, el stock se devuelve.
- Los precios se guardan sin IVA. El IVA se añadirá con las facturas.

## Funcionalidades opcionales

- Proveedores y entradas de mercancía.
- Factura en PDF.
- Historial de movimientos de stock.
- Exportación a CSV.
