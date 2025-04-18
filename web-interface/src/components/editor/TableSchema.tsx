"use client";

import { getDatabaseSchema } from "@/actions";
import { TableSchemaType, useDatabaseSchema } from "@/store/schemaStore";
import { ReactNode, useEffect } from "react";

export function TableSchema() {
  const tables = useDatabaseSchema((state) => state.tables);
  const setTables = useDatabaseSchema((state) => state.setTables);
  const loaded = useDatabaseSchema((state) => state.loaded);
  const setLoaded = useDatabaseSchema((state) => state.setLoaded);

  useEffect(() => {
    if (loaded) return;

    getDatabaseSchema().then((data) => {
      if (!data) {
        console.log("Something went wrong or No table found");
        return;
      }
      setTables(data);
      setLoaded();
    });
  }, [loaded, setLoaded, setTables]);

  return (
    <div className="w-full h-auto space-y-2 ">
      {tables.map((table, idx) => (
        <SchemaView key={idx} table={table} />
      ))}
    </div>
  );
}

function SchemaView({ table }: { table: TableSchemaType }) {
  return (
    <div className="p-2 border rounded-md overflow-auto">
      <h4 className="text-xl font-bold text-center border-b p-2">
        {table.name}
      </h4>
      <table className="border rounded-md">
        <thead>
          <tr className="border">
            {table.fields.map((field, idx) => (
              <th
                key={idx}
                className="w-full px-2 text-center border-r last:border-r-0 hover:bg-gray-900 transition duration-100"
              >
                {field.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, idx) => (
            <tr key={idx} className="hover:bg-gray-800 transition duration-300">
              {table.fields.map((field, idx) => (
                <td
                  key={idx}
                  className="w-full px-2 text-start border-r last:border-r-0 border-b last:border-b-0 border-dotted border-gray-700 hover:bg-gray-900 transition duration-100"
                >
                  {(row[field.name] as ReactNode) || "---"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
