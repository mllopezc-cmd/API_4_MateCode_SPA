<div align="center">

# MateCode SPA

### Productividad inteligente y gestión de tareas

Aplicación web para organizar actividades, planificar fechas, supervisar el progreso y recibir resúmenes personalizados por correo electrónico.

**[🚀 ABRIR MATECODE EN PRODUCCIÓN](https://api-4-mate-code-spa.vercel.app/)**

[![React 19](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Firestore](https://img.shields.io/badge/Cloud-Firestore-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com/docs/firestore)
[![Gmail SMTP](https://img.shields.io/badge/Email-Gmail%20SMTP-EA4335?style=flat-square&logo=gmail&logoColor=white)](https://support.google.com/accounts/answer/185833)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)
[![Vitest](https://img.shields.io/badge/Tests-Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)

**[Aplicación web](https://api-4-mate-code-spa.vercel.app/)** · **[Repositorio GitHub](https://github.com/mllopezc-cmd/API_4_MateCode_SPA)** · **[Arquitectura](docs/ARQUITECTURA.md)** · **[Guía de trabajo](docs/GUIA_TRABAJO_CON_IA.md)**

</div>

---

## 1. Descripción del proyecto

**MateCode SPA** es una aplicación web de productividad desarrollada para administrar tareas personales, académicas y relacionadas con proyectos.

Permite registrar actividades, planificar fechas, actualizar estados, consultar indicadores de progreso y solicitar resúmenes por correo electrónico.

La aplicación utiliza **React 19, TypeScript y Vite** en el frontend; **Firebase Authentication** para gestionar la identidad; **Cloud Firestore** para conservar la información; y **Vercel** para su despliegue.

El envío de resúmenes se realiza actualmente mediante **Gmail SMTP**, a través de una API de servidor que valida la identidad del usuario antes de consultar sus tareas.

El proyecto sigue una arquitectura **SPA (Single Page Application)**, donde la navegación se desarrolla principalmente dentro de una aplicación web sin recargar completamente la página en cada cambio de sección.

> **Alcance:** MateCode es un gestor individual de tareas. No incluye compilación de código, ejecución de programas ni colaboración simultánea sobre tareas compartidas.

## 2. Acceso a la aplicación

La versión publicada está disponible en:

**https://api-4-mate-code-spa.vercel.app/**

### Primeros pasos

1. Abre la aplicación desde el enlace de producción.
2. Selecciona **Crear cuenta** o **Iniciar sesión**.
3. Para el registro tradicional, utiliza correo y contraseña y completa la verificación del correo.
4. También puedes utilizar **Continuar con Google**.
5. Accede al **Panel principal** para consultar el estado general de tus actividades.
6. En **Mis tareas**, registra actividades, modifica sus datos y actualiza su estado.
7. Utiliza los filtros y las alertas de vencimiento para organizar el trabajo.
8. Solicita un resumen de tareas desde la sección **Resumen por correo**.
9. Cierra sesión al finalizar, especialmente si utilizas un equipo compartido.

### Cuentas existentes y Google

Una cuenta creada previamente con correo y contraseña puede vincular Google desde **Mi perfil**.

La vinculación permite conservar el identificador original del usuario (**UID**) y sus tareas almacenadas en Firestore.

Para proteger el historial, una cuenta existente debe vincular Google desde su sesión tradicional antes de utilizar este proveedor como nuevo método de acceso.

## 3. Funcionalidades implementadas

| Módulo | Funcionalidades disponibles |
| --- | --- |
| Autenticación | Registro tradicional, inicio de sesión, Google Authentication, verificación de correo, recuperación de contraseña y cierre de sesión. |
| Vinculación de cuentas | Asociación de Google a una cuenta existente, conservando el UID. |
| Panel principal | Resumen general de tareas, indicadores de estado y próximas actividades. |
| Gestión de tareas | Creación, consulta, edición y eliminación de tareas. |
| Planificación | Título, descripción, fecha de inicio planificada y fecha límite. |
| Seguimiento | Actualización entre los estados Pendiente, En progreso y Completada. |
| Organización | Filtros por estado, prioridad y condición de vencimiento. |
| Priorización | Clasificación automática según la proximidad de la fecha límite. |
| Resúmenes por correo | Generación y envío de resúmenes mediante Gmail SMTP. |
| Mi perfil | Administración de información personal y funciones de seguridad de la cuenta. |
| Seguridad de la cuenta | Cambio de contraseña cuando corresponde y vinculación con Google. |
| Configuración y apariencia | Opciones disponibles de personalización visual, incluidos los temas claro y oscuro. |
| Persistencia | Almacenamiento individual de tareas en Cloud Firestore. |
| Información pública | Páginas Inicio, Acerca de, Ayuda y Contacto. |

### Estados de las tareas

MateCode utiliza tres estados de trabajo:

- **Pendiente:** actividad registrada que aún no ha comenzado.
- **En progreso:** actividad que se encuentra en desarrollo.
- **Completada:** actividad finalizada.

La condición **Vencida** depende de la fecha límite y no constituye un cuarto estado editable.

### Prioridad automática

Para tareas no completadas con fecha límite igual o posterior al día actual:

| Prioridad | Tiempo restante |
| --- | --- |
| Alta | De 0 a 5 días |
| Media | De 6 a 10 días |
| Baja | 11 días o más |

Las tareas completadas, vencidas o sin fecha límite no reciben esta clasificación automática.

## 4. Tecnologías utilizadas

| Área | Tecnología | Responsabilidad |
| --- | --- | --- |
| Frontend | React 19 | Construcción de componentes y pantallas. |
| Lenguaje | TypeScript | Tipado estático y mantenimiento del código. |
| Desarrollo | Vite 8 | Servidor local y compilación del frontend. |
| Navegación | React Router | Rutas públicas y privadas. |
| Identidad | Firebase Authentication | Registro, sesiones, correo verificado y acceso con Google. |
| Persistencia | Cloud Firestore | Almacenamiento de perfiles y tareas. |
| API | Funciones de Vercel | Procesamiento seguro de solicitudes de correo. |
| Servidor | Firebase Admin SDK | Verificación de tokens y consulta autorizada de datos. |
| Correo | Nodemailer y Gmail SMTP | Envío de resúmenes de tareas. |
| Pruebas | Vitest | Pruebas automatizadas. |
| Componentes | React Testing Library | Pruebas de interacción y comportamiento. |
| Seguridad de datos | Firebase Rules Unit Testing | Verificación de reglas de Firestore. |
| Calidad | ESLint y TypeScript | Análisis estático y comprobación de compilación. |
| Despliegue | Vercel | Publicación de la aplicación web. |
| Versionado | Git y GitHub | Control de cambios y repositorio del proyecto. |

### Evolución del servicio de correo

Durante el desarrollo se implementó una integración con **Amazon SES**, utilizando credenciales temporales mediante **OIDC y un rol de AWS**, sin almacenar claves AWS estáticas en la aplicación.

Posteriormente se migró el envío activo a **Gmail SMTP**, utilizando una cuenta Gmail con verificación de dos pasos y una contraseña de aplicación almacenada exclusivamente en las variables privadas del servidor.

Esta migración permitió utilizar un remitente Gmail sin adquirir un dominio propio.

**Estado actual:** Gmail SMTP es el proveedor activo cuando `EMAIL_DELIVERY_MODE=gmail`.

El código histórico de SES/OIDC puede permanecer en el repositorio, pero no forma parte del flujo activo mientras esté seleccionado el modo Gmail.

## 5. Arquitectura de la aplicación

La aplicación separa la presentación, la autenticación, la persistencia y el procesamiento del correo.

```mermaid
flowchart TD
    A["Usuario"] --> B["React SPA"]
    B --> C["Firebase Authentication"]
    B --> D["Cloud Firestore"]
    B --> E["API de Vercel"]
    E --> F["Firebase Admin SDK"]
    F --> D
    E --> G["Gmail SMTP"]
    G --> H["Correo del usuario autenticado"]
```

### Responsabilidades principales

**Frontend**

Presenta los formularios, las tareas, los filtros, los indicadores y las opciones de navegación.

**Firebase Authentication**

Gestiona la identidad, los proveedores de acceso, la verificación de correo y las sesiones de los usuarios.

**Cloud Firestore**

Almacena los datos asociados a cada cuenta.

**API de Vercel**

Procesa las solicitudes de resumen de tareas sin exponer credenciales privadas en el navegador.

**Firebase Admin SDK**

Comprueba la autenticidad de los tokens y consulta las tareas correspondientes al UID autorizado.

**Gmail SMTP**

Procesa la solicitud de envío del resumen al correo verificado del usuario.

Consulta también [ARQUITECTURA.md](docs/ARQUITECTURA.md).

## 6. Flujo de resúmenes por correo

MateCode permite solicitar un resumen actualizado de las tareas desde la pantalla **Mis tareas**.

### Endpoint

```http
POST /api/send-summary-tasks
Authorization: Bearer <FIREBASE_ID_TOKEN>
```

El token debe corresponder a la sesión activa del usuario.

### Proceso de envío

1. El usuario autenticado selecciona **Enviar resumen**.
2. El frontend obtiene el token de Firebase Authentication.
3. Envía una solicitud `POST` a la API de Vercel.
4. El servidor valida el token mediante Firebase Admin SDK.
5. La validación comprueba también si el token ha sido revocado.
6. El servidor verifica que la cuenta esté activa y el correo esté verificado.
7. Consulta las tareas almacenadas en `users/{uid}/tasks`.
8. Genera el resumen en formatos HTML y texto.
9. Envía el mensaje al correo asociado al usuario mediante Gmail SMTP.
10. Devuelve una respuesta según el resultado de la operación.

El destinatario se obtiene de la cuenta autenticada. No se utiliza una dirección arbitraria enviada desde el navegador.

### Información incluida

El resumen contiene:

- Número total de tareas.
- Cantidad de tareas pendientes.
- Cantidad de tareas en progreso.
- Cantidad de tareas completadas.
- Título y estado de cada tarea.
- Descripción de la tarea, cuando esté disponible.

### Respuestas de la API

| Código | Significado |
| --- | --- |
| `200` | Resumen generado en modo de prueba o solicitud de correo aceptada por Gmail SMTP. |
| `401` | Sesión ausente, inválida o revocada. |
| `403` | Cuenta deshabilitada o correo no verificado. |
| `405` | Método HTTP no permitido. |
| `502` | Error durante el procesamiento del envío. |
| `503` | Servicio no configurado o recurso temporalmente no disponible. |

Una respuesta de aceptación SMTP indica que Gmail aceptó procesar el mensaje. No constituye una garantía de recepción inmediata en la bandeja de entrada.

### Frecuencia de solicitudes

La aplicación no mantiene actualmente el límite propio anterior de un envío cada diez minutos.

El usuario puede solicitar nuevos resúmenes cuando los necesite, aunque los envíos continúan sujetos a los límites, controles y políticas del proveedor Gmail y de la infraestructura utilizada.

Esto no significa que el servicio permita un número ilimitado de correos.

## 7. Variables de entorno

MateCode diferencia las variables públicas utilizadas por el frontend de las credenciales privadas utilizadas por el servidor.

### Variables públicas del frontend

Se configuran para Vite mediante el entorno correspondiente.

| Variable | Descripción |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | Clave pública de configuración de Firebase. |
| `VITE_FIREBASE_AUTH_DOMAIN` | Dominio de autenticación del proyecto Firebase. |
| `VITE_FIREBASE_PROJECT_ID` | Identificador del proyecto Firebase. |
| `VITE_FIREBASE_APP_ID` | Identificador de la aplicación web. |
| `VITE_FIREBASE_STORAGE_BUCKET` | Configuración opcional de Firebase Storage. |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Configuración opcional de Firebase Messaging. |
| `VITE_ENABLE_EMAIL_SUMMARY` | Activa la interfaz de resúmenes por correo cuando el servicio está configurado. |

Las variables con prefijo `VITE_` pueden quedar incluidas en los recursos públicos del frontend.

**Nunca deben utilizarse para almacenar contraseñas, tokens administrativos ni claves privadas.**

### Variables privadas del servidor

Para el envío activo con Gmail SMTP:

| Variable | Descripción |
| --- | --- |
| `EMAIL_DELIVERY_MODE` | Debe tener el valor `gmail` para habilitar envíos reales con este proveedor. |
| `GMAIL_SMTP_USER` | Dirección Gmail utilizada como remitente. |
| `GMAIL_SMTP_APP_PASSWORD` | Contraseña de aplicación de Google, almacenada como secreto. |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | Credenciales privadas del servicio Firebase Admin. |

Las variables privadas deben configurarse en el entorno seguro de ejecución de Vercel, sin utilizar el prefijo `VITE_`.

### Modos de entrega

**Modo Gmail**

```env
EMAIL_DELIVERY_MODE=gmail
```

Solicita un envío real mediante Gmail SMTP cuando las credenciales están correctamente configuradas.

**Modo de prueba**

```env
EMAIL_DELIVERY_MODE=disabled
```

Permite generar el resumen sin enviar un correo real.

### Variables históricas de AWS

La implementación anterior de Amazon SES utilizaba variables como:

- `AWS_REGION`
- `AWS_ROLE_ARN`
- `AWS_SES_FROM_EMAIL`

Estas variables no son necesarias para el flujo activo de Gmail SMTP.

No deben confundirse con las credenciales de Gmail ni trasladarse al navegador.

### Recomendaciones de seguridad

- No publicar `.env.local` ni archivos con credenciales reales.
- No subir contraseñas de aplicación al repositorio.
- No registrar contraseñas, tokens o claves privadas en la consola.
- Utilizar el gestor de variables de entorno de Vercel para producción.
- Conservar `FIREBASE_SERVICE_ACCOUNT_JSON` exclusivamente en el servidor.
- Revocar y reemplazar cualquier credencial que haya quedado expuesta.

## 8. Seguridad y protección de datos

MateCode combina controles de autenticación, autorización y protección del servidor.

### Autenticación

- Firebase Authentication administra las sesiones.
- Las rutas privadas verifican el estado del usuario.
- Las funciones privadas requieren una cuenta autenticada y correo verificado.
- Google Authentication permite iniciar sesión mediante el proveedor autorizado.
- La vinculación de Google a una cuenta existente permite conservar su UID.

### Autorización de tareas

Las tareas se almacenan en:

```text
users/{uid}/tasks/{taskId}
```

Las reglas de Firestore restringen el acceso a los datos según el usuario autenticado.

La interfaz no reemplaza las reglas de seguridad de la base de datos.

### Seguridad del envío de correo

La API:

- Acepta solicitudes mediante el método `POST`.
- Requiere un token válido de Firebase.
- Comprueba la revocación del token.
- Valida el estado de la cuenta y la verificación del correo.
- Consulta únicamente las tareas correspondientes al UID autenticado.
- Obtiene el destinatario desde Firebase Authentication.
- Mantiene las credenciales SMTP fuera del frontend.
- Diferencia la aceptación del envío de la entrega final.

## 9. Estructura del repositorio

```text
API_4_MateCode_SPA/
├── api/
│   ├── _firebaseAdmin.ts
│   ├── _gmailEmailSender.ts
│   ├── _taskEmailContent.ts
│   ├── _sesEmailSender.ts
│   └── send-summary-tasks.ts
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── lib/
│   ├── pages/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── profile/
│   │   ├── public/
│   │   ├── settings/
│   │   └── tasks/
│   ├── services/
│   ├── types/
│   └── utils/
├── tests/
├── rules-tests/
├── docs/
│   ├── ARQUITECTURA.md
│   └── GUIA_TRABAJO_CON_IA.md
├── firestore.rules
├── firebase.json
├── vercel.json
├── vite.config.ts
├── package.json
├── package-lock.json
├── .env.example
└── README.md
```

Las principales responsabilidades están distribuidas de la siguiente manera:

| Directorio | Responsabilidad |
| --- | --- |
| `api/` | Funciones de servidor y servicio de correo. |
| `src/components/` | Componentes reutilizables. |
| `src/context/` | Estado global de autenticación. |
| `src/lib/` | Inicialización y configuración de servicios. |
| `src/pages/` | Pantallas públicas y privadas. |
| `src/services/` | Operaciones de autenticación, tareas y perfiles. |
| `src/utils/` | Funciones auxiliares y procesamiento de fechas. |
| `tests/` | Pruebas de la aplicación. |
| `rules-tests/` | Validaciones de reglas de Firestore. |
| `docs/` | Documentación técnica y de mantenimiento. |

## 10. Instalación y ejecución local

### Requisitos

- Node.js compatible con la versión del proyecto.
- npm.
- Proyecto Firebase configurado.
- Firebase Authentication habilitado.
- Cloud Firestore habilitado.
- Firebase CLI para las pruebas de reglas con el emulador.

Se recomienda utilizar Node.js 24 LTS o una versión compatible con Vite y las dependencias instaladas.

### Clonar e instalar

```bash
git clone https://github.com/mllopezc-cmd/API_4_MateCode_SPA.git

cd API_4_MateCode_SPA

npm ci
```

### Configuración local

Crea un archivo `.env.local` utilizando como referencia `.env.example`.

Introduce las variables públicas de tu propio proyecto Firebase.

Para trabajar con Google Authentication, habilita el proveedor Google en Firebase Authentication y registra el dominio local correspondiente entre los dominios autorizados.

La plantilla `.env.example` conserva referencias de la etapa anterior con Amazon SES; para el servicio Gmail actual utiliza las variables descritas en la sección 7.

### Ejecutar Vite

```bash
npm run dev
```

Abre la dirección local indicada por Vite, normalmente:

```text
http://localhost:5173
```

### Generar la compilación

```bash
npm run build
```

### Previsualizar la compilación

```bash
npm run preview
```

La compilación frontend se genera en `dist/`.

**Nota:** ejecutar Vite por sí solo no configura automáticamente las funciones de servidor ni las credenciales de correo de producción. Para probar envíos reales se necesita un entorno de servidor compatible y las variables privadas correspondientes.

## 11. Pruebas y calidad del código

El proyecto utiliza pruebas automatizadas, análisis estático y validación de compilación.

### Ejecuciones registradas

| Verificación | Último resultado registrado | Referencia |
| --- | --- | --- |
| Pruebas de aplicación | **349 de 349 aprobadas** | Diciembre de 2026 |
| Archivos de pruebas de aplicación | **31 aprobados** | Diciembre de 2026 |
| Reglas de Firestore | **52 de 52 aprobadas** | Ejecución histórica de octubre de 2026 |
| ESLint | Sin errores | Última validación local |
| Compilación TypeScript/Vite | Correcta | Última validación local |
| Auditoría npm | 0 vulnerabilidades reportadas | Última auditoría local registrada |

Los resultados del emulador Firestore pertenecen a una ejecución anterior y no deben presentarse como pruebas repetidas durante la actualización actual.

Los resultados de aplicación y reglas corresponden a ejecuciones independientes. Una aprobación del 100 % de las pruebas ejecutadas **no equivale a una cobertura del 100 % del código**.

### Pruebas de aplicación

```bash
npm test
```

### Análisis estático

```bash
npm run lint
```

### Compilación

```bash
npm run build
```

### Auditoría de dependencias

```bash
npm audit
npm audit --omit=dev
```

### Pruebas de reglas de Firestore

Requieren Firebase CLI y el emulador:

```bash
firebase emulators:exec --only firestore "npm run test:rules"
```

### Verificación de Git

```bash
git diff --check
git status --short
git diff
```

### Integración continua

Las verificaciones anteriores han sido ejecutadas localmente.

El repositorio no dispone actualmente de un workflow de GitHub Actions en `.github/workflows/`, por lo que no se presenta una insignia de CI automatizada.

El estado de las pruebas deberá actualizarse cuando se realicen nuevas ejecuciones.

## 12. Diseño y experiencia de usuario

MateCode utiliza una identidad visual basada en una interfaz **Cyber-Executive**, con una paleta fucsia, superficies contrastadas y efectos neón discretos.

Entre las mejoras incorporadas se encuentran:

- Tema claro y oscuro.
- Formularios de autenticación con campos espaciados.
- Botones principales y secundarios diferenciados.
- Acceso mediante Google.
- Bordes neón en las pantallas públicas principales.
- Navegación coherente entre Inicio, Acerca de, Ayuda y Contacto.
- Interacciones visuales en botones y formularios.
- Indicadores de estado y prioridad.
- Diseño adaptable a diferentes tamaños de pantalla.
- Consideraciones de accesibilidad y movimiento reducido.

La presentación busca mantener una identidad reconocible sin comprometer la legibilidad ni la navegación.

## 13. Despliegue

La aplicación está desplegada en Vercel:

**[MateCode SPA — Aplicación en producción](https://api-4-mate-code-spa.vercel.app/)**

El repositorio utiliza la rama principal:

```text
main
```

Los cambios publicados en esta rama permiten actualizar el despliegue mediante la integración del repositorio con Vercel.

Las variables del frontend y del servidor deben configurarse en el entorno correspondiente.

Las credenciales privadas de Gmail SMTP y Firebase Admin no deben formar parte del código fuente.

## 14. Documentación complementaria

- **[Arquitectura del proyecto](docs/ARQUITECTURA.md):** estructura, módulos, rutas, autenticación, persistencia y criterios de seguridad.
- **[Guía de trabajo con IA](docs/GUIA_TRABAJO_CON_IA.md):** criterios de modificación, mantenimiento y validación de cambios.

Estas referencias complementan la descripción funcional del presente README.

## 15. Estado del proyecto

MateCode SPA cuenta con:

- Gestión de usuarios mediante Firebase Authentication.
- Inicio de sesión tradicional y con Google.
- Vinculación de proveedores de acceso.
- Persistencia individual de tareas en Cloud Firestore.
- Panel de seguimiento y organización de actividades.
- Envío de resúmenes mediante Gmail SMTP.
- Diseño visual unificado en temas claro y oscuro.
- Pruebas automatizadas y validaciones técnicas registradas.
- Despliegue operativo en Vercel.

El desarrollo funcional y las principales mejoras UX están implementados. Las futuras modificaciones deberán acompañarse de pruebas y documentación actualizada.

---

<div align="center">

### MateCode SPA

**Organiza tus tareas. Visualiza tu progreso. Avanza en tus proyectos.**

**[🚀 Abrir aplicación](https://api-4-mate-code-spa.vercel.app/)** · **[Ver código fuente](https://github.com/mllopezc-cmd/API_4_MateCode_SPA)**

Desarrollado con React, TypeScript, Firebase y Vercel.

</div>
