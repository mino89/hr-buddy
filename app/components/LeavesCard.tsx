import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Leave } from "../../mock/leaves";
import {
  formatDate,
  getLeaveEmoji,
  STATUS_CONFIG,
} from "../../lib/utils/leaves";
interface LeavesCardProps {
  content?: Leave[];
}

export default function LeavesCard(props: LeavesCardProps) {
  const leaves = props.content;
  return leaves ? (
    // <CodeBlock code={JSON.stringify(props.content, null, 2)} language="json" />
    <div className="grid w-full gap-2">
      {leaves.map((leave) => {
        const status = STATUS_CONFIG[leave.status];
        return (
          <Card key={leave.id}>
            {/* Header */}
            <CardHeader className="flex justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 flex items-center justify-center text-sm">
                  {getLeaveEmoji(leave.reason)}
                </div>
                <span className="text-[10px]">
                  {formatDate(leave.from)} - {formatDate(leave.to)}
                </span>
              </div>
              <div
                className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${status.bg} ${status.text}`}
              >
                <span className="text-xs">{status.icon}</span>
                {status.label}
              </div>
            </CardHeader>

            {/* Items */}
            <CardContent>
              <div className="space-y-1.5">
                {leave.notes && (
                  <div className="text-sm text-slate-700">
                    <span className="font-semibold">Notes: </span>
                    {leave.notes}
                  </div>
                )}
                {leave.rejectReason && (
                  <div className="text-sm text-slate-700">
                    <span className="font-semibold">Reject Reason: </span>
                    {leave.rejectReason}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  ) : null;
}
