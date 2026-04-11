export interface MatriculaActiva {
  tipo: "ACTIVA";
  asignaturas: string[];
}

export interface MatriculaSuspendida {
  tipo: "SUSPENDIDA";
  motivo: string;
}

export interface MatriculaFinalizada {
  tipo: "FINALIZADA";
  notaMedia: number;
}

export type EstadoMatricula = MatriculaActiva | MatriculaSuspendida | MatriculaFinalizada;

export function esEstadoMatricula(value: unknown): value is EstadoMatricula {
  if (typeof value !== "object" || value === null || !("tipo" in value)) {
    return false;
  }

  const tipo = (value as { tipo?: unknown }).tipo;

  if (tipo === "ACTIVA") {
    return Array.isArray((value as { asignaturas?: unknown }).asignaturas);
  }
  if (tipo === "SUSPENDIDA") {
    return typeof (value as { motivo?: unknown }).motivo === "string";
  }
  if (tipo === "FINALIZADA") {
    return typeof (value as { notaMedia?: unknown }).notaMedia === "number";
  }

  return false;
}

export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA":
      return `Activa con ${estado.asignaturas.length} asignaturas.`;
    case "SUSPENDIDA":
      return `Suspendida por ${estado.motivo}.`;
    case "FINALIZADA":
      return `Finalizada con media ${estado.notaMedia.toFixed(2)}.`;
    default: {
      const estadoNoControlado: never = estado;
      throw new Error(`Estado no controlado: ${JSON.stringify(estadoNoControlado)}`);
    }
  }
}
