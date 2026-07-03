# Pruebas de Integración – MEDISTOCK EV3

**Asignatura:** ASY5131 Integración de Plataformas  
**Proyecto:** Medistock – E-commerce de insumos médicos  
**Archivos:**
- `MEDISTOCK_EV3_Integracion.postman_collection.json` — colección con 20 requests en 9 flujos
- `MEDISTOCK_EV3_Local.postman_environment.json` — entorno con variables de sesión

---

## Requisitos previos

| Herramienta | Versión mínima |
|-------------|---------------|
| Postman     | 10.x o superior |
| Backend Django | Levantado en `http://localhost:8000` |
| Usuario de prueba | Creado previamente o usar Flujo B1 primero |

### Variables de entorno importantes

| Variable | Descripción | Se asigna en |
|----------|-------------|--------------|
| `base_url` | URL base del backend | Manual (default: `http://localhost:8000`) |
| `usuario_email` | Email del usuario de prueba | Manual |
| `usuario_password` | Contraseña del usuario | Manual |
| `access_token` | JWT de acceso | Auto (B2 – Login) |
| `refresh_token` | JWT de refresco | Auto (B2 – Login) |
| `pedido_id` | ID del pedido creado | Auto (D1 – Crear pedido) |
| `transaction_token` | Token Webpay | Auto (F1 – Iniciar Webpay) |
| `dte_doc_id` | ID del documento tributario | Auto (I1 – Generar DTE) |

---

## Importar en Postman

1. Abrir Postman → **Import**
2. Seleccionar `MEDISTOCK_EV3_Integracion.postman_collection.json`
3. Seleccionar `MEDISTOCK_EV3_Local.postman_environment.json`
4. Activar el entorno **MEDISTOCK EV3 – Local** en la esquina superior derecha

---

## Orden de ejecución para video (flujo completo A → I)

Ejecutar en este orden exacto para que las variables se encadenen correctamente:

```
A1  Catálogo público (sin auth)
A2  Catálogo con búsqueda
A3  Perfil sin auth → 401 (caso negativo)
B1  Registro de usuario  ← opcional si ya existe
B2  Login  ← guarda access_token y refresh_token
B3  Login con clave incorrecta → 401 (caso negativo)
B4  Refresh token
C1  Perfil autenticado
C2  Perfil con token inválido → 401 (caso negativo)
D1  Crear pedido  ← guarda pedido_id
D2  Crear pedido sin auth → 401 (caso negativo)
D3  Listar pedidos
D4  Detalle pedido
E1  Cotizar despacho (mock)
E2  Cotizar sin body → 400 (caso negativo)
F1  Iniciar Webpay  ← guarda transaction_token
F2  Iniciar Webpay sin pedido_id → 400 (caso negativo)
G1  Estado Webpay por token
G2  Commit Webpay (redirect esperado)
H1  Detalle pedido post-pago
H2  Pedido inexistente → 404 (caso negativo)
I1  Generar DTE  ← guarda dte_doc_id
I2  Obtener DTE por ID
I3  Generar DTE sin auth → 401 (caso negativo)
```

### Ejecución automática con Collection Runner

1. Click derecho en la colección → **Run collection**
2. Seleccionar entorno **MEDISTOCK EV3 – Local**
3. Marcar **Save responses** para captura de pantalla
4. Click **Run MEDISTOCK EV3**

---

## Descripción de cada flujo

### A. Catálogo público
Verifica que el endpoint de catálogo responde sin autenticación y retorna un array de productos. Incluye caso negativo: el endpoint de perfil sí requiere auth.

### B. Autenticación
Registro en `/api/accounts/registro/cliente/` (crea usuario nuevo o valida que ya existe), login exitoso en `/api/accounts/login/` con captura automática de tokens, login con clave incorrecta (debe retornar 401), y refresh de token en `/api/accounts/login/refresh/`.

### C. Endpoint protegido
Acceso al perfil con token válido (200) vs. token inválido (401).

### D. Crear pedido
Creación de pedido en `POST /api/orders/pedidos/` con producto y despacho NORMAL + pago WEBPAY. Guarda `pedido_id` para flujos posteriores. Listado en `GET /api/orders/pedidos/mis-pedidos/`. Incluye caso negativo sin auth.

### E. Cotización de despacho
Cotización Chilexpress en modo mock con `county_code_destino: "STGO"` y un producto de prueba. Caso negativo con body vacío.

### F. Webpay TEST
Inicio de transacción Webpay (requiere `WEBPAY_ENV=TEST` en backend). Guarda `transaction_token`. Caso negativo sin `pedido_id`.

### G. Resultado de pago
Consulta de estado Webpay por token y endpoint de commit (que retorna HTTP 302 redirect hacia el frontend — el test valida que no sea error 5xx).

### H. Detalle de pedido
Verificación del pedido post-creación con campos `estado` y `detalles`. Caso negativo con ID inexistente (404/403).

### I. DTE / Documento tributario
Generación de documento tributario referencial para el pedido y consulta por ID. Caso negativo sin autenticación.

---

## Notas técnicas

- **WebpayCommit (G2)** retorna HTTP 302 redirect hacia el frontend. Postman sigue el redirect automáticamente. El test valida que no sea error 5xx, no el cuerpo de la respuesta.
- **Tracking de envío** no se incluye porque el endpoint `/api/logistics/envios/<id>/tracking/` solo funciona cuando `pedido.estado == "CONFIRMADO"`, lo que requiere completar el flujo Webpay real en ambiente TEST.
- **DTE** usa generación mock (`generar_documento_mock_para_pedido`). No implica comunicación real con el SII.
- **Cotización** usa `CHILEXPRESS_MODE=mock` por defecto. No realiza llamadas reales a la API de Chilexpress.
- Los tokens JWT tienen expiración de 5 minutos (acceso) / 1 día (refresh) según configuración Django por defecto. Si expira durante la demostración, re-ejecutar B2.
