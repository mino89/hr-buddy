"use client";

import ChatInput from "./components/ChatInput";
import ChatResponse from "./components/ChatResponse";
import { ChatProvider } from "./context/ChatContext";
import useChatInteractions from "./hooks/useChatInteractions";

const styles = {
  chatWrapper: "flex h-screen flex-col items-center justify-between gap-8",
  messagesContainer: "flex overflow-auto w-full flex-col",
};

export default function Home() {
  return (
    <ChatProvider>
      <HomeContent />
    </ChatProvider>
  );
}

function HomeContent() {
  const { messages, status, handleChatRequest } = useChatInteractions();

  return (
    <div className={styles.chatWrapper}>
      <main className={styles.messagesContainer}>
        <ChatResponse messages={messages} />
      </main>
      <ChatInput handleSubmit={handleChatRequest} status={status} />
    </div>
  );
}
