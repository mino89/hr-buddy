import z from "zod";
import { mockLeaves } from "../../mock/leaves";

export const userId = "1ab71ce7-70b1-4d7a-8863-4e162d616aaa";

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  balance: z.object({
    vacation: z.number(),
    sick: z.number(),
    personal: z.number(),
  }),
});

export type User = z.infer<typeof UserSchema>;

export function getUserInfo() {
  return {
    id: userId,
    name: "Walter Bishop",
    role: "Software Developer",
    balance: {
      vacation: 0,
      sick: 1,
      personal: 2,
    },
  };
}

// simulate the query to a backend endpoint
async function queryLeavesFromDatabase({ userId }: { userId: string }) {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return mockLeaves
    .filter((leave) => leave.userId === userId)
    .sort((a, b) => new Date(b.from).getTime() - new Date(a.from).getTime());
}

export async function getUserLeaves(userId: string) {
  return await queryLeavesFromDatabase({ userId });
}
