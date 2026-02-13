"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { TOOL_KEYS } from "../../lib/ai/tools/constants";
import useChatInteractions from "../hooks/useChatInteractions";
import { LEAVE_REASONS } from "../../mock/leaves";
import { getLeaveEmoji } from "../../lib/utils/leaves";

interface LeaveRequestFormProps {
  readonly id: string;
}

export default function LeaveRequestForm({ id }: LeaveRequestFormProps) {
  const { addToolOutput, sendMessage } = useChatInteractions();
  const [reason, setReason] = useState<string>("");
  const [from, setFrom] = useState<string>("");
  const [to, setTo] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!reason || !from || !to) {
      alert("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    console.log(
      "Submitting leave request",
      JSON.stringify({ reason, from, to, notes }, null, 2),
    );
    await addToolOutput({
      toolCallId: id,
      tool: TOOL_KEYS.createLeaveRequest,
      output: {
        reason,
        from,
        to,
        notes,
      },
    });
    sendMessage();

    setIsSubmitting(false);
  };

  // Show the form
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Create Leave Request</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="reason" className="text-sm font-medium">
              Leave Type <span className="text-red-500">*</span>
            </label>
            <Select
              name="reason"
              required
              value={reason}
              onValueChange={setReason}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select leave type" />
              </SelectTrigger>
              <SelectContent>
                {LEAVE_REASONS.map((r) => (
                  <SelectItem key={r} value={r}>
                    {getLeaveEmoji(r) +
                      " " +
                      r.charAt(0).toUpperCase() +
                      r.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="from" className="text-sm font-medium">
              From <span className="text-red-500">*</span>
            </label>
            <input
              id="from"
              type="datetime-local"
              name="from"
              required
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="to" className="text-sm font-medium">
              To <span className="text-red-500">*</span>
            </label>
            <input
              id="to"
              type="datetime-local"
              name="to"
              required
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="notes" className="text-sm font-medium">
              Notes (Optional)
            </label>
            <Textarea
              id="notes"
              name="notes"
              placeholder="Add any additional information..."
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Leave Request"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
