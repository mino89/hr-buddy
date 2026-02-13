import { PromptInputMessage } from "@/components/ai-elements/prompt-input";
import { useChatContext } from "../context/ChatContext";

function useChatInteractions() {
  const { messages, sendMessage, status, addToolOutput } = useChatContext();
  const isStreaming = status === "streaming";
  const handleChatRequest = (e: PromptInputMessage) => {
    console.log("handleChatRequest", e);
    sendMessage(e);
  };

  return {
    messages,
    handleChatRequest,
    sendMessage,
    status,
    addToolOutput,
    isStreaming,
  };
}

export default useChatInteractions;
