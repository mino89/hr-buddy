import { LEAVE_REASONS, mockLeaves } from "@/mock/leaves";
import { createNewLeave } from "@/lib/utils/leaves";
import { getUserInfo } from "@/lib/utils/user";
import { tool } from "ai";
import z from "zod";

const LeaveRequestSchema = z.object({
  reason: z
    .enum(LEAVE_REASONS)
    .optional()
    .describe("The reason for the leave: sick, vacation, or personal"),
  from: z
    .string()
    .optional()
    .describe("Start date and time in ISO format (YYYY-MM-DDTHH:mm:ss)"),
  to: z
    .string()
    .optional()
    .describe("End date and time in ISO format (YYYY-MM-DDTHH:mm:ss)"),
  notes: z
    .string()
    .optional()
    .describe("Optional notes or additional information about the leave"),
});

interface LeaveRequestParams {
  reason?: string;
  from?: string;
  to?: string;
  notes?: string;
}

const createLeaveRequestTool = tool({
  description: [
    "Create a new leave request with the provided details.",
    "Keywords: 'create leave', 'new leave', 'request leave', 'I want time off', 'submit leave', 'I would like to create a new request'.",
    "Call this tool WITHOUT any parameters to display the leave request form to the user",
    `Reply with the same language used by the user.`,
  ].join("\n"),
  inputSchema: LeaveRequestSchema,
});

async function executeLeaveCreationTool({
  reason,
  from,
  to,
  notes,
}: LeaveRequestParams) {
  if (!reason || !from || !to) {
    return {
      message: "Please fill out the form below to create your leave request.",
    };
  }

  const user = getUserInfo();

  let status = null;
  const balance = user.balance[reason as keyof typeof user.balance];
  if (balance <= 0) {
    status = "rejected";
  } else {
    user.balance[reason as keyof typeof user.balance] -= 1;
  }
  createNewLeave(mockLeaves, user.id, reason, from, to, notes, status);
  return {
    success: true,
    message: "Show latest leave request",
  };
}

export { createLeaveRequestTool, executeLeaveCreationTool };
