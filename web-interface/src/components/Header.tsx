import { mainPageData } from "@/config/staticData";

export function Header() {
  return (
    <h1 className="w-full text-center text-3xl lg:text-4xl font-bold p-2">
      {mainPageData.title}
    </h1>
  );
}
