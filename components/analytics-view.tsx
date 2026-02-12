"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useProgress } from "./progress-context"
import {
  getSubjectProgress,
  getUnitProgress,
  getSubjectCompletedCount,
  getSubjectTotalCount,
  getSubjectTimeSpent,
  getSubjectConfidenceStats,
  getSubjectNotesCount,
  formatTime,
} from "@/lib/progress-store"

export function AnalyticsView() {
  const { exam, progress } = useProgress()

  const subjectData = exam.subjects.map((subject) => {
    const confStats = getSubjectConfidenceStats(subject, progress)
    return {
      name: subject.name,
      progress: getSubjectProgress(subject, progress),
      completed: getSubjectCompletedCount(subject, progress),
      total: getSubjectTotalCount(subject),
      pending: getSubjectTotalCount(subject) - getSubjectCompletedCount(subject, progress),
      timeSpent: getSubjectTimeSpent(subject, progress),
      notesCount: getSubjectNotesCount(subject, progress),
      confHigh: confStats.high,
      confMedium: confStats.medium,
      confLow: confStats.low,
      color: subject.color,
    }
  })

  const unitData = exam.subjects.flatMap((subject) =>
    subject.units.map((unit) => ({
      name: unit.name.length > 18 ? `${unit.name.slice(0, 18)}...` : unit.name,
      fullName: unit.name,
      progress: getUnitProgress(unit, progress),
      subject: subject.name,
      color: subject.color,
    }))
  )

  const totalTime = subjectData.reduce((acc, d) => acc + d.timeSpent, 0)
  const timeData = subjectData
    .filter((d) => d.timeSpent > 0)
    .map((d) => ({
      name: d.name,
      value: d.timeSpent,
      color: d.color,
    }))

  const radarData = subjectData.map((d) => ({
    subject: d.name,
    progress: d.progress,
    fullMark: 100,
  }))

  const confidenceData = subjectData.map((d) => ({
    name: d.name,
    High: d.confHigh,
    Medium: d.confMedium,
    Low: d.confLow,
    color: d.color,
  }))

  return (
    <div className="flex-1 p-4 md:p-8 pb-24 md:pb-8 overflow-auto">
      <div className="mb-5">
        <h2 className="text-xl md:text-2xl font-bold text-foreground text-balance">
          Analytics
        </h2>
        <p className="text-xs md:text-sm text-muted-foreground mt-1">
          Detailed analysis of your {exam.name} preparation
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-4 mb-5">
        <Card className="bg-card">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-foreground">
              Subject-wise Completion
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <div className="h-56 md:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={subjectData}
                  margin={{ top: 5, right: 5, bottom: 5, left: -15 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="hsl(var(--border))"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                      fontSize: "11px",
                    }}
                  />
                  <Bar
                    dataKey="completed"
                    name="Completed"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={32}
                  >
                    {subjectData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                  <Bar
                    dataKey="pending"
                    name="Pending"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={32}
                    fill="hsl(var(--muted))"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-foreground">
              Performance Radar
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <div className="h-56 md:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="65%">
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }}
                  />
                  <Radar
                    name="Progress"
                    dataKey="progress"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Confidence Breakdown */}
      <Card className="bg-card mb-5">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-xs md:text-sm font-semibold text-foreground">
            Confidence Distribution
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-2">
          <div className="h-56 md:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={confidenceData}
                margin={{ top: 5, right: 5, bottom: 5, left: -15 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--foreground))",
                    fontSize: "11px",
                  }}
                />
                <Bar dataKey="High" stackId="a" fill="hsl(var(--accent))" radius={[0, 0, 0, 0]} maxBarSize={32} />
                <Bar dataKey="Medium" stackId="a" fill="hsl(var(--chart-3))" radius={[0, 0, 0, 0]} maxBarSize={32} />
                <Bar dataKey="Low" stackId="a" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card mb-5">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-xs md:text-sm font-semibold text-foreground">
            Unit-wise Comparison
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-2">
          <div className="h-80 md:h-[28rem]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={unitData}
                layout="vertical"
                margin={{ top: 5, right: 20, bottom: 5, left: 10 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v}%`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={120}
                  tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--foreground))",
                    fontSize: "11px",
                  }}
                  formatter={(value: number, _name: string, props: any) => [ 
                    `${value}%`, 
                    props?.payload?.fullName ?? "" ]}
               
                />
                <Bar dataKey="progress" radius={[0, 4, 4, 0]} maxBarSize={20}>
                  {unitData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-4">
        <Card className="bg-card">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-foreground">
              Time Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <div className="h-52 md:h-64">
              {timeData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={timeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={3}
                      dataKey="value"
                      strokeWidth={0}
                    >
                      {timeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                        color: "hsl(var(--foreground))",
                        fontSize: "11px",
                      }}
                      formatter={(value: number) => [formatTime(value), "Time"]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground text-xs md:text-sm">
                  No time data yet. Start logging study time in the Syllabus tab.
                </div>
              )}
            </div>
            {totalTime > 0 && (
              <p className="text-center text-xs text-muted-foreground mt-2">
                Total: {formatTime(totalTime)}
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-foreground">
              Subject Statistics
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <div className="flex flex-col gap-4">
              {subjectData.map((sub) => (
                <div key={sub.name} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: sub.color }}
                      />
                      <span className="text-xs md:text-sm font-medium text-foreground">
                        {sub.name}
                      </span>
                    </div>
                    <span
                      className="text-xs md:text-sm font-semibold"
                      style={{ color: sub.color }}
                    >
                      {sub.progress}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${sub.progress}%`,
                        backgroundColor: sub.color,
                      }}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] md:text-xs text-muted-foreground">
                    <span>{sub.completed}/{sub.total} topics</span>
                    <span>{formatTime(sub.timeSpent)} studied</span>
                    <span>{sub.notesCount} notes</span>
                    <span>{sub.confHigh} high confidence</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
