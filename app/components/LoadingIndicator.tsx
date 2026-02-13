import useChatInteractions from "../hooks/useChatInteractions";

export default function LoadingIndicator() {
  const { isStreaming } = useChatInteractions();
  return isStreaming ? (
    <div className="py-4 flex gap-1 items-center">
      <span className="relative flex size-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gray-400 opacity-75"></span>
        <span className="relative inline-flex size-3 rounded-full bg-gray-400"></span>
      </span>
      <div className="animate-pulse text-gray-400">AI is typing...</div>
    </div>
  ) : null;
}
