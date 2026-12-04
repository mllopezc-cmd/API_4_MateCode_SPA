# Guía de trabajo con IA para MateCode SPA

**Documentación de mantenimiento y colaboración | Actualización: diciembre de 2026**

**Navegación:** [← Regresar al README principal](../README.md) · [Arquitectura del proyecto](ARQUITECTURA.md)

**Accesos rápidos:** [Aplicación en Vercel](https://api-4-mate-code-spa.vercel.app/) · [Repositorio en GitHub](https://github.com/mllopezc-cmd/API_4_MateCode_SPA)

---

## 1. Propósito

Esta guía establece los criterios para utilizar asistentes de inteligencia artificial durante el estudio, mantenimiento, corrección y ampliación de MateCode SPA.

Su objetivo es proteger la estabilidad del proyecto, evitar regresiones, conservar la seguridad de los datos y asegurar que cada modificación sea comprensible, verificable y autorizada.

El asistente debe trabajar a partir del código, la documentación y las pruebas existentes.

No debe reemplazar la arquitectura real del repositorio por soluciones genéricas ni asumir que una funcionalidad está implementada únicamente porque aparece mencionada en una pantalla.

Toda propuesta debe distinguir:

- Información comprobada en el código.
- Comportamiento verificado mediante pruebas.
- Resultados observados durante pruebas manuales.
- Hipótesis que requieren comprobación.
- Funcionalidades pendientes o propuestas futuras.

La IA actúa como apoyo técnico. El responsable del proyecto conserva el control sobre las decisiones, los cambios y las publicaciones.

## 2. Documentación de referencia

Antes de proponer modificaciones, se deben consultar los recursos correspondientes.

| Recurso | Propósito |
| --- | --- |
| [README principal](../README.md) | Presentación, funcionalidades, instalación y configuración. |
| [Arquitectura técnica](ARQUITECTURA.md) | Componentes, módulos, persistencia, autenticación y correo. |
| `package.json` | Dependencias y scripts disponibles. |
| `package-lock.json` | Resolución concreta de dependencias. |
| `src/` | Código del frontend y servicios. |
| `api/` | Funciones privadas de servidor. |
| `tests/` | Pruebas automatizadas de aplicación. |
| `rules-tests/` | Pruebas de seguridad de Firestore. |
| `firestore.rules` | Autorización de acceso a los datos. |
| `firebase.json` | Configuración de Firebase CLI. |
| `.env.example` | Referencia de variables de entorno. |

Cuando un documento y el código actual indiquen comportamientos diferentes, debe investigarse la discrepancia antes de realizar cambios.

La documentación histórica no debe presentarse automáticamente como una descripción de producción.

## 3. Contexto técnico vigente

MateCode SPA es una aplicación de gestión de tareas desarrollada con React 19, TypeScript y Vite 8.

La navegación utiliza React Router y el proyecto se despliega mediante Vercel.

### Servicios principales

**Firebase Authentication**

Gestiona los usuarios, las sesiones, los proveedores de acceso y la verificación de correo electrónico.

**Google Authentication**

Permite iniciar sesión mediante Google y vincular este proveedor a cuentas existentes.

**Cloud Firestore**

Almacena las tareas y los datos asociados a cada cuenta.

**Firebase Admin SDK**

Valida tokens y permite operaciones autorizadas del servidor.

**Gmail SMTP**

Es el proveedor actual para enviar resúmenes de tareas mediante la API de Vercel.

**Amazon SES y OIDC**

Corresponden a una integración anterior del proyecto. No deben confundirse con el flujo de correo activo.

### Funciones actuales

El proyecto incluye:

- Registro mediante correo y contraseña.
- Verificación de correo electrónico.
- Recuperación de contraseña.
- Inicio de sesión tradicional.
- Inicio de sesión mediante Google.
- Vinculación de Google a cuentas existentes.
- Administración de información personal.
- Funciones de seguridad de la cuenta.
- Configuración de apariencia.
- Panel principal de seguimiento.
- Creación, edición y eliminación de tareas.
- Estados y filtros de tareas.
- Fechas planificadas y alertas de vencimiento.
- Priorización automática.
- Resúmenes de tareas enviados mediante Gmail SMTP.
- Interfaz visual con temas claro y oscuro.

No se deben describir Perfil y Configuración como pantallas únicamente preparatorias.

Tampoco se deben atribuir a esas páginas funciones que todavía no existan.

La referencia general de funcionalidades está en el [README principal](../README.md).

## 4. Reglas obligatorias para la IA

### Regla 1. Inspeccionar antes de modificar

Antes de generar código, deben revisarse los archivos involucrados, sus dependencias y sus pruebas.

No se deben inventar interfaces, rutas, funciones ni contratos que no estén confirmados.

### Regla 2. Trabajar sobre un objetivo concreto

Cada intervención debe resolver una necesidad identificada.

Se evitarán refactorizaciones generales cuando el objetivo pueda resolverse mediante una modificación focalizada.

### Regla 3. Realizar cambios incrementales

Se debe preferir una modificación a la vez.

Cada cambio tendrá:

1. Objetivo.
2. Archivos involucrados.
3. Implementación.
4. Validaciones.
5. Revisión del resultado.

No se deben mezclar funcionalidades independientes en una misma actualización sin justificación.

### Regla 4. Entregar archivos completos

Cuando el responsable solicite código para sustituir archivos, la IA debe entregar el contenido completo de cada archivo modificado.

No debe entregar únicamente fragmentos, parches incompletos o instrucciones que obliguen a reconstruir manualmente el archivo.

Para este proyecto, las entregas de código se realizan directamente mediante el chat.

No se utilizarán ZIP ni archivos descargables para sustituir este procedimiento, salvo que el responsable cambie expresamente esa indicación.

### Regla 5. Preservar las funciones existentes

Los cambios deben conservar los contratos públicos y los comportamientos comprobados.

Especialmente:

- Autenticación.
- Navegación.
- Persistencia.
- Gestión de tareas.
- Resúmenes de correo.
- Perfil y configuración.
- Temas visuales.
- Validaciones de seguridad.

### Regla 6. Proteger la identidad y los datos

El UID de Firebase identifica los datos de cada usuario.

No deben realizarse operaciones que provoquen pérdida de acceso al historial de tareas sin una estrategia explícita y comprobada.

### Regla 7. No debilitar controles

No está permitido:

- Desactivar reglas de Firestore para aprobar pruebas.
- Omitir verificaciones de identidad.
- Eliminar validaciones de TypeScript sin justificación.
- Suprimir errores de ESLint ocultando problemas.
- Desactivar pruebas para obtener resultados favorables.
- Convertir operaciones fallidas en respuestas exitosas.

### Regla 8. Proteger credenciales

No deben solicitarse ni publicarse:

- Contraseñas personales.
- Contraseñas de aplicación Gmail.
- Tokens de autenticación.
- Claves privadas.
- Credenciales administrativas Firebase.
- Secretos de Vercel.
- Contenidos completos de archivos privados de entorno.

Los secretos deben permanecer en mecanismos apropiados de configuración del servidor.

### Regla 9. Evitar dependencias innecesarias

Antes de instalar una dependencia nueva, se debe comprobar si la solución puede construirse con las bibliotecas existentes.

No se crearán carpetas, componentes o servicios sin una responsabilidad clara.

### Regla 10. Preservar las pruebas

Las pruebas automatizadas forman parte del contrato de calidad del proyecto.

No deben modificarse expectativas únicamente para ocultar regresiones.

Cuando cambia una función, deben revisarse las pruebas correspondientes y agregarse casos relevantes si es necesario.

### Regla 11. Mantener la documentación actualizada

Los cambios de funcionalidades, rutas, arquitectura, seguridad o variables de entorno requieren revisar:

- [README principal](../README.md).
- [Arquitectura técnica](ARQUITECTURA.md).
- Esta guía, cuando cambien los criterios de mantenimiento.

Las referencias a tecnologías retiradas o proveedores anteriores deben identificarse expresamente como históricas.

### Regla 12. No publicar sin autorización

La IA no debe ejecutar ni indicar como realizados:

- Commits.
- Push a GitHub.
- Despliegues de producción.
- Eliminación de usuarios.
- Cambios en credenciales.
- Alteraciones de configuraciones sensibles.

La publicación debe ser autorizada por el responsable del proyecto.

### Regla 13. No afirmar validaciones inexistentes

Toda prueba debe registrarse como:

- Aprobada.
- Fallida.
- No ejecutada.

No debe afirmarse que una comprobación se realizó cuando únicamente se propuso.

### Regla 14. Revisar el impacto en producción

Antes de modificar funciones publicadas, se debe considerar su efecto sobre:

- Datos almacenados.
- Sesiones de usuarios.
- Correos electrónicos.
- Costes del proveedor.
- Seguridad.
- Compatibilidad.
- Experiencia de usuario.

### Regla 15. Mantener una comunicación verificable

La explicación de cada modificación debe ser concreta.

Debe indicar qué se cambia, por qué se cambia, qué se conserva y cómo se comprobará.

Se evitarán afirmaciones de éxito sin evidencia técnica o funcional.

## 5. Flujo de trabajo recomendado

### Fase 1. Comprensión y diagnóstico

Antes de modificar el proyecto:

1. Identificar el problema o mejora solicitada.
2. Definir el comportamiento esperado.
3. Revisar el estado actual de Git.
4. Consultar los archivos relacionados.
5. Analizar las pruebas existentes.
6. Identificar riesgos técnicos.
7. Distinguir errores anteriores de posibles regresiones.

Se recomienda comenzar con:

```bash
git status --short
git log -1 --oneline
```

Estos comandos permiten comprobar el estado local y la versión más reciente registrada.

### Fase 2. Propuesta focalizada

Antes de implementar, indicar:

- Objetivo.
- Archivos que necesitan cambios.
- Modificación prevista.
- Justificación.
- Riesgos.
- Pruebas de aceptación.

Una solicitud de mejora visual no autoriza a modificar los servicios de autenticación, Firestore o correo sin necesidad comprobada.

### Fase 3. Implementación incremental

Se debe:

1. Modificar el archivo directamente relacionado con el objetivo.
2. Conservar nombres y contratos existentes.
3. Evitar duplicar lógica.
4. Mantener las responsabilidades de servicios y componentes.
5. Incorporar pruebas de regresión cuando corresponda.
6. Revisar los cambios antes de ampliar el alcance.

Si la tarea requiere varios archivos, cada archivo debe entregarse completo y con su ruta exacta.

### Fase 4. Validación técnica

Ejecutar las verificaciones pertinentes.

#### Pruebas de aplicación

```bash
npm test
```

#### Análisis estático

```bash
npm run lint
```

#### Compilación

```bash
npm run build
```

#### Auditoría de dependencias

```bash
npm audit
npm audit --omit=dev
```

#### Seguridad de Firestore

Cuando se modifiquen reglas o contratos relacionados con permisos:

```bash
firebase emulators:exec --only firestore "npm run test:rules"
```

#### Inspección de Git

```bash
git diff --check
git diff --stat
git diff
git status --short
```

El resultado debe documentarse sin ocultar fallos.

Una comprobación documental puede requerir menos pruebas que una modificación funcional, pero debe revisarse su integridad y la validez de sus enlaces.

### Fase 5. Revisión visual y funcional

Cuando el cambio afecte a la interfaz:

- Abrir las páginas involucradas.
- Comprobar el tema oscuro.
- Comprobar el tema claro.
- Revisar formularios y botones.
- Verificar estados de carga y error.
- Comprobar navegación.
- Revisar adaptación a pantallas pequeñas cuando corresponda.
- Confirmar que no se alteren funciones existentes.

Las capturas de pantalla aportan evidencia visual, pero no sustituyen las pruebas de comportamiento ni los controles de seguridad.

### Fase 6. Preparación de publicación

Una vez aprobadas las validaciones, revisar:

```bash
git diff --check
git diff --stat
git status --short
```

Después se preparan exclusivamente los archivos autorizados.

Antes del commit deben comprobarse los cambios incluidos en el área de preparación.

La confirmación y publicación en `main` requieren autorización del responsable.

No se crearán ramas adicionales ni solicitudes de integración cuando el flujo acordado sea trabajar directamente sobre la rama principal.

### Fase 7. Verificación posterior

Después de publicar:

1. Confirmar el identificador del commit.
2. Verificar que GitHub recibió los cambios.
3. Comprobar el estado del despliegue cuando corresponda.
4. Realizar las pruebas manuales necesarias.
5. Registrar resultados y limitaciones.
6. Mantener la documentación coherente con la versión publicada.

No debe confundirse que Vercel muestre `Ready` con haber ejecutado correctamente todas las pruebas funcionales.

## 6. Autenticación: precauciones especiales

### 6.1. AuthProvider y AuthContext

Los cambios en autenticación deben conservar los estados:

- `loading`
- `unauthenticated`
- `email-unverified`
- `authenticated`
- `error`

La lógica de `ProtectedRoute` debe mantenerse sincronizada con el contexto.

No se deben permitir accesos privados cuando la sesión no satisface los requisitos.

### 6.2. Inicio de sesión con Google

La implementación utiliza Firebase Authentication.

Cualquier modificación debe conservar:

- El acceso tradicional por contraseña.
- El proveedor Google habilitado.
- La gestión de errores.
- La navegación autorizada.
- El control de correo verificado.
- La persistencia del usuario autenticado.

El inicio con Google no debe introducir una segunda implementación paralela del estado de autenticación.

### 6.3. Vinculación y conservación del historial

La vinculación entre Google y una cuenta existente es una operación sensible.

La implementación debe conservar el UID original.

Antes de modificar este flujo, deben considerarse:

- Cuentas que ya tienen tareas.
- Correos registrados mediante contraseña.
- Cuentas Google existentes.
- Errores de credenciales en uso.
- Cancelación del proceso de autenticación.
- Requisitos de autenticación reciente.
- Comportamiento después de cerrar y volver a iniciar sesión.

No debe asumirse que dos cuentas que utilizan la misma dirección de correo tienen necesariamente el mismo UID.

Si existe riesgo de generar una cuenta distinta, la operación debe detenerse y comunicarlo al usuario.

### 6.4. Eliminación de cuentas

Eliminar un usuario en Firebase Authentication no equivale necesariamente a eliminar los documentos asociados en Firestore.

Por ello, la IA no debe recomendar una eliminación de cuenta como procedimiento rutinario para activar Google Authentication.

Las operaciones destructivas requieren una justificación, revisión del UID y autorización explícita.

## 7. Firestore y gestión de tareas

### 7.1. Aislamiento de datos

Las tareas se almacenan bajo:

```text
users/{uid}/tasks/{taskId}
```

Toda operación debe respetar la identidad del usuario.

Las pruebas de seguridad deben incluir casos de acceso permitido y denegado.

### 7.2. Contratos de tareas

Los estados persistidos son:

```typescript
type TaskStatus =
    | 'pendiente'
    | 'en_progreso'
    | 'completada';
```

No debe añadirse `vencida` como estado persistido.

La condición de vencimiento depende de la fecha límite y de las reglas de planificación.

### 7.3. Errores de persistencia

Si Firestore falla, la interfaz no debe presentar una lista vacía como si la cuenta no tuviera tareas, salvo que ese sea realmente el resultado de una consulta satisfactoria.

Los errores deben comunicarse con claridad.

Las operaciones de edición y eliminación deben reflejar el resultado verdadero de la base de datos.

### 7.4. Sincronización del panel

Los cambios de tareas deben mantenerse coherentes con los indicadores del panel.

Se deben revisar:

- Total de tareas.
- Pendientes.
- En progreso.
- Completadas.
- Vencidas.
- Próximas actividades.

No se debe actualizar un contador de manera independiente de la información confirmada sin una estrategia explícita de sincronización.

## 8. Fechas, vencimientos y prioridades

Los campos de planificación utilizan:

```text
YYYY-MM-DD
```

o `null` cuando corresponda.

Las transformaciones deben evitar desplazamientos de fecha ocasionados por zonas horarias.

La prioridad automática debe conservar los criterios documentados:

| Prioridad | Días restantes |
| --- | --- |
| Alta | 0 a 5 |
| Media | 6 a 10 |
| Baja | 11 o más |

Para cada modificación de fechas deben revisarse, según corresponda:

- Fechas nulas.
- Fecha actual.
- Días próximos al vencimiento.
- Tareas vencidas.
- Tareas completadas.
- Cambios de mes y año.
- Diferencias de zona horaria.

Los criterios detallados están en [Arquitectura técnica](ARQUITECTURA.md).

## 9. Servicio de correo: Gmail SMTP

### 9.1. Proveedor vigente

El envío activo de resúmenes utiliza Gmail SMTP mediante Nodemailer.

El servidor se encarga de procesar las solicitudes.

Las credenciales SMTP no deben incluirse en componentes React ni en variables `VITE_*`.

### 9.2. Endpoint protegido

```http
POST /api/send-summary-tasks
Authorization: Bearer <FIREBASE_ID_TOKEN>
```

La API debe verificar el token mediante Firebase Admin SDK, incluyendo la comprobación de revocación.

También debe validar el estado de la cuenta y el correo electrónico.

### 9.3. Destinatario autorizado

El correo destinatario se obtiene de la cuenta autenticada.

No se debe aceptar una dirección proporcionada arbitrariamente por el cliente para enviar resúmenes de información privada.

### 9.4. Consulta de datos

La API consulta las tareas correspondientes al UID verificado.

No debe procesar rutas de otros usuarios suministradas desde la petición.

### 9.5. Contenido del mensaje

El resumen incluye cantidades y detalles de tareas.

El contenido HTML debe construirse de forma segura y evitar interpretar datos de usuario como código HTML.

Las pruebas deben cubrir contenido válido e inválido.

### 9.6. Resultado SMTP

La respuesta debe diferenciar:

- Solicitud aceptada por el proveedor.
- Solicitud rechazada.
- Error de configuración.
- Fallo de conexión.
- Modo de prueba sin envío real.

No debe confundirse la aceptación SMTP con la confirmación de entrega final.

### 9.7. Frecuencia de solicitudes

MateCode eliminó el límite propio anterior de un envío cada diez minutos.

No debe reintroducirse esta restricción como efecto secundario de una modificación no relacionada.

Los límites y políticas de Gmail continúan vigentes.

### 9.8. Seguridad de las credenciales

Las variables privadas relevantes son:

- `EMAIL_DELIVERY_MODE`
- `GMAIL_SMTP_USER`
- `GMAIL_SMTP_APP_PASSWORD`
- `FIREBASE_SERVICE_ACCOUNT_JSON`

Nunca deben publicarse sus valores reales.

Las contraseñas de aplicación deben administrarse como secretos del servidor.

## 10. Integración histórica de AWS

El proyecto utilizó anteriormente Amazon SES con credenciales temporales OIDC y un rol de AWS.

La integración evitaba almacenar claves de acceso AWS estáticas en Vercel.

Posteriormente se migró a Gmail SMTP.

Por tanto:

- El servicio Gmail representa el comportamiento vigente.
- SES/OIDC representa una implementación anterior.
- Las variables AWS no deben confundirse con las de Gmail.
- Los controles de autorización de Firebase continúan siendo necesarios.
- La reactivación de SES requeriría una decisión y validación independientes.

La presencia de archivos históricos no implica que deban ejecutarse en producción.

## 11. Experiencia de usuario y consistencia visual

MateCode utiliza una identidad visual con tonos fucsia, contrastes definidos y bordes neón.

La experiencia de usuario debe mantenerse coherente en:

- Inicio.
- Acerca de.
- Ayuda.
- Contacto.
- Inicio de sesión.
- Registro.
- Recuperación de contraseña.
- Panel principal.
- Mis tareas.
- Mi perfil.
- Configuración.

### Temas visuales

Las modificaciones deben revisarse tanto en modo oscuro como en modo claro.

No debe corregirse una pantalla comprometiendo la legibilidad de la otra.

### Formularios

Se deben preservar:

- Etiquetas accesibles.
- Campos con dimensiones apropiadas.
- Separación entre elementos.
- Mensajes de error visibles.
- Estados de envío y carga.
- Botones diferenciados.
- Navegación mediante teclado.

### Interacciones

Los modales de confirmación deben ser coherentes con el tema visual y accesibles.

No se recomienda introducir diálogos nativos cuando la aplicación ya dispone de una solución propia adecuada.

### Responsive y accesibilidad

Los cambios visuales deben considerar:

- Tamaños de pantalla distintos.
- Contraste de textos.
- Indicadores de foco.
- Navegación por teclado.
- Lectura de mensajes.
- Movimiento reducido.

El efecto neón es un recurso estético, no un sustituto de la accesibilidad.

## 12. Resultados técnicos de referencia

### Validaciones recientes

En la última comprobación registrada del proyecto:

| Verificación | Resultado |
| --- | --- |
| Pruebas de aplicación | 349/349 aprobadas |
| Archivos de prueba | 31/31 aprobados |
| ESLint | Correcto |
| Compilación | Correcta |
| Auditoría npm | 0 vulnerabilidades reportadas |

### Validación histórica de reglas

En una ejecución anterior:

| Verificación | Resultado |
| --- | --- |
| Pruebas de reglas Firestore | 52/52 aprobadas |
| Conjuntos | 3 |
| Referencia | Octubre de 2026 |

Estas ejecuciones deben mantenerse diferenciadas.

No se debe afirmar que las pruebas de reglas se repitieron en diciembre si no existe evidencia de una nueva ejecución.

Tampoco debe declararse un estado `CI passing` sin confirmar que GitHub Actions u otro sistema de integración continua ejecutó correctamente un workflow.

Los resultados están resumidos en el [README principal](../README.md#11-pruebas-y-calidad-del-código).

## 13. Formato recomendado para solicitar cambios

Para facilitar el trabajo con IA, utilizar:

```text
Proyecto:
MateCode SPA

Objetivo:
[Funcionalidad o error que se desea resolver]

Comportamiento actual:
[Qué ocurre actualmente]

Comportamiento esperado:
[Qué debería ocurrir]

Archivos relacionados:
[Rutas conocidas, si existen]

Restricciones:
[Funciones o datos que no deben alterarse]

Criterios de aceptación:
[Cómo comprobar que el cambio funciona]

Forma de entrega:
[Archivos completos en el chat]

Validaciones:
[Pruebas que deben ejecutarse]
```

Cuando una solicitud no incluya todos los datos, la IA puede utilizar las convenciones y los contratos comprobados del proyecto.

Sin embargo, antes de una operación irreversible o que implique permisos, datos personales, credenciales o costes, debe existir autorización suficiente.

## 14. Criterios de aceptación de una modificación

Una modificación se considera lista para revisión cuando:

1. Cumple el objetivo solicitado.
2. Conserva las funcionalidades que no debían alterarse.
3. Respeta la arquitectura existente.
4. No introduce exposición de secretos.
5. Mantiene la autorización por UID.
6. Tiene pruebas pertinentes ejecutadas.
7. No oculta errores funcionales.
8. Presenta un diff comprensible.
9. Actualiza la documentación cuando corresponde.
10. No incorpora dependencias innecesarias.
11. Se ha revisado visualmente si modifica interfaces.
12. Informa claramente los resultados y las limitaciones.

La aprobación final corresponde al responsable del proyecto.

## 15. Publicación y control de versiones

El repositorio oficial es:

https://github.com/mllopezc-cmd/API_4_MateCode_SPA

La rama principal de trabajo es:

```text
main
```

El flujo utilizado durante el desarrollo de MateCode prioriza:

- Cambios focalizados.
- Revisión de archivos completos.
- Validaciones antes de publicar.
- Commits con objetivos identificables.
- Publicación controlada.
- Verificación posterior.

No deben crearse ramas o solicitudes de integración adicionales cuando el responsable haya establecido un flujo directo sobre `main`.

Las acciones de Git deben ejecutarse únicamente cuando estén autorizadas.

## 16. Mantenimiento de la documentación

La documentación de MateCode consta de tres referencias principales.

### README principal

[README.md](../README.md)

Contiene:

- Presentación del proyecto.
- Acceso a producción.
- Funcionalidades implementadas.
- Tecnologías utilizadas.
- Instalación y configuración.
- Arquitectura general.
- Flujo de correo.
- Validaciones técnicas.

### Arquitectura técnica

[ARQUITECTURA.md](ARQUITECTURA.md)

Contiene:

- Organización de módulos.
- Navegación.
- Autenticación.
- Persistencia.
- Modelo de tareas.
- Procesamiento de correo.
- Seguridad.
- Criterios de mantenimiento.

### Guía de trabajo con IA

Este documento define las normas para proponer, implementar, validar y publicar modificaciones.

Los tres documentos deben conservar enlaces relativos correctos entre sí.

Cuando un cambio afecte a más de una referencia, debe revisarse la coherencia documental antes de publicar.

## 17. Cierre y responsabilidad

MateCode SPA ha completado las mejoras principales de autenticación, tareas, experiencia de usuario, resúmenes por correo y documentación.

Las modificaciones futuras deben seguir el mismo criterio de mantenimiento:

**Cambios justificados, alcance controlado, seguridad preservada y resultados verificables.**

El uso de inteligencia artificial debe facilitar la comprensión y la calidad técnica del proyecto, no reemplazar la revisión del responsable.

---

## Enlaces relacionados

| Recurso | Acceso |
| --- | --- |
| README principal | [← Regresar al README](../README.md) |
| Arquitectura técnica | [Consultar arquitectura](ARQUITECTURA.md) |
| Aplicación publicada | [Abrir MateCode SPA](https://api-4-mate-code-spa.vercel.app/) |
| Repositorio oficial | [Ver en GitHub](https://github.com/mllopezc-cmd/API_4_MateCode_SPA) |

---

**MateCode SPA — Guía de colaboración y mantenimiento con IA**

Documentación alineada con las funcionalidades y validaciones registradas hasta diciembre de 2026.

[← Volver al README principal](../README.md) · [Consultar arquitectura técnica](ARQUITECTURA.md)
