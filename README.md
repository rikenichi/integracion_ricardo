# MediStock | Comercio electrónico e integración de sistemas

Versión individual del proyecto académico de Integración de Plataformas, orientado a una distribuidora de insumos médicos. Integra catálogo, pedidos, pagos y logística en una aplicación web full-stack.

**Estado:** prototipo académico funcional en desarrollo, con integraciones de prueba y flujos demostrables. No es un comercio certificado para producción.

## Objetivo

Conectar los procesos de venta y gestión interna mediante una API REST y una interfaz web, incluyendo clientes B2B/B2C, reglas de compra, inventario y seguimiento de pedidos.

## Arquitectura

```mermaid
flowchart LR
    A[React + Vite] -->|REST / JSON| B[Django REST Framework]
    B --> C[(MySQL)]
    B --> D[Webpay - integración de pruebas]
    B --> E[Chilexpress - cotización y tracking]
    B --> F[Autenticación JWT]
```

**Stack:** Python, Django 5, Django REST Framework, MySQL, React 18, Vite, Axios, JWT, Postman y Vitest.

## Funcionalidades y alcance

- Catálogo y detalle de productos, registro, sesión y perfil.
- Carrito, confirmación, creación y consulta de pedidos.
- Roles de clientes y trabajadores; reglas de compra B2B/B2C.
- Integración de pago Webpay y servicios de logística Chilexpress.
- Gestión operativa de productos, lotes, movimientos y traslados.
- Flujos de documentos tributarios y seguimiento de pedidos.

Las integraciones externas dependen de la configuración y credenciales disponibles; algunos flujos de interfaz son demostraciones controladas. No todos los módulos heredados están completos ni equivalen a funcionalidades habilitadas en producción.

## Organización

| Ruta | Contenido |
|---|---|
| [backend/](backend/) | Django, modelos, autenticación, pedidos y API |
| [frontend/](frontend/) | React, páginas, contextos, servicios HTTP y pruebas |
| [postman/](postman/) | Colección y documentación de pruebas de integración |

## Ejecución local

### Backend

Requiere Python y una base MySQL de desarrollo. Crear y activar un entorno virtual antes de instalar las dependencias.

```bash
cd backend
python -m pip install -r requirements.txt
```

Crear un archivo local de variables de entorno a partir de [backend/.env.example](backend/.env.example), con valores propios de desarrollo. No publicar credenciales ni datos de clientes.

```bash
python manage.py migrate
python manage.py runserver
```

### Frontend

En otra terminal, desde la raíz del repositorio:

```bash
cd frontend
npm ci
npm run dev
```

Para desarrollo contra el backend local, definir VITE_API_URL=/api en frontend/.env.development. Vite dispone de proxy hacia el backend en el puerto 8000.

## Pruebas y documentación

```bash
cd frontend
npm run test:run
npm run build
```

- [Documentación del frontend](frontend/README.md).
- [Documentación técnica y limitaciones de la versión individual](frontend/DOCUMENTACION_FRONTEND.md).
- [Pruebas de integración en Postman](postman/README_PRUEBAS_INTEGRACION.md).
- [Rutas declaradas por el backend](backend/medistock_backend/urls.py).

## Estado y próximos pasos

El proyecto prioriza el flujo completo de compra y la integración de servicios. Quedan pendientes ampliar la cobertura de pruebas, revisar la seguridad de la configuración y consolidar funciones heredadas. No usar datos reales ni credenciales de producción en la demostración académica.

La [versión modular de referencia](https://github.com/rikenichi/integraci-n_v4) se conserva por separado; este repositorio corresponde a la implementación individual.
