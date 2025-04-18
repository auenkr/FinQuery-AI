"use client";
import { ActiveTabType, useActiveNavbarStore } from "@/store";
import { useQueryResultStore } from "@/store/resultStore";
import { RowResult } from "./RowsResult";
import { ColumnResult } from "./ColumnResult";
import { mainPageData } from "@/config/staticData";
import { useState } from "react";
import { ROWS_LIMIT } from "@/config/index";

export function Result() {
  const activeTab = useActiveNavbarStore((state) => state.activeTab);
  const errorMsg = useQueryResultStore((state) => state.errorMsg);
  const rowsLength = useQueryResultStore((state) => state.rows.length)

  const maxLengthPage = rowsLength / ROWS_LIMIT;

  const [currentPage, setCurrentPage] = useState<number>(0);

  if (activeTab !== ActiveTabType.editor) return;

  return (
    <div className="text-xl text-center p-2 h-auto w-full border-2 rounded-2xl space-y-2">
      <div className="text-md lg:text-2xl font-bold p-2">
        {mainPageData.resultSection.title}
      </div>
      {errorMsg && (
        <div className="p-2 rounded-lg text-sm md:text-lg bg-red-500 lg:text-lg font-bold w-full">
          {errorMsg}
        </div>
      )}
      {errorMsg && <div className="text-md p-2">Previous query result</div>}
      <div>
        <div>Testing List View</div>
        <div className="flex justify-center items-center"></div>
      </div>
      <div className="max-h-[750px] overflow-auto rounded-sm">
        <table className="w-full border-2 rounded-lg overflow-auto">
          <thead className="border-b-2">
            <ColumnResult />
          </thead>
          <tbody>
            <RowResult currentPage={currentPage} />
          </tbody>
        </table>
      </div>
      <div className="w-full flex justify-between">
        <button
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage === 0}
          className="border-2 p-2 rounded-lg hover:bg-slate-800 hover:cursor-pointer disabled:cursor-not-allowed"
        >Prev</button>
        <button
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage + 1 > maxLengthPage}
          className="border-2 p-2 rounded-lg hover:bg-slate-800 hover:cursor-pointer disabled:cursor-not-allowed"
        >Next</button>
      </div>
    </div>
  );
}
