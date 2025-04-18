"use client";
import { mainPageData } from "@/config/staticData";
import { ActiveTabType, useActiveNavbarStore } from "@/store";

export function EditorNavbar() {
  const activeTab = useActiveNavbarStore((state) => state.activeTab);
  const setActiveTab = useActiveNavbarStore((state) => state.setActiveTab);

  return (
    <nav className="flex justify-between items-center h-full w-full border-2 rounded-xl md:text-lg font-bold lg:text-xl overflow-auto,">
      {mainPageData.editor.navbar.map((each, idx) => {
        return (
          <div
            id={each.id}
            key={idx}
            className={`w-full text-center border-r-2 last:border-r-0`}
          >
            <div
              id={each.id}
              className={`m-1 p-2 hover:cursor-pointer dark:hover:bg-gray-900 rounded-s-sm ${
                activeTab === each.id && "bg-gray-800"
              } transition-all`}
              onClick={(event) => {
                // @ts-expect-error Id exists here
                const id = event.target.id;
                switch (id) {
                  case ActiveTabType.schema:
                    setActiveTab(ActiveTabType.schema);
                    break;
                  case ActiveTabType.ai:
                    setActiveTab(ActiveTabType.ai);
                    break;
                  default:
                    setActiveTab(ActiveTabType.editor);
                    break;
                }
              }}
            >
              {each.name}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
