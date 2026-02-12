"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { useProgress } from "./progress-context"
import {
  getSubjectCompletedCount,
  getSubjectTotalCount,
} from "@/lib/progress-store"

export function CompletionPieChart() {
  const { exam, progress } = useProgress()

  const data = exam.subjects.map((subject) => {
    const completed = getSubjectCompletedCount(subject, progress)
    const total = getSubjectTotalCount(subject)
    return {
      name: subject.name,
      completed,
      pending: total - completed,
      color: subject.color,
      total,
    }
  })

  const totalCompleted = data.reduce((acc, d) => acc + d.completed, 0)
  const totalPending = data.reduce((acc, d) => acc + d.pending, 0)

  const pieData = [
    { name: "Completed", value: totalCompleted, color: "hsl(152, 60%, 46%)" },
    { name: "Pending", value: totalPending, color: "hsl(var(--muted))" },
  ]

  return (
    <div className="flex items-center gap-6">
      <div className="h-48 w-48 flex-shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={75}
              paddingAngle={2}
              dataKey="value"
              strokeWidth={0}
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                color: "hsl(var(--foreground))",
                fontSize: "12px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-col gap-3">
        {data.map((subject) => (
          <div key={subject.name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{ backgroundColor: subject.color }}
            />
            <div>
              <p className="text-xs font-medium text-foreground">
                {subject.name}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {subject.completed}/{subject.total}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
