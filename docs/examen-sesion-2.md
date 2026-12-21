---
title: Evaluación final (sesión 2)
---

# Evaluación final (sesión 2)

Se aplica al final de la sesión 2, después de ver prod y rollback. Dura unos 25 minutos. No hay ejercicios prácticos.

| Parte | Preguntas | Tiempo | Puntos |
|---|---|---|---|
| Opción múltiple | 10 | 10 min | 1 cada una |
| Abiertas | 3 | 15 min | 5 cada una |

<a class="btn" href="https://docs.google.com/forms/d/e/1FAIpQLSe9CMyJhkTKRXRbTN4BK0QAP7CvzX-j5I-KvOr9azbICXAnUw/viewform">Contestar en el formulario de Google</a>

Abajo están las mismas preguntas, por si quieres leerlas o imprimirlas.

Reglas: sin buscar en internet. Puedes pedirle a una IA que te explique **después** del examen, no durante.

## Parte 1 · Opción múltiple

Elige una sola respuesta.

### 1. ¿Qué hace `terraform plan`?

- A) Crea los recursos en AWS.
- B) Borra los recursos que ya no se usan.
- C) Muestra qué cambiaría, sin hacer ningún cambio.
- D) Sube el estado a GitHub.

### 2. Alguien cambió a mano un bucket en la consola de AWS y ahora ya no coincide con el código de Terraform. ¿Cómo se llama esto?

- A) Drift.
- B) Conflicto.
- C) Rollback.
- D) Workspace.

### 3. ¿Por qué no se sube a git el archivo de estado de Terraform (`terraform.tfstate`)?

- A) Porque pesa demasiado para GitHub.
- B) Porque Terraform lo regenera siempre igual.
- C) Porque solo sirve en Windows.
- D) Porque puede contener datos sensibles y, en equipo, debe guardarse en un lugar compartido y protegido.

### 4. Las pruebas unitarias pasan, pero al hacer clic en **Agregar** el carrito no suma. ¿Qué tipo de prueba lo habría detectado?

- A) Lint.
- B) e2e.
- C) Una prueba de `formatPrice`.
- D) Ninguna, ese error no se puede probar.

### 5. ¿Cuál es una buena práctica al escribir pruebas e2e?

- A) Poner esperas fijas de 10 segundos entre cada paso.
- B) Buscar elementos por su clase de CSS.
- C) Buscar elementos por rol o texto visible, como lo haría un usuario.
- D) Probar absolutamente todo con e2e y quitar las unitarias.

### 6. ¿Cuál es la principal ventaja de OIDC frente a guardar una llave de AWS como secreto en GitHub?

- A) No hay una llave permanente que se pueda robar: el pase dura minutos y solo vale para tu repo y ambiente.
- B) Es más rápido subir archivos a S3.
- C) Permite saltarse la aprobación de producción.
- D) Elimina la necesidad de tener roles en AWS.

### 7. Tu deploy falla con `Not authorized to perform sts:AssumeRoleWithWebIdentity`. ¿Cuál es la causa más probable?

- A) El bucket está vacío.
- B) CloudFront tiene la caché llena.
- C) Falta instalar Node en el runner.
- D) El `sub` de la trust policy no coincide con tu repositorio o con el ambiente.

### 8. En el curso, dev se publica solo con cada merge y prod espera la aprobación de una persona. ¿Cómo se llaman?

- A) Dev es entrega continua y prod es despliegue continuo.
- B) Dev es despliegue continuo (continuous deployment) y prod es entrega continua (continuous delivery).
- C) Los dos son despliegue continuo.
- D) Ninguno es continuo, porque prod necesita aprobación.

### 9. Detectas un error grave en producción justo después de publicar. ¿Qué haces primero?

- A) Editas el código en prod a mano, directo en el bucket.
- B) Borras el ambiente y lo creas otra vez.
- C) Vuelves a publicar el último commit que funcionaba y después investigas con calma en un PR.
- D) Esperas a que los usuarios avisen.

### 10. En una empresa grande o regulada (banca, gobierno, salud), ¿qué es lo más común?

- A) Tener al menos tres ambientes (por ejemplo dev, staging y prod; a veces también test y QA), con más control mientras más cerca de prod.
- B) Tener solo dev y prod, igual que en el curso.
- C) Probar directamente en prod con pocos usuarios.
- D) Usar un solo ambiente compartido por todos los equipos.

## Parte 2 · Preguntas abiertas

Responde con tus palabras. No hay una sola respuesta correcta: se evalúa tu razonamiento. Escribe entre 5 y 10 líneas por pregunta.

### 11. Seguridad en la entrega

Explica a una persona de front end **por qué usamos OIDC** y no una llave de AWS guardada como secreto. Menciona qué riesgo evita, qué pasaría si la llave se filtrara y qué otras dos prácticas aplicarías para proteger el deploy a producción.

### 12. Diseña el flujo para una institución regulada

Una institución financiera te pide un flujo de entrega para su sitio web. Propón **cuántos ambientes** tendría, **qué pruebas y aprobaciones** habría antes de producción, en cuáles ambientes usarías despliegue continuo y en cuáles entrega continua, y **cómo harías el rollback**. Justifica tus decisiones.

### 13. IA en pipelines e infraestructura

Cada vez más equipos usan IA para escribir pipelines y código de Terraform, y algunos prueban agentes que ejecutan cambios por sí solos. ¿Cómo usarías la IA en este trabajo **sin poner en riesgo producción**? ¿Qué revisarías siempre tú? ¿Cómo ves esto dentro de 3 a 5 años y qué habilidades te conviene reforzar?

---

Al terminar, entrega tus respuestas. Las revisamos juntos antes de cerrar.

[← Sesión 2](sesion-2.html)
