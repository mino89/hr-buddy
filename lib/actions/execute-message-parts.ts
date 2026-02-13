"use server";

import {
  UIMessage,
  UIMessageStreamWriter,
  UIMessagePart,
  UIDataTypes,
  UITools,
  isStaticToolUIPart,
} from "ai";
import { TOOL_KEYS } from "../ai/tools/constants";
import { executeLeaveCreationTool } from "../ai/tools/createLeaveRequest";

// helper function to execute tool calls in message parts and write results back to the stream
const executeMessagesParts = async (
  messages: UIMessage[],
  writer: UIMessageStreamWriter,
) => {
  // pull out last message
  const lastMessage = messages[messages.length - 1];
  lastMessage.parts = await Promise.all(
    lastMessage.parts?.map(
      async (part: UIMessagePart<UIDataTypes, UITools>) => {
        // not static tool UI part
        if (!isStaticToolUIPart(part)) {
          return part;
        }

        // tool that are not of the type createLeaveRequest do not require special handling, just return them as is
        if (
          part.type !== TOOL_KEYS.createLeaveRequest ||
          part.state !== "output-available"
        ) {
          return part;
        }

        // for createLeaveRequest we need to execute the tool and write the output back to the stream so that it can be rendered in the UI
        if (part.output) {
          const result = await executeLeaveCreationTool(part.output);
          writer.write({
            type: "tool-output-available",
            toolCallId: part.toolCallId,
            output: result,
          });
          return { ...part, output: result };
        }

        return part;
      },
    ),
  );
};

export default executeMessagesParts;
