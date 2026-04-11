import { useMemo, useState } from "react";
import { DataColumn, DataTable } from "./components/DataTable";
import { EstadoMatricula, esEstadoMatricula, generarReporte } from "./domain/matricula";
import { diferenciaEnDias } from "./utils/date-utils";

interface RegistroEstudiante {
  id: string;
  nombre: string;
  promedio: number;
  fechaUltimoAcceso: string;
  estadoMatricula: EstadoMatricula;
}

const datosIniciales: RegistroEstudiante[] = [
  {
    id: "est-001",
    nombre: "Nora Salvatierra",
    promedio: 8.6,
    fechaUltimoAcceso: "2026-04-09",
    estadoMatricula: { tipo: "ACTIVA", asignaturas: ["TS401", "RE302", "DB210"] }
  },
  {
    id: "est-002",
    nombre: "Sergio Roldan",
    promedio: 7.4,
    fechaUltimoAcceso: "2026-03-30",
    estadoMatricula: { tipo: "SUSPENDIDA", motivo: "DEUDA" }
  },
  {
    id: "est-003",
    nombre: "Camila Freire",
    promedio: 9.1,
    fechaUltimoAcceso: "2026-04-01",
    estadoMatricula: { tipo: "FINALIZADA", notaMedia: 8.95 }
  }
];

function App(): JSX.Element {
  const [registros, setRegistros] = useState<RegistroEstudiante[]>(datosIniciales);
  const [idEditando, setIdEditando] = useState<string | null>(null);
  const [borradorEdicion, setBorradorEdicion] = useState<Partial<RegistroEstudiante>>({});

  const columnas: DataColumn<RegistroEstudiante>[] = useMemo(
    () => [
      { key: "nombre", header: "Nombre" },
      {
        key: "promedio",
        header: "Promedio",
        render: (value) => Number(value).toFixed(2)
      },
      {
        key: "fechaUltimoAcceso",
        header: "Ultimo acceso",
        render: (value) => {
          const fecha = String(value);
          const dias = diferenciaEnDias(fecha, new Date());
          return `${fecha} (${dias} dias)`;
        }
      },
      {
        key: "estadoMatricula",
        header: "Estado",
        render: (value) => (esEstadoMatricula(value) ? generarReporte(value) : "Estado invalido")
      }
    ],
    []
  );

  const registroActual = registros.find((registro) => registro.id === idEditando) ?? null;

  function iniciarEdicion(row: RegistroEstudiante): void {
    setIdEditando(row.id);
    setBorradorEdicion({ nombre: row.nombre, promedio: row.promedio });
  }

  function actualizarBorrador(campo: "nombre" | "promedio", valor: string): void {
    setBorradorEdicion((previo) => ({
      ...previo,
      [campo]: campo === "promedio" ? Number(valor) : valor
    }));
  }

  function guardarEdicion(): void {
    if (!idEditando) {
      return;
    }

    setRegistros((previo) =>
      previo.map((registro) => (registro.id === idEditando ? { ...registro, ...borradorEdicion } : registro))
    );
    setIdEditando(null);
    setBorradorEdicion({});
  }

  function cancelarEdicion(): void {
    setIdEditando(null);
    setBorradorEdicion({});
  }

  return (
    <main className="container">
      <h1>Modulo 3 - React + TypeScript</h1>
      <p>Tabla generica con edicion parcial fuertemente tipada.</p>

      <DataTable data={registros} columns={columnas} onEditRow={iniciarEdicion} />

      {registroActual ? (
        <section className="editor">
          <h2>Editar registro</h2>
          <label>
            Nombre
            <input
              value={typeof borradorEdicion.nombre === "string" ? borradorEdicion.nombre : ""}
              onChange={(event) => actualizarBorrador("nombre", event.target.value)}
            />
          </label>
          <label>
            Promedio
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={typeof borradorEdicion.promedio === "number" ? borradorEdicion.promedio : ""}
              onChange={(event) => actualizarBorrador("promedio", event.target.value)}
            />
          </label>
          <div className="actions">
            <button type="button" onClick={guardarEdicion}>
              Guardar
            </button>
            <button type="button" onClick={cancelarEdicion}>
              Cancelar
            </button>
          </div>
        </section>
      ) : null}
    </main>
  );
}

export default App;
