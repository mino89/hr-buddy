import { findRelevantContent } from "@/lib/ai/embedding";
import { tool } from "ai";
import z from "zod";

const getInformationTool = tool({
  description:
    "Return relevant information about the company policies based on the knowledge base",
  inputSchema: z.object({
    question: z.string().describe("The query for the knowledge base"),
  }),
  execute: async ({ question }) => {
    return await findRelevantContent(question);
  },
});

export default getInformationTool;
