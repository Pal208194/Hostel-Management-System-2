"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarRow } from "@/components/shared/bars"
import { complaints, fees, formatCurrency, residents, rooms } from "@/lib/data"

export function ReportsView() {
  // Occupancy by room type
  const types = Array.from(new Set(rooms.map((r) => r.type)))
  const typeData = types.map((t) => {
    const tRooms = rooms.filter((r) => r.type === t)
    return {
      type: t,
      occupied: tRooms.reduce((s, r) => s + r.occupied, 0),
      capacity: tRooms.reduce((s, r) => s + r.capacity, 0),
    }
  })
  const maxTypeCap = Math.max(...typeData.map((t) => t.capacity))

  // Complaints by category
  const categories = Array.from(new Set(complaints.map((c) => c.category)))
  const catData = categories
    .map((c) => ({ category: c, count: complaints.filter((x) => x.category === c).length }))
    .sort((a, b) => b.count - a.count)
  const maxCat = Math.max(...catData.map((c) => c.count))

  // Residents by course
  const courses = Array.from(new Set(residents.map((r) => r.course)))
  const courseData = courses
    .map((c) => ({ course: c, count: residents.filter((r) => r.course === c).length }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6)
  const maxCourse = Math.max(...courseData.map((c) => c.count))

  const totalRevenue = fees.filter((f) => f.status === "paid").reduce((s, f) => s + f.amount, 0)
  const outstanding = fees.filter((f) => f.status !== "paid").reduce((s, f) => s + f.amount, 0)

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Occupancy by room type</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {typeData.map((t) => (
              <BarRow
                key={t.type}
                label={t.type}
                value={t.occupied}
                max={maxTypeCap}
                caption={`${t.occupied}/${t.capacity}`}
              />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Complaints by category</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {catData.map((c) => (
              <BarRow
                key={c.category}
                label={c.category}
                value={c.count}
                max={maxCat}
                barClassName="bg-chart-3"
              />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Residents by course</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {courseData.map((c) => (
              <BarRow
                key={c.course}
                label={c.course}
                value={c.count}
                max={maxCourse}
                barClassName="bg-chart-2"
              />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue summary</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-4">
              <span className="text-sm text-muted-foreground">Total collected</span>
              <span className="font-mono text-lg font-semibold text-primary">
                {formatCurrency(totalRevenue)}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-4">
              <span className="text-sm text-muted-foreground">Outstanding dues</span>
              <span className="font-mono text-lg font-semibold text-warning">
                {formatCurrency(outstanding)}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-4">
              <span className="text-sm text-muted-foreground">Collection rate</span>
              <span className="font-mono text-lg font-semibold">
                {Math.round((totalRevenue / (totalRevenue + outstanding)) * 100)}%
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
