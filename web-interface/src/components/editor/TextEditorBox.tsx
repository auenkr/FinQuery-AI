import { mainPageData } from "@/config/staticData";
import { useCurrentQueryStore } from "@/store";
import { useQueryResultStore } from "@/store/resultStore";
import { Send } from "lucide-react";
import { useCallback, useEffect } from "react";

export function TextEditorBox() {
  const setFields = useQueryResultStore((state) => state.setFields);
  const setRows = useQueryResultStore((state) => state.setRows);
  const setErrorMsg = useQueryResultStore((state) => state.setErrorMsg);
  const query = useCurrentQueryStore((state) => state.query);
  const setQuery = useCurrentQueryStore((state) => state.setQuery);
  const runQuery = useCurrentQueryStore((state) => state.runQuery);

  const runSqlQuery = useCallback(
    async (sqlQuery: string) => {
      setQuery(sqlQuery);

      const response = await runQuery();
      const result = JSON.parse(response || "{}");

      if (Object.keys(result).length === 0) {
        console.log("Change Query");
        return;
      }

      if (result.type === "error") {
        console.log("Error Occur while executing, Check Sql Query");
        console.log(result.msg);
        setErrorMsg(result.msg);
        return;
      }

      console.log("Query Result: ", result);

      setFields(result.fields || []);
      setRows(result.rows || []);
      setErrorMsg(null);
    },
    [runQuery, setFields, setQuery, setRows, setErrorMsg]
  );

  useEffect(() => {
    async function handleKeyPress(event: KeyboardEvent) {
      if (event.key === "Enter" && event.ctrlKey) {
        const sqlQuery = query.trim();
        console.log("Send Sql data", sqlQuery);
        await runSqlQuery(sqlQuery);
      }
    }
    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [query, runSqlQuery]);

  return (
    <div className="p-3 flex relative">
      <textarea
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
        }}
        placeholder={mainPageData.editor.placeholder}
        className="p-2 text-lg font-semibold w-full h-[30vh] overflow-auto bg-gray-900 text-gray-100 placeholder-gray-500 rounded-lg pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
      ></textarea>
      <button
        title="Send Sql Query"
        onClick={async () => {
          const sqlQuery = query.trim();
          if (!sqlQuery) {
            console.log("Write sql Query");
            return;
          }
          await runSqlQuery(sqlQuery);
        }}
        className="absolute right-5 bottom-4 p-2 text-gray-400 hover:text-white transition-colors"
      >
        <Send size={30} />
      </button>
    </div>
  );
}
