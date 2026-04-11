import { ReactNode } from "react";

export interface DataColumn<T> {
  key: keyof T;
  header: string;
  render?: (value: unknown, row: T) => ReactNode;
}

interface DataTableProps<T extends { id: string }> {
  data: T[];
  columns: DataColumn<T>[];
  onEditRow?: (row: T) => void;
}

function renderValue(value: unknown): ReactNode {
  if (value === null || value === undefined) {
    return "-";
  }
  if (typeof value === "object") {
    return JSON.stringify(value);
  }
  return String(value);
}

export function DataTable<T extends { id: string }>({
  data,
  columns,
  onEditRow
}: DataTableProps<T>): JSX.Element {
  return (
    <table className="table">
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={String(column.key)}>{column.header}</th>
          ))}
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.id}>
            {columns.map((column) => {
              const value = row[column.key];
              return (
                <td key={String(column.key)}>
                  {column.render ? column.render(value, row) : renderValue(value)}
                </td>
              );
            })}
            <td>
              {onEditRow ? (
                <button type="button" onClick={() => onEditRow(row)}>
                  Editar
                </button>
              ) : null}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
