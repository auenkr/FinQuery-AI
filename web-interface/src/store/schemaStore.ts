import { create } from "zustand";
import { FieldType, RowType } from "./resultStore";

export interface TableSchemaType {
  name: string;
  fields: FieldType[];
  rows: RowType[];
}

interface SchemaStoreType {
  tables: TableSchemaType[],
  loaded: boolean,
  setTables: (tables: TableSchemaType[]) => void,
  setLoaded: () => void
}

export const useDatabaseSchema = create<SchemaStoreType>()((set) => ({
  tables: [],
  loaded: false,
  setTables: (state) => set({
    tables: state
  }),
  setLoaded: () => set({
    loaded: true
  })
}))
