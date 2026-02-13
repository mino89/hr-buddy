import { z } from "zod";

// Zod schemas for order data
export const LEAVE_REASONS = ["sick", "vacation", "personal"] as const;
export const LEAVE_STATUSES = ["approved", "pending", "rejected"] as const;
export const LeaveSchema = z.object({
  id: z.string(),
  reason: z.enum(LEAVE_REASONS),
  from: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/),
  to: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/),
  status: z.enum(LEAVE_STATUSES),
  rejectReason: z.string().optional(),
  notes: z.string().optional(),
  userId: z.string(),
});

export type Leave = z.infer<typeof LeaveSchema>;

export const LeavesSchema = z.array(LeaveSchema);
export type Leaves = z.infer<typeof LeavesSchema>;

export const userId = "1ab71ce7-70b1-4d7a-8863-4e162d616aaa";
export const mockLeaves: Leaves = [
  {
    id: "LEAVE-002-26BYHGT",
    reason: "sick",
    from: "2026-02-05T09:00:00",
    to: "2026-02-07T18:00:00",
    status: "pending",
    notes: "Flu symptoms, will provide a doctor's note if required.",
    userId,
  },
  {
    id: "LEAVE-001-26AXCFG",
    reason: "vacation",
    from: "2026-01-10T09:00:00",
    to: "2026-01-12T18:00:00",
    status: "approved",
    userId,
  },
  // 2025 leaves
  {
    id: "LEAVE-003-25CZKLM",
    reason: "personal",
    from: "2025-12-20T09:00:00",
    to: "2025-12-22T18:00:00",
    status: "rejected",
    rejectReason: "Insufficient leave balance for personal leave.",
    notes: "Attending a family event out of town.",
    userId,
  },
  {
    id: "LEAVE-004-25DQLMN",
    reason: "sick",
    from: "2025-11-15T09:00:00",
    to: "2025-11-17T18:00:00",
    status: "approved",
    notes: "Recovering from a minor surgery.",
    userId,
  },
  {
    id: "LEAVE-005-25ERQST",
    reason: "vacation",
    from: "2025-10-01T09:00:00",
    to: "2025-10-05T18:00:00",
    status: "approved",
    userId,
  },
  {
    id: "LEAVE-006-25FUVWX",
    reason: "personal",
    from: "2025-09-10T09:00:00",
    to: "2025-09-12T18:00:00",
    status: "pending",
    notes: "Attending a professional development workshop.",
    userId,
  },
  {
    id: "LEAVE-007-25GHYZA",
    reason: "personal",
    from: "2025-08-05T09:00:00",
    to: "2025-08-07T18:00:00",
    status: "approved",
    notes: "Family emergency, will provide details later.",
    userId,
  },
  //2024 leaves
  {
    id: "LEAVE-008-24IJKLM",
    reason: "sick",
    from: "2024-12-01T09:00:00",
    to: "2024-12-03T18:00:00",
    status: "approved",
    notes: "Seasonal flu, took rest to recover.",
    userId,
  },
  {
    id: "LEAVE-009-24NOPQR",
    reason: "vacation",
    from: "2024-11-10T09:00:00",
    to: "2024-11-15T18:00:00",
    status: "approved",
    userId,
  },
  {
    id: "LEAVE-010-24STUVW",
    reason: "personal",
    from: "2024-10-20T09:00:00",
    to: "2024-10-22T18:00:00",
    status: "pending",
    notes: "Attending a wedding out of town.",
    userId,
  },
  {
    id: "LEAVE-011-24XYZAB",
    reason: "personal",
    from: "2024-09-15T09:00:00",
    to: "2024-09-17T18:00:00",
    status: "rejected",
    rejectReason: "Leave request overlaps with critical project deadlines.",
    notes: "Need time off for personal matters.",
    userId,
  },
];
