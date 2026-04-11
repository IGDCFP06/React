import { DateTime } from "luxon";

function normalizarFecha(entrada: Date | string): DateTime {
  if (entrada instanceof Date) {
    return DateTime.fromJSDate(entrada);
  }
  return DateTime.fromISO(entrada);
}

export function diferenciaEnDias(inicio: Date | string, fin: Date | string): number {
  const fechaInicio = normalizarFecha(inicio).startOf("day");
  const fechaFin = normalizarFecha(fin).startOf("day");

  return Math.trunc(fechaFin.diff(fechaInicio, "days").days);
}
