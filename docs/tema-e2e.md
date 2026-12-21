---
title: Pruebas e2e
---

# Pruebas e2e con Playwright

Una prueba e2e (de punta a punta) abre un navegador de verdad, usa la app como una persona y revisa lo que ve.

## Por qué hacen falta

Las pruebas unitarias revisan piezas sueltas. En nuestra tienda hay dos microfrontends que se hablan por un evento. Cada uno puede estar bien y aun así no hablarse.

| Caso | Unitarias | e2e |
|---|---|---|
| `total()` suma mal | Lo ven | Lo ven |
| El catálogo y el carrito no se conectan | No lo ven | Lo ven |
| El shell no carga un microfrontend | No lo ven | Lo ven |

## Cómo se ve una prueba

| Paso | En `tienda.spec.js` |
|---|---|
| Abrir la página | `page.goto('/')` |
| Hacer clic | `getByRole('button', { name: 'Agregar' })` |
| Revisar | `expect(getByTestId('cart-total')).toHaveText('$250.00')` |

## Buenas prácticas

- Busca elementos por rol o por texto, como lo ve un usuario. Evita clases de CSS.
- Usa `data-testid` solo cuando no haya otra forma.
- No pongas esperas fijas. Playwright espera solo hasta que el elemento aparece.
- Pocas pruebas e2e, de los caminos más importantes.

## En el pipeline

| Paso | Por qué |
|---|---|
| `npm run build` antes | La prueba usa la carpeta `dist` |
| `npx playwright install --with-deps chromium` | La máquina limpia no trae navegador |
| Subir `playwright-report` si falla | Para ver qué pasó |

## Otras herramientas (la competencia)

Playwright no es la única opción. En el curso lo usamos porque es rápido de instalar y corre bien en el pipeline, pero en tu trabajo puedes encontrar otras.

| Herramienta | Idea principal | Cuándo se suele elegir |
|---|---|---|
| [Playwright](https://playwright.dev) | Controla Chromium, Firefox y WebKit. Espera solo a los elementos | Proyectos nuevos y pipelines |
| [Cypress](https://www.cypress.io) | Corre dentro del navegador. Muy buena experiencia para depurar | Equipos front end que quieren ver cada paso |
| [Selenium](https://www.selenium.dev) | El más antiguo y extendido. Funciona con muchos lenguajes | Empresas con pruebas ya hechas o equipos que no usan JavaScript |
| [WebdriverIO](https://webdriver.io) | Para Node.js, sobre el estándar WebDriver | Quienes quieren el estándar con herramientas modernas |
| [TestCafe](https://testcafe.io) | Para Node.js, sin controladores del navegador | Instalación sencilla |

Cómo elegir:

- Mira qué ya usa tu equipo. Cambiar de herramienta sin motivo cuesta más que ayuda.
- Revisa qué navegadores necesitas probar.
- Revisa el lenguaje del equipo.
- Prueba la herramienta con un caso real antes de decidir.

Lo que aprendes aquí sirve en cualquiera: probar como un usuario, buscar por rol o texto y no usar esperas fijas.

## Errores comunes

| Síntoma | Causa probable |
|---|---|
| `Executable doesn't exist` | Falta instalar el navegador |
| Falla solo en CI | Tiempos distintos o falta el build |
| El servidor no arranca | El puerto 4173 está ocupado |

## Cómo explicarlo

Pide al alumno que haga la prueba a mano: abrir, clic, mirar el total. Luego dile que Playwright hace eso, en cada PR.

## Ejercicio

[05 · e2e](ejercicio-05-e2e.html)

## Para saber más

- [Playwright: empezar](https://playwright.dev/docs/intro)
- [Playwright en CI](https://playwright.dev/docs/ci-intro)

[← Sesión 2](sesion-2.html)
