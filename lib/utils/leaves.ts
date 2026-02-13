import { TOOL_KEYS } from "../ai/tools/constants";
import { Leave } from "../../mock/leaves";

export function getLeaveEmoji(reason: string): string {
  const type = reason.toLowerCase();
  if (type === "sick") return "🤒";
  if (type === "vacation") return "🏖️";
  if (type === "personal") return "🧑‍💼";
  if (type === "other") return "📅";
  return "📃";
}

export const STATUS_CONFIG = {
  approved: {
    label: "Approved",
    icon: "✅",
    bg: "bg-green-100",
    text: "text-green-800",
  },
  pending: {
    label: "Pending",
    icon: "⏳",
    bg: "bg-yellow-100",
    text: "text-yellow-800",
  },
  rejected: {
    label: "Rejected",
    icon: "❌",
    bg: "bg-red-100",
    text: "text-red-800",
  },
};

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function collectLeaves(part: unknown): Leave[] | null {
  const toolPart = part as {
    type: string;
    toolName?: string;
    result?: unknown;
    output?: { leaves: Leave[] };
  };
  if (toolPart.type === TOOL_KEYS.userLeaves && toolPart.output?.leaves) {
    return toolPart.output.leaves;
  }
  return null;
}

export function filterLeaves(
  leaves: Leave[],
  param: string,
  value: string,
): Leave[] {
  return leaves.filter((leave) => leave[param as keyof typeof leave] === value);
}

export function createNewLeave(
  leaves: Leave[],
  userId: string,
  reason: string,
  from: string,
  to: string,
  notes?: string,
  status?: string | null,
) {
  // Normalize datetime format to include seconds
  const normalizeDateTime = (datetime: string) => {
    return datetime.length === 16 ? `${datetime}:00` : datetime;
  };

  const normalizedFrom = normalizeDateTime(from);
  const normalizedTo = normalizeDateTime(to);

  // Generate leave ID with timestamp pattern
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const counter = leaves;
  const randomChars = Math.random().toString(36).substring(2, 7).toUpperCase();
  const leaveId = `LEAVE-${String(counter).padStart(3, "0")}-${year}${randomChars}`;

  // Create new leave object
  const newLeave = {
    id: leaveId,
    reason: reason,
    from: normalizedFrom,
    to: normalizedTo,
    status: status ?? "pending",
    notes: notes || undefined,
    rejectReason:
      status === "rejected" ? "Insufficient leave balance." : undefined,
    userId: userId,
  };

  // Append to mock data
  leaves.push(newLeave as Leave);
}
