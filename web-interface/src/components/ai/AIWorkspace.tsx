"use client";

import { useChatStore } from "@/store/chat";
import { Bot, User } from "lucide-react";
import Markdown from "react-markdown";
import { InputBox } from "./InputBox";

export function AIWorkSpace() {
  const messages = useChatStore((state) => state.messages);
  const continueMessage = useChatStore((state) => state.continueMessage);
  const loading = useChatStore((state) => state.loading);

  return (
    <div className="p-4">
      <div className="p-2 flex flex-col h-[70vh] overflow-auto">
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto mb-4 space-y-4">
          {messages.length === 0 && (
            <div className="w-full h-full flex items-center justify-center">
              Data Analysis made easy...
            </div>
          )}
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${
                msg.role !== "user" ? "justify-start" : "justify-end"
              }`}
            >
              {(msg.role === "assistant" || msg.role === "tool") && (
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                  <Bot size={20} className="text-white" />
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-lg p-4 ${
                  msg.role === "assistant" || msg.role === "tool"
                    ? "bg-gray-700 text-white"
                    : "bg-blue-600 text-white"
                } ${
                  loading &&
                  msg.content[0].text === "Thinking..." &&
                  "animate-pulse"
                }`}
              >
                <div className="text-sm">
                  {msg.content.map((each, key) => {
                    return (
                      <div key={key} className="space-y-1">
                        <div className="word-break max-w-full overflow-auto">
                          {each.type === "text" && (
                            <Markdown>{each.text}</Markdown>
                          )}
                        </div>
                        {each.type === "tool-call" && (
                          <>
                            <p className="font-semibold">
                              {each.type}: {each.toolName}
                            </p>
                            <div className="flex flex-col gap-2">
                              <div className="bg-gray-900 p-4 rounded-lg overflow-auto max-h-full break-words">
                                <Markdown>
                                  {"```json\n" +
                                    JSON.stringify(each.args, null, 2) +
                                    "\n```"}
                                </Markdown>
                              </div>
                            </div>
                          </>
                        )}
                        {each.type === "tool-result" && (
                          <>
                            <p>{}</p>
                            <div className="flex flex-col gap-2">
                              <div className="bg-gray-900 p-4 rounded-lg break-words max-h-full overflow-auto">
                                <Markdown>
                                  {"```json\n" +
                                    JSON.stringify(
                                      {
                                        result: each.result?.content,
                                      },
                                      null,
                                      2
                                    ) +
                                    "\n```"}
                                </Markdown>
                              </div>
                            </div>
                          </>
                        )}
                        {each.type === "tool-result" &&
                          idx === messages.length - 1 && (
                            <button
                              onClick={() => continueMessage()}
                              className="text-white p-2 w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-900 active:shadow-lg hover:cursor-pointer transition rounded-lg"
                            >
                              Click to Continue Chat
                            </button>
                          )}
                      </div>
                    );
                  })}
                </div>
              </div>
              {msg.role === "user" && (
                <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center">
                  <User size={20} className="text-white" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Message Input */}
        <InputBox />
      </div>
    </div>
  );
}
