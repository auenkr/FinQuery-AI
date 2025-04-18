import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface FieldType {
  columnID: number;
  name: string;
  tableID: number;
  format: string;
  dataTypeID: number;
  dataTypeSize: number;
  dataTypeModifier: number;
}

export interface RowType {
  [key: string]: unknown[] | unknown;
}

interface QueryResultStoreType {
  fields: FieldType[],
  rows: RowType[],
  errorMsg: string | null,

  setFields: (fields: FieldType[]) => void,
  setRows: (rows: RowType[]) => void,
  setErrorMsg: (error: string | null) => void
}

export const useQueryResultStore = create<QueryResultStoreType>()(persist((set) => ({
  fields: [],
  rows: [],
  errorMsg: null,

  setFields: (state) => set({
    fields: state
  }),
  setRows: (state) => set({
    rows: state
  }),
  setErrorMsg: (state) => set({
    errorMsg: state
  })
}),
  {
    name: "query-result-storage"
  }
))
