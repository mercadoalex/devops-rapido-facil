---
title: AWS base
---

# AWS base: S3 y CloudFront

Tu app front son archivos estáticos (`index.html`, `.js`). Para publicarlos solo necesitas un lugar donde guardarlos y una forma rápida de entregarlos.

## Las piezas

| Pieza | Qué es | Imagen simple |
|---|---|---|
| S3 (bucket) | Un disco en la nube para archivos | La bodega |
| CloudFront | Una red que entrega los archivos rápido y con HTTPS | El repartidor con sucursales |
| OAC | Permiso para que **solo CloudFront** lea el bucket | La llave que solo tiene el repartidor |
| IAM | Quién puede hacer qué en AWS | El control de accesos |
| Región | Dónde viven tus recursos (usamos us-east-1) | La ciudad de la bodega |

## Cómo viaja una visita

| Paso | Qué pasa |
|---|---|
| 1 | El usuario abre `xxxx.cloudfront.net` |
| 2 | CloudFront revisa si ya tiene una copia. Si la tiene, responde |
| 3 | Si no, pide el archivo al bucket con su llave (OAC) |
| 4 | El bucket responde y CloudFront guarda copia |

## Por qué el bucket es privado

Un bucket público deja que cualquiera lea (y a veces escriba) tus archivos. Con OAC solo entra CloudFront. Es la configuración segura por defecto.

## Errores comunes

| Síntoma | Causa probable |
|---|---|
| `403 AccessDenied` | La bucket policy no tiene la distribución correcta |
| Veo la versión vieja | CloudFront guarda copias. Hay que invalidar con `/*` |
| Pantalla en blanco | Falta `index.html` como Default root object |
| El nombre del bucket ya existe | Los nombres son únicos en todo el mundo. Agrega tu nombre |

## Costos

Para este curso cuesta centavos. Aun así, crea un presupuesto con alerta y borra todo al final (ejercicio 08).

## Cómo explicarlo

Pregunta: "¿Por qué no abrir el bucket al público?". Deja que el alumno responda. Luego muestra el 403 al intentar abrir el bucket directo y el sitio funcionando por CloudFront.

## Ejercicio

[02 · AWS a mano](https://github.com/mercadoalex/devops-rapido-facil/blob/main/ejercicios/02-aws-a-mano.md)

## Para saber más

- [Restringir acceso a S3 con OAC](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)
- [Qué es IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html)

[← Sesión 1](sesion-1.html)
