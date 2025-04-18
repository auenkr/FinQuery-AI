import { useChatStore } from "@/store/chat";
import { Send, X } from "lucide-react";
import { useRef } from "react";

export function InputBox() {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const setInput = useChatStore((state) => state.setInput);
  const sendNewMessage = useChatStore((state) => state.sendNewMessage);
  const clearMessages = useChatStore((state) => state.clearMessages);
  const loading = useChatStore((state) => state.loading);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && !loading && inputRef.current) {
      e.preventDefault();
      sendNewMessage();
      inputRef.current.value = "";
      setInput("");
    }
  };
  return (
    <div className="relative">
      <textarea
      ref={inputRef}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder="Type your message..."
        className="w-full bg-gray-900 text-gray-100 placeholder-gray-500 rounded-lg pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        rows={2}
      />
      <button
        title="Clear Messages"
        onClick={() => clearMessages()}
        className="absolute right-2 bottom-10 p-2 text-gray-400 hover:text-white transition-colors"
      >
        <X size={20} />
      </button>
      <button
        title="Send Message"
        disabled={loading}
        onClick={() => sendNewMessage}
        className="absolute right-2 bottom-2 p-2 text-gray-400 hover:text-white transition-colors"
      >
        <Send size={20} />
      </button>
    </div>
  );
}
