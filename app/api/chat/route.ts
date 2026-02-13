import { devToolsMiddleware } from "@ai-sdk/devtools";
import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  gateway,
  stepCountIs,
  streamText,
  ToolSet,
  wrapLanguageModel,
} from "ai";

// utils
import { getUserInfo } from "../../../lib/utils/user";
// tools
import { createLeaveRequestTool } from "../../../lib/ai/tools/createLeaveRequest";
import getInformationTool from "../../../lib/ai/tools/getInformation";
import userLeavesTool from "../../../lib/ai/tools/userLeaves";

import executeMessagesParts from "@/lib/actions/execute-message-parts";
import getSystemPrompt from "@/lib/ai/system-prompt";
// model selection
const model = wrapLanguageModel({
  model: gateway("mistral/ministral-14b"),
  middleware: devToolsMiddleware(),
});

const tools: ToolSet = {
  getUserLeaves: userLeavesTool,
  createLeaveRequest: createLeaveRequestTool,
  getInformation: getInformationTool,
};

export async function POST(req: Request) {
  // get messages from ui
  const { messages } = await req.json();
  const stream = createUIMessageStream({
    originalMessages: messages,
    // execute the model and tools, and write results back to the stream
    execute: async ({ writer }) => {
      await executeMessagesParts(messages, writer);
      const user = getUserInfo();
      // request the model
      const result = streamText({
        model,
        system: getSystemPrompt({ user }),
        stopWhen: stepCountIs(2),
        tools,
        messages: await convertToModelMessages(messages),
      });

      writer.merge(result.toUIMessageStream({ originalMessages: messages }));
    },
  });

  //return the stream in ui readable way
  return createUIMessageStreamResponse({ stream });
}
