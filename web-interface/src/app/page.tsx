import { Editor } from "@/components/editor/Editor";
import { Header } from "@/components/Header";
import { Result } from "@/components/result/Result";

export default function Home() {
  return (
    <div className="m-2 flex flex-col h-full items-center dark:text-white dark:bg-black">
      <div className="space-y-4 w-full sm:w-[95%] md:w-[80%]">
        <Header />
        <div className="space-y-4 h-full">
          <div className="h-auto">
            <Editor />
          </div>
          <div className="h-auto">
            <Result />
          </div>
        </div>
      </div>
    </div>
  );
}
