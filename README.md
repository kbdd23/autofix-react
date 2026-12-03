# AutoFix

**Gestión de citas para taller mecánico, sin registro y con accesibilidad integrada.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=flat-square)](https://reactrouter.com/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat-square)](https://getbootstrap.com/)
[![Oxlint](https://img.shields.io/badge/Oxlint-1-2B2B2B?style=flat-square)](https://oxc.rs/docs/guide/usage/linter)

AutoFix es una aplicación web tipo SPA para agendar y administrar tickets de servicio de un taller mecánico. El flujo está pensado para invitados: no hay login ni backend, cada visitante recibe un identificador anónimo y sus tickets se guardan en el navegador con `localStorage`.

**Fue creado a partir del desafio de la asignatura de FrontEnd: crear persistencia local simulada utilizando JS mediante el proyecto REACT pivoteado de una propuesta web HTML/CSS anterior.**

![Vista de inicio de AutoFix](docs/screenshots/01-home.png)

## Contenido

- [Características](#características)
- [Stack tecnológico](#stack-tecnológico)
- [Capturas](#capturas)
- [Cómo funciona](#cómo-funciona)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Rutas](#rutas)
- [Modelo de datos](#modelo-de-datos)
- [Instalación y uso](#instalación-y-uso)
- [Accesibilidad](#accesibilidad)
- [Decisiones de diseño](#decisiones-de-diseño)
- [Limitaciones y próximos pasos](#limitaciones-y-próximos-pasos)
- [Autor](#autor)

## Características

- **Flujo de invitado sin registro:** el visitante puede agendar sin crear una cuenta.
- **Formulario progresivo de cuatro pasos:** los campos aparecen a medida que se completan los datos, reduciendo la carga visual.
- **Disponibilidad por fecha:** se ofrecen 12 bloques horarios, de `08:00` a `19:00`, y se bloquean las horas ya ocupadas.
- **Gestión de tickets:** listado de tickets del invitado, edición, cancelación y cambio de estado en modo demo.
- **Persistencia local:** los tickets sobreviven a recargas de página dentro del mismo navegador.
- **Accesibilidad integrada:** texto grande, alto contraste, contraste con texto ampliado y restablecimiento.
- **Diseño responsive:** adaptado a escritorio y móvil con Bootstrap 5.
- **Validaciones de formulario:** campos obligatorios, formato de teléfono y control de horas disponibles.

## Stack tecnológico

- **Interfaz:** React 19 + JSX.
- **Build y desarrollo:** Vite 8.
- **Navegación:** React Router 7.
- **Estilos:** Bootstrap 5.3 + CSS propio.
- **Estado global:** Context API.
- **Persistencia:** `localStorage`.
- **Linting:** Oxlint.

## Capturas

- **Crear ticket**

  ![Formulario para crear un ticket](docs/screenshots/02-crear-ticket.png)

- **Mis tickets**

  ![Listado de tickets del invitado](docs/screenshots/03-mis-tickets.png)

- **Editar ticket**

  ![Edición de un ticket existente](docs/screenshots/04-editar-ticket.png)

- **Accesibilidad**

  ![Modo de alto contraste con el panel de accesibilidad abierto](docs/screenshots/05-accesibilidad.png)

- **Vista móvil**

  <img src="docs/screenshots/06-home-mobile.png" alt="Vista móvil de AutoFix" width="280" />

## Cómo funciona

- El invitado entra a la página de inicio y elige **Agendar Ahora**.
- Completa nombre, teléfono, servicio, descripción, fecha y hora en un formulario progresivo.
- Al confirmar, el ticket se guarda en `localStorage` con el `guestId` del visitante.
- En **Mis tickets** puede consultar, editar o cancelar sus reservas.
- Al editar, la disponibilidad excluye el ticket actual y las horas ocupadas por otros tickets no cancelados.

## Estructura del proyecto

- `src/pages/`: contiene `Home`, `CrearTicket`, `MisTickets` y `EditarTicket`.
- `src/components/`: contiene `Navbar`, `Footer` y `Accesibilidad`.
- `src/context/`: contiene `GuestContext`, encargado de la identidad anónima y del CRUD de tickets.
- `src/utils/`: contiene `availability.js`, que calcula las horas ocupadas.
- `docs/screenshots/`: capturas usadas en este README.
- `public/`: imágenes del taller y logos de marcas.

## Rutas

- `/` — **Home:** presentación del taller, carrusel de servicios y marcas.
- `/crear-ticket` — **CrearTicket:** formulario progresivo para agendar un servicio.
- `/mis-tickets` — **MisTickets:** listado de tickets del invitado y acciones de gestión.
- `/editar-ticket/:id` — **EditarTicket:** edición de un ticket existente o mensaje de ticket no encontrado.

## Modelo de datos

Cada ticket se almacena con esta forma:

```json
{
  "id": "a1b2c3d4-0001-4e6f-8a9b-1c2d3e4f5a6b",
  "guestId": "7f3c1a90-2b44-4c8e-9d17-0a6f5e2b8c31",
  "cliente": "Francisco Vera",
  "telefono": "+56912345678",
  "servicio": "Diagnóstico Electrónico",
  "descripcion": "Ruido metálico al frenar y testigo de motor encendido.",
  "fecha": "2026-12-15",
  "hora": "09:00",
  "estado": "pendiente",
  "creado": "2026-12-03T12:00:00.000Z"
}
```

Estados disponibles:

- `pendiente`: el ticket fue creado y espera confirmación. Se muestra en amarillo.
- `confirmada`: la cita fue confirmada por el taller. Se muestra en verde.
- `completado`: el servicio ya fue realizado. Se muestra en azul.
- `cancelado`: el ticket fue cancelado y no bloquea su hora. Se muestra en gris.

Claves de `localStorage`:

- `autofix_guest_id`: UUID anónimo que identifica al visitante en ese navegador.
- `autofix_tickets`: arreglo con los tickets guardados en el navegador.

> Los datos viven únicamente en el navegador. Si se borran los datos del sitio, los tickets también se eliminan.

## Instalación y uso

Requisitos: Node.js `^20.19.0` o `>=22.12.0` (requisito de Vite 8).

```bash
git clone https://github.com/kbdd23/autofix-react-proyect.git
cd autofix-react-proyect
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.

### Scripts

- `npm run dev`: inicia el servidor de desarrollo con HMR.
- `npm run build`: genera la versión de producción en `dist/`.
- `npm run preview`: sirve localmente la build de producción.
- `npm run lint`: ejecuta Oxlint sobre el código.

## Accesibilidad

El widget flotante **Accesibilidad** está disponible en todas las vistas y ofrece cuatro modos:

- **Texto grande:** aumenta el tamaño base del texto al `158%`.
- **Alto contraste:** cambia la interfaz a fondo claro, texto oscuro y acentos rojos.
- **Contraste + texto:** combina el aumento de texto con el modo de alto contraste.
- **Restablecer:** vuelve al tema oscuro original.

Los modos se aplican solo durante la sesión actual; no se persisten en `localStorage`.

## Decisiones de diseño

- **Invitado primero:** eliminar el registro reduce la fricción para agendar una cita.
- **Persistencia local:** permite demostrar el flujo completo sin construir un backend.
- **Formulario por pasos:** evita mostrar todos los campos simultáneamente y guía al usuario.
- **Disponibilidad calculada en el cliente:** el listado de horas se obtiene de los tickets guardados en el navegador.
- **Bootstrap + CSS propio:** acelera el layout responsive sin perder una identidad visual roja y oscura.

## Limitaciones y próximos pasos

- No existe backend ni sincronización entre dispositivos.
- La disponibilidad es local: no refleja la agenda real de un taller.
- No hay autenticación ni panel de administración.
- No se envían correos ni notificaciones.
- Las preferencias de accesibilidad no se conservan al recargar.
- Próximos pasos posibles: API con base de datos, autenticación, panel administrativo, tests automatizados y persistencia de preferencias.

## Autor

Desarrollado por **Francisco Vera Rios** ([@kbdd23](https://github.com/kbdd23)) como proyecto académico de Programación Front End.

---

Proyecto con fines académicos. No se declara una licencia de uso.
