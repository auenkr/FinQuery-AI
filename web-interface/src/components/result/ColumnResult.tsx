import { useQueryResultStore } from "@/store/resultStore";

export function ColumnResult() {
  const fields = useQueryResultStore((state) => state.fields);
  return (
    <tr className="rounded-2xl">
      {fields.map((each, idx) => {
        return (
          <th
            key={idx}
            className="border-r-2 last:border-r-0 p-2 rounded-2xl overflow-auto hover:bg-gray-900 transition duration-300"
          >
            {each.name}
          </th>
        );
      })}
    </tr>
  );
}
