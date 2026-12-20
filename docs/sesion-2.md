# Sesión 2 (4 h): pruebas e2e, dev y prod

| Hora | Bloque | Resultado |
|---|---|---|
| 0:00–0:30 | Repaso y dudas | CI verde |
| 0:30–1:15 | Pruebas e2e con Playwright | Un navegador prueba tu app |
| 1:15–2:15 | Acceso a AWS sin llaves (OIDC) y deploy a dev | Cada merge sube a dev |
| 2:15–2:30 | Descanso | |
| 2:30–3:30 | Deploy a prod con aprobación y rollback | Prod sube tras un clic de aprobar |
| 3:30–4:00 | Rompe y arregla | Sabes qué hacer si falla |

## Bloque 2: e2e

- Ejercicio: `ejercicios/05-e2e.md`

## Bloque 3: OIDC y dev

- OIDC = GitHub entra a AWS sin guardar llaves.
- Crea un rol de IAM que solo pueda escribir en tu bucket de dev.
- Copia `workflows-ejemplo/deploy-dev.yml`.
- Ejercicio: `ejercicios/06-deploy-dev.md`

## Bloque 4: prod

- En GitHub: Settings → Environments → crea `prod` y pon un revisor.
- Copia `workflows-ejemplo/deploy-prod.yml`.
- Rollback: vuelve a correr el workflow con un commit anterior.
- Ejercicio: `ejercicios/07-prod-rollback.md`

## Bloque 5: cierre

- Rompe algo a propósito. Mira el error. Arréglalo.
- Borra los recursos de AWS al terminar: `ejercicios/08-limpieza.md`
