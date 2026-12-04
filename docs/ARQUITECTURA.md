# Arquitectura de MateCode SPA

**Documentación técnica | Versión actualizada: diciembre de 2026**

**Navegación:** [← Volver al README principal](../README.md) · [Guía de trabajo con IA](GUIA_TRABAJO_CON_IA.md)

**Accesos rápidos:** [Aplicación en Vercel](https://api-4-mate-code-spa.vercel.app/) · [Repositorio en GitHub](https://github.com/mllopezc-cmd/API_4_MateCode_SPA)

---

## 1. Propósito y alcance

Este documento describe la arquitectura de MateCode SPA, la organización de sus módulos, sus flujos de autenticación, persistencia, procesamiento de correo electrónico y principales controles de seguridad.

Su objetivo es facilitar la comprensión, mantenimiento y evolución del proyecto sin introducir regresiones ni modificar innecesariamente funcionalidades verificadas.

MateCode SPA es una aplicación web de productividad orientada a la gestión individual de tareas y al seguimiento de actividades personales, académicas y relacionadas con proyectos.

La aplicación utiliza:

- React 19 y TypeScript para la interfaz.
- Vite 8 como herramienta de desarrollo y compilación.
- React Router para la navegación.
- Firebase Authentication para la identidad y las sesiones.
- Cloud Firestore para la persistencia de datos.
- Firebase Admin SDK para operaciones autorizadas del servidor.
- Funciones de Vercel para procesar solicitudes de correo.
- Nodemailer y Gmail SMTP para enviar resúmenes.
- Vitest y React Testing Library para las pruebas.
- Firebase Emulator Suite para validar reglas de acceso.

El despliegue público se mantiene en:

https://api-4-mate-code-spa.vercel.app/

La arquitectura separa la interfaz, la lógica de servicios, los controles de identidad, la persistencia y las operaciones privadas del servidor.

**Alcance:** MateCode es un gestor individual de tareas. No implementa edición colaborativa de tareas, compilación de código ni ejecución de programas.

Para conocer las funcionalidades disponibles desde la perspectiva del usuario, consultar el [README principal](../README.md).

## 2. Vista general de la arquitectura

MateCode funciona como una SPA (Single Page Application). La navegación y las interacciones de la interfaz se procesan principalmente desde React, mientras que Firebase y las funciones de Vercel proporcionan servicios externos.

```mermaid
flowchart TD
    A["Usuario"] --> B["React SPA"]
    B --> C["React Router"]
    C --> D["Páginas públicas"]
    C --> E["Rutas protegidas"]

    E --> F["AuthProvider y AuthContext"]
    F --> G["Firebase Authentication"]

    E --> H["Panel, tareas, perfil y configuración"]
    H --> I["Servicios de aplicación"]
    I --> J["Cloud Firestore"]

    H --> K["API de Vercel"]
    K --> L["Firebase Admin SDK"]
    L --> G
    L --> J

    K --> M["Generador de resumen"]
    M --> N["Gmail SMTP"]
    N --> O["Correo verificado del usuario"]
```

### Responsabilidades

**Cliente React**

Gestiona la presentación, navegación, formularios, estados visuales y acciones solicitadas por el usuario.

**Firebase Authentication**

Administra la identidad, las sesiones, la verificación de correo y los proveedores de autenticación.

**Cloud Firestore**

Almacena los datos de las cuentas y las tareas, respetando las reglas de acceso por UID.

**Funciones de Vercel**

Ejecutan operaciones que requieren credenciales privadas y verificaciones de servidor.

**Firebase Admin SDK**

Valida la identidad del solicitante y proporciona acceso administrativo a los datos necesarios para generar el resumen.

**Gmail SMTP**

Procesa el envío de correo electrónico solicitado por el usuario.

Las reglas de Firestore y la autorización de las API son controles complementarios. La protección de rutas en el navegador no sustituye ninguno de ellos.

## 3. Organización del repositorio

La estructura principal es:

```text
API_4_MateCode_SPA/
├── api/
│   ├── _firebaseAdmin.ts
│   ├── _gmailEmailSender.ts
│   ├── _sesEmailSender.ts
│   ├── _taskEmailContent.ts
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
├── vitest.rules.config.ts
├── package.json
├── package-lock.json
└── README.md
```

### 3.1. `src/pages/`

Contiene las páginas públicas y privadas.

Las áreas principales son:

- `auth/`: registro, inicio de sesión, verificación de correo y recuperación de contraseña.
- `dashboard/`: panel principal y resumen visual de actividades.
- `profile/`: información personal, edición de datos y vinculación con Google.
- `public/`: inicio, acerca del proyecto, ayuda y contacto.
- `settings/`: configuración y preferencias visuales.
- `tasks/`: creación, edición, consulta y eliminación de tareas.

Cada página coordina la interacción y presentación. La lógica de acceso a datos debe permanecer en los servicios correspondientes.

### 3.2. `src/components/`

Contiene componentes reutilizables.

Entre sus responsabilidades se encuentra la protección de rutas mediante `ProtectedRoute`.

Este componente debe impedir el acceso privado mientras la autenticación no esté confirmada o cuando exista una sesión no autorizada.

### 3.3. `src/context/`

Los componentes principales son:

- `AuthContext.tsx`: define el contrato de autenticación y expone `useAuth`.
- `AuthProvider.tsx`: observa el estado de Firebase Authentication y publica la sesión disponible a los componentes.

El contexto evita que cada pantalla implemente su propio mecanismo de autenticación.

También permite actualizar el estado de la interfaz después de operaciones sobre la cuenta.

### 3.4. `src/lib/`

Agrupa las funciones de configuración e inicialización de Firebase.

Los archivos relevantes incluyen:

- `firebaseConfig.ts`: lectura y validación de configuración pública.
- `firebase.ts`: inicialización y reutilización de la aplicación Firebase.
- `firestore.ts`: obtención de la instancia de Firestore.

Las credenciales administrativas no deben utilizarse en estos módulos del navegador.

### 3.5. `src/services/`

Contiene la lógica de interacción con servicios externos y operaciones de dominio.

Entre sus archivos se encuentran:

- `authService.ts`: registro, acceso, recuperación y operaciones de autenticación.
- `firestoreProfileService.ts`: operaciones relacionadas con información de perfiles.
- `firestoreTaskService.ts`: lectura y escritura de tareas.
- `firestoreTaskMapper.ts`: validación y transformación de documentos.
- `taskEmailService.ts`: solicitud del resumen por correo desde el frontend.
- `taskService.ts`: contratos y lógica de tareas existente.
- `taskStorage.ts`: soporte para la implementación local existente.

La presencia de implementaciones locales no autoriza a reemplazar silenciosamente Cloud Firestore como persistencia principal.

### 3.6. `src/types/` y `src/utils/`

`src/types/` contiene contratos compartidos entre componentes y servicios.

`src/utils/` agrupa funciones auxiliares, incluidas las relacionadas con fechas y planificación.

La clasificación de prioridades y la identificación de tareas vencidas deben permanecer independientes del estado persistido de cada tarea.

### 3.7. `api/`

Contiene las funciones de servidor utilizadas por Vercel.

| Archivo | Responsabilidad |
| --- | --- |
| `_firebaseAdmin.ts` | Inicialización de Firebase Admin SDK. |
| `_gmailEmailSender.ts` | Transporte de correo mediante Gmail SMTP. |
| `_taskEmailContent.ts` | Generación y validación del contenido del resumen. |
| `send-summary-tasks.ts` | Autenticación, consulta y procesamiento de solicitudes. |
| `_sesEmailSender.ts` | Implementación anterior de Amazon SES mediante AWS SDK y OIDC. |

El servicio activo de correo utiliza Gmail SMTP. La integración de Amazon SES se conserva como antecedente técnico y no debe describirse como el proveedor de producción actual.

## 4. Navegación y control de acceso

MateCode utiliza React Router para organizar las páginas.

| Área | Rutas | Acceso |
| --- | --- | --- |
| Inicio público | `/` | Público |
| Información | `/acerca-de`, `/ayuda`, `/contacto` | Público |
| Inicio de sesión | `/iniciar-sesion` | Público según el estado de la sesión |
| Registro | `/crear-cuenta` | Público según el flujo |
| Verificación | `/verificar-correo` | Según el estado de autenticación |
| Recuperación | `/recuperar-contrasena` | Público |
| Panel principal | `/panel` | Cuenta autenticada y verificada |
| Tareas | `/tareas` | Cuenta autenticada y verificada |
| Filtros de tareas | `/tareas/pendientes`, `/tareas/en-progreso`, `/tareas/completadas`, `/tareas/vencidas` | Cuenta autenticada y verificada |
| Perfil | `/perfil` | Cuenta autenticada y verificada |
| Configuración | `/configuracion` | Cuenta autenticada y verificada |

Las vistas del panel y de tareas pueden utilizar carga diferida mediante `React.lazy`, reduciendo la cantidad de código necesaria para iniciar la aplicación.

### Estados de autenticación

El contexto distingue:

- `loading`: comprobación inicial de la sesión.
- `unauthenticated`: ausencia de sesión.
- `email-unverified`: cuenta con correo no verificado.
- `authenticated`: sesión válida con correo verificado.
- `error`: error de inicialización o comprobación de autenticación.

Los errores y estados de verificación incompleta no deben convertirse artificialmente en sesiones autenticadas.

## 5. Autenticación de usuarios

Firebase Authentication es el servicio de identidad de MateCode.

### 5.1. Registro tradicional

El flujo de registro utiliza correo electrónico y contraseña.

Durante el proceso:

1. Se validan los datos del formulario.
2. Se comprueba la política de contraseña.
3. Firebase crea la cuenta.
4. Se configura el nombre visible del usuario.
5. Se solicita la verificación del correo.
6. El acceso privado queda condicionado a la verificación correspondiente.

La contraseña debe cumplir los requisitos establecidos por el servicio de autenticación de MateCode.

### 5.2. Inicio de sesión tradicional

El usuario introduce su correo y contraseña.

El servicio de autenticación gestiona las credenciales mediante Firebase Authentication.

Después del acceso, la aplicación comprueba el estado del correo y determina la navegación autorizada.

### 5.3. Inicio de sesión con Google

MateCode incluye el botón **Continuar con Google**.

El proceso utiliza el proveedor Google habilitado en Firebase Authentication.

La aplicación debe:

1. Solicitar la autenticación mediante Google.
2. Procesar correctamente la respuesta de Firebase.
3. Actualizar el estado del contexto.
4. Comprobar los requisitos de acceso privado.
5. Redirigir al usuario a una ruta autorizada.

Este mecanismo no utiliza la contraseña SMTP del servidor.

### 5.4. Vinculación de Google a cuentas existentes

Una cuenta previamente creada con correo y contraseña puede vincular Google desde **Mi perfil**.

La vinculación utiliza la cuenta Firebase que ya está autenticada y debe conservar su UID.

Esto permite mantener:

- El perfil existente.
- El historial de tareas.
- Las relaciones de datos almacenadas bajo el UID.
- El acceso a las funcionalidades privadas.

Para conservar datos, no debe eliminarse una cuenta existente ni crearse otra cuenta antes de realizar la vinculación correspondiente.

La coincidencia del correo electrónico, por sí sola, no debe considerarse prueba suficiente de que dos métodos de acceso utilizan el mismo UID.

### 5.5. Recuperación de contraseña

La recuperación se gestiona mediante Firebase Authentication.

La interfaz evita revelar innecesariamente si una dirección de correo corresponde a una cuenta registrada.

Las operaciones sensibles pueden requerir una autenticación reciente.

## 6. Perfil y configuración

Las pantallas de perfil y configuración ya no son módulos únicamente preparatorios.

### Mi perfil

La página de perfil permite consultar información de la cuenta y utilizar las funcionalidades implementadas para su administración, como:

- Consulta del nombre y correo asociado.
- Visualización del estado de verificación.
- Actualización de información personal.
- Operaciones de seguridad, incluido el cambio de contraseña cuando corresponde.
- Vinculación de la cuenta con Google.

Los cambios deben respetar las restricciones del proveedor de autenticación y requerir reautenticación cuando Firebase lo exija.

### Configuración

La sección de configuración incluye preferencias disponibles para el usuario, particularmente relacionadas con la experiencia visual.

El tema claro u oscuro debe mantener coherencia entre las pantallas públicas y privadas.

No deben documentarse como existentes opciones que todavía no estén implementadas.

## 7. Modelo de datos y persistencia

Cloud Firestore es la persistencia principal de tareas.

### 7.1. Identificación por UID

La estructura de almacenamiento es:

```text
users/{uid}/tasks/{taskId}
```

El identificador `uid` corresponde al usuario autenticado.

El acceso a los datos de otras cuentas debe estar restringido por las reglas de Firestore.

### 7.2. Modelo lógico de tarea

El contrato de tareas contempla los campos fundamentales:

```typescript
type TaskStatus =
    | 'pendiente'
    | 'en_progreso'
    | 'completada';

interface Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    createdAt: string;
    updatedAt: string;
    startDate: string | null;
    dueDate: string | null;
}
```

Esta representación sirve como referencia documental del modelo. El contrato concreto y su validación deben comprobarse siempre en `src/types/` y en `firestoreTaskMapper.ts` antes de modificarlos.

### 7.3. Secuencia de persistencia

1. El usuario realiza una acción en la interfaz.
2. La página valida los datos correspondientes.
3. El servicio determina la operación necesaria.
4. Firestore recibe la solicitud bajo el UID autorizado.
5. El mapper valida y transforma los datos.
6. La interfaz refleja el resultado o muestra el error.

Los errores de red, permisos o validación no deben ocultarse mostrando datos ficticios.

## 8. Estados, fechas y prioridades

### Estados persistidos

Las tareas utilizan tres estados:

- `pendiente`
- `en_progreso`
- `completada`

La condición **Vencida** es calculada a partir de la fecha límite y no es un cuarto estado persistido.

### Fechas de planificación

Los campos:

- `startDate`
- `dueDate`

utilizan fechas de calendario representadas mediante `YYYY-MM-DD` o `null`.

Las fechas deben tratarse sin introducir cambios de día ocasionados por diferencias de zona horaria.

`createdAt` y `updatedAt` representan marcas temporales diferentes de las fechas planificadas.

### Prioridad automática

Para tareas no completadas cuya fecha límite es hoy o posterior:

| Prioridad | Días restantes |
| --- | --- |
| Alta | 0 a 5 |
| Media | 6 a 10 |
| Baja | 11 o más |

Las tareas completadas, vencidas o sin fecha límite no reciben esta prioridad automática.

### Panel principal

El panel permite consultar:

- Total de tareas.
- Tareas pendientes.
- Tareas en progreso.
- Tareas completadas.
- Actividades próximas.
- Distribución general de tareas.

Los indicadores deben mantenerse sincronizados con los cambios confirmados en Firestore.

## 9. Arquitectura del servicio de correo

El servicio de resumen por correo funciona mediante una API de servidor desplegada en Vercel.

### 9.1. Endpoint

```http
POST /api/send-summary-tasks
Authorization: Bearer <FIREBASE_ID_TOKEN>
```

El destinatario no se selecciona libremente desde el navegador: se obtiene de la identidad autenticada.

### 9.2. Flujo de procesamiento

```mermaid
flowchart TD
    A["Usuario solicita resumen"] --> B["Frontend obtiene token Firebase"]
    B --> C["POST a API de Vercel"]
    C --> D["Firebase Admin verifica token y revocación"]
    D --> E{"¿Cuenta activa y correo verificado?"}
    E -->|No| F["Solicitud rechazada"]
    E -->|Sí| G["Consultar tareas por UID"]
    G --> H["Generar resumen HTML y texto"]
    H --> I{"¿Modo Gmail habilitado?"}
    I -->|No| J["Respuesta de modo de prueba"]
    I -->|Sí| K["Gmail SMTP mediante Nodemailer"]
    K --> L["Resultado de aceptación o error"]
```

### 9.3. Validación de identidad

La API utiliza Firebase Admin SDK para comprobar:

- Presencia y formato del token.
- Validez y revocación del token.
- Existencia de la cuenta.
- Estado habilitado del usuario.
- Verificación de su correo electrónico.
- Dirección de correo registrada.

La consulta se realiza utilizando el UID obtenido del token validado.

### 9.4. Generación del contenido

`_taskEmailContent.ts` construye el mensaje.

El resumen contiene:

- Total de tareas.
- Cantidad de pendientes.
- Cantidad en progreso.
- Cantidad completadas.
- Título y estado de las tareas.
- Descripción cuando está disponible.

El mensaje se genera en HTML y texto.

El contenido incorporado al HTML debe escaparse para impedir que información de las tareas se interprete como marcado no autorizado.

### 9.5. Envío mediante Gmail SMTP

El módulo `_gmailEmailSender.ts` utiliza Nodemailer con el servicio SMTP de Gmail.

La conexión configurada utiliza:

```text
Servidor: smtp.gmail.com
Puerto: 465
Conexión: TLS
```

Las credenciales proceden de variables privadas del servidor.

Después del envío, el adaptador comprueba la aceptación SMTP del destinatario y libera el transporte utilizado.

Una aceptación del mensaje por Gmail no constituye garantía de entrega inmediata ni de ubicación en la bandeja principal del destinatario.

### 9.6. Frecuencia de envío

La aplicación eliminó el límite propio anterior de un envío cada diez minutos.

El usuario puede solicitar nuevos resúmenes cuando los necesite.

No obstante, Gmail SMTP continúa sujeto a los límites de envío y las políticas del proveedor.

La aplicación no debe describirse como un servicio de correo ilimitado.

### 9.7. Respuestas principales

| Código | Interpretación |
| --- | --- |
| `200` | Resumen generado en modo de prueba o envío aceptado por Gmail SMTP. |
| `401` | Token ausente, inválido o revocado. |
| `403` | Cuenta deshabilitada o correo no verificado. |
| `405` | Método no permitido. |
| `502` | Error en el procesamiento del envío. |
| `503` | Servicio no configurado o recurso no disponible. |

El tratamiento concreto de cada error se encuentra en `api/send-summary-tasks.ts`.

### 9.8. Integración histórica con AWS

Una versión anterior utilizaba Amazon SES mediante AWS SDK y credenciales temporales OIDC asociadas a un rol de AWS.

Esta solución evitaba almacenar claves estáticas de AWS en Vercel.

Posteriormente se implementó Gmail SMTP como mecanismo activo de envío.

Los componentes históricos deben permanecer diferenciados del flujo actual al evaluar dependencias, configuraciones y riesgos.

Para más detalles funcionales, consultar el [flujo de correo del README](../README.md#6-flujo-de-resúmenes-por-correo).

## 10. Variables de entorno y seguridad

### 10.1. Configuración pública

Las variables del frontend emplean el prefijo `VITE_`.

Entre ellas:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_ENABLE_EMAIL_SUMMARY`

Las variables públicas no deben contener secretos administrativos.

### 10.2. Variables privadas

Para el flujo de correo actual:

| Variable | Responsabilidad |
| --- | --- |
| `EMAIL_DELIVERY_MODE` | Selecciona el modo de entrega. |
| `GMAIL_SMTP_USER` | Cuenta remitente de Gmail. |
| `GMAIL_SMTP_APP_PASSWORD` | Contraseña de aplicación de Gmail. |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | Credenciales de Firebase Admin SDK. |

El valor `gmail` en `EMAIL_DELIVERY_MODE` habilita el proveedor Gmail.

Los modos distintos de `gmail` mantienen el comportamiento de prueba sin envío real, según la implementación actual.

### 10.3. Variables de la integración anterior

Amazon SES utilizó configuraciones como:

- `AWS_REGION`
- `AWS_ROLE_ARN`
- `AWS_SES_FROM_EMAIL`

Estas variables no son necesarias para el envío activo mediante Gmail SMTP.

### 10.4. Controles de seguridad

Se deben conservar las siguientes garantías:

1. Las credenciales privadas permanecen exclusivamente en el servidor.
2. Los tokens se verifican antes de consultar información.
3. El backend utiliza el UID autenticado.
4. Las reglas de Firestore protegen las operaciones del SDK cliente.
5. El uso administrativo de Firebase no sustituye las comprobaciones de autorización de la API.
6. Los errores no deben exponer secretos ni información sensible.
7. Las operaciones que fallen no deben comunicarse como exitosas.
8. Los cambios de permisos requieren pruebas de acceso permitido y denegado.

El Firebase Admin SDK puede acceder a Firestore con privilegios de servidor; por ello, la autorización explícita mediante UID es especialmente importante.

La configuración detallada de instalación se encuentra en el [README principal](../README.md).

## 11. Diseño y experiencia de usuario

MateCode utiliza una identidad visual basada en una interfaz de productividad con tonos fucsia, superficies contrastadas y efectos neón.

Las mejoras UX implementadas incluyen:

- Formularios de acceso y registro con distribución uniforme.
- Botones principales y secundarios diferenciados.
- Integración visual de Continuar con Google.
- Diseño de perfil y páginas públicas coherente.
- Bordes neón en secciones destacadas.
- Adaptación a los temas claro y oscuro.
- Mensajes de confirmación y error.
- Navegación accesible entre pantallas.
- Modales de confirmación integrados en el diseño.
- Consideraciones de accesibilidad y movimiento reducido.

Las mejoras visuales no deben alterar la semántica de los formularios ni reemplazar los controles de seguridad.

Las rutas públicas y privadas comparten criterios visuales, pero mantienen responsabilidades diferentes.

## 12. Pruebas y criterios de validación

### 12.1. Últimos resultados registrados

Las validaciones recientes del proyecto registraron:

| Verificación | Resultado |
| --- | --- |
| Pruebas de aplicación | 349/349 aprobadas |
| Archivos de pruebas de aplicación | 31/31 aprobados |
| ESLint | Sin errores |
| Compilación TypeScript/Vite | Correcta |
| Auditoría npm | 0 vulnerabilidades reportadas |

Como antecedente, las pruebas de reglas de Firestore registraron:

| Verificación histórica | Resultado |
| --- | --- |
| Pruebas de reglas | 52/52 aprobadas |
| Conjuntos | 3 |
| Fecha de referencia | Octubre de 2026 |

No debe sumarse el resultado histórico de reglas a las pruebas recientes como si todas hubieran sido ejecutadas nuevamente en una misma validación.

Tampoco debe confundirse el porcentaje de pruebas aprobadas con una cobertura total del código.

### 12.2. Pruebas de aplicación

```bash
npm test
```

### 12.3. Análisis estático

```bash
npm run lint
```

### 12.4. Compilación

```bash
npm run build
```

### 12.5. Auditoría de dependencias

```bash
npm audit
npm audit --omit=dev
```

### 12.6. Reglas de Firestore

```bash
firebase emulators:exec --only firestore "npm run test:rules"
```

Las pruebas del emulador deben ejecutarse especialmente cuando cambien reglas, rutas de documentos o contratos de autorización.

### 12.7. Revisión de cambios

```bash
git diff --check
git diff
git status --short
```

Un resultado histórico no sustituye la validación del cambio actual.

El proyecto no dispone de un workflow de GitHub Actions confirmado en `.github/workflows/`. Por tanto, los resultados documentados corresponden a ejecuciones locales y no deben identificarse como CI automatizada.

Consultar también la [sección de pruebas del README](../README.md#11-pruebas-y-calidad-del-código).

## 13. Criterios de mantenimiento

Toda evolución debe:

1. Respetar los módulos y contratos existentes.
2. Evitar cambios simultáneos no relacionados.
3. Preservar el UID de los usuarios y sus datos.
4. Mantener las reglas de seguridad de Firestore.
5. No exponer contraseñas ni credenciales administrativas.
6. Conservar el comportamiento de autenticación tradicional y Google.
7. Distinguir el proveedor Gmail activo del servicio AWS histórico.
8. Mantener las fechas y prioridades sin cambios no solicitados.
9. Incorporar pruebas de regresión cuando corresponda.
10. Actualizar la documentación relacionada con el cambio.
11. Revisar el diff antes de confirmar modificaciones.
12. Evitar dependencias nuevas sin una justificación verificable.

Las modificaciones deben seguir las reglas establecidas en la [Guía de trabajo con IA](GUIA_TRABAJO_CON_IA.md).

## 14. Documentación y enlaces relacionados

| Recurso | Descripción |
| --- | --- |
| [README principal](../README.md) | Presentación, instalación, tecnologías y funcionalidades. |
| [Guía de trabajo con IA](GUIA_TRABAJO_CON_IA.md) | Reglas de colaboración, modificación y validación. |
| [MateCode en producción](https://api-4-mate-code-spa.vercel.app/) | Aplicación web desplegada en Vercel. |
| [Repositorio en GitHub](https://github.com/mllopezc-cmd/API_4_MateCode_SPA) | Código fuente y control de versiones. |

---

**MateCode SPA — Arquitectura técnica y mantenimiento**

Documentación alineada con la integración de Google Authentication, Gmail SMTP, las mejoras de experiencia de usuario y las validaciones registradas hasta diciembre de 2026.

[← Regresar al README principal](../README.md) · [Continuar con la guía de trabajo con IA](GUIA_TRABAJO_CON_IA.md)
