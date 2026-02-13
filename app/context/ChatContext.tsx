"use client";

import { createContext, useContext, ReactNode } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, UIMessage } from "ai";
import type { UseChatHelpers } from "@ai-sdk/react";

type ChatContextType = UseChatHelpers<UIMessage>;

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: Readonly<{ children: ReactNode }>) {
  const chatHelpers = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  return (
    <ChatContext.Provider value={chatHelpers}>{children}</ChatContext.Provider>
  );
}

export function useChatContext() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error("useChatContext must be used within a ChatProvider");
  }
  return context;
}
