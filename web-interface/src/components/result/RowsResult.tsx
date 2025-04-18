import { ROWS_LIMIT } from "@/config/index";
import { useQueryResultStore } from "@/store/resultStore";
import { useMemo } from "react";

export function RowResult({ currentPage }: { currentPage: number }) {
  const rows = useQueryResultStore((state) => state.rows);
  const activeRows = useMemo(() => {
    return rows.slice(currentPage * ROWS_LIMIT, (currentPage + 1) * ROWS_LIMIT);
  }, [currentPage, rows]);

  return (
    <>
      {activeRows.map((row, rowIdx) => (
        <tr
          key={rowIdx}
          className="border-b-2 border-gray-700 border-dotted hover:bg-gray-800 transition duration-300"
        >
          {Object.entries(row).map(([key, value], colIdx) => (
            <td
              key={colIdx + key}
              className="border-r-2 last:border-r-0 text-sm p-1 max-w-xl overflow-auto text-nowrap hover:bg-gray-900 transition duration-300"
            >
              {Array.isArray(value) ? (
                <div className="flex flex-col">
                  {value.map((item, i) => (
                    <p key={i}>{item}</p>
                  ))}
                </div>
              ) : (
                String(value)
              )}
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

