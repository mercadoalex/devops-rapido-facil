# Sesión 1 (4 h): del código al primer pipeline

| Hora | Bloque | Resultado |
|---|---|---|
| 0:00–0:20 | Mapa del flujo | Entiendes cada paso |
| 0:20–1:00 | Git, ramas y PR | Un PR hecho por ti |
| 1:00–2:00 | AWS base | Un sitio en S3 + CloudFront, a mano |
| 2:00–2:15 | Descanso | |
| 2:15–3:15 | Primer pipeline | Build verde en cada PR |
| 3:15–4:00 | Lint y pruebas unitarias | El pipeline falla si hay error |

## Bloque 2: Git y PR

- Crea la rama `feature/mi-cambio`, haz un cambio, abre un PR.
- Ejercicio: [01-git-pr](https://github.com/mercadoalex/devops-rapido-facil/tree/main/ejercicios)

## Bloque 3: AWS base

- Crea un bucket S3 privado.
- Crea una distribución CloudFront con acceso al bucket (OAC).
- Sube tu carpeta `dist` a mano y abre el enlace.
- Ejercicio: `ejercicios/02-aws-a-mano.md`

## Bloque 4: Primer pipeline

- Copia `workflows-ejemplo/ci.yml` a `.github/workflows/ci.yml`.
- Abre un PR y mira la pestaña Actions.
- Ejercicio: `ejercicios/03-primer-pipeline.md`

## Bloque 5: Pruebas

- Agrega ESLint y Vitest. Escribe 2 pruebas.
- Rompe una a propósito. El PR debe ponerse rojo.
- Ejercicio: `ejercicios/04-pruebas.md`

## Tarea para la sesión 2

Deja el repo con CI verde.
