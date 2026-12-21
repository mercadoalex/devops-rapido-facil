---
title: Evaluación de la sesión 1
---

# Evaluación de la sesión 1

Se aplica a mitad de la sesión, antes del descanso. Dura unos 25 minutos. No hay ejercicios prácticos: esos vienen después.

| Parte | Preguntas | Tiempo | Puntos |
|---|---|---|---|
| Opción múltiple | 10 | 10 min | 1 cada una |
| Abiertas | 3 | 15 min | 5 cada una |

<a class="btn" href="https://docs.google.com/forms/d/e/1FAIpQLScrLVJo1Gd8thy7C08vqV7yEEv6AYD0N63Np_chdqRmLRa_Xw/viewform">Contestar en el formulario de Google</a>

Abajo están las mismas preguntas, por si quieres leerlas o imprimirlas.

Reglas: sin buscar en internet. Puedes pedirle a una IA que te explique **después** del examen, no durante.

## Parte 1 · Opción múltiple

Elige una sola respuesta.

### 1. ¿Qué describe mejor un pipeline?

- A) El servidor donde vive la aplicación.
- B) La cadena de pasos automáticos que lleva un cambio desde el código hasta producción.
- C) Una herramienta para escribir código más rápido.
- D) La base de datos donde se guardan las versiones.

### 2. ¿Cuál es la diferencia entre entrega continua y despliegue continuo?

- A) Ninguna, son lo mismo con otro nombre.
- B) La entrega continua solo funciona en dev y el despliegue solo en prod.
- C) En la entrega continua se publica solo; en el despliegue continuo una persona decide.
- D) En la entrega continua el cambio queda listo y una persona decide publicar; en el despliegue continuo se publica solo.

### 3. Vas a trabajar en una función nueva y no quieres afectar `main` mientras tanto. ¿Qué haces primero?

- A) Crear una rama nueva.
- B) Hacer commit directo en `main` y avisar al equipo.
- C) Clonar el repositorio otra vez en otra carpeta.
- D) Pedir permiso en AWS.

### 4. ¿Cuál es el mayor valor de un Pull Request dentro de DevOps?

- A) Guarda una copia de seguridad del proyecto.
- B) Sube los archivos directamente a AWS.
- C) Es el punto donde otra persona revisa el cambio y donde corren las pruebas automáticas antes de entrar a `main`.
- D) Reemplaza a Git.

### 5. Dos personas cambiaron la misma línea de un archivo y GitHub no puede unir los cambios solo. ¿Cómo se llama esta situación?

- A) Rollback.
- B) Conflicto.
- C) Drift.
- D) Build roto.

### 6. ¿Por qué el bucket de S3 es privado y se entrega con CloudFront usando OAC?

- A) Porque un bucket público no puede guardar archivos `.js`.
- B) Porque CloudFront no puede leer buckets públicos.
- C) Para ahorrar espacio de almacenamiento.
- D) Para que solo CloudFront pueda leer los archivos y los usuarios entren por HTTPS a través de la distribución.

### 7. Subiste una versión nueva al bucket, pero los usuarios siguen viendo la anterior. ¿Cuál es la causa más probable?

- A) CloudFront guarda copias en caché y falta invalidarlas.
- B) S3 no guarda archivos nuevos.
- C) Los usuarios están en otra región.
- D) El repositorio de Git está desactualizado.

### 8. ¿Para qué sirve IAM en AWS?

- A) Para guardar archivos estáticos.
- B) Para repartir el tráfico entre regiones.
- C) Para construir la aplicación.
- D) Para controlar quién puede hacer qué en la cuenta.

### 9. En un ciclo DevOps, ¿cuándo conviene encontrar una vulnerabilidad?

- A) Solo en producción, con una auditoría anual.
- B) Lo más temprano posible, al escribir y revisar el código, antes de llegar a producción.
- C) Después de un incidente, para tener un caso real.
- D) Da igual cuándo, el costo de arreglarla es el mismo.

### 10. Un asistente de IA te propone una policy de IAM con `"Action": "*"` y `"Resource": "*"` para que "todo funcione". ¿Qué haces?

- A) La aplicas tal cual: la IA sabe más que tú.
- B) La aplicas en prod, porque en dev ya funcionó.
- C) La lees, aplicas mínimo privilegio y le pides a la IA que la restrinja a lo necesario antes de usarla.
- D) La guardas en el repositorio para que otros la usen.

## Parte 2 · Preguntas abiertas

Responde con tus palabras. No hay una sola respuesta correcta: se evalúa tu razonamiento. Escribe entre 5 y 10 líneas por pregunta.

### 11. Seguridad en el ciclo

¿En qué partes del ciclo DevOps / SDLC aplicarías seguridad? Menciona al menos **tres etapas** y, en cada una, **una práctica concreta**. Explica por qué no basta con revisar la seguridad solo al final.

### 12. La IA en el desarrollo y la entrega de software

¿Cómo ha cambiado la IA la forma en que las empresas y las instituciones desarrollan y entregan software? Da ejemplos de qué se hace distinto hoy, qué ventajas ves y qué riesgos nuevos aparecen.

### 13. Panorama a 3 a 5 años

¿Cómo ves el panorama de la IA en el desarrollo y la entrega de software dentro de 3 a 5 años? ¿Qué crees que hará una persona de desarrollo o DevOps y qué hará la IA? ¿Qué habilidades te conviene reforzar desde hoy?

---

Al terminar, entrega tus respuestas. Después del descanso se revisan juntos y se usan para decidir qué temas reforzar en la segunda mitad.

[← Sesión 1](sesion-1.html)
