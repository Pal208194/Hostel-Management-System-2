"use client"

import { BedDouble, Wallet, Wrench, CalendarCheck } from "lucide-react"
import { StatCard } from "@/components/shared/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/components/providers/auth-provider"
import {
  attendance,
  complaints,
  fees,
  formatCurrency,
  formatDate,
  residents,
  rooms,
} from "@/lib/data"
import { paymentStatusTone, complaintStatusTone, labelize } from "@/lib/ui-maps"

export function StudentDashboard() {
  const { user } = useAuth()
  const me = residents.find((r) => r.id === user?.studentId)
  const myRoom = rooms.find((r) => r.id === me?.roomId)
  const myFees = fees.filter((f) => f.residentId === me?.id)
  const nextDue = myFees.find((f) => f.status !== "paid")
  const myComplaints = complaints.filter((c) => c.residentId === me?.id)
  const openComplaints = myComplaints.filter((c) => c.status !== "resolved").length
  const myAttendance = attendance.find((a) => a.residentId === me?.id)

  if (!me) return null

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="My room"
          value={myRoom?.number ?? "Unassigned"}
          hint={myRoom ? `${myRoom.type} · Floor ${myRoom.floor}` : "Awaiting allocation"}
          icon={BedDouble}
        />
        <StatCard
          label="Next payment"
          value={nextDue ? formatCurrency(nextDue.amount) : "All clear"}
          hint={nextDue ? `Due ${formatDate(nextDue.dueDate)}` : "No dues"}
          icon={Wallet}
          accent="text-warning"
        />
        <StatCard
          label="Open complaints"
          value={openComplaints}
          hint={`${myComplaints.length} total raised`}
          icon={Wrench}
          accent="text-chart-4"
        />
        <StatCard
          label="Today"
          value={myAttendance ? labelize(myAttendance.status) : "—"}
          hint="Attendance status"
          icon={CalendarCheck}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent payments</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col divide-y divide-border">
            {myFees.map((f) => (
              <div key={f.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium">{f.period}</p>
                  <p className="text-xs text-muted-foreground">Due {formatDate(f.dueDate)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm">{formatCurrency(f.amount)}</span>
                  <Badge tone={paymentStatusTone[f.status]}>{f.status}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>My complaints</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col divide-y divide-border">
            {myComplaints.length === 0 ? (
              <p className="py-3 text-sm text-muted-foreground">No complaints raised yet.</p>
            ) : (
              myComplaints.map((c) => (
                <div key={c.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{c.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {c.category} · {formatDate(c.createdAt)}
                    </p>
                  </div>
                  <Badge tone={complaintStatusTone[c.status]}>{labelize(c.status)}</Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
