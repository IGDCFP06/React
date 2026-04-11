# Arquitectura final (Modulo 3)

## 1) Genericos

El componente `DataTable<T>` encapsula una tabla reutilizable sin perder seguridad de tipos:

- `data` siempre es `T[]`;
- cada columna obliga a usar una clave valida de `T` (`keyof T`).

Impacto frente a JavaScript:

- elimina errores por claves inexistentes en runtime;
- evita duplicar componentes casi iguales para cada entidad.

## 2) Uniones discriminadas

`EstadoMatricula` modela estados mutuamente excluyentes:

- `ACTIVA`
- `SUSPENDIDA`
- `FINALIZADA`

La funcion `generarReporte` trabaja sobre esa union y solo permite propiedades validas en cada rama.

## 3) Exhaustiveness checking con never

En el `default` del `switch` se fuerza:

```ts
const estadoNoControlado: never = estado;
```

Si se agrega un nuevo estado y no se implementa su rama, TypeScript marca error en compilacion.

## 4) Utility Types

El formulario de edicion usa `Partial<RegistroEstudiante>` como estado temporal:

- permite editar campos incompletos sin inventar valores por defecto;
- reduce ruido y previene objetos "medio validos" escritos a mano.

## 5) Libreria externa con tipos estrictos

Se integra `luxon` en `diferenciaEnDias(inicio, fin): number`.

- entradas: `Date | string`
- salida: `number`

Esto evita parseos ambiguos de fecha y mejora trazabilidad de errores.

## 6) Reduccion de riesgo runtime

Con este enfoque, los errores que en JavaScript aparecerian en ejecucion (claves incorrectas, estados imposibles, parseo de fechas dudoso, objetos incompletos) pasan a ser errores de compilacion detectados antes de desplegar.
