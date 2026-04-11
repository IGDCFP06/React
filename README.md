# react

Repositorio independiente para la Práctica 4 (Módulo 3).

## Estructura base

```text
react/
  src/
  docs/
  package.json
  README.md
```

## Objetivo

- Crear proyecto React + TypeScript con Vite (`react-ts`).
- Implementar componente genérico `DataTable<T>`.
- Aplicar `Partial<T>` para edición de filas.
- Integrar librería de fechas con tipado estricto.
- Validar con `npx tsc --noEmit`.
- Documentar en `docs/arquitectura-final.md`.

## Inicialización recomendada

```bash
npm create vite@latest . -- --template react-ts
npm install
npm run dev
npx tsc --noEmit
```

