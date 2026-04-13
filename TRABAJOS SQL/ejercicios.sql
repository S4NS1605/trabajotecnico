-- SELECT DISTINCT nombre, email FROM `clientes` JOIN `pedidos` ON clientes.id_cliente = pedidos.id_cliente WHERE activo= 1 AND estado='entregado'


-- SELECT categoria, SUM(pedidos.cantidad * productos.precio) AS total_ventas
-- FROM `productos` JOIN `pedidos` 
-- ON productos.id_producto = pedidos.id_producto
-- WHERE estado='entregado'
-- GROUP BY categoria
-- ORDER BY total_ventas DESC


-- SELECT nombre, categoria, precio
-- FROM productos
-- LEFT JOIN pedidos ON productos.id_producto = pedidos.id_producto
-- WHERE pedidos.id_pedido IS NULL  AND stock > 0