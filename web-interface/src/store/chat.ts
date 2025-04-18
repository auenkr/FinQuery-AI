import { generateAiResponse } from "@/actions/ai";
import { GenerateTextResult, ToolSet } from "ai";
import { create } from "zustand";
import { persist } from "zustand/middleware";

enum RoleType {
  "user" = 'user',
  "system" = 'system',
  "assistant" = 'assistant',
  "tool" = 'tool'
}

interface ContentType {
  type: string;
  text?: string;
  toolName?: string
  result?: {
    content: {
      type: string;
      text?: string;
    }[]
  },
  args?: {
    [key: string]: string
  }
}


export interface MessageType {
  id: string;
  role: RoleType;
  content: ContentType[];
}

interface ChatStoreType {
  messages: MessageType[];
  input: string;
  loading: boolean;

  setInput: (value: string) => void;
  sendNewMessage: () => void;
  continueMessage: () => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatStoreType>()(persist(
  (set, get) => ({
    input: "",
    messages: [],
    loading: false,

    setInput: (value: string) => set({ input: value }),
    sendNewMessage: async () => {
      const { messages, input } = get();
      console.log("All messages", messages);
      if (!input) return;

      set({ loading: true });

      const newMessage: MessageType = {
        id: Date.now().toString(),
        role: RoleType.user,
        content: [{
          type: "text",
          text: input,
        }],
      };

      const loadingMessage: MessageType = {
        id: Date.now().toString(),
        role: RoleType.assistant,
        content: [{
          type: "text",
          text: "Thinking...",
        }],
      };

      set({ messages: [...messages, newMessage, loadingMessage], input: "" });

      const result = JSON.parse(await generateAiResponse([...messages, newMessage])) as GenerateTextResult<ToolSet, never>;

      const resultMessages = result.response.messages as never;
      console.log("All Messages: ", [...messages, newMessage, ...resultMessages]);

      set({ messages: [...messages, newMessage, ...resultMessages], loading: false });
    },
    continueMessage: async () => {
      const { messages } = get();

      set({ loading: true });

      const loadingMessage: MessageType = {
        id: Date.now().toString(),
        role: RoleType.assistant,
        content: [{
          type: "text",
          text: "Thinking...",
        }],
      };

      set({ messages: [...messages, loadingMessage] });

      const result = JSON.parse(await generateAiResponse([...messages])) as GenerateTextResult<ToolSet, never>;

      const resultMessages = result.response.messages as never;

      set({ messages: [...messages, ...resultMessages], loading: false });
    },
    clearMessages: () => {
      const { messages } = get();
      console.log("Clearing messages Last messages", messages);
      set({ messages: [], loading: false });
    }, // unique name  
  }),
  { name: "chat-storage" })
);
