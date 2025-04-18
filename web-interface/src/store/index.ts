import { executeSqlCmd } from "@/actions";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export enum ActiveTabType {
  editor = "editor",
  schema = "schema",
  ai = "ai"
}

interface ActiveTabStoreType {
  activeTab: ActiveTabType;
  setActiveTab: (state: ActiveTabType) => void
}

export const useActiveNavbarStore = create<ActiveTabStoreType>()(persist((set) => ({
  activeTab: ActiveTabType.ai,
  setActiveTab: (state: ActiveTabType) => set({
    activeTab: state
  }),
}),
  {
    name: "active-tab-storage"
  }
));

interface CurrentQueryStoreType {
  lastQuery: string;
  query: string;
  setQuery: (query: string) => void;
  runQuery: () => Promise<string | undefined>;
}

export const useCurrentQueryStore = create<CurrentQueryStoreType>()(persist((set, get) => ({
  lastQuery: "",
  query: "",
  setQuery: (state) => {
    const currQuery = get().query;
    if (currQuery === state) return;
    set({
      lastQuery: currQuery,
      query: state
    })
  },
  runQuery: async () => {
    const currQuery = get().query, lastQuery = get().lastQuery;
    if (!currQuery) {
      console.log("No query set")
      return;
    }

    if (currQuery === lastQuery) {
      console.log("Write diff query")
      return;
    }

    const result = await executeSqlCmd(currQuery);

    set({
      lastQuery: currQuery
    })
    return result;
  }
}),
  {
    name: "current-query-storage"
  }
));
