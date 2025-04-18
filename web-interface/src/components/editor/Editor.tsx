"use client";
import { EditorNavbar } from "./Navbar";
import { ActiveTabType, useActiveNavbarStore } from "@/store";
import { TableSchema } from "./TableSchema";
import { AIWorkSpace } from "../ai/AIWorkspace";
import { TextEditorBox } from "./TextEditorBox";

export function Editor() {
  const activeTab = useActiveNavbarStore((state) => state.activeTab);
  return (
    <div className="p-2 border-2 rounded-2xl w-full h-full dark:text-white space-y-3">
      <EditorNavbar />
      <div className={`${activeTab !== ActiveTabType.schema && "hidden"}`}>
        <TableSchema />
      </div>
      <div className={`${activeTab !== ActiveTabType.editor && "hidden"}`}>
        <TextEditorBox />
      </div>
      <div className={`${activeTab !== ActiveTabType.ai && "hidden"}`}>
        <AIWorkSpace />
      </div>
    </div>
  );
}
