import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { ChatStatus } from "ai";

interface ChatInputProps {
  readonly status: ChatStatus;
  readonly handleSubmit: (e: PromptInputMessage) => void;
}

export default function ChatInput(props: ChatInputProps) {
  return (
    <div className="w-[60vw] p-2">
      <PromptInput globalDrop multiple onSubmit={props.handleSubmit}>
        <PromptInputBody>
          <PromptInputTextarea placeholder="scrivi qui le tue domande!" />
        </PromptInputBody>
        <PromptInputFooter className="flex justify-end">
          <PromptInputSubmit status={props.status} />
        </PromptInputFooter>
      </PromptInput>
    </div>
  );
}
