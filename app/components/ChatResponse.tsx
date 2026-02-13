import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import { isStaticToolUIPart, UIMessage } from "ai";
import { TOOL_KEYS } from "../../lib/ai/tools/constants";
import { collectLeaves } from "../../lib/utils/leaves";
import LeaveRequestForm from "./LeaveRequestForm";
import LeavesCard from "./LeavesCard";
import LoadingIndicator from "./LoadingIndicator";

interface ChatResponseProps {
  readonly messages: UIMessage[];
}

export default function ChatResponse(props: ChatResponseProps) {
  return (
    <Conversation>
      <ConversationContent className="max-w-2xl mx-auto">
        {props.messages.length === 0 ? (
          <ConversationEmptyState
            title="Ciao 👋"
            description="Sono il tuo assistente HR personale."
          />
        ) : (
          props.messages.map((message) => {
            console.log(message);
            return (
              <Message key={message.id} from={message.role}>
                <MessageContent className="w-full">
                  {message.parts?.map((part, idx) => {
                    switch (part.type) {
                      case "text":
                        return (
                          <MessageResponse key={`text-${message.id}-${idx}`}>
                            {part.text}
                          </MessageResponse>
                        );
                      case TOOL_KEYS.userLeaves: {
                        const leaves = collectLeaves(part);
                        return (
                          leaves && (
                            <LeavesCard
                              key={`leaves-${message.id}-${idx}`}
                              content={leaves}
                            />
                          )
                        );
                      }
                      // case TOOL_KEYS.bash: {
                      //   console.log("bash part", part);
                      //   if (isStaticToolUIPart(part)) {
                      //     if (part.state === "output-available") {
                      //       return (
                      //         <CodeBlock
                      //           key={`bash-${message.id}-${idx}`}
                      //           code={
                      //             JSON.stringify(part.output, null, 2) || ""
                      //           }
                      //           language="bash"
                      //         />
                      //       );
                      //     }
                      //   }
                      // }
                      case TOOL_KEYS.createLeaveRequest: {
                        if (isStaticToolUIPart(part)) {
                          if (part.state === "input-available") {
                            return (
                              <LeaveRequestForm
                                key={`leave-request-${message.id}-${idx}`}
                                id={part.toolCallId}
                              />
                            );
                          }
                        }
                      }
                    }
                  })}
                </MessageContent>
              </Message>
            );
          })
        )}
        <LoadingIndicator />
      </ConversationContent>
    </Conversation>
  );
}
