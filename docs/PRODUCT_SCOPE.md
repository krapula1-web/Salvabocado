# Alcance funcional inicial

## Mercado de lanzamiento
Ibagué, Tolima, Colombia.

## Roles
- Cliente: descubre ofertas, realiza pedidos y consulta su historial.
- Restaurante: administra su perfil y publica paquetes sorpresa o productos identificados, sujeto a verificación.
- Domiciliario: recibe asignaciones y confirma recogida/entrega.
- Administrador: verifica comercios, atiende reportes y supervisa operaciones.

## Reglas comerciales aprobadas
- Comisión de plataforma: 10% sobre el valor de los alimentos; no se calcula sobre el domicilio.
- Pagos: exclusivamente en línea en el lanzamiento.
- Entrega: domicilio.
- Las publicaciones deben ser alimentos aptos para consumo. No se permiten alimentos vencidos, dañados, contaminados o cuya conservación segura no pueda garantizarse.
- El comercio debe declarar ingredientes, alérgenos y condiciones de conservación cuando corresponda.

## Límites de la primera versión
Las ofertas que aparecen en la web son datos ilustrativos. No hay inventario, comercios, pedidos, pagos ni domicilios reales conectados todavía. La pasarela de pagos se seleccionará después de validar soporte de marketplace y liquidaciones en Colombia.

## Seguridad
- Los roles no se asignan desde metadatos editables por el usuario.
- Las operaciones sensibles se reservan para funciones backend.
- Los webhooks de pago deberán verificarse antes de marcar pedidos como pagados.
- Las claves privadas nunca se publican en el cliente ni en GitHub.
