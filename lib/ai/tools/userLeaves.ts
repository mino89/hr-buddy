import { LEAVE_REASONS, LEAVE_STATUSES, LeavesSchema } from "@/mock/leaves";
import { filterLeaves } from "@/lib/utils/leaves";
import { getUserInfo, getUserLeaves } from "@/lib/utils/user";
import { tool } from "ai";
import z from "zod";

const LeavesResultSchema = z.object({
  userId: z.string(),
  leaves: LeavesSchema,
  totalLeaves: z.number(),
  showing: z.number(),
  balance: z.object({
    vacation: z.number(),
    sick: z.number(),
    personal: z.number(),
  }),
});

const userLeavesTool = tool({
  description: [`Get information about the user's leaves`].join("\n"),
  // data input structure
  inputSchema: z.object({
    userId: z
      .string()
      .optional()
      .describe(
        "The ID of the user to get leaves for (defauts to the current user)",
      ),
    limit: z
      .number()
      .int()
      .positive()
      .optional()
      .describe("maximum number of leaves to return (default: 5)"),
    reason: z
      .enum(LEAVE_REASONS)
      .optional()
      .describe(
        "Optional filter for leaves by reason (sick, vacation, or personal). Only provide this if the user explicitly mentions a specific reason. If the user does not explicitly specify a reason, DO NOT provide this parameter - leave it undefined to return all leaves.",
      ),
    status: z
      .enum(LEAVE_STATUSES)
      .optional()
      .describe(
        "Optional filter for leaves by status (approved, pending, or rejected). Only provide this if the user explicitly mentions a specific status. If the user does not explicitly specify a status, DO NOT provide this parameter - leave it undefined to return all leaves.",
      ),
  }),
  // output structure
  outputSchema: LeavesResultSchema,
  execute: async ({
    userId,
    limit = 5,
    reason = null,
    status = null,
  }: {
    userId?: string;
    limit?: number;
    reason?: string | null;
    status?: string | null;
  }) => {
    const resolvedUserId = userId ?? getUserInfo().id;
    const allLeaves = await getUserLeaves(resolvedUserId);
    let filteredLeaves = allLeaves;

    if (reason) {
      filteredLeaves = filterLeaves(allLeaves, "reason", reason);
    }
    if (status) {
      filteredLeaves = filterLeaves(filteredLeaves, "status", status);
    }
    // return retrieved data
    const leaves = filteredLeaves.slice(0, limit);
    return {
      userId: resolvedUserId,
      leaves,
      totalLeaves: filteredLeaves.length,
      showing: leaves.length,
      balance: getUserInfo().balance,
    };
  },
});

export default userLeavesTool;
